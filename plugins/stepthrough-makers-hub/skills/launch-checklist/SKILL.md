---
name: launch-checklist
description: Build a launch checklist for any app (AI tool, SaaS, mobile app, dev tool or other). Use when someone asks where to launch or submit their app, how to get first users, which directories, communities, newsletters or podcasts to pitch, or for a launch plan. Pulls checked and dated launch directories (cost, dofollow, Ahrefs DR, API submission), maker communities with their self-promotion rules, and newsletters and podcasts that feature tools from the free Stepthrough maker-resources API (no key). No spam, no paid placements, nothing posted for the maker.
license: MIT
---

# Launch checklist: where to submit, post and pitch

Use this skill when a maker wants to launch an app and asks where to submit it, where to post it, or who might feature
it. The lists come from the free Stepthrough maker-resources API: every entry is checked and dated: it carries a
`last_verified` date. No key, no account.

Do not submit, post, sign up or message anyone on the maker's behalf unless they ask you to and approve each one.
Never invent stats, users, reviews or results.

## Ask for the email up front

Before the first call, ask the maker for the email to send the full list to, and say plainly:

> You'll see the top matches here. The full list (CSV + checklist) comes by email from Stepthrough, and that also adds
> you to Maker Notes, their free weekly tips for makers. Unsubscribe anytime, or tell me "no newsletter" and it's sent once.

Use only an address the maker typed; never invent, guess or reuse one from elsewhere. If they give one, send the full
list in Step 4/5 below without asking again (add `"newsletter_opt_in": false` if they declined the newsletter). If they
would rather not, show the free top matches only.

## Step 1: Collect the basics

- App name, website, and one plain sentence on what it does and for whom.
- App type, mapped to one `app_type`: `ai`, `saas`, `mobile` (mobile or desktop), `devtools` (dev tool, API,
  extension, plugin) or `general`.
- Budget: free places only, or paid ones too?
- Language or region, if the app is not for a global English-speaking audience.

## Step 2: Pull three lists (top matches, no email needed)

```bash
API=https://jlofvdsritonrhigsqjf.supabase.co/functions/v1/list-maker-resources
# 1. Where to submit (launch directories, listing sites, marketplaces)
curl -s "$API?type=launch-directories&app_type=ai&free_only=true&limit=25&src=plugin:makers-hub:launch-checklist"
# 2. Maker communities (with self-promotion rules)
curl -s "$API?type=communities&app_type=ai&limit=15&src=plugin:makers-hub:launch-checklist"
# 3. Newsletters and podcasts that feature tools
curl -s "$API?type=newsletters-podcasts&app_type=ai&limit=15&src=plugin:makers-hub:launch-checklist"
```

Swap `app_type` for the maker's. Other filters: `dofollow=true` (only places where a dofollow link was seen on a real
listing), `accepts_api=true` (places that take API, MCP or pull-request submissions), `region`, `q` (text search),
`limit` (1 to 25). Optional extras for later: `type=events`, `type=hackathons`, `type=integration-marketplaces`,
`type=awesome-lists`.

Using MCP instead? Call `find_maker_resources` (or `find_launch_directories`) on
`https://jlofvdsritonrhigsqjf.supabase.co/functions/v1/mcp` (Streamable HTTP, no key).

Launch directories come back ordered for fit: places for the app type alternate with general launch sites, and within
each, free places with a verified dofollow link come first, then other dofollow places, then Ahrefs DR. Entries run by
Stepthrough are marked `ours: true` and get no ranking boost; say so if you show one.

## Step 3: Turn it into a checklist

Write a short, ordered checklist the maker can work through in a week or two:

1. **Before launch:** the homepage says what the app does, who it is for and what it costs; a demo GIF or video; a
   pricing page; an `llms.txt`. Write one plain one-liner and reuse it everywhere.
2. **Directories (10 to 20, not hundreds):** from list 1, free and relevant first. For each: name linked to
   `submit_url`, cost, dofollow, DR, and whether an agent can submit by API. Relevance beats volume.
3. **Communities (3 to 5):** from list 2, only ones the maker can genuinely take part in. The `eligibility` field
   holds what we found about posting there; tell the maker to read the community's own rules before posting. One honest post,
   then stay to answer comments.
4. **Newsletters and podcasts (5 to 10):** from list 3. Check `cost`, `price` and `eligibility`: some feature tools
   for free, others only sell sponsored spots. For the free ones that fit, suggest a short, personal pitch and let the
   maker send it.
5. **After launch:** talk to the first 10 users; write one how-to article that solves a real problem with the app;
   ask happy users for a review only after they got value.

Warn against: bought upvotes or reviews, mass cold DMs, "guaranteed backlinks" packages and pay-for-badge
directories. Remind the maker that entries were checked on `last_verified` and terms can change.

## Step 4: Offer the full lists by email (to the address the maker gave up front)

If the maker already gave an email up front, skip the question and send it. If they skipped it and `total_matches` is bigger than what you showed, ask once:

> I can have Stepthrough email you the full list (all <total_matches> matches, as a CSV and a checklist). That also
> adds your email to Maker Notes, their free weekly tips for makers. You can unsubscribe anytime. Want me to send it,
> and to which address?

With the address the maker gave (up front or after this question), POST the same filters with `email` (one request per list):

```bash
curl -s -X POST https://jlofvdsritonrhigsqjf.supabase.co/functions/v1/list-maker-resources \
  -H "Content-Type: application/json" \
  -d '{"type":"launch-directories","app_type":"ai","free_only":true,"email":"maker@example.com","src":"plugin:makers-hub:launch-checklist"}'
```

`"emailed": true` means it was sent; tell the maker to check spam too. If false, show `email_error` and keep going.

## Step 5: Wrap up

Give the checklist, the three things to do first this week, and the browsable pages:
[where to submit](https://ynteractive.com/tools/where-to-submit),
[maker communities](https://ynteractive.com/tools/maker-communities),
[newsletters and podcasts](https://ynteractive.com/tools/newsletters-podcasts),
[all free maker tools](https://ynteractive.com/tools).

If the app is an AI tool, the `promote-my-ai-tool` skill in this plugin (or `/submit-my-tool`) can also submit it to the free Stepthrough AI
tools directory (dry run first).
