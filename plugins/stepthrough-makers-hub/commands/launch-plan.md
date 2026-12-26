---
description: Build a dated day-by-day launch plan (14 days before to 7 days after your launch date)
argument-hint: "[launch date YYYY-MM-DD] [app type: ai|saas|devtools|mobile|chrome-extension]"
---

Build me a launch-week plan. Details (if given): $ARGUMENTS

1. If I did not give them, ask for the launch date (YYYY-MM-DD, today to 365 days out), app type (`ai`, `saas`,
   `devtools`, `mobile` or `chrome-extension`), the app name, and whether to skip any channels (directories,
   product-hunt, communities, newsletters, awesome-lists, social, email, events).
2. Call `plan_launch_week` on the `stepthrough` MCP server without an email. If MCP is not available, POST the same
   fields as JSON to `https://jlofvdsritonrhigsqjf.supabase.co/functions/v1/launch-plan` (add `"src":"plugin:makers-hub"`).
3. Show the first tasks from today, the task counts and the plan window as a short checklist I can start on now.
4. Offer the full plan (.ics calendar + CSV) by email, but ask first and say: "Stepthrough will email the full plan and
   add you to Maker Notes, their free weekly tips. Unsubscribe anytime. Or I can send it with the newsletter turned
   off." Only send an address I gave you; use `newsletter_opt_in: false` if I decline the newsletter.
5. Tie it together with the `launch-checklist` skill if I want the full lists of directories, communities and
   newsletters. Never post, submit or message anyone for me without my OK on each one.
