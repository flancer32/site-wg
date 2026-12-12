import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';

import nunjucks from 'nunjucks';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const locales = ['en', 'ru', 'es'];

function render(locale, template) {
    return nunjucks.configure(path.join(root, 'tmpl/web', locale), {autoescape: true}).render(template, {
        allowedLocales: locales,
        locale,
        recentJournal: {items: [{html: '<li class="blog-item">Recent journal item</li>'}]},
        currentWorkEvidence: {items: [{html: '<li class="blog-item">TeqCMS evidence item</li>'}]},
    });
}

function structure(html) {
    return {
        sections: [...html.matchAll(/<section class="([^"]+)" aria-labelledby="([^"]+)"/g)]
            .map(([, className, labelledBy]) => ({className, labelledBy})),
        headings: [...html.matchAll(/<h([1-6])(?: id="([^"]+)")?>/g)]
            .map(([, level, id]) => ({level, id: id ?? null})),
        destinations: [...html.matchAll(/href="\/(?:en|ru|es)(\/[^"]*)"/g)]
            .map(([, destination]) => destination),
    };
}

test('Home presents human capabilities, four research directions, cooperation, Journal, and discovery', () => {
    const canonical = structure(render('en', 'index.html'));
    assert.equal(canonical.headings.filter(({level}) => level === '1').length, 1);
    assert.match(render('en', 'index.html'), /independent researcher/i);
    assert.match(render('en', 'index.html'), /TeqCMS/);
    assert.match(render('en', 'index.html'), /control.{0,30}digital representation/is);
    assert.match(render('en', 'index.html'), /ADSM/);
    assert.match(render('en', 'index.html'), /recent notes/i);
    assert.match(render('en', 'index.html'), /AI-managed websites are my current concrete offer/i);

    for (const locale of locales) {
        const html = render(locale, 'index.html');
        for (const target of ['system-title', 'paths-title']) {
            assert.match(html, new RegExp(`<section class="home-section" aria-labelledby="${target}">`), `${locale}: section references #${target}`);
            assert.match(html, new RegExp(`<h2 id="${target}">`), `${locale}: #${target} resolves to its heading`);
        }
    }

    for (const locale of ['ru', 'es']) {
        const localized = render(locale, 'index.html');
        assert.deepEqual(structure(localized), canonical, `${locale}: Home preserves English structure and destination intent`);
    }
});

test('Research has four linked overlapping questions in every locale', () => {
    for (const locale of locales) {
        const html = render(locale, 'research.html');
        assert.equal((html.match(/<section class="home-section"/g) ?? []).length, 4, `${locale}: four research questions`);
        assert.match(html, new RegExp(`/${locale}/projects\\.html#pde`));
        assert.match(html, new RegExp(`/${locale}/projects\\.html#teqcms`));
        assert.match(html, new RegExp(`/${locale}/blog/`));
        assert.match(html, new RegExp(`/${locale}/work-with-me\\.html`));
    }
});

test('Projects keep valuable status fragments and distinguish PDE intent from observed behavior', () => {
    for (const locale of locales) {
        const html = render(locale, 'projects.html');
        for (const anchor of ['pde', 'telegram-desk', 'shared-files-desk', 'teqcms', 'adsm', 'mindstream', 'teqfw', 'teqcms-evidence-title', 'selected-title', 'next-title']) {
            assert.ok(html.includes(`id="${anchor}"`), `${locale}: preserved or added #${anchor}`);
        }
        assert.match(html, /telegram-desk-browser\.html/);
        assert.match(html, /portfolio\.html/);
        assert.match(html, /archive\.html/);
    }

    const english = render('en', 'projects.html');
    assert.match(english, /who may act on their behalf/i);
    assert.match(english, /revocation does not undo effects/i);
    assert.match(english, /other state-changing operations had not been tested/i);
    assert.doesNotMatch(english, /early deployment for your own account|v3 planned/i);
});

test('Work with Me separates the current website offer, Personal Software hypothesis, and PDE path', () => {
    const english = render('en', 'work-with-me.html');
    assert.match(english, /first website/i);
    assert.match(english, /https:\/\/nf\.cms\.teqfw\.com\/get-started/);
    assert.match(english, /Personal Software.{0,60}broader working hypothesis/i);
    assert.match(english, /subject to readiness and individually agreed terms/i);
    assert.match(english, /currently by invitation/i);
    assert.match(english, /who acts on their behalf.{0,100}resources and actions are available/i);
    assert.match(english, /can revoke authority only within their scope/i);
    assert.match(english, /rights and continuation/i);
    assert.match(english, /access and safety/i);
    assert.match(english, /price and support/i);
    assert.doesNotMatch(english, /guaranteed results|fixed package price|ChatGPT \+ Telegram/i);
    assert.doesNotMatch(english, /topic=website/);

    for (const locale of ['ru', 'es']) {
        const html = render(locale, 'work-with-me.html');
        assert.match(html, new RegExp(`/${locale}/contact\\.html`));
        assert.match(html, new RegExp(`/${locale}/projects\\.html#teqcms`));
        assert.match(html, new RegExp(`/${locale}/contact\\.html\\?topic=product`));
        assert.match(html, new RegExp(`/${locale}/contact\\.html\\?topic=pde`));
        assert.equal((html.match(/<article class="fit-card"/g) ?? []).length, 4, `${locale}: agreement boundaries`);
    }
});

test('primary destinations retain equivalent section and heading structure across locales', () => {
    for (const page of ['index.html', 'research.html', 'projects.html', 'work-with-me.html', 'about.html', 'how-it-works.html', 'contact.html']) {
        const canonical = structure(render('en', page));
        for (const locale of ['ru', 'es']) {
            assert.deepEqual(structure(render(locale, page)), canonical, `${locale}/${page}: structure and internal destinations match English`);
        }
    }
});

test('meaningful legacy fragments still target visible content in every locale', () => {
    const fragmentTargets = {
        'index.html': ['home-title', 'system-title', 'proof-title', 'paths-title', 'start-title', 'maker-title'],
        'projects.html': ['pde', 'telegram-desk', 'shared-files-desk', 'teqcms', 'selected-title', 'teqcms-evidence-title', 'next-title'],
        'work-with-me.html': ['fit-title', 'boundary-title', 'start-model-title', 'not-fit-title', 'question-title'],
        'how-it-works.html': ['responsibility-title', 'agents-title', 'context-title', 'change-title', 'control-title', 'adapt-title', 'evidence-title', 'continuity-title', 'products-title'],
        'contact.html': ['direct-contact-title', 'details-title', 'next-steps-title'],
    };
    for (const locale of locales) {
        for (const [page, ids] of Object.entries(fragmentTargets)) {
            const html = render(locale, page);
            for (const id of ids) assert.ok(html.includes(`id="${id}"`), `${locale}/${page}#${id}`);
        }
    }
});

test('shared shell exposes all public destinations and offer/contact access', () => {
    for (const locale of locales) {
        const nav = render(locale, 'inc/nav.html');
        const footer = render(locale, 'inc/footer.html');
        for (const page of ['research.html', 'projects.html', 'blog/', 'work-with-me.html', 'about.html', 'contact.html']) {
            assert.ok(nav.includes(`/${locale}/${page}`) || footer.includes(`/${locale}/${page}`), `${locale}: ${page} is discoverable`);
        }
        assert.match(nav, /locale-switcher/);
        assert.match(footer, new RegExp(`/${locale}/library/`));
        assert.match(footer, new RegExp(`/${locale}/projects/archive\\.html`));
    }
});

test('default shared metadata describes the current practical-research identity', () => {
    const expectations = {
        en: /practical research/i,
        ru: /практические исследования/iu,
        es: /investigación práctica/iu,
    };
    for (const [locale, expected] of Object.entries(expectations)) {
        const html = render(locale, 'inc/layout.html');
        assert.match(html, expected, `${locale}: default metadata names practical research`);
        assert.match(html, /name="description"/);
    }
});

test('retired commercial routes remain redirects rather than authored offers', async () => {
    for (const locale of locales) {
        for (const page of ['products/chatgpt-telegram.html', 'land/agent-orchestration-poc/index.html', 'contacts.html']) {
            await assert.rejects(fs.access(path.join(root, 'tmpl/web', locale, page)));
        }
    }
    const redirects = JSON.parse(await fs.readFile(path.join(root, 'etc/redirect-map.json'), 'utf8'));
    assert.equal(redirects['/products/chatgpt-telegram.html'], '/projects.html');
    assert.equal(redirects['/land/agent-orchestration-poc/'], '/work-with-me.html');
    assert.equal(redirects['/contacts.html'], '/contact.html');
});
