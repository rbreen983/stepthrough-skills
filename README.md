# Stepthrough skills: launch my AI tool

Free, MIT-licensed agent skills and templates that walk a maker through launching an AI tool or SaaS product:
write a clear one-liner, pick a category, submit to the free, hand-reviewed
[Stepthrough AI tools directory](https://ynteractive.com/content/ai-tools) through its public API (dry run first),
and follow an honest, free launch plan.

The same checklist ships in every format agents read:

| Format | File |
| --- | --- |
| Claude Agent Skill / Claude Code plugin | [plugins/launch-my-ai-tool/skills/promote-my-ai-tool/SKILL.md](plugins/launch-my-ai-tool/skills/promote-my-ai-tool/SKILL.md) |
| AGENTS.md (Codex, Jules, Amp, Aider and others) | [templates/AGENTS.md](templates/AGENTS.md) |
| OpenAI Codex skill | [templates/codex/promote-my-ai-tool/SKILL.md](templates/codex/promote-my-ai-tool/SKILL.md) |
| Cursor rule | [templates/cursor/promote-my-ai-tool.mdc](templates/cursor/promote-my-ai-tool.mdc) |
| Windsurf rule | [templates/windsurf/promote-my-ai-tool.md](templates/windsurf/promote-my-ai-tool.md) |
| n8n workflow | [n8n/submit-ai-tool-to-free-directory.json](n8n/submit-ai-tool-to-free-directory.json) |
| Custom GPT (instructions + Actions schema) | [gpt/](gpt/) |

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

Every submission is reviewed by a person. Stepthrough emails the contact address, usually within a day or two, and the
free listing goes live only after the maker replies. Makers who confirm also get **Maker Notes**, a weekly email with
tips for getting users and links; unsubscribe anytime. No badge, payment or GitHub star is ever required. Gambling,
crypto and adult tools are not listed.

## Install

### Claude Code (plugin)

```
/plugin marketplace add rbreen983/stepthrough-skills
/plugin install launch-my-ai-tool@stepthrough-skills
```

The plugin also adds the Stepthrough MCP server (no key) so Claude can call `submit_tool`, `check_status` and
`list_categories` directly.

### Claude Code (skill only)

Copy `plugins/launch-my-ai-tool/skills/promote-my-ai-tool/` into `~/.claude/skills/` (or `.claude/skills/` in a project).

### Claude.ai / Claude Desktop

Zip the `promote-my-ai-tool` folder and upload it under Settings > Capabilities > Skills.

### Codex

Copy `templates/codex/promote-my-ai-tool/` into `~/.codex/skills/`, or paste `templates/AGENTS.md` into your project's
`AGENTS.md`.

### Cursor / Windsurf

Copy the `.mdc` file into `.cursor/rules/`, or the Windsurf file into `.windsurf/rules/`.

### n8n

Workflows > Import from File > `n8n/submit-ai-tool-to-free-directory.json`. It uses only a Form Trigger and HTTP
Request nodes, with no credentials.

### ChatGPT

See [gpt/README.md](gpt/README.md) to build the GPT in a few minutes.

## The API

- `POST https://jlofvdsritonrhigsqjf.supabase.co/functions/v1/submit-tool` (JSON; no key, no account, no CAPTCHA)
- OpenAPI: https://ynteractive.com/openapi.json
- Docs: https://ynteractive.com/content/ai-tools/submit-api
- MCP server: https://github.com/rbreen983/stepthrough-mcp
- Prefer a form? https://ynteractive.com/content/ai-tools/submit

## License

MIT. Made by Robert Breen at [Stepthrough](https://ynteractive.com).
