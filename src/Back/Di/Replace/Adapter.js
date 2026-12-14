// @ts-check

/**
 * @namespace App_Back_Di_Replace_Adapter
 * @description Denies ordinary template delivery; CMS publishes Markdown projections.
 * @implements Fl32_Cms_Back_Api_Adapter
 */
export default class Adapter {
    constructor() {
        /**
         * @param {object} deps
         * @param {any} deps.req
         * @returns {Promise<Fl32_Cms_Back_Api_Adapter_RenderData>}
         */
        this.getRenderData = async ({req}) => {
            return {};
        };
    }
}
