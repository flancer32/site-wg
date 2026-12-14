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
            ['work-with-me', 'work-with-me.html'],
            ['contact', 'contact.html'],
            ['projects', 'projects.html'],
            ['how-it-works', 'how-it-works.html'],
            ['about', 'about.html'],
            ['research', 'research.html'],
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
