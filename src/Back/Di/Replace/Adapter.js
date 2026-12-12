// @ts-check

/**
 * @namespace App_Back_Di_Replace_Adapter
 * @description Enriches CMS render data with project-specific page payloads.
 * @implements Fl32_Cms_Back_Api_Adapter
 */
export default class Adapter {
    /**
     * @param {object} deps
     * @param {typeof import('node:path')} deps.path
     * @param {Fl32_Cms_Back_Di_Replace_Adapter} deps.cmsAdapter
     * @param {Fl32_Cms_Back_Helper_Web} deps.helpWeb
     * @param {App_Back_Web_Metadata} deps.metadata
     * @param {App_Back_Web_Markdown_Publication} deps.publication
     * @param {Fl32_Tmpl_Back_Config} deps.tmplConfig
     * @param {TeqFw_Log_Provider} deps.logger
     * @param {App_Back_Web_Cms_Handler_Blog} deps.blogHandler
     */
    constructor(
        {
            path,
            cmsAdapter,
            helpWeb,
            metadata,
            publication,
            tmplConfig,
            logger,
            blogHandler,
        }
    ) {
        const self = this;
        const log = logger.forSource('App_Back_Di_Replace_Adapter');

        /**
         * @param {any} req
         * @returns {object}
         */
        const resolveRouting = (req) => {
            const encodedPath = req?.url?.split('?')[0] || '';
            let rawPath = encodedPath;
            try {
                rawPath = decodeURIComponent(encodedPath);
            } catch {
                // Keep malformed input inert so the request reaches the localized 404 handler.
            }
            const allowedLocales = tmplConfig.getAvailableLocales();
            const fallbackLocale = tmplConfig.getDefaultLocale();
            return helpWeb.extractRoutingInfo({
                path: rawPath,
                allowedLocales,
                fallbackLocale,
            });
        };

        /**
         * @param {any} req
         * @returns {void}
         */
        const normalizeMalformedUrl = (req) => {
            const rawUrl = req?.url || '';
            const separator = rawUrl.indexOf('?');
            const encodedPath = separator >= 0 ? rawUrl.slice(0, separator) : rawUrl;
            try {
                decodeURIComponent(encodedPath);
            } catch {
                const suffix = separator >= 0 ? rawUrl.slice(separator) : '';
                req.url = `${encodedPath.replaceAll('%', '%25')}${suffix}`;
            }
        };

        /** @param {string} cleanPath @returns {boolean} */
        const isBlogIndexRoute = (cleanPath) => {
            const normalized = (cleanPath || '').replace(/\/+$/, '');
            return normalized === '/blog' || normalized === '/blog.html';
        };

        /** @param {string} cleanPath @returns {boolean} */
        const isHomeRoute = (cleanPath) => {
            const normalized = (cleanPath || '/').replace(/\/+$/, '') || '/';
            return normalized === '/';
        };

        /** @param {string} cleanPath @returns {boolean} */
        const isProjectsRoute = (cleanPath) => {
            const normalized = (cleanPath || '').replace(/\/+$/, '');
            return normalized === '/projects' || normalized === '/projects.html';
        };

        /** @param {string} cleanPath @returns {boolean} */
        const isPublicationRoute = (cleanPath) => {
            const normalized = (cleanPath || '').replace(/\/+$/, '');
            const indexRoutes = new Set([
                '/blog',
                '/blog.html',
                '/blog/index.html',
                '/library',
                '/library.html',
                '/library/index.html',
            ]);
            if (indexRoutes.has(normalized)) return false;
            return normalized.startsWith('/blog/') || normalized.startsWith('/library/');
        };

        /** @param {string} cleanPath @returns {boolean} */
        const isNotFoundRoute = (cleanPath) => {
            const normalized = (cleanPath || '').replace(/\/+$/, '');
            return normalized === '/404' || normalized === '/404.html';
        };

        /** @param {string} cleanPath @returns {boolean} */
        const isContactRoute = (cleanPath) => {
            const normalized = (cleanPath || '').replace(/\/+$/, '');
            return normalized === '/contact' || normalized === '/contact.html';
        };

        /**
         * Maps Contact origins to a small, safe vocabulary. Query values are
         * never rendered directly, so unrecognized input remains generic.
         *
         * @param {any} req
         * @returns {'default'|'product'|'pde'}
         */
        const resolveContactTopic = (req) => {
            const rawUrl = typeof req?.url === 'string' ? req.url : '';
            try {
                const queryStart = rawUrl.indexOf('?');
                if (queryStart < 0) return 'default';
                const rawQuery = rawUrl.slice(queryStart + 1).split('#', 1)[0];
                const topic = new URLSearchParams(rawQuery).get('topic');
                if (topic === 'product' || topic === 'pde') {
                    return topic;
                }
            } catch {
                // Keep malformed query input inert and use the generic handoff.
            }
            return 'default';
        };

        /** @param {string} cleanPath @returns {string} */
        const toCanonicalCleanPath = (cleanPath) => {
            const raw = cleanPath || '/';
            const normalized = raw.startsWith('/') ? raw : `/${raw}`;
            const withoutTrailingSlash = normalized.replace(/\/+$/, '') || '/';
            const directoryIndexes = new Set([
                '/blog',
                '/blog.html',
                '/blog/index.html',
                '/library',
                '/library.html',
                '/library/index.html',
                '/products',
                '/products/index.html',
                '/land/agent-orchestration-poc',
                '/land/agent-orchestration-poc/index.html',
            ]);
            if (withoutTrailingSlash === '/') return '/';
            if (directoryIndexes.has(withoutTrailingSlash)) {
                const indexFree = withoutTrailingSlash
                    .replace(/\/index\.html$/i, '')
                    .replace(/\.html$/i, '');
                return `${indexFree}/`;
            }
            if (/\/index\.html$/i.test(withoutTrailingSlash)) {
                return `${withoutTrailingSlash.replace(/index\.html$/i, '')}`;
            }
            if (path.extname(withoutTrailingSlash)) return withoutTrailingSlash;
            return `${withoutTrailingSlash}.html`;
        };

        /**
         * @param {object} deps
         * @param {any} deps.data
         * @param {any} deps.routeInfo
         * @returns {void}
         */
        const applyLocalizedMetadata = ({data, routeInfo}) => {
            const locale = routeInfo?.locale || tmplConfig.getDefaultLocale();
            const cleanPath = toCanonicalCleanPath(routeInfo?.cleanPath);
            Object.assign(data, metadata.forRoute(locale, cleanPath));
        };

        /**
         * @param {object} deps
         * @param {any} deps.req
         * @returns {Promise<any>}
         */
        self.getRenderData = async function ({req}) {
            normalizeMalformedUrl(req);
            // @LLM-DOC: `resolveRouting` returns `{ locale, cleanPath }` and we rely on `cleanPath`
            const routeInfo = resolveRouting(req);
            const renderData = await cmsAdapter?.getRenderData({req});
            const data = renderData?.data;
            if (!renderData || !data) {
                return renderData;
            }

            const effectiveRouteInfo = resolveRouting(req);
            applyLocalizedMetadata({data, routeInfo: effectiveRouteInfo});
            const name = renderData.target?.name;
            // Only the Markdown handler may serve source files, including on failed locale lookups.
            if (name?.endsWith('.md')) return {};
            if (name?.endsWith('.html')) {
                const sourcePath = `/${data.locale}/${name.slice(0, -5)}.md`;
                const route = publication.parseRoute(sourcePath);
                if (route?.type === 'page') {
                    const page = await publication.load(route);
                    if (!page) return {};
                    data.page = page.blocks;
                    data.pageMeta = page.metadata;
                    if (name === 'index.html' && toCanonicalCleanPath(effectiveRouteInfo?.cleanPath) === '/') {
                        data.homeImage = metadata.homeImage(data.locale);
                        data.homeImageAlt = metadata.homeImageAlt(data.locale);
                    }
                    data.markdownUrl = new URL(sourcePath, data.canonicalUrl).href;
                    data.markdownSourceUrl = `https://github.com/flancer32/site-wg/blob/main/${page.sourcePath}`;
                }
            }
            data.isPublication = isPublicationRoute(effectiveRouteInfo?.cleanPath);
            data.isNotFound = isNotFoundRoute(effectiveRouteInfo?.cleanPath);
            if (isContactRoute(effectiveRouteInfo?.cleanPath)) {
                data.contactTopic = resolveContactTopic(req);
            }
            if (data.isNotFound) {
                data.canonicalUrl = undefined;
                data.alternateUrls = {};
            }

            if (effectiveRouteInfo?.cleanPath && isBlogIndexRoute(effectiveRouteInfo.cleanPath)) {
                const targetLocale = effectiveRouteInfo.locale || tmplConfig.getDefaultLocale();
                /** @type {object[]} */
                let items = [];
                try {
                    items = await blogHandler.collectBlogIndex(targetLocale);
                } catch (error) {
                    if (error?.code !== 'ENOENT') {
                        log.error('Failed to build the blog index.', {err: error});
                    }
                }
                data.blogIndex = {
                    items: blogHandler.selectJournalEntries(items),
                    archive: items,
                };
            }

            if (isHomeRoute(effectiveRouteInfo?.cleanPath)) {
                const targetLocale = effectiveRouteInfo.locale || tmplConfig.getDefaultLocale();
                /** @type {object[]} */
                let items = [];
                try {
                    items = await blogHandler.collectRecentBlogEntries(targetLocale, 3);
                } catch (error) {
                    if (error?.code !== 'ENOENT') {
                        log.error('Failed to build the Home Journal projection.', {err: error});
                    }
                }
                data.recentJournal = {items};
            }

            if (isProjectsRoute(effectiveRouteInfo?.cleanPath)) {
                const targetLocale = effectiveRouteInfo.locale || tmplConfig.getDefaultLocale();
                /** @type {object[]} */
                let items = [];
                try {
                    items = await blogHandler.collectRelatedBlogEntries?.(
                        targetLocale,
                        ['teqcms'],
                        3
                    ) || [];
                } catch (error) {
                    if (error?.code !== 'ENOENT') {
                        log.error('Failed to build the Current Work evidence projection.', {err: error});
                    }
                }
                data.currentWorkEvidence = {items};
            }

            if (data.isPublication && effectiveRouteInfo?.cleanPath?.startsWith('/blog/')) {
                const targetLocale = effectiveRouteInfo.locale || tmplConfig.getDefaultLocale();
                try {
                    const relations = await blogHandler.collectEntryRelations?.(
                        targetLocale,
                        effectiveRouteInfo.cleanPath
                    ) || [];
                    if (relations.length) data.journalRelations = relations;
                } catch (error) {
                    if (error?.code !== 'ENOENT') {
                        log.error('Failed to collect Journal Event relationships.', {err: error});
                    }
                }
            }

            return renderData;
        };

    }
}

export const __deps__ = Object.freeze({
    path: 'node:path',
    cmsAdapter: 'Fl32_Cms_Back_Di_Replace_Adapter$',
    helpWeb: 'Fl32_Cms_Back_Helper_Web$',
    metadata: 'App_Back_Web_Metadata$',
    publication: 'App_Back_Web_Markdown_Publication$',
    tmplConfig: 'Fl32_Tmpl_Back_Config$',
    logger: 'TeqFw_Log_Provider$',
    blogHandler: 'App_Back_Web_Cms_Handler_Blog$',
});
