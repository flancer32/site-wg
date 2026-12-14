// @ts-check

/**
 * @namespace App_Back_Web_Metadata
 * @description Owns public canonical and locale-alternate URL construction.
 */
export default class Metadata {
    /**
     * @param {object} deps
     * @param {Fl32_Cms_Back_Config} deps.config
     * @param {Fl32_Tmpl_Back_Config} deps.tmplConfig
     */
    constructor({config, tmplConfig}) {
        const fallback = 'https://wiredgeese.com';
        const configured = config.getBaseUrl?.() || fallback;
        let origin = fallback;
        try {
            const parsed = new URL(configured);
            if (parsed.protocol === 'http:' || parsed.protocol === 'https:') origin = parsed.origin;
        } catch {
            // Keep the stable public origin for invalid configuration.
        }

        /**
         * @param {string} locale
         * @param {string} cleanPath Canonical locale-independent route, beginning with `/`.
         * @returns {{canonicalUrl: string, alternateUrls: Record<string, string>}}
         */
        this.forRoute = (locale, cleanPath) => {
            const localize = (targetLocale) => `${origin}/${targetLocale}${cleanPath === '/' ? '/' : cleanPath}`;
            return {
                canonicalUrl: localize(locale),
                alternateUrls: Object.fromEntries(tmplConfig.getAvailableLocales().map((targetLocale) =>
                    [targetLocale, localize(targetLocale)])),
            };
        };

        const homeImageAlt = {
            en: 'Alex Gusev: websites you can update through an AI chat and custom web applications',
            ru: 'Алекс Гусев: сайты, которые можно менять через чат с ИИ, и веб-приложения на заказ',
            es: 'Alex Gusev: sitios web que puedes actualizar por chat con IA y aplicaciones web a medida',
        };

        /** @param {string} locale @returns {string} */
        this.homeImage = (locale) => `${origin}/img/social/home-${locale}-v1.png`;

        /** @param {string} locale @returns {string} */
        this.homeImageAlt = (locale) => homeImageAlt[locale];
    }
}

export const __deps__ = Object.freeze({
    config: 'Fl32_Cms_Back_Config$',
    tmplConfig: 'Fl32_Tmpl_Back_Config$',
});
