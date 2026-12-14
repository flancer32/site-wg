import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {spawn} from 'node:child_process';
import test from 'node:test';
import {fileURLToPath} from 'node:url';
import {parseDocument} from 'yaml';
import {marked} from 'marked';
import Catalog from '@flancer32/teq-cms/src/Back/Publication/Catalog.mjs';
import Routing from '@flancer32/teq-cms/src/Back/Publication/Routing.mjs';
import Source from '@flancer32/teq-cms/src/Back/Publication/Source.mjs';
import Policy from '../../src/Back/Di/Replace/PublicationPolicy.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

function command(cwd, env, args) {
    return new Promise((resolve, reject) => {
        const cli = path.join(cwd, 'node_modules/@teqfw/cli/bin/teq.mjs');
        const child = spawn(process.execPath, [cli, ...args], {cwd, env, stdio: ['ignore', 'pipe', 'pipe']});
        let output = '';
        child.stdout.setEncoding('utf8').on('data', chunk => { output += chunk; });
        child.stderr.setEncoding('utf8').on('data', chunk => { output += chunk; });
        child.once('error', reject);
        child.once('close', status => resolve({status, output}));
    });
}

test('CMS generated llms.txt lists each neutral English Markdown publication once', async () => {
    const tempRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'wg-discovery-corpus-'));
    const appRoot = path.join(tempRoot, 'app');
    const env = {
        PATH: process.env.PATH ?? '/usr/bin:/bin',
        HOME: path.join(tempRoot, 'home'),
        TMPDIR: os.tmpdir(),
        LANG: 'C.UTF-8',
        TEQ_CMS__BASE_URL: 'https://wiredgeese.com',
        TEQFW_TMPL__ALLOWED_LOCALES: 'en,es,ru',
        TEQFW_TMPL__DEFAULT_LOCALE: 'en',
        TEQFW_TMPL__ENGINE: 'nunjucks',
    };
    try {
        await fs.mkdir(appRoot, {recursive: true});
        await fs.mkdir(env.HOME, {recursive: true});
        await fs.cp(root, appRoot, {recursive: true, filter: source => {
            const relative = path.relative(root, source);
            if (!relative) return true;
            const parts = relative.split(path.sep);
            if (['.git', '.agents', '.codex', 'test', 'tmp', 'var'].includes(parts[0])) return false;
            return parts[0] !== '.env' && !parts[0].startsWith('.env.');
        }});

        const generated = await command(appRoot, env, ['cms:generate', '--dotenv-file', '/dev/null']);
        assert.equal(generated.status, 0, `CMS generation failed: ${generated.output}`);
        const content = await fs.readFile(path.join(appRoot, 'web/llms.txt'), 'utf8');
        const listed = content.split(/\r?\n/).filter(line => line.startsWith('- ')).map(line => line.slice(2));
        const tmplConfig = {getRootPath: () => appRoot, getAvailableLocales: () => ['en', 'es', 'ru'], getDefaultLocale: () => 'en'};
        const policy = new Policy();
        const routing = new Routing({policy, tmplConfig, config: {getPublicationFamilies: () => []}});
        const source = new Source({fs, path, tmplConfig, routing, policy, parseDocument, marked});
        const catalog = new Catalog({fs, path, tmplConfig, routing, source});
        const expected = (await catalog.listNeutral())
            .filter(item => item.metadata.indexable !== false && item.metadata.llms !== false)
            .map(item => new URL(routing.getMarkdownUrl({route: item.route}), env.TEQ_CMS__BASE_URL).href).sort();
        assert.deepEqual(listed, expected, 'Discovery must include the complete eligible neutral corpus');
        assert.equal(listed.length, new Set(listed).size, 'Discovery contains duplicate URLs');
        assert.ok(listed.includes('https://wiredgeese.com/about.md'));
        assert.ok(listed.includes('https://wiredgeese.com/research.md'));
        assert.ok(listed.every(url => url.startsWith('https://wiredgeese.com/') && url.endsWith('.md')));
        assert.ok(!content.includes('/products/pde/telegram-digest/'), 'llms excludes the digest notice marked llms:false');
    } finally {
        await fs.rm(tempRoot, {recursive: true, force: true});
    }
});
