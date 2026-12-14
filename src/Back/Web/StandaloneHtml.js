// @ts-check

/**
 * @namespace App_Back_Web_StandaloneHtml
 * @description Declares the small set of localized HTML-only public pages.
 */

const PAGES = Object.freeze([
]);

export default class StandaloneHtml {
    /**
     * @param {object} deps
     * @param {Fl32_Tmpl_Back_Config} deps.tmplConfig
     */
    constructor({tmplConfig}) {
        /** @returns {Array<{template: string, path: string, locale: string}>} */
        this.listPages = () => PAGES.flatMap(({template, path}) =>
            tmplConfig.getAvailableLocales().map(locale => ({template, path, locale})));

        /** @returns {Array<Fl32_Cms_Back_Discovery_HtmlResource>} */
        this.listDiscoveryResources = () => PAGES.flatMap(({path}) => {
            const alternates = Object.fromEntries(tmplConfig.getAvailableLocales().map(locale =>
                [locale, `/${locale}${path}`]));
            return tmplConfig.getAvailableLocales().map(locale => ({
                url: alternates[locale],
                locale,
                alternates,
                ...(alternates.en ? {xDefault: alternates.en} : {}),
            }));
        });

        /**
         * @param {object} params
         * @param {string} params.locale
         * @param {string} params.template
         * @returns {{template: string, path: string, locale: string}|undefined}
         */
        this.findPage = ({locale, template}) => this.listPages().find(page =>
            page.locale === locale && page.template === template);
    }
}

export const __deps__ = Object.freeze({tmplConfig: 'Fl32_Tmpl_Back_Config$'});
