---
title: "Projects and experiments | Alex Gusev"
description: "Try a site I changed through ChatGPT, see my experiments with Telegram permissions and inspect the software I build with AI agents."
---

# What I build with AI

You can try the website example in your browser. For the experiments that need access to personal accounts, I’ve written up what happened when I tried them on my own.

## <a id="systems-title"></a>Working software and experiments

### <a id="teqcms"></a>TeqCMS · The CMS I use for sites and applications

I designed my CMS so an agent can work directly with Markdown files. Compare [this page’s text](/en/projects.md) with what you see in the browser.

I use TeqCMS on [Wired Geese](https://wiredgeese.com/), [teqfw.com](https://teqfw.com/), [pde.network](https://pde.network/), [cms.teqfw.com](https://cms.teqfw.com/) and [Mindstream](https://mindstream.app.wiredgeese.com/). It also serves the web interfaces of PDE Offices and Desks.

On a separate [demo site](https://nf.cms.teqfw.com/), I asked ChatGPT for a new section. Once I approved it, the agent changed the GitHub repository and Northflank published the result. I checked it as the site owner.

[See the change after the AI Lounge discussion](https://nf.cms.teqfw.com/in-practice/ai-lounge) · [Read my 12 December account](/en/blog/2026/20261212-01-ai-managed-website-northflank.html) · [Inspect the source](https://github.com/flancer64/site-cms-promo-nf)

[Get a first website you can update by chat](/en/work-with-me.html)

### <a id="pde"></a>PDE · Who can act on my behalf?

I’m experimenting with a way for people to control who can act on their behalf, which resources an agent can reach and what it can do. Each owner can withdraw permissions within their control. Revocation does not undo effects or necessarily stop requests already sent.

I used PDE v1 for Telegram and Porkbun. In my v3 Telegram test I could read and send messages. Other state-changing operations had not been tested on my live account.

[PDE status and participation](https://pde.network/) · [My Telegram Desk report](/en/blog/2026/20261118-01-telegram-desk-browser.html) · [Ask about paid deployment](/en/contact.html?topic=pde)

#### <a id="desks-title"></a>PDE Desks

Each Desk connects a service and enforces access rules. [Check current availability](https://pde.network/desks).

##### <a id="telegram-desk"></a>Telegram Desk

I tried sending a message through ChatGPT with my own account.

##### <a id="shared-files-desk"></a>Shared Files Desk

I explored giving agents limited access to files in an earlier version. I haven’t verified this Desk in PDE v3.

### <a id="adsm"></a>ADSM · How I direct the work

I keep a record of what the software should do and how I’ll check it. Agents use that record when they change the code. I call the method Agent-Driven Software Management.

[How I work](/en/how-it-works.html) · [Read the ADSM book](https://fly.wiredgeese.com/flancer/leanpub/adsm-en/)

### <a id="mindstream"></a>Mindstream · A personal feed

With [Mindstream](https://mindstream.app.wiredgeese.com/) I’m exploring how to organize incoming information by what interests me.

### <a id="teqfw"></a>TeqFW · The foundation for my applications

I use [TeqFW](https://teqfw.com/) to build modular applications in JavaScript. You can inspect [the dependency injection package](https://github.com/teqfw/di) to see how the components fit together.

## <a id="selected-title"></a>Earlier work

[Portfolio](/en/projects/portfolio.html) · [Development archive](/en/projects/archive.html) · [Journal](/en/blog/)

## <a id="next-title"></a>Interested in something similar?

[See what I can build for you](/en/work-with-me.html) or [tell me what you need](/en/contact.html).
