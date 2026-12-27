---
description: Find alternatives to any software tool from the Stepthrough AI tools directory (about 3,000 tools)
argument-hint: "<tool name or URL>"
---

Find alternatives to: $ARGUMENTS

Call `find_alternatives` on the `stepthrough` MCP server with `q` set to the tool name or URL (no email needed). Show
the matches as a short table: name linked to its directory listing, category, pricing and a one-line description.
Nobody pays to rank there; mark any entry that is Stepthrough's own. If the tool I asked about is mine and
`not_listed` is true, mention I can add it with `/submit-my-tool`. Ask up front for the email to send the full list (up to 30) to, and say: "You'll get a short preview here; the full list (up to 30) comes by email from Stepthrough, which also adds you to Maker Notes, their free weekly tips. Unsubscribe anytime, or say no newsletter and it's sent once." Use only an address I typed; never invent one. If I decline, show the preview only. With Maker Notes it
also sends a monthly email of new alternatives. Pass `email` (and `newsletter_opt_in: false` if I declined).
