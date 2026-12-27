---
name: find-awesome-lists-for-my-tool
description: Find GitHub "awesome" lists where an open-source project, dev tool, AI tool, MCP server or app could be added by pull request, then help write a pull request that follows each list's own format and rules. Use when someone asks how to get their project into awesome lists, which curated GitHub lists fit their tool, or how to get more GitHub visibility. Pulls checked and dated lists from the free Stepthrough maker-resources API (no key). Never opens a pull request without the maker's OK.
license: MIT
---

# Find awesome lists for my tool

Use this skill when a maker wants their tool added to curated GitHub "awesome" lists. The candidate lists come from the
free Stepthrough maker-resources API: each entry is checked and dated: it carries a `last_verified` date. No key, no
account.

Awesome lists are run by volunteers. One good, well-formatted pull request to a list that truly fits is worth more than
twenty to lists that do not. Never open a pull request, star a repo or comment for the maker without their OK.

## Ask for the email up front

Before the first call, ask the maker for the email to send the full list to, and say plainly:

> You'll see the top matches here. The full list (CSV + checklist) comes by email from Stepthrough, and that also adds
> you to Maker Notes, their free weekly tips for makers. Unsubscribe anytime, or tell me "no newsletter" and it's sent once.

Use only an address the maker typed; never invent, guess or reuse one from elsewhere. If they give one, send the full
list in Step 4/5 below without asking again (add `"newsletter_opt_in": false` if they declined the newsletter). If they
would rather not, show the free top matches only.

## Step 1: Collect the basics

- Tool name, link (repo or website) and one plain sentence on what it does.
- App type, mapped to one `app_type`: `ai`, `saas`, `mobile`, `devtools` (dev tool, API, extension, plugin, MCP
  server) or `general`.
- Is it open source? Many awesome lists only take open-source projects.

## Step 2: Call the API (top matches, no email needed)

```bash
curl -s "https://jlofvdsritonrhigsqjf.supabase.co/functions/v1/list-maker-resources?type=awesome-lists&app_type=devtools&limit=25&src=plugin:makers-hub:find-awesome-lists-for-my-tool"
```

Add `q=` to narrow it (for example `q=mcp`, `q=self-hosted`, `q=python`). Using MCP instead? Call
`find_maker_resources` with `type: "awesome-lists"` on `https://jlofvdsritonrhigsqjf.supabase.co/functions/v1/mcp`.

Each result has `name`, `url` and `submit_url` (the repo), `summary`, `stars` (when known), `eligibility` and
`last_verified`.

## Step 3: Check fit before suggesting a list

For each candidate, open the repo (or ask the maker to) and check:

- The list is still maintained: recent merged pull requests.
- The tool matches the list's scope and any rules in `CONTRIBUTING.md` (open-source only, minimum stars, no
  commercial tools, alphabetical order, one item per pull request, and so on).
- The tool is not already listed.

Drop any list that fails. Show the maker the ones that pass: name, link, stars, and the one rule that matters most.

## Step 4: Draft each pull request in the list's own format

For each list the maker picks:

- Copy the exact line format of neighbouring entries (link style, dash or asterisk, description length, badges only
  if every entry has them).
- Put the entry in the right section and in the order the list uses.
- Write a neutral, factual description. No "best", "#1" or claims the maker cannot back up.
- Title the pull request like the list's merged ones, for example `Add <Tool>`.
- Fill in any pull request template the list has.

Show the maker each draft and open it only after they say yes, from their own GitHub account.

## Step 5: Offer the full list by email (to the address the maker gave up front)

If the maker already gave an email up front, skip the question and send it. If they skipped it and `total_matches` is bigger than what you showed, ask once:

> I can have Stepthrough email you the full list (all <total_matches> matches, as a CSV and a checklist). That also
> adds your email to Maker Notes, their free weekly tips for makers. You can unsubscribe anytime. Want me to send it,
> and to which address?

With the address the maker gave (up front or after this question):

```bash
curl -s -X POST https://jlofvdsritonrhigsqjf.supabase.co/functions/v1/list-maker-resources \
  -H "Content-Type: application/json" \
  -d '{"type":"awesome-lists","app_type":"devtools","email":"maker@example.com","src":"plugin:makers-hub:find-awesome-lists-for-my-tool"}'
```

`"emailed": true` means it was sent; tell the maker to check spam too. If false, show `email_error`.

## Step 6: Wrap up

- The lists that fit, with the draft pull request for each.
- A reminder to be patient: maintainers are volunteers, and a polite follow-up after two weeks is fine.
- Browse the whole set: [ynteractive.com/tools/awesome-lists](https://ynteractive.com/tools/awesome-lists).
