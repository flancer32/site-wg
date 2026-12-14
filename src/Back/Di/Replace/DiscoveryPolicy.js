// @ts-check

/**
 * @namespace App_Back_Di_Replace_DiscoveryPolicy
 * @description Supplies the site description for CMS discovery.
 */
export default class DiscoveryPolicy {
    constructor() {
        /** @returns {Promise<Array<Fl32_Cms_Back_Discovery_HtmlResource>>} */
        this.getHtmlResources = async () => [];
        /** @returns {Promise<string>} */
        this.getLlmsDescription = async () => 'Wired Geese';
    }
}
