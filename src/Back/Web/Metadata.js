// @ts-check

/**
 * @namespace App_Back_Web_Metadata
 * @description Supplies localized Home social images.
 */
export default class Metadata {
    /**
     * @param {object} deps
     * @param {Fl32_Cms_Back_Config} deps.config
     */
    constructor({config}) {
        const fallback = 'https://wiredgeese.com';
        const configured = config.getBaseUrl?.() || fallback;
        let origin = fallback;
        try {
            const parsed = new URL(configured);
            if (parsed.protocol === 'http:' || parsed.protocol === 'https:') origin = parsed.origin;
        } catch {
            // Keep the stable public origin for invalid configuration.
        }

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
});
