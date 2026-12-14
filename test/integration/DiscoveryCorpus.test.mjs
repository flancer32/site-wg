import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {spawn} from 'node:child_process';
import test from 'node:test';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const pages = ['index', 'work-with-me', 'contact', 'projects', 'how-it-works', 'about', 'research'];

async function markdownPaths(directory, prefix) {
    const result = [];
    for (const entry of await fs.readdir(directory, {withFileTypes: true})) {
        const file = path.join(directory, entry.name);
        const route = `${prefix}/${entry.name}`;
        if (entry.isDirectory()) result.push(...await markdownPaths(file, route));
        else if (entry.isFile() && entry.name.endsWith('.md')) {
            const source = await fs.readFile(file, 'utf8');
            if (!/^llms:\s*false\s*$/m.test(source.split('---')[1] ?? '')) result.push(route);
        }
    }
    return result;
}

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
        const sourceRoutes = (await Promise.all(['blog', 'library'].map(family =>
            markdownPaths(path.join(appRoot, 'tmpl/web/en', family), `/${family}`)))).flat();
        for (const name of pages) {
            const source = path.join(appRoot, 'tmpl/web/en', `${name}.md`);
            await fs.access(source);
            sourceRoutes.push(`/${name}`);
        }
        const expected = sourceRoutes.map(route => `https://wiredgeese.com${route.replace(/\.md$/, '')}.md`);

        assert.equal(listed.length, new Set(listed).size, 'Discovery contains duplicate URLs');
        assert.deepEqual([...listed].sort(), [...expected].sort());
        assert.ok(listed.every(url => /^https:\/\/wiredgeese\.com\/(?:(?:blog|library)\/)?[a-z0-9/-]+\.md$/.test(url)));
        assert.ok(!content.includes('/products/pde/telegram-digest/'), 'llms excludes the digest notice marked llms:false');
    } finally {
        await fs.rm(tempRoot, {recursive: true, force: true});
    }
});
