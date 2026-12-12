// Generate homepage social cards with Chromium and the existing public portrait.
// Requires Chromium and DejaVu Sans. Run from the repository root.
import {execFileSync} from 'node:child_process';
import {readFileSync, mkdtempSync, writeFileSync, rmSync, copyFileSync} from 'node:fs';
import {join, resolve} from 'node:path';

const cards = {
    en: {name: 'Alex Gusev', title: 'How can you put AI<br>to work for you?', offer: 'Websites you update through AI chat<br>and custom web applications.'},
    ru: {name: 'Алекс Гусев', title: 'Как заставить ИИ<br>работать на вас?', offer: 'Сайты с обновлением через чат с ИИ<br>и веб-приложения на заказ.'},
    es: {name: 'Alex Gusev', title: '¿Cómo puedes poner la IA<br>a trabajar para ti?', offer: 'Sitios web que actualizas por chat con IA<br>y aplicaciones web a medida.'},
};
const portrait = readFileSync('web/img/avatar.jpg').toString('base64');
// Keep the source HTML under the project: snap Chromium cannot read arbitrary files in /tmp.
const temp = mkdtempSync(join(process.cwd(), 'wiredgeese-cards-'));
try {
    for (const [locale, card] of Object.entries(cards)) {
        const html = `<!doctype html><html lang="${locale}"><meta charset="utf-8"><style>
*{box-sizing:border-box}html,body{margin:0;width:1200px;height:630px;overflow:hidden}
body{font-family:"DejaVu Sans",sans-serif;color:#132a2d;background:#f2f5f2}
.card{width:1200px;height:630px;padding:62px 64px;display:flex;gap:46px;align-items:center;background:radial-gradient(circle at 8% 0%,rgba(8,118,92,.09),transparent 460px),#f2f5f2}
.text{width:690px;height:506px;display:flex;flex-direction:column;align-items:flex-start}
.brand{color:#08765c;font-size:23px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;margin:4px 0 42px}
h1{font-size:48px;line-height:1.19;letter-spacing:-1.6px;margin:0;font-weight:700}
.offer{font-size:32px;line-height:1.45;margin:25px 0 0;color:#425b5e}
.name{margin-top:auto;color:#132a2d;font-size:32px;font-weight:700}.domain{font-size:27px;color:#53676a;margin-top:8px}
.portrait{width:336px;height:450px;object-fit:cover;object-position:center;border-radius:26px;box-shadow:0 18px 50px rgba(19,42,45,.13)}
</style><div class="card"><div class="text"><div class="brand">Wired Geese</div><h1>${card.title}</h1><p class="offer">${card.offer}</p><div class="name">${card.name}</div><div class="domain">wiredgeese.com</div></div><img class="portrait" src="data:image/jpeg;base64,${portrait}" alt=""></div></html>`;
        const path = join(temp, `${locale}.html`);
        writeFileSync(path, html);
        const output = resolve(`web/img/social/home-${locale}-v1.png`);
        const generated = join(temp, `home-${locale}-v1.png`);
        execFileSync(process.env.CHROME_PATH || 'chromium', ['--headless', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--window-size=1200,630', `--screenshot=${generated}`, `file://${path}`], {stdio: 'ignore'});
        const png = readFileSync(generated);
        const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
        if (!png.subarray(0, 8).equals(signature) || png.readUInt32BE(16) !== 1200 || png.readUInt32BE(20) !== 630) {
            throw new Error(`Chromium did not create a valid 1200 x 630 PNG for ${locale}.`);
        }
        copyFileSync(generated, output);
    }
} finally { rmSync(temp, {recursive: true, force: true}); }
