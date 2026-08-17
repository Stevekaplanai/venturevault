# VentureVault Archive Checklist

Run these in order. Total time: ~45 minutes spread over ~2 weeks.

## Day 0 — before sending the sunset email

- [ ] Verify `/api/unsubscribe` works end-to-end. Test with your own email.
- [ ] Pull a CSV backup of `newsletter_subscribers` from Supabase (Table Editor → Export to CSV). Stash in 1Password or Drive in case you ever want to invite the list to something new.
- [ ] Confirm the unsubscribe link is in the email footer (compliance).

## Day 0 — send

- [ ] Send `sunset-email.md` via Resend (or your sender). Single batch, all 58.
- [ ] Watch for replies for ~7 days. Forward actionable ones to your "growth ideas" doc.

## Day 14 — tear down

- [ ] Delete `newsletter_subscribers` rows (or drop the tables). Honors the "deleted within 30 days" promise.
- [ ] Disable the Vercel cron: edit `vercel.json` to remove the `/api/send-daily-email` block, or delete the Vercel project entirely.
- [ ] Pause the Supabase project at `nadgwzancaxrsvufvfwo` (Dashboard → Settings → Pause project). Zero cost while paused; don't delete — paused projects can be restored.
- [ ] Archive the GitHub repo (Settings → Archive this repository). Read-only and searchable, but signals "done."
- [ ] Decide on the domain:
  - **Recommended**: 301-redirect to `stevekaplan.ai` or `gtmvp.com` to recover any residual SEO value.
  - Alternative: park it, or let it expire at next renewal.
- [ ] Pull the mobile apps if ever published:
  - iOS: App Store Connect → unlist
  - Android: Play Console → unpublish
  - Skip if never shipped to stores.
- [ ] Remove venturevault.com from "my projects" lists on stevekaplan.ai, LinkedIn, resume — replace with what you're actually shipping.

## Optional preservation

- [ ] Take a portfolio screenshot of the live site before pausing Supabase (site won't render without the DB).
- [ ] Save the `idea-generation` Gemini prompts somewhere reusable. They're the one piece worth keeping even if you never reuse them directly.

## What is NOT being salvaged (and why)

The pieces that looked reusable at first glance — daily-idea engine, Reddit-trend scraper, AI research API, roadmap voting, email cron — all turned out to be redundant or wrong-shaped against the two candidate destinations:

- **GTMVP** already has a more sophisticated stack: Perplexity sonar-pro research packs, Kimi agents, Apollo emailer campaigns, ad-library pulls. VV's pieces are strictly inferior.
- **ClaudeSkillsHQ** (skills marketplace) only had marginal fit for roadmap voting and the email pattern — both faster to rebuild fresh than to port.

Net: nothing meaningful moves. Sunset clean.
