// @ts-check

/**
 * @namespace App_Back_Web_StandaloneHtml
 * @description Declares the small set of localized HTML-only public pages.
 */

const PAGES = Object.freeze([
    {template: 'blog.html', path: '/blog/'},
    {template: 'books/browser-as-operating-system.html', path: '/books/browser-as-operating-system.html'},
    {template: 'library/index.html', path: '/library/'},
    {template: 'products/index.html', path: '/products/'},
    {template: 'projects/alarisa.html', path: '/projects/alarisa.html'},
    {template: 'projects/archive.html', path: '/projects/archive.html'},
    {template: 'projects/cases/20230123-01-browser-oauth2.html', path: '/projects/cases/20230123-01-browser-oauth2.html'},
    {template: 'projects/cases/20230310-01-deepgram-pwa.html', path: '/projects/cases/20230310-01-deepgram-pwa.html'},
    {template: 'projects/cases/20230519-01-publickeycredential.html', path: '/projects/cases/20230519-01-publickeycredential.html'},
    {template: 'projects/custom-gpt/solo-teqfw-guide-dto.html', path: '/projects/custom-gpt/solo-teqfw-guide-dto.html'},
    {template: 'projects/custom-gpt/solo-teqfw-guide-enum.html', path: '/projects/custom-gpt/solo-teqfw-guide-enum.html'},
    {template: 'projects/portfolio.html', path: '/projects/portfolio.html'},
    {template: 'projects/remote-console/20220318-01-log-monitoring.html', path: '/projects/remote-console/20220318-01-log-monitoring.html'},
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
