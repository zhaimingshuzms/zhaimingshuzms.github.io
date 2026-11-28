const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const idPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const blockPattern = /^b-[A-Za-z0-9_-]+$/;

function invalid(status, message) {
    throw Object.assign(new Error(message), {status});
}

function textWithin(value, maxLength) {
    // With Unicode mode, this range matches unpaired surrogates, never a valid pair.
    return typeof value === 'string' && value.length <= maxLength && !/[\uD800-\uDFFF]/u.test(value);
}

// Include the extra whitespace recognized by Python's str.strip() during the build.
const nonWhitespace = /[^\s\u0085\u001C-\u001F]/u;

function canonicalNote(note, status) {
    const a = note?.anchor;
    if (typeof note?.id !== 'string' || !idPattern.test(note.id) ||
        !textWithin(note.body, 8000) || !nonWhitespace.test(note.body) ||
        !textWithin(a?.block, 256) || !blockPattern.test(a.block) ||
        (a.kind !== 'text' && a.kind !== 'math') ||
        !textWithin(a.quote, 8000) || !nonWhitespace.test(a.quote) ||
        !textWithin(a.prefix, 256) || !textWithin(a.suffix, 256) ||
        !Number.isSafeInteger(a.start) || a.start < 0) {
        invalid(status, status === 502 ? '仓库中的批注格式有误。' : '批注内容或定位信息格式有误。');
    }
    return {
        id: note.id.toLowerCase(),
        anchor: {block: a.block, kind: a.kind, quote: a.quote,
                 prefix: a.prefix, suffix: a.suffix, start: a.start},
        body: note.body,
    };
}

export function validateBatch(input) {
    if (!textWithin(input?.slug, 100) || !slugPattern.test(input.slug)) {
        invalid(400, '文章标识无效。');
    }
    if (!Array.isArray(input.notes) || !input.notes.length || input.notes.length > 50) {
        invalid(400, '每次可以发布 1 至 50 条批注。');
    }
    return {slug: input.slug, notes: input.notes.map(note => canonicalNote(note, 400))};
}

// Merge only additions. Preserve the original document and note objects, including
// whitespace and any extra metadata not owned by this publisher.
export function mergeNotes(existingDocument, incomingNotes) {
    if (existingDocument?.version !== 1 || !Array.isArray(existingDocument.notes)) {
        invalid(502, '仓库中的批注文件格式有误。');
    }
    const byId = new Map();
    for (const original of existingDocument.notes) {
        const note = canonicalNote(original, 502);
        if (byId.has(note.id)) invalid(502, '仓库中有重复的批注编号。');
        byId.set(note.id, JSON.stringify(note));
    }
    const additions = [];
    for (const candidate of incomingNotes) {
        const note = canonicalNote(candidate, 400);
        const serialized = JSON.stringify(note);
        if (byId.has(note.id)) {
            if (byId.get(note.id) !== serialized) {
                invalid(409, '同一批注编号已对应其他内容。已有批注保留，请检查草稿。');
            }
        } else {
            byId.set(note.id, serialized);
            additions.push(note);
        }
    }
    if (!additions.length) return {document: existingDocument, changed: false};
    return {
        document: {...existingDocument, notes: [...existingDocument.notes, ...additions]},
        changed: true,
    };
}
