import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

test('About explains identity, motivation, and professional path in each locale', async () => {
    const identity = {
        en: /independent practical researcher and software maker/i,
        ru: /практический исследователь и создатель программного обеспечения/iu,
        es: /investigador práctico independiente y creador de software/iu,
    };
    for (const [locale, expected] of Object.entries(identity)) {
        const source = await fs.readFile(path.join(root, 'tmpl/web', locale, 'about.html'), 'utf8');
        assert.match(source, expected, `${locale}: identity`);
        assert.match(source, /late 1990s|1990-х|finales de los años noventa/iu, `${locale}: professional path`);
        assert.match(source, /Journal|Журнал|Bitácora/);
        assert.doesNotMatch(source, /Vue|Quasar|Knex|HTML\/XML|CSS, JSON/u, `${locale}: no generic skill inventory`);
    }
});
