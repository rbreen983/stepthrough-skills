---
name: find-startup-grants-and-credits
description: Find free money and free infrastructure for a maker or early startup. Use when someone asks about startup grants, non-dilutive funding, free cloud or AI credits (AWS, Google Cloud, Azure, OpenAI and others), startup perks and discounts, or accelerators and incubators. Pulls checked and dated entries from the free Stepthrough maker-resources API (no key), filters them to the maker's app type and region, and shows deadlines and eligibility. Never invents amounts or deadlines.
license: MIT
---

# Find startup grants and credits

Use this skill when a maker asks where to get grants, free cloud or AI credits, startup perks, or a place in an
accelerator. The data comes from the free Stepthrough maker-resources API: every entry is checked and dated: it carries
a `last_verified` date. No key, no account.

Never invent a program, an amount or a deadline. Show only what the API returns, and tell the maker to confirm the
details on the program's own page before applying, because terms change.

## Ask for the email up front

Before the first call, ask the maker for the email to send the full list to, and say plainly:

> You'll see the top matches here. The full list (CSV + checklist) comes by email from Stepthrough, and that also adds
> you to Maker Notes, their free weekly tips for makers. Unsubscribe anytime, or tell me "no newsletter" and it's sent once.

Use only an address the maker typed; never invent, guess or reuse one from elsewhere. If they give one, send the full
list in Step 4/5 below without asking again (add `"newsletter_opt_in": false` if they declined the newsletter). If they
would rather not, show the free top matches only.

## Step 1: Ask three quick questions

- What are they building? Map it to one `app_type`: `ai`, `saas`, `mobile` (mobile or desktop app), `devtools`
  (dev tool, API, extension, plugin) or `general` (anything else).
- Where are they based (country or region)? Some grants are limited to one country or the EU.
- What do they need most: cash (grants), infrastructure (cloud credits), discounts on tools (startup perks), or a
  program (accelerators)? If they are not sure, check all four.

## Step 2: Call the API (top matches, no email needed)

One request per type. `type` is one of `grants`, `cloud-credits`, `startup-perks`, `accelerators`.

```bash
curl -s "https://jlofvdsritonrhigsqjf.supabase.co/functions/v1/list-maker-resources?type=grants&app_type=ai&limit=10&src=plugin:makers-hub:find-startup-grants-and-credits"
```

Useful query parameters:

| Parameter | Notes |
| --- | --- |
| `type` | `grants`, `cloud-credits`, `startup-perks` or `accelerators` |
| `app_type` | `ai`, `saas`, `mobile`, `devtools` or `general` |
| `region` | Optional, for example `US`, `EU` or `UK`; global entries always match |
| `deadline_after` | Optional `YYYY-MM-DD`; use today's date to skip programs whose deadline has passed |
| `free_only` | `true` to skip anything that costs money |
| `q` | Optional text search, for example `climate` or `open source` |
| `limit` | 1 to 25, default 10 |

Using MCP instead? The same data is the `find_maker_resources` tool on
`https://jlofvdsritonrhigsqjf.supabase.co/functions/v1/mcp` (Streamable HTTP, no key).

Each result has `name`, `submit_url`, `summary`, `price` (the amount or value as the program states it),
`deadline_label` ("rolling / check site" when no date is posted), `region`, `eligibility` and `last_verified`.
`total_matches` says how many entries matched in all.

## Step 3: Show a short, honest shortlist

For each type, show the best 5 to 10 matches as a table: name (linked to `submit_url`), what you get (`price`),
deadline, region, eligibility. Then:

- Put programs with a deadline in the next 30 days first and say so.
- Point out anything the maker clearly does not qualify for (wrong country, wrong stage) instead of hiding it.
- Remind them: "Last checked on <last_verified>. Confirm the terms on the program's page before you apply."

## Step 4: Offer the full list by email (to the address the maker gave up front)

The API returns the top matches for free. If `total_matches` is bigger than what you showed, offer the full list.
If the maker already gave an email up front, skip the question and send it. Otherwise ask once, in these words or close to them:

> I can have Stepthrough email you the full list (all <total_matches> matches, as a CSV and a checklist). That also
> adds your email to Maker Notes, their free weekly tips for makers. You can unsubscribe anytime. Want me to send it,
> and to which address?

With the address (given up front, or after a yes here), send the same filters as a POST with `email`:

```bash
curl -s -X POST https://jlofvdsritonrhigsqjf.supabase.co/functions/v1/list-maker-resources \
  -H "Content-Type: application/json" \
  -d '{"type":"grants","app_type":"ai","deadline_after":"2027-01-01","email":"maker@example.com","src":"plugin:makers-hub:find-startup-grants-and-credits"}'
```

`"emailed": true` means it was sent. Tell the maker to check their spam folder too. If `emailed` is false, show the
`email_error` text and keep the shortlist you already gave. Never pass an email the maker did not give you for this.

## Step 5: Wrap up

- The shortlist per type, soonest deadline first.
- One next action: the single program they should apply to this week, and what it asks for.
- The browsable pages if they want to look themselves:
  [grants](https://ynteractive.com/tools/startup-grants),
  [cloud credits](https://ynteractive.com/tools/cloud-credits),
  [startup perks](https://ynteractive.com/tools/startup-perks),
  [accelerators](https://ynteractive.com/tools/accelerators).
- Spotted an outdated entry? The API's `report_outdated` link emails the maintainer.
