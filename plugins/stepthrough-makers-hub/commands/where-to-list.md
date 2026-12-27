---
description: Where to submit and list your app - checked and dated launch directories, communities, newsletters and awesome lists
argument-hint: "[app type: ai|saas|mobile|devtools|general] [free]"
---

Find where I should list my app. Details (if given): $ARGUMENTS

Use the `launch-checklist` skill. Call `find_launch_directories` (or `find_maker_resources`) on the `stepthrough` MCP
server, or the REST API in that skill, with my app type; `free_only` if I asked for free places only. Show 10 to 20
relevant places, not hundreds: name linked to its submit page, cost, dofollow, Ahrefs DR and whether an agent can
submit by API. Then 3 to 5 communities (with their self-promotion rules) and a few newsletters or podcasts that feature
tools. Say that entries carry a `last_verified` date and terms can change, and mark any entry that is Stepthrough's own
(`ours: true`). If it is open source or a dev tool, offer the `find-awesome-lists-for-my-tool` skill too.

Ask up front for the email to send the full list (CSV + checklist) to, and say: "You'll get a short preview here; the full list (CSV + checklist) comes by email from Stepthrough, which also adds you to Maker Notes, their free weekly tips. Unsubscribe anytime, or say no newsletter and it's sent once." Use only an address I typed; never invent one. If I decline, show the preview only. Pass `email` (and `newsletter_opt_in: false` if I declined)
to the same call. Never submit anywhere for me without my OK on each one.
