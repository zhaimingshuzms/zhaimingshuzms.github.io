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

function publication(note) {
    const value = canonicalNote(note, 400);
    if (Object.hasOwn(note, 'baseBody')) {
        if (!textWithin(note.baseBody, 8000) || !nonWhitespace.test(note.baseBody)) {
            invalid(400, '待修改批注的原文无效。');
        }
        value.baseBody = note.baseBody;
    }
    return value;
}

export function validateBatch(input) {
    if (!textWithin(input?.slug, 100) || !slugPattern.test(input.slug)) {
        invalid(400, '文章标识无效。');
    }
    if (!Array.isArray(input.notes) || !input.notes.length || input.notes.length > 50) {
        invalid(400, '每次可以发布 1 至 50 条批注。');
    }
    return {slug: input.slug, notes: input.notes.map(publication)};
}

// An edit names the body it was based on. Retrying a completed edit is a no-op.
export function mergeNotes(existingDocument, incomingNotes) {
    if (existingDocument?.version !== 1 || !Array.isArray(existingDocument.notes)) {
        invalid(502, '仓库中的批注文件格式有误。');
    }
    const notes = [...existingDocument.notes];
    const byId = new Map();
    for (const [index, original] of notes.entries()) {
        const {id} = canonicalNote(original, 502);
        if (byId.has(id)) invalid(502, '仓库中有重复的批注编号。');
        byId.set(id, index);
    }
    const requested = new Map();
    let changed = false;
    for (const candidate of incomingNotes) {
        const {baseBody, ...note} = publication(candidate);
        const serialized = JSON.stringify(note);
        if (requested.has(note.id) && requested.get(note.id) !== serialized) {
            invalid(409, '同一批次中有这条批注的多个版本。请只选择一个版本。');
        }
        requested.set(note.id, serialized);
        const index = byId.get(note.id);
        if (index === undefined) {
            if (baseBody !== undefined) invalid(409, '要修改的批注已经不存在。');
            byId.set(note.id, notes.length);
            notes.push(note);
        } else {
            const current = canonicalNote(notes[index], 502);
            if (JSON.stringify(current) === serialized) continue;
            if (baseBody !== current.body || JSON.stringify(current.anchor) !== JSON.stringify(note.anchor)) {
                invalid(409, '批注已变更，请核对最新版本后重新发布。');
            }
            notes[index] = {...notes[index], body: note.body};
        }
        changed = true;
    }
    return {document: changed ? {...existingDocument, notes} : existingDocument, changed};
}
