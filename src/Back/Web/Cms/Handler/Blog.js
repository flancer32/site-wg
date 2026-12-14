// @ts-check

/**
 * @namespace App_Back_Web_Cms_Handler_Blog
 * @description Projects Journal cards from validated TeqCMS catalog entries.
 */

const JOURNAL_ROUTE_PATTERN = /^blog\/(\d{4})\/([A-Za-z0-9_-]+)$/;
const RELATION_IDS = new Set(['pde', 'teqcms']);

// Keep routine updates in the full chronology without promoting them as recent evidence.
const ARCHIVED_ENTRIES = new Set([
    '20261022-01-teqcms-0-10-1-release',
    '20260910-01-current-work-evidence',
    '20260601-01-adsm-doc-web-browser-in-codex-stats',
    '20260410-01-github-flows-app',
    '20260330-01-agent-skill-teqfw-esm-validator-4-version',
    '20260220-01-teqfw-guide-jsdoc-onboarding',
    '20260218-01-teqfw-guide-enum-onboarding',
    '20260217-02-teqfw-dto-guide',
    '20250315-01-teqfw-philosophy-update',
    '20250212-01-doc-principles-updated',
]);

/** @param {string} value @returns {boolean} */
const validIsoDate = value => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const date = new Date(`${value}T00:00:00.000Z`);
    return Number.isFinite(date.valueOf()) && date.toISOString().slice(0, 10) === value;
};

/** @param {{date: string, slug: string}} a @param {{date: string, slug: string}} b @returns {number} */
const compareEntries = (a, b) => b.date.localeCompare(a.date) ||
    b.slug.localeCompare(a.slug, undefined, {numeric: true, sensitivity: 'base'});

/** @param {string} value @returns {string} */
const escapeHtml = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;');

export default class Blog {
    /**
     * @param {object} deps
     * @param {Fl32_Cms_Back_Publication_Catalog} deps.catalog
     * @param {Fl32_Cms_Back_Publication_Routing} deps.routing
     */
    constructor({catalog, routing}) {
        /** @param {string} route @returns {boolean} */
        this.isJournalRoute = route => JOURNAL_ROUTE_PATTERN.test(route);

        /**
         * @param {object} params
         * @param {string} params.route
         * @param {Fl32_Cms_Back_Publication_Metadata} params.metadata
         * @returns {{year: string, slug: string, date: string, relations: string[]}}
         */
        this.validateJournalPublication = ({route, metadata}) => {
            if (!this.isJournalRoute(route)) throw new Error(`Invalid Journal route: ${route}`);
            const match = JOURNAL_ROUTE_PATTERN.exec(route);
            if (!match) throw new Error(`Invalid Journal route: ${route}`);
            const [, year, slug] = match;
            if (typeof metadata.date !== 'string' || !validIsoDate(metadata.date)) {
                throw new Error(`Journal entry ${route} requires a valid ISO date.`);
            }
            const rawRelations = metadata.relations ?? [];
            if (!Array.isArray(rawRelations) || rawRelations.some(id =>
                typeof id !== 'string' || !RELATION_IDS.has(id))) {
                throw new Error(`Journal entry ${route} has invalid relation identifiers.`);
            }
            return {year, slug, date: metadata.date, relations: rawRelations};
        };

        /**
         * Reads validated CMS publications and projects dated Journal records.
         * @param {string} locale
         * @returns {Promise<object[]>}
         */
        this.collectBlogIndex = async locale => {
            const publications = await catalog.listHtml({locale});
            const items = [];
            for (const publication of publications) {
                if (!this.isJournalRoute(publication.route)) continue;
                const {metadata} = publication;
                const {year, slug, date, relations} = this.validateJournalPublication({route: publication.route, metadata});
                const summary = typeof metadata.summary === 'string' ? metadata.summary : metadata.description;
                const displayDate = typeof metadata.display_date === 'string'
                    ? metadata.display_date : metadata.date;
                const sourceImage = typeof metadata.image === 'string' ? metadata.image.trim() : '';
                const image = sourceImage && !/^(null|undefined)$/i.test(sourceImage)
                    ? sourceImage : '/img/avatar.jpg';
                const imageAlt = typeof metadata.image_alt === 'string' ? metadata.image_alt : '';
                const url = routing.getUrl({locale, route: publication.route});
                items.push({
                    slug,
                    url,
                    date,
                    relations,
                    html: `<li class="blog-item"><a class="card-link" href="${escapeHtml(url)}" aria-label="${escapeHtml(metadata.title)}"></a><img loading="lazy" decoding="async" src="${escapeHtml(image)}" alt="${escapeHtml(imageAlt)}"><div><h2>${escapeHtml(metadata.title)}</h2><p>${escapeHtml(summary)}</p><time datetime="${metadata.date}">${escapeHtml(displayDate)}</time></div></li>`,
                    year,
                });
            }
            return items.sort(compareEntries);
        };

        /**
         * @param {object[]} items
         * @param {Date} [now]
         * @returns {object[]}
         */
        this.selectJournalEntries = function (items, now = new Date()) {
            const cutoff = new Date(now);
            cutoff.setUTCFullYear(cutoff.getUTCFullYear() - 1);
            const cutoffDate = cutoff.toISOString().slice(0, 10);
            return items.filter(item => item.date >= cutoffDate && !ARCHIVED_ENTRIES.has(item.slug));
        };

        /**
         * @param {string} locale
         * @param {number} [limit]
         * @param {Date} [now]
         * @returns {Promise<object[]>}
         */
        this.collectRecentBlogEntries = async (locale, limit = 3, now = new Date()) => {
            const items = await this.collectBlogIndex(locale);
            return this.selectJournalEntries(items, now).slice(0, Math.max(0, limit));
        };

        /**
         * @param {string} locale
         * @param {string|string[]} relationId
         * @param {number} [limit]
         * @returns {Promise<object[]>}
         */
        this.collectRelatedBlogEntries = async (locale, relationId, limit = 3) => {
            const relationIds = Array.isArray(relationId) ? relationId : [relationId];
            if (!relationIds.length || relationIds.some(id => !RELATION_IDS.has(id))) return [];
            const items = await this.collectBlogIndex(locale);
            return items.filter(item => item.relations.some(relation => relationIds.includes(relation)))
                .slice(0, Math.max(0, limit));
        };
    }
}

export const __deps__ = Object.freeze({
    catalog: 'Fl32_Cms_Back_Publication_Catalog$',
    routing: 'Fl32_Cms_Back_Publication_Routing$',
});
