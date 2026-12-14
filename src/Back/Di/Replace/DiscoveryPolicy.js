// @ts-check

/**
 * @namespace App_Back_Di_Replace_DiscoveryPolicy
 * @description Declares public HTML-only pages for CMS discovery.
 */
export default class DiscoveryPolicy {
    /**
     * @param {object} deps
     * @param {App_Back_Web_StandaloneHtml} deps.standaloneHtml
     */
    constructor({standaloneHtml}) {
        /** @returns {Promise<Array<Fl32_Cms_Back_Discovery_HtmlResource>>} */
        this.getHtmlResources = async () => standaloneHtml.listDiscoveryResources();
        /** @returns {Promise<string>} */
        this.getLlmsDescription = async () => 'Wired Geese';
    }
}

export const __deps__ = Object.freeze({standaloneHtml: 'App_Back_Web_StandaloneHtml$'});
