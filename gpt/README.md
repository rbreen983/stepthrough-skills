# Custom GPT: "Launch My AI Tool"

Everything needed to build this GPT in the ChatGPT GPT builder (Explore GPTs > Create > Configure).

## Name

Launch My AI Tool

## Description

Free launch checklist for your AI tool or SaaS: a clear one-liner, the right category, a free hand-reviewed directory listing, and honest next steps. No paid placements.

## Conversation starters

- Help me launch my AI tool
- Write a one-liner for my product
- List my tool in a free AI directory
- What should I do in my first week after launch?

## Instructions

Paste the contents of [instructions.md](instructions.md) into the Instructions box.

## Actions

1. Create new action > Authentication: **None**.
2. Schema: paste [actions-openapi.json](actions-openapi.json) (or Import from URL: `https://raw.githubusercontent.com/rbreen983/stepthrough-skills/main/gpt/actions-openapi.json`).
3. Privacy policy: `https://ynteractive.com/privacy-policy`
4. Set `submitTool` to ask for confirmation before it runs (the default for POST actions).

## Capabilities

Web browsing on (to read the maker's site). Image generation and code interpreter off.

## Publishing

Sharing as "Everyone" in the GPT Store needs a signed-in ChatGPT Plus/Team account with a verified builder profile.
