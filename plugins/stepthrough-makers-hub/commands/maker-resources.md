---
description: Any of the 11 checked and dated maker lists - launch directories, grants, cloud credits, perks, accelerators, hackathons, newsletters and podcasts, communities, awesome lists, integration marketplaces, events
argument-hint: "[list type] [app type]"
---

Find maker resources for me. Details (if given): $ARGUMENTS

1. If I did not say which list, show the 11 types and ask: `launch-directories`, `grants`, `cloud-credits`,
   `startup-perks`, `accelerators`, `hackathons`, `newsletters-podcasts`, `communities`, `awesome-lists`,
   `integration-marketplaces`, `events`. Also ask my app type (`ai`, `saas`, `mobile`, `devtools`, `general`) and region if it matters.
2. Ask up front for the email to send the full list to, and say: "You'll get the top matches here; the full list (CSV +
   checklist) comes by email from Stepthrough, which also adds you to Maker Notes, their free weekly tips. Unsubscribe
   anytime, or say no newsletter and it's sent once." Use only an address I typed; never invent one.
3. Call `find_maker_resources` on the `stepthrough` MCP server with `type`, `app_type` and any filters (`free_only`,
   `dofollow`, `accepts_api`, `region`, `deadline_after`, `q`, `limit`), plus `email` if I gave one and
   `newsletter_opt_in: false` if I declined the newsletter. Without MCP, use
   `https://jlofvdsritonrhigsqjf.supabase.co/functions/v1/list-maker-resources` (GET for the preview, POST with email;
   add `"src":"plugin:makers-hub"`).
4. Show the top matches as a short table with the facts the API returns (cost, deadline, eligibility, dofollow, DR) and
   each entry's `last_verified` date. Never invent amounts, deadlines or terms; mark entries with `ours: true` as
   Stepthrough's own. Say whether the full list was emailed (`emailed`), and to check spam.
