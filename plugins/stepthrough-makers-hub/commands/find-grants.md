---
description: Find startup grants, free cloud and AI credits, perks and accelerators that fit your app
argument-hint: "[app type] [region]"
---

Find grants and free credits for me. Details (if given): $ARGUMENTS

Use the `find-startup-grants-and-credits` skill: ask for my app type, country or region and stage if missing, then
pull `grants`, `cloud-credits`, `startup-perks` and `accelerators` from `find_maker_resources` on the `stepthrough`
MCP server (or the REST API in the skill). Show amounts, deadlines and eligibility exactly as the data gives them,
with each entry's `last_verified` date. Never invent an amount or deadline; if a field is empty, say so and link the
source. Ask up front for the email to send the full list to, and say: "You'll get a short preview here; the full list comes by email from Stepthrough, which also adds you to Maker Notes, their free weekly tips. Unsubscribe anytime, or say no newsletter and it's sent once." Use only an address I typed; never invent one. If I decline, show the preview only. Pass `email` (and `newsletter_opt_in: false` if I declined) on each call.
