---
description: Find startup grants, free cloud and AI credits, perks and accelerators that fit your app
argument-hint: "[app type] [region]"
---

Find grants and free credits for me. Details (if given): $ARGUMENTS

Use the `find-startup-grants-and-credits` skill: ask for my app type, country or region and stage if missing, then
pull `grants`, `cloud-credits`, `startup-perks` and `accelerators` from `find_maker_resources` on the `stepthrough`
MCP server (or the REST API in the skill). Show amounts, deadlines and eligibility exactly as the data gives them,
with each entry's `last_verified` date. Never invent an amount or deadline; if a field is empty, say so and link the
source. Offer the full list by email only after asking, and say it adds the address to Maker Notes (free weekly tips,
unsubscribe anytime).
