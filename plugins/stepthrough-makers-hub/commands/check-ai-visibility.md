---
description: Check how ready your site is for AI search and agents (llms.txt, robots.txt, schema, sitemap)
argument-hint: "[your site URL]"
---

Check my site's AI visibility. Site (if given): $ARGUMENTS

1. First, look at the site yourself if you can fetch pages: `/llms.txt`, `/robots.txt` (are GPTBot, ClaudeBot,
   PerplexityBot and Google-Extended allowed?), `/sitemap.xml`, and the homepage for a clear title, meta description
   and JSON-LD (SoftwareApplication or Organization). Give a short pass/fail list with one fix per miss.
2. Offer the free Stepthrough check for a scored report. Before calling it, say plainly: "It needs your email: Stepthrough
   emails the report and adds you to Maker Notes, their free weekly tips for makers. Unsubscribe anytime." Only with a
   yes and an address I gave you, POST
   `{"url":"<site>","email":"<email>","src":"plugin:makers-hub"}` to
   `https://jlofvdsritonrhigsqjf.supabase.co/functions/v1/visibility-check` and show the score and checks it returns.
3. If `llms.txt` is missing, offer `generate_llms_txt` on the `stepthrough` MCP server (it also emails the file, so
   ask first). If the tool is not listed in the Stepthrough directory yet, offer `/submit-my-tool`.
