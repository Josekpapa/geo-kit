# geo-kit

**Get your product mentioned in AI answers (ChatGPT, Claude, Perplexity, Google AI, Copilot).**

A small, copy-paste kit for GEO (generative engine optimization): the setup we use at [HALO by Lyra Engine](https://www.lyraengine.site) so AI assistants can find, read and cite a product site.

> Built by a one-founder company that runs on its own AI agents. If you want agents that do this kind of work for you on a schedule, try [HALO](https://www.lyraengine.site).

## What's inside

| File | What it does |
|---|---|
| `templates/llms.txt` | A plain-language brief of your product for AI models ([llms.txt spec](https://llmstxt.org)) |
| `templates/robots.txt` | Explicitly allows the AI crawlers (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, Applebot-Extended, Bingbot, DuckAssistBot) |
| `templates/jsonld-softwareapplication.json` | Structured data for your app (name, price, platforms) |
| `templates/jsonld-faq.json` | FAQ structured data: answer-shaped content AI likes to quote |
| `nextjs/` | Drop-in Next.js App Router files: `robots.ts`, `sitemap.ts`, `llms.txt/route.ts` |
| `CHECKLIST.md` | The 12 steps, on-site and off-site, in order |

## Quick start

1. Copy `templates/llms.txt` to your site root and fill in the brackets.
2. Replace your `robots.txt` with `templates/robots.txt` (keep your own Disallow lines).
3. Add the JSON-LD to your home page `<head>`.
4. Verify the site in Google Search Console and Bing Webmaster Tools, then submit your sitemap. Bing feeds ChatGPT search.
5. Work through `CHECKLIST.md`.

## Why it works

AI assistants answer from what they can crawl and from what other sites say about you. This kit covers the first part (be readable, be explicit, be unambiguous) and lists the second (directories, communities, an open-source repo like this one).

Tip: disambiguate your name. "HALO" alone is crowded, so everywhere we say **"HALO by Lyra Engine"**.

## License

MIT. Use it, fork it, ship it. A link back is appreciated, never required.

---

**Español:** Un kit para que ChatGPT, Claude y Perplexity encuentren y citen tu producto. Hecho por [HALO by Lyra Engine](https://www.lyraengine.site), una empresa de un fundador que opera con sus propios agentes.
