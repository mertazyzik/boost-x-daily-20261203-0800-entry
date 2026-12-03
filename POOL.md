# Pool — boost-x-daily-20261203-0800

Pool = every post of @makefunai with id >= floor post id
2127714998575321542, as a number. A post @makefunai makes while entries
are open joins the pool the moment it is made. Included: @makefunai's
own new posts, its quotes, and posts it adds under its own posts
(threads). EXCLUDED: plain reposts, and replies to other accounts.
Posts below the floor are in no pool.

## Floor post — CONFIRMED

- https://x.com/makefunai/status/2127714998575321542
- @makefunai, 1 Des 10:42 UTC
- Text: "MADE WITH AI: William Lindholm (@daymakerguy), with no technical
  experience, built Daymaker with Lovable (@Lovable). Daymaker sends
  custom cakes to sales prospects: he invoiced $10K one month and almost
  $100K the next."
- Plain @makefunai post (not a reply/quote/repost), verified via
  FxTwitter per-tweet API by the coordinator. Target of Draft 1.

## Pool posts 2–4 — NOT YET ENUMERATED

Could not be enumerated from this session: FxTwitter timeline/search
endpoint returns 404 "User not found" (only the per-tweet API works);
X syndication timeline is rate-limited; web search returns no usable
@makefunai timeline. No pool post IDs were invented — Drafts 2–4 are
FLEX drafts, written for the assumed post types (new-bounty
announcement, results/leaderboard, builder story "made with AI").

Enumerate in the user's browser before posting:

1. Open https://x.com/makefunai (signed in as @zretcho is fine).
2. List the newest posts with id >= 2127714998575321542.
3. Drop plain reposts (no quote text of their own) and replies to
   accounts other than @makefunai itself.
4. Keep at least 3 more distinct posts besides the floor post; the
   pool holds more than 4 from the opening on, per the kit.
5. Match Draft 2 to a new-bounty announcement, Draft 3 to a
   results/leaderboard post, Draft 4 to a builder-story post; adjust
   each draft's first sentence to the actual post if needed, keeping
   the play code, make.fun and @makefunai intact. Never use one pool
   post for two drafts.

How to verify a candidate pool post (without the browser):
`curl https://api.fxtwitter.com/makefunai/status/<id>` — a 200 response
with `"author": {"screen_name": "makefunai"}` confirms it is
@makefunai's own post; check the text/fields to rule out a plain
repost or a reply to another account, and confirm id >=
2127714998575321542.
