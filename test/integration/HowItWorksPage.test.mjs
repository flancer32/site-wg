import assert from 'node:assert/strict';
import path from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';
import nunjucks from 'nunjucks';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

function render(locale) {
    return nunjucks.configure(path.join(root, 'tmpl/web', locale), {autoescape: true}).render('how-it-works.html', {
        allowedLocales: ['en', 'ru', 'es'], locale,
    });
}

test('How I work explains agent-directed evolution with human accountability', () => {
    for (const locale of ['en', 'ru', 'es']) {
        const html = render(locale);
        assert.match(html, /ADSM/);
        assert.match(html, /TeqFW/);
        assert.match(html, /contact\.html/);
        assert.match(html, /project|проект|proyecto/iu);
        for (const id of ['responsibility-title', 'agents-title', 'context-title', 'change-title', 'control-title', 'adapt-title', 'evidence-title', 'continuity-title', 'products-title']) {
            assert.ok(html.includes(`id="${id}"`), `${locale}: preserved #${id}`);
        }
        for (const url of ['https://github.com/flancer32/site-wg', 'https://github.com/flancer32/teq-cms', 'https://github.com/flancer32/alarisa']) {
            assert.ok(html.includes(`href="${url}" target="_blank" rel="noopener noreferrer"`), `${locale}: safe source link ${url}`);
        }
        assert.match(html, /wiredgeese\.com/);
        assert.match(html, /public website runtime|публичного сайта|sitio público/iu);
        assert.doesNotMatch(html, /GitHub Flows|Agent Orchestration PoC|€50/u);
    }
});

test('How I work presents the practice loop as evolving rather than universal', () => {
    const loops = {
        en: /build → observe → understand → document → change the approach → build again/,
        ru: /создать → наблюдать → понять → задокументировать → изменить подход → создать снова/,
        es: /construir → observar → comprender → documentar → cambiar el enfoque → construir de nuevo/,
    };
    for (const [locale, expected] of Object.entries(loops)) {
        assert.match(render(locale), expected, `${locale}: practice loop`);
    }
});
