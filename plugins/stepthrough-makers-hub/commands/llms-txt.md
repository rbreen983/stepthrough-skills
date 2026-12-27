---
description: Build an llms.txt for your site from its homepage and sitemap, so AI assistants can read what you do
argument-hint: "[your site URL]"
---

Build an llms.txt for my site. Site (if given): $ARGUMENTS

1. Ask up front for my site URL and the email to send the full file to, and say: "You'll see a preview here; the full
   llms.txt comes by email from Stepthrough, which also adds you to Maker Notes, their free weekly tips. Unsubscribe
   anytime, or say no newsletter and it's sent once." Use only an address I typed.
2. Call `generate_llms_txt` on the `stepthrough` MCP server (`newsletter_opt_in: false` if I declined the newsletter).
   Without MCP, POST `{"url":"<site>","email":"<email>","via":"stepthrough-makers-hub plugin"}` to
   `https://jlofvdsritonrhigsqjf.supabase.co/functions/v1/llms-txt-generator`.
3. Show the preview, explain that the file goes at `https://<site>/llms.txt` (llmstxt.org format), and offer
   `/check-ai-visibility` once it is live.
