// @ts-check

/**
 * @namespace App_Back_Di_Replace_Adapter
 * @description Restricts ordinary template delivery to declared public HTML pages.
 * @implements Fl32_Cms_Back_Api_Adapter
 */
export default class Adapter {
    /**
     * @param {object} deps
     * @param {Fl32_Cms_Back_Di_Replace_Adapter} deps.cmsAdapter
     * @param {App_Back_Web_StandaloneHtml} deps.standaloneHtml
     * @param {App_Back_Web_Metadata} deps.metadata
     * @param {App_Back_Web_Cms_Handler_Blog} deps.blog
     */
    constructor({cmsAdapter, standaloneHtml, metadata, blog}) {
        /**
         * @param {object} deps
         * @param {any} deps.req
         * @returns {Promise<Fl32_Cms_Back_Api_Adapter_RenderData>}
         */
        this.getRenderData = async ({req}) => {
            const result = await cmsAdapter.getRenderData({req});
            const {target, data} = result ?? {};
            if (!target || !data || typeof target.name !== 'string' || typeof data.locale !== 'string') {
                return {};
            }
            const page = standaloneHtml.findPage({locale: data.locale, template: target.name});
            if (!page) return {};

            const {canonicalUrl, alternateUrls} = metadata.forRoute(page.locale, page.path);
            const enriched = {...data, canonicalUrl, alternateUrls, isPublication: false};
            if (page.template === 'blog.html') {
                const archive = await blog.collectBlogIndex(page.locale);
                enriched.blogIndex = {items: blog.selectJournalEntries(archive), archive};
            }
            return {...result, data: enriched};
        };
    }
}

export const __deps__ = Object.freeze({
    cmsAdapter: 'Fl32_Cms_Back_Di_Replace_Adapter$',
    standaloneHtml: 'App_Back_Web_StandaloneHtml$',
    metadata: 'App_Back_Web_Metadata$',
    blog: 'App_Back_Web_Cms_Handler_Blog$',
});
