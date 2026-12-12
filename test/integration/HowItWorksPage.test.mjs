import assert from 'node:assert/strict';
import path from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';
import fs from 'node:fs/promises';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

function source(locale) {
    return fs.readFile(path.join(root, 'tmpl/web', locale, 'how-it-works.md'), 'utf8');
}

test('How I work connects an authorized change to the result and the source files', async () => {
    for (const locale of ['en', 'ru', 'es']) {
        const text = await source(locale);
        for (const target of [
            'https://nf.cms.teqfw.com/in-practice/ai-lounge',
            'https://nf.cms.teqfw.com/in-practice',
            'https://github.com/flancer32/site-wg',
            'https://github.com/flancer32/teq-cms',
            'https://github.com/flancer32/alarisa',
            '/' + locale + '/how-it-works.md',
            '/' + locale + '/projects.html#adsm',
            '/' + locale + '/projects.html#teqfw',
        ]) assert.ok(text.includes('](' + target + ')'), locale + ': ' + target);
        assert.doesNotMatch(text, /GitHub Flows|Agent Orchestration PoC|€50/u);
    }
});
