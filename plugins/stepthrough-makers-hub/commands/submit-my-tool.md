---
description: Submit your AI tool or SaaS to the free Stepthrough directories (submissions checked before listing) (dry run first)
argument-hint: "[your site URL]"
---

Help me submit my product to the free Stepthrough directory. Site (if given): $ARGUMENTS

1. Ask for anything missing: product name, website, contact email, one plain sentence on what it does and for whom,
   and price (free, freemium, paid).
2. Decide which directory fits:
   - An AI tool goes to the AI tools directory: MCP server `stepthrough`, tool `submit_tool`
     (call `list_categories` on it first for the exact category names).
   - Business software that is not mainly AI goes to the SaaS directory: MCP server `stepthrough-saas`, tool
     `submit_saas` (with its own `list_categories`).
   If the MCP tools are not available, use the REST API in the `promote-my-ai-tool` skill.
3. Write two or three plain one-liners from the site's own wording and let me pick. Never invent users, stats or reviews.
4. Before sending, tell me plainly what happens next. AI tools directory: submissions are checked before listing;
   Stepthrough emails the contact address, usually within a day or two, and the free listing goes live only after I
   reply. SaaS directory: it is new; submissions are checked before anything is listed, and Stepthrough contacts the
   email given if it lists it. Submitting adds the contact email to Maker Notes, a free weekly email for makers
   (unsubscribe anytime). No payment, badge or GitHub star is needed. Gambling, crypto and adult tools are not listed.
5. Send a **dry run** first (`dry_run: true`, `via: "stepthrough-makers-hub plugin"`,
   `found_us_via: "stepthrough-makers-hub Claude plugin"`). Fix anything it flags. Submit for real only after the dry run
   is valid and I say yes.
6. Show the result and any `next_steps` it returns, and offer them only if I want them (each one emails me, so ask first).
   Later, `check_status` with my website shows the review status.
