---
name: maker-playbook
description: The Stepthrough maker playbook for launching and growing any app (AI tool, SaaS, mobile, dev tool). Use when a maker asks how to launch, what to do first, how to get users, links or traffic, which directories are worth it, how to get on GitHub awesome lists, how to get cited by ChatGPT, Claude or Perplexity, or how to write listing copy. Combines what Stepthrough has learned running a free AI tools directory with its live, checked and dated data (launch directories with Ahrefs DR and link type, communities, newsletters, grants, credits, awesome lists, hackathons, events, marketplaces). Asks for the maker's email up front so the full results can be emailed.
license: MIT
---

# Stepthrough maker playbook

Use this when a maker wants a plan, not just one list. It strings the other tools in this plugin together in the order
that works, using live data from the free Stepthrough APIs and MCP servers (no key). Facts here come from Stepthrough's
own pages and data; numbers always come from a live call, never from memory. Never invent users, stats, reviews,
amounts or deadlines.

## Step 0: Basics and the email, up front

Ask for: app name, website, one plain sentence on what it does and for whom, app type (`ai`, `saas`, `mobile`,
`devtools` or `general`), launch date if there is one, budget (free only?), and region if it is not global.

Then ask for the email to send the full results to, and say plainly:

> I'll show short previews here. The full lists, plan and reports come by email from Stepthrough, and that also adds you
> to Maker Notes, their free weekly tips for makers. Unsubscribe anytime, or tell me "no newsletter" and I'll send
> results once where the tool allows it.

Use only an address the maker typed. Never invent, guess or reuse an address from elsewhere. If they would rather not
give one, keep going with the free previews.

## Step 1: Make the site easy to understand, for people and for AI

What Stepthrough checks in its free AI visibility check, and what to fix first:

1. The homepage says what the app does, who it is for and what it costs, in plain words. One one-liner, reused
   everywhere (the `write-listing-copy` skill writes options from the homepage).
2. `/llms.txt` exists (offer `generate_llms_txt`).
3. `robots.txt` does not block AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended) unless the maker wants that.
4. A sitemap, a clear title and meta description, OpenGraph tags, and JSON-LD of type `SoftwareApplication` (or
   `Organization`) with name, description, url, applicationCategory and offers.

Run `/check-ai-visibility` for the list, and offer the scored report by email.

## Step 2: Directories: fewer, better, early

From Stepthrough's own guidance for makers:

- Relevance beats volume: 10 to 20 places that fit, not hundreds. Free directories that check tools before listing and
  show the date they checked send better visitors than auto-listing sites.
- Use one set of details everywhere: the same name, official homepage URL (no tracking links), one-line description
  and logo. Keep a simple log of where and when you submitted and whether it went live.
- Submit before launch day: many directories review submissions by hand and that can take days. Keep some for the week
  after launch, when there are screenshots, reviews and a live product to show.
- Skip places that ask for a reciprocal link or a paid "review" before they look at the tool. Never buy upvotes or reviews.

Pull the live list with `find_launch_directories` (app type, `free_only` if asked). Group what comes back into tiers by
the `dr` field the API returns (for example DR 50+, DR 30 to 49, under 30 or unknown) and show `dofollow`, cost and
`accepts_api` for each, so the maker can start with the free, relevant, higher-DR places. Say that DR is Ahrefs Domain
Rating as recorded on the entry's `last_verified` date and can change. Entries marked `ours: true` are Stepthrough's
own and get no ranking boost.

Submit the app to the free Stepthrough directory with `/submit-my-tool` (dry run first, then only with a yes).

## Step 3: Communities, newsletters and podcasts

- 3 to 5 communities the maker can genuinely take part in (`find_maker_resources` type `communities`); read each one's
  own self-promotion rules first; one honest post, then stay and answer comments.
- 5 to 10 newsletters and podcasts (`newsletters-podcasts`); some feature tools for free, others only sell sponsored
  spots: check `cost` and `eligibility`. Suggest a short personal pitch; the maker sends it.

## Step 4: GitHub awesome lists

For open-source projects, dev tools, MCP servers and AI tools: `find_maker_resources` type `awesome-lists`, then the
`find-awesome-lists-for-my-tool` skill. Read each list's CONTRIBUTING rules, match its format exactly, add one line in
the right section, and open one pull request per list only with the maker's OK. Never mass-open PRs.

## Step 5: Money, credits and programs

`/find-grants`: grants, cloud and AI credits, startup perks and accelerators, with amounts and deadlines exactly as the
data gives them. Also `hackathons`, `events` and `integration-marketplaces` (listing in the marketplaces of tools the
app integrates with) via `/maker-resources`.

## Step 6: Get cited by AI search

- Be listed where AI assistants look: directories and lists that AI answers already cite, with the same one-liner.
- Publish one plain how-to page that solves a real problem with the app; answer the questions buyers ask in plain words.
- Keep `llms.txt`, schema and the sitemap current. Re-run the visibility check after changes.
- `ai_tools_stats` gives citable numbers about the Stepthrough directory (for example the share of submissions sent by AI
  agents); quote them only from a live call, with a link to https://ynteractive.com/tools/ai-tools-stats.

## Step 7: Put it on a calendar

`/launch-plan` builds a dated plan from 14 days before to 7 days after the launch date, from the same lists, and emails
the full plan (.ics + CSV). After launch: talk to the first 10 users; ask happy users for a review only after they got value.

## Step 8: Teach people to use it

Stepthrough builds free hands-on lessons where learners do a real task in a tool. Makers can request one at
https://ynteractive.com/for-makers. To learn by doing (for example the Claude Skills or n8n courses), use `/learn`.

## Wrap up

Give: the three things to do this week, the tiered directory list, the communities and newsletters to try, and the
date-ordered plan. Send the full lists to the email given (one call per list with `email`; `newsletter_opt_in: false`
if they declined the newsletter and the tool supports it). Tell the maker to check spam. Never submit, post, star, open
a PR or message anyone without the maker's OK on each one.
