// @ts-check

/**
 * @namespace App_Back_Di_Replace_PublicationEnricher
 * @description Adds host-owned page and Journal data to CMS publication renders.
 */

/** @implements Fl32_Cms_Back_Publication_Enricher */
export default class PublicationEnricher {
    /**
     * @param {object} deps
     * @param {Fl32_Cms_Back_Publication_Routing} deps.routing
     * @param {App_Back_Web_Cms_Handler_Blog} deps.blog
     * @param {App_Back_Web_Metadata} deps.webMetadata
     * @param {Fl32_Tmpl_Back_Config} deps.tmplConfig
     */
    constructor({routing, blog, webMetadata, tmplConfig}) {
        /**
         * @param {Fl32_Cms_Back_Publication_Enricher_Params} params
         * @returns {Promise<Record<string, unknown>>}
         */
        this.enrich = async ({req, publication, data}) => {
            const {locale, route, metadata: publicationMeta, html} = publication;
            const isHome = route === 'index';
            const isProjects = route === 'projects';
            const isJournal = blog.isJournalRoute(route);
            const isLibrary = route.startsWith('library/');
            const isDigestNotice = route === 'products/pde/telegram-digest/index';
            const isPublication = isJournal;
            const markdownUrl = routing.getMarkdownUrl({route, locale: locale || undefined});
            const sourcePath = `${locale ? `${locale}/` : ''}${route}.md`;
            /** @type {Record<string, unknown>} */
            const result = {
                markdownUrl: new URL(markdownUrl, data.canonicalUrl).href,
                markdownSourceUrl: `https://github.com/flancer32/site-wg/blob/main/tmpl/web/${sourcePath}`,
                isPublication,
                isLibrary,
                isDigestNotice,
                isProjects,
                article: {
                    title: publicationMeta.title,
                    description: publicationMeta.description,
                    date: publicationMeta.date || '',
                    display_date: publicationMeta.display_date,
                    dateLabel: locale === 'ru' ? 'Дата публикации' : locale === 'es' ? 'Fecha de publicación' : 'Publication date',
                    html,
                },
                ...(isJournal ? {
                    journalRelations: blog.validateJournalPublication({route, metadata: publicationMeta}).relations,
                } : {}),
            };

            if (route === 'blog/index') {
                const archive = await blog.collectBlogIndex(locale);
                result.blogIndex = {items: blog.selectJournalEntries(archive), archive};
            }

            if (isHome) {
                const previewLocale = locale || tmplConfig.getDefaultLocale();
                result.homeImage = webMetadata.homeImage(previewLocale);
                result.homeImageAlt = webMetadata.homeImageAlt(previewLocale);
                result.recentJournal = {items: await blog.collectRecentBlogEntries(locale || tmplConfig.getDefaultLocale(), 3)};
            }

            if (isProjects) {
                result.currentWorkEvidence = {
                    items: await blog.collectRelatedBlogEntries(locale, ['teqcms'], 3),
                };
            }

            if (route === 'contact') {
                let topic = 'default';
                const rawUrl = typeof req?.url === 'string' ? req.url : '';
                const queryStart = rawUrl.indexOf('?');
                if (queryStart >= 0) {
                    const value = new URLSearchParams(rawUrl.slice(queryStart + 1).split('#', 1)[0]).get('topic');
                    if (value === 'product' || value === 'pde') topic = value;
                }
                result.contactTopic = topic;
            }

            return result;
        };
    }
}

export const __deps__ = Object.freeze({
    routing: 'Fl32_Cms_Back_Publication_Routing$',
    blog: 'App_Back_Web_Cms_Handler_Blog$',
    webMetadata: 'App_Back_Web_Metadata$',
    tmplConfig: 'Fl32_Tmpl_Back_Config$',
});
