// @ts-check

/**
 * @namespace App_Back_Di_Replace_PublicationEnricher
 * @description Adds host-owned page and Journal data to CMS publication renders.
 */

const PAGE_BLOCK_KEYS = Object.freeze({
    index: ['intro', 'system', 'maker', 'proof', 'paths', 'research', 'discover'],
    'work-with-me': ['intro', 'fit', 'terms', 'demo', 'custom', 'boundary', 'pde', 'question'],
    contact: ['intro', 'details', 'next'],
    projects: ['intro', 'systems', 'teqcms', 'pde', 'desks', 'telegram', 'files', 'adsm', 'mindstream', 'teqfw', 'alarisa', 'selected', 'next'],
    'how-it-works': ['intro', 'responsibility', 'agents', 'context', 'change', 'control', 'systems', 'adapt', 'evidence', 'continuity', 'products'],
    about: ['intro', 'bio', 'motivation', 'business'],
    research: ['intro', 'understanding', 'action', 'engineering', 'economics', 'continue'],
});

/** @param {string} route @param {string} locale @param {Record<string, Fl32_Cms_Back_Publication_Block>} page @returns {void} */
const validatePageBlocks = (route, locale, page) => {
    const expected = PAGE_BLOCK_KEYS[route];
    const actualKeys = Object.keys(page).sort();
    if (!expected || JSON.stringify(actualKeys) !== JSON.stringify([...expected].sort())) {
        throw new Error(`Composed page ${locale}/${route} has unexpected block keys.`);
    }
};

/** @implements Fl32_Cms_Back_Publication_Enricher */
export default class PublicationEnricher {
    /**
     * @param {object} deps
     * @param {Fl32_Cms_Back_Publication_Blocks} deps.blocks
     * @param {Fl32_Cms_Back_Publication_Routing} deps.routing
     * @param {App_Back_Web_Cms_Handler_Blog} deps.blog
     * @param {App_Back_Web_Metadata} deps.webMetadata
     * @param {Fl32_Tmpl_Back_Config} deps.tmplConfig
     */
    constructor({blocks, routing, blog, webMetadata, tmplConfig}) {
        /**
         * @param {Fl32_Cms_Back_Publication_Enricher_Params} params
         * @returns {Promise<Record<string, unknown>>}
         */
        this.enrich = async ({req, publication, data}) => {
            const {locale, route, metadata: publicationMeta, markdown, html} = publication;
            const pageRoute = new Set([
                'index', 'work-with-me', 'contact', 'projects', 'how-it-works', 'about', 'research',
            ]).has(route);
            const page = pageRoute ? blocks.project({markdown}) : undefined;
            if (pageRoute) validatePageBlocks(route, locale, page);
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
                ...(pageRoute ? {
                    page,
                    pageMeta: publicationMeta,
                } : {}),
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

            if (route === 'index') {
                const previewLocale = locale || tmplConfig.getDefaultLocale();
                result.homeImage = webMetadata.homeImage(previewLocale);
                result.homeImageAlt = webMetadata.homeImageAlt(previewLocale);
                result.recentJournal = {items: await blog.collectRecentBlogEntries(locale || tmplConfig.getDefaultLocale(), 3)};
            }

            if (route === 'projects') {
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
    blocks: 'Fl32_Cms_Back_Publication_Blocks$',
    routing: 'Fl32_Cms_Back_Publication_Routing$',
    blog: 'App_Back_Web_Cms_Handler_Blog$',
    webMetadata: 'App_Back_Web_Metadata$',
    tmplConfig: 'Fl32_Tmpl_Back_Config$',
});
