# wiredgeese.com

The source of [wiredgeese.com](https://wiredgeese.com), a multilingual SSR website powered by [TeqCMS](https://cms.teqfw.com/).

## Publication

Authored Markdown and Nunjucks templates live under `tmpl/web/`. Agents edit and translate version-controlled English, Spanish and Russian sources under human direction. TeqCMS publishes Markdown in site mode, renders shared presentations and generates discovery resources. Generated output under `web/` is not an authored source.

Journal articles require a real ISO `date`, `title` and `description`; ordinary pages need no date. Optional article metadata supports localized cards, images and relations. Home uses a shared template that renders authored Markdown in source order. Projects and other ordinary publications use the shared publication template, with page CSS where needed. The Journal index has a dedicated presentation for its dynamic archive. Page-specific content is authored in Markdown.

Direct Markdown publications use extensionless canonical HTML URLs; nested indexes use trailing slashes. Existing `.html` and localized raw `.md` addresses remain available. CMS-generated `/sitemap.xml` advertises canonical HTML and available locales; `/llms.txt` lists neutral Markdown identities. Footer MD and Source controls link to the exact localized source when available.

## Requirements and configuration

Install the dependencies with npm. This iteration uses `@flancer32/teq-cms` 0.12.1. The server and publication commands use the configured template engine, locales and trusted public origin, for example:

```env
TEQ_CMS__BASE_URL=https://wiredgeese.com
TEQFW_TMPL__ALLOWED_LOCALES=en,es,ru
TEQFW_TMPL__DEFAULT_LOCALE=en
TEQFW_TMPL__ENGINE=nunjucks
TEQFW_WEB__PORT=3000
TEQFW_WEB__TYPE=http
```

The public origin supplies canonical and alternate links. Do not commit credentials or production environment files.

## Commands

```bash
npm start
npm test
npm run typecheck
npx teq cms:generate
```

Generate discovery with the intended public origin, locales and host policy before packaging. The deployment workflow remains manual and requires human acceptance before production dispatch.

## Rollback

After external audit and a human decision to roll back, an authorized operator can restore the previous deployment on the site host. The manual workflow replaces `prod.old` on every deployment; it is the immediately preceding deployment only after the workflow has completed its directory switch. Confirm that `prod.old` is the intended working version and that the installed service starts from the workflow's `prod` directory before proceeding. The tracked service example specifies a different working directory, so the active unit must be checked on the host. Existing runtime configuration and state stay with their deployment directory; do not print their contents.

From `/home/<user>/inst/wg/site`, stop the service, retain the current deployment under a free name, restore the previous directory, and restart:

```bash
test -d prod && test -d prod.old && test ! -e prod.rollback-current && \
  sudo /bin/systemctl stop site.service && \
  mv prod prod.rollback-current && \
  mv prod.old prod && \
  sudo /bin/systemctl start site.service && \
  sudo /bin/systemctl status site.service
```

Stop if either check fails or a command fails; inspect the directory and service state before continuing. Verify production HTTP, canonical/discovery metadata and representative localized pages after the restart. Preserve `prod.rollback-current` for investigation until the operator decides how to handle it.

## License

Apache-2.0
