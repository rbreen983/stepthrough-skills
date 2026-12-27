# Stepthrough skills: launch your app

Free, MIT-licensed agent plugins, skills and templates for app makers. No key, no account.

## Stepthrough Makers Hub (one install, everything)

```
/plugin marketplace add rbreen983/stepthrough-skills
/plugin install stepthrough-makers-hub@stepthrough-skills
```

One Claude Code plugin with everything Stepthrough offers makers. Page: [ynteractive.com/tools/claude-plugin](https://ynteractive.com/tools/claude-plugin).

**Two remote MCP servers** (Streamable HTTP, no key), added automatically:

| Server | URL | Tools |
| --- | --- | --- |
| `stepthrough` | `https://jlofvdsritonrhigsqjf.supabase.co/functions/v1/mcp` | `submit_tool`, `check_status`, `list_categories`, `find_launch_directories`, `find_maker_resources`, `plan_launch_week`, `find_alternatives`, `generate_listing_copy`, `generate_llms_txt`, `ai_tools_stats` |
| `stepthrough-saas` | `https://jlofvdsritonrhigsqjf.supabase.co/functions/v1/saas-mcp` | `submit_saas`, `check_status`, `list_categories` |

**Eleven slash commands** (also available as `/stepthrough-makers-hub:<name>`):

| Command | What it does |
| --- | --- |
| `/submit-my-tool [url]` | Submit an AI tool or SaaS to the free Stepthrough directories (dry run first, then only with your yes; submissions are checked before listing) |
| `/launch-plan [date] [type]` | A dated day-by-day launch plan from 14 days before to 7 days after launch (.ics + CSV by email) |
| `/where-to-list [type]` | Checked and dated launch directories, communities, newsletters and awesome lists that fit your app |
| `/find-grants [type] [region]` | Grants, free cloud and AI credits, startup perks and accelerators |
| `/maker-resources [list] [type]` | Any of the 11 lists: launch directories, grants, cloud credits, perks, accelerators, hackathons, newsletters and podcasts, communities, awesome lists, integration marketplaces, events |
| `/check-ai-visibility [url]` | llms.txt, robots.txt (AI crawlers), sitemap and JSON-LD check, plus the free scored report by email |
| `/listing-copy [url]` | Directory-ready listing copy written from your homepage |
| `/llms-txt [url]` | An llms.txt for your site, built from the homepage and sitemap |
| `/find-alternatives <tool>` | Alternatives to any tool from the Stepthrough AI tools directory |
| `/directory-stats` | Citable stats from the Stepthrough AI tools directory |
| `/learn <tool or task>` | Free hands-on Stepthrough lessons and courses |

**Six skills** Claude uses on its own when they fit: `maker-playbook` (launch order, picking directories by DR and link
type, awesome lists, getting cited by AI search, listing copy, all from live data), `promote-my-ai-tool`,
`launch-checklist`, `find-startup-grants-and-credits`, `find-awesome-lists-for-my-tool`, `write-listing-copy`.

**Email:** every tool shows a short preview in chat and sends the full result (lists as CSV + checklist, plans as .ics +
CSV, reports, copy packs) by email. The commands ask for the maker's email up front and say that it also adds them to
**Maker Notes**, a free weekly email for makers; they can say "no newsletter" to get the result once
(`newsletter_opt_in: false`), and unsubscribe anytime. The plugin never invents an email address, and nothing is
submitted, posted or sent without the maker's OK. The hub already contains the two smaller plugins below, so install
one or the other.

### Other clients

- **Claude Desktop / Claude.ai:** Settings > Connectors > Add custom connector, and paste the `stepthrough` URL above
  (and the `stepthrough-saas` URL if you want SaaS submissions). Or install the one-click extension: download
  [`stepthrough-makers-hub.mcpb`](https://github.com/rbreen983/stepthrough-skills/releases/latest/download/stepthrough-makers-hub.mcpb)
  and open it (or drag it onto Settings > Extensions). It is a small stdio bridge to the `stepthrough` server with no
  dependencies; source in [`mcpb/stepthrough-makers-hub`](mcpb/stepthrough-makers-hub). Needs Node 18+ (Claude Desktop ships one).
- **Cursor, Windsurf, VS Code, Codex and other MCP clients:** add a remote (HTTP) MCP server with the URLs above, for
  example in `.cursor/mcp.json`: `{"mcpServers":{"stepthrough":{"url":"https://jlofvdsritonrhigsqjf.supabase.co/functions/v1/mcp"}}}`.
- **Claude Code without the plugin:** `claude mcp add --transport http stepthrough https://jlofvdsritonrhigsqjf.supabase.co/functions/v1/mcp`

## The smaller plugins

- **launch-my-ai-tool**: walks a maker through launching an AI tool or SaaS product: write a clear one-liner, pick a
  category, submit to the free [Stepthrough AI tools directory](https://ynteractive.com/content/ai-tools)
  (submissions are checked before listing) through its public API (dry run first), and follow an honest, free launch plan.
- **maker-launch-kit**: four skills for makers of any app (AI, SaaS, mobile, dev tools), backed by the free
  [Stepthrough maker-resources API](https://ynteractive.com/tools) (no key): checked and dated lists of launch
  directories, grants, cloud credits, perks, accelerators, communities, newsletters and awesome lists.

## maker-launch-kit skills

| Skill | Use it when someone asks... | API it uses |
| --- | --- | --- |
| [launch-checklist](plugins/maker-launch-kit/skills/launch-checklist/SKILL.md) | where to launch or submit their app, or for a launch plan | `launch-directories`, `communities`, `newsletters-podcasts` |
| [find-startup-grants-and-credits](plugins/maker-launch-kit/skills/find-startup-grants-and-credits/SKILL.md) | about grants, free cloud or AI credits, startup perks or accelerators | `grants`, `cloud-credits`, `startup-perks`, `accelerators` |
| [find-awesome-lists-for-my-tool](plugins/maker-launch-kit/skills/find-awesome-lists-for-my-tool/SKILL.md) | how to get their project into GitHub awesome lists | `awesome-lists` |
| [write-listing-copy](plugins/maker-launch-kit/skills/write-listing-copy/SKILL.md) | for a one-liner, short description or tags to list their app | listing-copy generator (`generate_listing_copy`) |

The three list skills show the top matches from the API for free, with no email. The listing-copy skill always needs the maker's email, because the generator emails the full pack; it asks first and offers results only, without the newsletter. If the maker wants the full list, the skill asks
first and says plainly that Stepthrough will email the full list (CSV + checklist) and add the address to **Maker
Notes**, a free weekly email with tips for makers; unsubscribe anytime. It sends the maker's email only after they say
yes. The skills never submit, post, star or open pull requests for the maker without their OK.

The API: `GET https://jlofvdsritonrhigsqjf.supabase.co/functions/v1/list-maker-resources?type=grants&app_type=ai`
(all types and live counts: `.../list-maker-resources/types`). The same data is the MCP tool `find_maker_resources`
on the [Stepthrough MCP server](https://github.com/rbreen983/stepthrough-mcp). Browsable pages:
[ynteractive.com/tools](https://ynteractive.com/tools).

## launch-my-ai-tool

The same checklist ships in every format agents read:

| Format | File |
| --- | --- |
| Claude Agent Skill / Claude Code plugin | [plugins/launch-my-ai-tool/skills/promote-my-ai-tool/SKILL.md](plugins/launch-my-ai-tool/skills/promote-my-ai-tool/SKILL.md) |
| AGENTS.md (Codex, Jules, Amp, Aider and others) | [templates/AGENTS.md](templates/AGENTS.md) |
| OpenAI Codex skill | [templates/codex/promote-my-ai-tool/SKILL.md](templates/codex/promote-my-ai-tool/SKILL.md) |
| Cursor rule | [templates/cursor/promote-my-ai-tool.mdc](templates/cursor/promote-my-ai-tool.mdc) |
| Windsurf rule | [templates/windsurf/promote-my-ai-tool.md](templates/windsurf/promote-my-ai-tool.md) |
| n8n workflow | [n8n/submit-ai-tool-to-free-directory.json](n8n/submit-ai-tool-to-free-directory.json) |

## What it does

1. Collects the basics (name, site, contact email, what it does, price).
2. Writes two or three plain one-liners and lets the maker pick.
3. Picks one of the directory's 23 categories.
4. Tells the maker what happens next, then sends a **dry run** to the Stepthrough submit API, and submits for real only
   after the dry run is valid and the maker says yes.
5. Gives a short free launch plan: homepage clarity, `llms.txt`, a few relevant directories, honest community posts,
   one how-to article, talking to the first 10 users.

It never posts, signs up or messages anyone for the maker, and it warns against fake reviews, bought upvotes and
pay-for-badge directories.

## What happens after a submission

Every submission is checked (site reachable, a real tool, not spam or a duplicate). Stepthrough emails the contact address, usually within a day or two, and the
free listing goes live only after the maker replies. Submitting also adds the contact email to **Maker Notes**, a weekly
email with tips for getting users and links; unsubscribe anytime. No badge, payment or GitHub star is ever required. Gambling,
crypto and adult tools are not listed.

## Install

### Any agent (skills CLI)

```
npx skills add rbreen983/stepthrough-skills
```

### Claude Code (plugin)

```
/plugin marketplace add rbreen983/stepthrough-skills
/plugin install launch-my-ai-tool@stepthrough-skills
/plugin install maker-launch-kit@stepthrough-skills
```

Each plugin also adds the Stepthrough MCP server (no key) so Claude can call its tools (`submit_tool`, `check_status`,
`list_categories`, `find_maker_resources`, `find_launch_directories`) directly.

### Claude Code (skill only)

Copy any skill folder (for example `plugins/launch-my-ai-tool/skills/promote-my-ai-tool/` or
`plugins/maker-launch-kit/skills/launch-checklist/`) into `~/.claude/skills/` (or `.claude/skills/` in a project).

### Claude.ai / Claude Desktop

Zip a skill folder (for example `promote-my-ai-tool` or `find-startup-grants-and-credits`) and upload it under Settings > Capabilities > Skills.

### Codex

Copy `templates/codex/promote-my-ai-tool/` into `~/.codex/skills/`, or paste `templates/AGENTS.md` into your project's
`AGENTS.md`.

### Cursor / Windsurf

Copy the `.mdc` file into `.cursor/rules/`, or the Windsurf file into `.windsurf/rules/`.

### n8n

Workflows > Import from File > `n8n/submit-ai-tool-to-free-directory.json`. It uses only a Form Trigger and HTTP
Request nodes, with no credentials.

## The APIs

- Maker resources: `GET|POST https://jlofvdsritonrhigsqjf.supabase.co/functions/v1/list-maker-resources` (no key)
- Submit an AI tool: `POST https://jlofvdsritonrhigsqjf.supabase.co/functions/v1/submit-tool` (JSON; no key, no account, no CAPTCHA)
- OpenAPI: https://ynteractive.com/openapi.json
- Docs: https://ynteractive.com/content/ai-tools/submit-api
- MCP server: https://github.com/rbreen983/stepthrough-mcp
- Prefer a form? https://ynteractive.com/content/ai-tools/submit

## License

MIT. Made by Robert Breen at [Stepthrough](https://ynteractive.com).
