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
        assert.match(html, /public site.{0,40}does not run agents|агенты не выполняются внутри публичного сайта|sitio público no ejecuta agentes/iu);
        assert.doesNotMatch(html, /GitHub Flows|Agent Orchestration PoC|€50/u);
    }
});

test('How I work presents the practice loop as evolving rather than universal', () => {
    const loops = {
        en: /build.{0,80}observe.{0,80}record what I learn.{0,80}adjust/is,
        ru: /создаю систему.{0,80}наблюдаю.{0,100}записываю выводы.{0,80}меняю систему/is,
        es: /construyo.{0,80}observo.{0,100}anoto lo que aprendo.{0,80}cambio el sistema/is,
    };
    for (const [locale, expected] of Object.entries(loops)) {
        assert.match(render(locale), expected, `${locale}: practice loop`);
    }
});
