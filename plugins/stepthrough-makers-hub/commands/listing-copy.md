---
description: Write directory-ready listing copy (one-liner, short and long descriptions, categories, tags) from your homepage
argument-hint: "[your site URL]"
---

Write listing copy for my app. Site (if given): $ARGUMENTS

Use the `write-listing-copy` skill. Ask up front for my site URL and the email to send the full pack to, and say: "The
free Stepthrough generator writes only from your homepage. You'll see a preview here; the full pack comes by email, which
also adds you to Maker Notes, their free weekly tips. Unsubscribe anytime, or say no newsletter and it's sent once."
Use only an address I typed. Call `generate_listing_copy` on the `stepthrough` MCP server (`newsletter_opt_in: false`
if I declined the newsletter). Then help me check every line against my site and tighten it; never add claims my site
does not make.
