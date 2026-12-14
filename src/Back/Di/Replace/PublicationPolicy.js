// @ts-check

/**
 * @namespace App_Back_Di_Replace_PublicationPolicy
 * @description Selects TeqCMS site publication and public static-only prefixes.
 */
export default class PublicationPolicy {
    /**
     */
    constructor() {
        const presentations = new Map([
            ['index', 'index.html'],
            ['blog/index', 'blog.html'],
            ['projects', 'projects.html'],
        ]);
        /** @returns {Fl32_Cms_Back_Publication_Policy_Mode} */
        this.getMode = () => 'site';
        /** @returns {Array<string>} */
        this.getStaticPrefixes = () => ['/assets/', '/img/', '/js/', '/medium/', '/styles/'];
        /**
         * @param {object} params
         * @param {string} params.route
         * @returns {string}
         */
        this.getPresentationName = ({route}) => presentations.get(route) || 'publication.html';
    }
}
