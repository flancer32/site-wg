import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {createServer} from 'node:net';
import {fileURLToPath} from 'node:url';
import {setTimeout as delay} from 'node:timers/promises';
import test from 'node:test';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const locales = ['en', 'es', 'ru'];
const route = 'products/pde/telegram-digest';
const chat = 'https://vas3k.club/room/ai/chat/';

async function freePort() {
    const server = createServer();
    await new Promise((resolve, reject) => server.once('error', reject).listen(0, '127.0.0.1', resolve));
    const {port} = server.address();
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
    return port;
}

function run(cwd, env, args) {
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

test('CMS publishes localized digest notices without exposing dated archive routes', async () => {
    const tempRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'wg-digest-publication-'));
    const appRoot = path.join(tempRoot, 'app');
    const home = path.join(tempRoot, 'home');
    const baseEnv = {
        PATH: process.env.PATH ?? '/usr/bin:/bin',
        HOME: home,
        TMPDIR: os.tmpdir(),
        LANG: 'C.UTF-8',
        TEQ_CMS__BASE_URL: 'https://wiredgeese.com',
        TEQFW_TMPL__ALLOWED_LOCALES: locales.join(','),
        TEQFW_TMPL__DEFAULT_LOCALE: 'en',
        TEQFW_TMPL__ENGINE: 'nunjucks',
        TEQFW_WEB__TYPE: 'http',
    };
    let server;
    try {
        await fs.mkdir(appRoot, {recursive: true});
        await fs.mkdir(home, {recursive: true});
        await fs.cp(root, appRoot, {recursive: true, filter: source => {
            const relative = path.relative(root, source);
            if (!relative) return true;
            const parts = relative.split(path.sep);
            if (['.git', '.agents', '.codex', 'test', 'tmp', 'var'].includes(parts[0])) return false;
            return parts[0] !== '.env' && !parts[0].startsWith('.env.');
        }});

        const generated = await run(appRoot, baseEnv, ['cms:generate', '--dotenv-file', '/dev/null']);
        assert.equal(generated.status, 0, `CMS generation failed: ${generated.output}`);
        const sitemap = await fs.readFile(path.join(appRoot, 'web/sitemap.xml'), 'utf8');
        const llms = await fs.readFile(path.join(appRoot, 'web/llms.txt'), 'utf8');
        for (const locale of locales) {
            const sourcePath = path.join(appRoot, 'tmpl/web', locale, route, 'index.md');
            const source = await fs.readFile(sourcePath, 'utf8');
            assert.match(source, /llms:\s*false/);
            assert.ok(sitemap.includes(`<loc>https://wiredgeese.com/${locale}/${route}/</loc>`), `${locale} digest canonical missing from sitemap`);
            assert.ok(!sitemap.includes(`/${locale}/${route}/2026-09-21`), `${locale} dated archive leaked into sitemap`);
            assert.ok(!source.includes('/products/pde/telegram-digest/'), `${locale} Current Work links to digest`);
        }
        assert.ok(!llms.includes(`/${route}/`), 'llms excludes all digest notices marked llms:false');

        const port = await freePort();
        server = spawn(process.execPath, [path.join(appRoot, 'node_modules/@teqfw/cli/bin/teq.mjs'), 'web:start', '--dotenv-file', '/dev/null'], {
            cwd: appRoot,
            env: {...baseEnv, TEQFW_WEB__PORT: String(port)},
            stdio: ['ignore', 'pipe', 'pipe'],
        });
        let output = '';
        server.stdout.setEncoding('utf8').on('data', chunk => { output = `${output}${chunk}`.slice(-8000); });
        server.stderr.setEncoding('utf8').on('data', chunk => { output = `${output}${chunk}`.slice(-8000); });
        const origin = `http://127.0.0.1:${port}`;
        let ready = false;
        for (let attempt = 0; attempt < 80; attempt++) {
            if (server.exitCode !== null) throw new Error(`CMS server exited: ${output}`);
            try {
                const response = await fetch(`${origin}/en/${route}/`);
                if (response.status === 200) { ready = true; break; }
            } catch {}
            await delay(250);
        }
        assert.ok(ready, `CMS server did not become ready: ${output}`);

        const expectedText = {
            en: /digest archive is hidden from this website/i,
            es: /archivo de resúmenes está oculto en este sitio web/i,
            ru: /архив дайджестов скрыт на этом сайте/i,
        };
        for (const locale of locales) {
            const page = await fetch(`${origin}/${locale}/${route}/`);
            const html = await page.text();
            assert.equal(page.status, 200, `${locale} notice HTTP status`);
            assert.match(page.headers.get('content-type') ?? '', /^text\/html; charset=utf-8/i);
            assert.match(html, expectedText[locale], `${locale} localized notice body`);
            assert.ok(html.includes(chat), `${locale} Telegram chat destination`);
            assert.ok(html.includes(`href="https://wiredgeese.com/${locale}/${route}/index.md"`), `${locale} MD footer link`);
            assert.ok(html.includes(`href="https://github.com/flancer32/site-wg/blob/main/tmpl/web/${locale}/${route}/index.md"`), `${locale} Source footer link`);
            assert.ok(html.includes('aria-label="MD —'), `${locale} localized MD control`);
            assert.ok(html.includes('aria-label="Source —'), `${locale} localized Source control`);
            assert.ok(!html.includes('2026-09-21'), `${locale} dated archive route leaked into notice`);

            const exact = await fetch(`${origin}/${locale}/${route}/index.md`);
            assert.equal(exact.status, 200, `${locale} exact Markdown route`);
            assert.equal(await exact.text(), await fs.readFile(path.join(appRoot, 'tmpl/web', locale, route, 'index.md'), 'utf8'));

            for (const representation of ['md', 'html']) {
                const archived = await fetch(`${origin}/${locale}/${route}/2026-09-21.${representation}`);
                assert.equal(archived.status, 404, `${locale} has no dated ${representation} archive`);
            }

            const currentWork = await fetch(`${origin}/${locale}/projects`);
            assert.equal(currentWork.status, 200, `${locale} Current Work route`);
            assert.ok(!(await currentWork.text()).includes(`/${route}/`), `${locale} Current Work does not advertise digest`);
        }

        for (const file of ['sitemap.xml', 'llms.txt']) {
            const response = await fetch(`${origin}/${file}`);
            assert.equal(response.status, 200, `/${file} HTTP status`);
            assert.equal(await response.text(), file === 'sitemap.xml' ? sitemap : llms, `/${file} serves generated CMS discovery`);
        }
    } finally {
        if (server && server.exitCode === null) {
            server.kill('SIGTERM');
            await Promise.race([new Promise(resolve => server.once('exit', resolve)), delay(5000)]);
            if (server.exitCode === null) server.kill('SIGKILL');
        }
        await fs.rm(tempRoot, {recursive: true, force: true});
    }
});
