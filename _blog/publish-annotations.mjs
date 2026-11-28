import {lstatSync, mkdirSync, readFileSync, statSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {validateBatch, mergeNotes} from '../annotation-service/notes.mjs';

function parse(text, message) {
    try {
        return JSON.parse(text);
    } catch {
        throw new Error(message);
    }
}

function publish() {
    const event = parse(readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'), '无法读取 GitHub 事件。');
    const batch = event.inputs?.annotation_batch;
    if (typeof batch !== 'string' || JSON.stringify({annotation_batch: batch}).length > 65535) {
        throw new Error('批次超过 GitHub 输入限制，请分批发布。');
    }
    const {slug, notes} = validateBatch(parse(batch, '批注数据不是有效的 JSON。'));
    const article = statSync(join('blog', slug, 'index.html'), {throwIfNoEntry: false});
    if (!article?.isFile()) throw new Error('找不到这篇已发布的文章。');

    const directory = '_blog/annotations';
    const file = join(directory, slug + '.json');
    const parent = lstatSync(directory, {throwIfNoEntry: false});
    const target = lstatSync(file, {throwIfNoEntry: false});
    if ((parent && !parent.isDirectory()) || (target && !target.isFile())) {
        throw new Error('批注目录或文件类型有误。');
    }
    const previous = target ? parse(readFileSync(file, 'utf8'), '已有批注文件格式有误。') : {version: 1, notes: []};
    const {document, changed} = mergeNotes(previous, notes);
    if (changed) {
        mkdirSync(directory, {recursive: true});
        writeFileSync(file, JSON.stringify(document, null, 2) + '\n');
    }
}

try {
    publish();
} catch (error) {
    console.error(error.message);
    process.exitCode = 1;
}
