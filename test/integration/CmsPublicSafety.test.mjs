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

function projectsFixture(locale) {
    return `---\ntitle: "Projects fixture ${locale}"\ndescription: "Isolated publication test."\n---\n\n` +
        '# Fixture projects\n\n' +
        '## Collection\n\n' +
        '### <a id="fixture-alpha"></a>Alpha\n\nFirst fixture project.\n\n' +
        '### <a id="fixture-beta"></a>Beta\n\nSecond fixture project.\n\n' +
        '### <a id="fixture-gamma"></a>Gamma\n\nThird fixture project.\n';
}

function editedProjectsFixture(locale) {
    return `---\ntitle: "Projects fixture ${locale}"\ndescription: "Isolated publication test."\n---\n\n` +
        '# Fixture projects\n\n' +
        '## Collection\n\n' +
        '### <a id="fixture-gamma"></a>Gamma\n\nThird fixture project.\n\n' +
        `### <a id="fixture-delta"></a>Delta ${locale}\n\nAdded using Markdown only.\n\n` +
        '### <a id="fixture-alpha"></a>Alpha\n\nFirst fixture project.\n';
}

function homeFixture(locale) {
    return `---\ntitle: "Home fixture ${locale}"\ndescription: "Isolated publication test."\n---\n\n` +
        '# Fixture home\n\n' +
        '## <a id="fixture-intro"></a>Introduction\n\nIntro fixture.\n\n' +
        '## <a id="fixture-optional"></a>Optional section\n\nThis section can be removed.\n\n' +
        '## <a id="fixture-outro"></a>Conclusion\n\nOutro fixture.\n';
}

function editedHomeFixture(locale) {
    return `---\ntitle: "Home fixture ${locale}"\ndescription: "Isolated publication test."\n---\n\n` +
        '# Fixture home\n\n' +
        '## <a id="fixture-outro"></a>Conclusion\n\nOutro fixture.\n\n' +
        `## <a id="fixture-added"></a>Added section ${locale}\n\nAdded using Markdown only.\n\n` +
        '## <a id="fixture-intro"></a>Introduction\n\nIntro fixture.\n';
}

async function freePort() {
    const server = createServer();
    await new Promise((resolve, reject) => server.once('error', reject).listen(0, '127.0.0.1', resolve));
    const {port} = server.address();
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
    return port;
}

test('CMS serves valid sources and renders Markdown-driven Home and Projects in every locale', async () => {
    const tempRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'wg-cms-public-safety-'));
    const appRoot = path.join(tempRoot, 'app');
    const home = path.join(tempRoot, 'home');
    const port = await freePort();
    const env = {
        PATH: process.env.PATH ?? '/usr/bin:/bin',
        HOME: home,
        TMPDIR: os.tmpdir(),
        LANG: 'C.UTF-8',
        TEQ_CMS__BASE_URL: 'https://wiredgeese.com',
        TEQFW_TMPL__ALLOWED_LOCALES: locales.join(','),
        TEQFW_TMPL__DEFAULT_LOCALE: 'en',
        TEQFW_TMPL__ENGINE: 'nunjucks',
        TEQFW_WEB__PORT: String(port),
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

        for (const locale of locales) {
            const projectsPath = path.join(appRoot, 'tmpl/web', locale, 'projects.md');
            const homePath = path.join(appRoot, 'tmpl/web', locale, 'index.md');
            await fs.writeFile(projectsPath, projectsFixture(locale));
            await fs.writeFile(homePath, homeFixture(locale));
            await fs.writeFile(projectsPath, editedProjectsFixture(locale));
            await fs.writeFile(homePath, editedHomeFixture(locale));
        }

        const fixture = path.join(appRoot, 'tmpl/web/en/safety');
        await fs.mkdir(fixture, {recursive: true});
        const translations = {
            en: 'English exact locale source.',
            es: 'Fuente exacta en español.',
            ru: 'Точный источник на русском.',
        };
        for (const locale of locales) {
            const directory = path.join(appRoot, 'tmpl/web', locale, 'safety');
            await fs.mkdir(directory, {recursive: true});
            await fs.writeFile(path.join(directory, 'locale-check.md'),
                `---\ntitle: "Locale check ${locale}"\ndescription: "Locale-specific fixture."\n---\n\n${translations[locale]}\n`);
        }
        await fs.writeFile(path.join(fixture, 'english-only.md'),
            '---\ntitle: "English only"\ndescription: "No translated source."\n---\n\nEnglish only source.\n');
        await fs.writeFile(path.join(fixture, 'invalid.md'), '---\ntitle: [\ndescription: invalid\n---\n\nInvalid source.\n');
        await fs.writeFile(path.join(fixture, 'invalid.html'), '<p>INVALID_SOURCE_TEMPLATE_FALLTHROUGH</p>');
        await fs.writeFile(path.join(tempRoot, 'outside.md'),
            '---\ntitle: "Outside"\ndescription: "Must not be served."\n---\n\nPRIVATE_SYMLINK_TARGET\n');
        await fs.symlink(path.join(tempRoot, 'outside.md'), path.join(fixture, 'linked.md'));

        const cli = path.join(appRoot, 'node_modules/@teqfw/cli/bin/teq.mjs');
        server = spawn(process.execPath, [cli, 'web:start', '--dotenv-file', '/dev/null'], {
            cwd: appRoot,
            env,
            stdio: ['ignore', 'pipe', 'pipe'],
        });
        let output = '';
        const append = chunk => { output = `${output}${chunk}`.slice(-8000); };
        server.stdout.setEncoding('utf8').on('data', append);
        server.stderr.setEncoding('utf8').on('data', append);
        const origin = `http://127.0.0.1:${port}`;
        let ready = false;
        for (let attempt = 0; attempt < 80; attempt++) {
            if (server.exitCode !== null) throw new Error(`CMS server exited: ${output}`);
            try {
                const response = await fetch(`${origin}/en/projects.html`);
                if (response.status === 200) { ready = true; break; }
            } catch {}
            await delay(250);
        }
        assert.ok(ready, `CMS server did not become ready: ${output}`);

        for (const locale of locales) {
            const projectsPath = `/${locale}/projects.md`;
            const projectsSource = await fs.readFile(path.join(appRoot, 'tmpl/web', projectsPath), 'utf8');
            const projectsRaw = await fetch(`${origin}${projectsPath}`);
            assert.equal(projectsRaw.status, 200, projectsPath);
            assert.equal(await projectsRaw.text(), projectsSource, projectsPath);
            const projectsResponse = await fetch(`${origin}/${locale}/projects.html`);
            assert.equal(projectsResponse.status, 200, `/${locale}/projects.html`);
            const projectsHtml = await projectsResponse.text();
            assert.ok(projectsHtml.includes(`id="fixture-delta"`), `${locale} added project`);
            assert.ok(!projectsHtml.includes('id="fixture-beta"'), `${locale} removed project`);
            assert.ok(projectsHtml.indexOf('id="fixture-gamma"') < projectsHtml.indexOf('id="fixture-alpha"'), `${locale} project order`);
            assert.ok(projectsHtml.includes('id="teqcms-evidence-title"'), `${locale} derived Journal region`);

            const homePath = `/${locale}/index.md`;
            const homeSource = await fs.readFile(path.join(appRoot, 'tmpl/web', homePath), 'utf8');
            const homeRaw = await fetch(`${origin}/${locale}/index.md`);
            assert.equal(homeRaw.status, 200, homePath);
            assert.equal(await homeRaw.text(), homeSource, homePath);
            const homeResponse = await fetch(`${origin}/${locale}/`);
            assert.equal(homeResponse.status, 200, `/${locale}/`);
            const homeHtml = await homeResponse.text();
            assert.ok(homeHtml.includes(`id="fixture-added"`), `${locale} added Home section`);
            assert.ok(!homeHtml.includes('id="fixture-optional"'), `${locale} removed arbitrary Home section`);
            assert.ok(homeHtml.indexOf('id="fixture-outro"') < homeHtml.indexOf('id="fixture-intro"'), `${locale} Home order`);
            assert.ok(homeHtml.includes('property="og:image"'), `${locale} social preview`);
            assert.ok(homeHtml.includes('class="card home-preview"') && homeHtml.includes('class="blog-item"'), `${locale} dynamic Journal preview`);
        }

        for (const locale of locales) {
            const response = await fetch(`${origin}/${locale}/safety/locale-check.md`);
            assert.equal(response.status, 200, `${locale} source status`);
            assert.equal(await response.text(), `---\ntitle: "Locale check ${locale}"\ndescription: "Locale-specific fixture."\n---\n\n${translations[locale]}\n`);
        }
        for (const route of [
            '/fr/safety/locale-check.md',
            '/es/safety/english-only.md',
            '/en/safety/missing.md',
            '/en/safety/missing.html',
            '/en/safety/invalid.md',
            '/en/safety/invalid.html',
            '/en/safety/linked.md',
            '/en/inc/layout.html',
            '/en/inc/nav.html',
            '/en/404.html',
            '/en/publication.html',
        ]) {
            const response = await fetch(`${origin}${route}`);
            const body = await response.text();
            assert.equal(response.status, 404, `${route} is not publicly available`);
            assert.doesNotMatch(body, /INVALID_SOURCE_TEMPLATE_FALLTHROUGH|PRIVATE_SYMLINK_TARGET/);
            assert.doesNotMatch(body, /rel="canonical"|footer-source-link/);
        }

        const journal = await fetch(`${origin}/en/blog/2026/20261030-01-pde-network-site.html`);
        const journalHtml = await journal.text();
        assert.equal(journal.status, 200);
        assert.match(journalHtml, /id="related-current-work-title"/);
        assert.match(journalHtml, /href="\/en\/projects\.html#pde"/);
        assert.match(journalHtml, /class="discussion-cta"/);

        const library = await fetch(`${origin}/en/library/teqfw/20260810-01-teqfw-agent-skills.html`);
        const libraryHtml = await library.text();
        assert.equal(library.status, 200);
        assert.doesNotMatch(libraryHtml, /id="related-current-work-title"|href="\/en\/projects\.html#pde"/);
        assert.doesNotMatch(libraryHtml, /class="discussion-cta"/);

        const page = await fetch(`${origin}/en/safety/locale-check.md`, {method: 'HEAD'});
        assert.equal(page.status, 200, 'HEAD preserves CMS publication status');
        assert.equal(await page.text(), '', 'HEAD has no response body');
        const missingHead = await fetch(`${origin}/en/safety/missing.md`, {method: 'HEAD'});
        assert.equal(missingHead.status, 404, 'HEAD preserves missing-source status');
        assert.equal(await missingHead.text(), '', '404 HEAD has no response body');

        const staticGet = await fetch(`${origin}/styles/main.css`);
        const staticBody = await staticGet.text();
        assert.equal(staticGet.status, 200, 'public stylesheet is served as a static asset');
        assert.match(staticGet.headers.get('content-type') ?? '', /^text\/css/);
        assert.ok(staticBody.includes('font-family'));
        const staticHead = await fetch(`${origin}/styles/main.css`, {method: 'HEAD'});
        assert.equal(staticHead.status, 200, 'static HEAD response');
        assert.equal(staticHead.headers.get('content-type'), staticGet.headers.get('content-type'));
        assert.equal(await staticHead.text(), '', 'static HEAD has no response body');

        const contentPageStyles = await fetch(`${origin}/styles/content-pages.css`);
        const contentPageStylesBody = await contentPageStyles.text();
        assert.equal(contentPageStyles.status, 200, 'content page styles are delivered as a public asset');
        assert.match(contentPageStyles.headers.get('content-type') ?? '', /^text\/css/);
        assert.match(contentPageStylesBody, /\.home-page h2/);
        assert.match(contentPageStylesBody, /\.projects-page h2/);
    } finally {
        if (server && server.exitCode === null) {
            server.kill('SIGTERM');
            await Promise.race([new Promise(resolve => server.once('exit', resolve)), delay(5000)]);
            if (server.exitCode === null) server.kill('SIGKILL');
        }
        await fs.rm(tempRoot, {recursive: true, force: true});
    }
});
