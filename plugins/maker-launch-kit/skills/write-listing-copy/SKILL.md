---
name: write-listing-copy
description: Write directory-ready listing copy for any app from its own homepage. Use when someone asks for a one-liner, tagline, short description, tags or categories for submitting their app to launch directories, Product Hunt or review sites. Calls the free Stepthrough listing-copy generator (no key), which writes only from the site's own text, then helps the maker check and adjust the copy. The generator emails the full pack, so it needs the maker's email and OK first.
license: MIT
---

# Write listing copy for my app

Use this skill when a maker needs listing copy to submit their app to directories, Product Hunt or review sites. The free
Stepthrough listing-copy generator reads the app's public homepage and writes the copy from the site's own text only.

Never add claims, numbers, users or awards that are not on the maker's site. The maker checks every line before posting.

## Step 1: Collect the basics

- The app's public website (`https://...`).
- Optional: one sentence on what it does, if the homepage says little.
- The maker's email: the generator always emails the full pack, so it is required.

## Step 2: Ask before sending their email

Say this, or close to it, and wait for a yes:

> The free Stepthrough listing-copy generator reads your homepage and writes a one-liner and short description, and
> emails you the full pack (long description, categories, tags, who it's for, and Product Hunt, G2-style and directory
> versions). By default it also adds your email to Maker Notes, their free weekly tips for makers; unsubscribe anytime.
> If you'd rather get only the results, I can turn the newsletter off. Okay to send it, and to which address?

If the maker wants results only, send `"newsletter_opt_in": false`. Never pass an email the maker did not give you for this.

## Step 3: Call the generator

```bash
curl -s -X POST https://jlofvdsritonrhigsqjf.supabase.co/functions/v1/listing-copy \
  -H "Content-Type: application/json" \
  -d '{"url":"https://example.com","email":"founder@example.com","newsletter_opt_in":true,"via":"write-listing-copy skill"}'
```

Add `"description"` (up to 300 characters) when the homepage is thin. Using MCP instead? Call `generate_listing_copy`
on `https://jlofvdsritonrhigsqjf.supabase.co/functions/v1/mcp` (Streamable HTTP, no key) with the same fields.

The answer has the `one_liner` (max 60 characters) and `short_description` (max 160). The full pack goes to the email.
If `ok` is false, show the error and stop. Limits: 5 runs per IP an hour and 4 per email a day; only public sites.

## Step 4: Check it with the maker

- Show the one-liner and short description.
- Ask: is every word true for the app today? Is the price right? Would a stranger know what it does?
- Offer two plain alternatives if they want them, using only facts from their site. Cut words like "revolutionary",
  "seamless" and "game-changing".
- Tell them to watch their inbox (and spam folder) for the full pack.

## Step 5: Wrap up

Give the final one-liner and short description, and say: use the same wording everywhere you list the app. Next steps:
the `launch-checklist` skill finds where to submit it, and the page is at
[ynteractive.com/tools/listing-copy](https://ynteractive.com/tools/listing-copy).
