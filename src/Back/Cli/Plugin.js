// @ts-check

/**
 * @namespace App_Back_Cli_Plugin
 * @description Registers project route continuity before standard CMS handlers.
 */

export default class Plugin {
    /**
     * @param {object} deps
     * @param {TeqFw_Web_Back_PipelineEngine} deps.pipeline
     * @param {App_Back_Web_Cms_Handler_Redirect} deps.handRedirect
     */
    constructor({pipeline, handRedirect}) {
        /** @returns {Promise<void>} */
        this.onStartup = async function () {
            pipeline.addHandler(handRedirect);
        };

        /** @returns {Promise<void>} */
        this.onShutdown = async function () {};
    }
}

export const __deps__ = Object.freeze({
    pipeline: 'TeqFw_Web_Back_PipelineEngine$',
    handRedirect: 'App_Back_Web_Cms_Handler_Redirect$',
});
