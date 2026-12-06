# Weekly run instructions for Claude

This repo is Intimova's content pipeline. **For the current state, open items and the decisions made so far, read `HANDOFF.md` first.** Each week Claude drafts and renders the next week's posts and opens a pull request. Grade approves by merging. GitHub Actions then posts each one at its time.

## References

- Content playbook (brand, pillars, formats, health rules, story craft): https://claude.ai/artifact/5zjobeTQXa7s2NYd5M7Uw1
- Pipeline plan: https://claude.ai/artifact/JysPkaahaLMbyybpCCcZtx
- Intimova tab of the roadmap doc (work log): doc 4b861a63-63d1-46b0-a3ea-3df7f0bf0f40

## Saturday run (10:00 WAT): draft the next week

1. Work out the coming Monday's date. The week folder is `content/<YYYY-MM-DD of that Monday>/`.
2. Read the playbook, the last two weeks' folders, `state/posted.json` and `state/insights.json` (how recent posts did), so you continue the story series, don't repeat a fact, and lean towards what's working.
3. Run `npm run runway -- <Monday's date> --live`. It shows, for each day, the next item to use from `library/` and how many weeks are left. See `library/README.md` for how the library works.
4. Write one `post.json` per post. Seven posts a week, one a day, each built from the library item the runway names (you may pick a later ready item instead if it fits better, e.g. to keep 6 weeks between similar topics). Name the folders `1-mon-…` to `7-sun-…`:

   | Day | Post | Format | Library file |
   | --- | --- | --- | --- |
   | Mon | Myth buster | carousel (5 slides: myth, fact, fact or what it means, takeaway) | `myths.json` |
   | Tue | **News slot:** sexual-health news (see "News slots" below); falls back to the education carousel | carousel (6–7 slides) | news, else `carousels.json` |
   | Wed | Story, next part of the series | reel | `stories.json` |
   | Thu | **News slot:** shopping safely online (see "News slots" below); falls back to Ask Intimova | carousel (5–6 slides) | news, else `asks.json` |
   | Fri | Quote card | carousel (1 slide) | `quotes-tips.json` (quotes) |
   | Sat | Tip, alternating young adults and couples | carousel (5 slides) | `quotes-tips.json` (tips) |
   | Sun | Product showcase or guide | carousel (5 slides) | `products.json` |

   Who it's for: above all, young adults who want pleasure but hide it out of shame. Every post should feel relatable, give them something true, and leave them feeling "it's normal, own it".
   Ask Intimova never pretends a follower sent the question: it's "the question people are too shy to ask".

   - Record what each post used: `"library": "<item id>"` (story parts are `<series>-<n>`, e.g. `lily-2`).
   - Facts: only the findings a library item names, in `sources.json`'s wording, with the source on the slide (news posts follow "News slots" below instead). Carousels: only what the article page says. Products: only what the product page says, with the price from `npm run products`. Claude's cloud runs can't reach intimova.ng, so there read the copies GitHub saves every Saturday morning: `state/site/article-<slug>.txt` and `state/site/product-<slug>.txt` (and `npm run products` falls back to `state/products.json`). Add `"product": { "slug": "...", "price": <naira on the slides> }` so the publisher holds the post if the shop changes.
   - Never draft an item whose status is `hold` or `website-only`. If a slot has nothing ready, skip it and say so in the pull request.
   - All posts go out at 19:30 Lagos time unless Grade changes it.
   - Every post lists `"platforms": ["instagram", "facebook", "x", "tiktok", "telegram"]`. The Telegram channel gets the Facebook caption, so keep that one free of "link in bio"; under 1,024 characters it stays in one message (longer, the full text follows as a reply).
5. Rules that never bend:
   - Stories: words carry the heat. Above-medium sensual language is fine, but never explicit acts, anatomical or crude words. Every character is clearly an adult. She chooses herself in the end of a series.
   - Story reels run between 2 min 53 s and 3 minutes: at least 173 seconds (Grade's floor, set 30 Oct 2026) and at most 179.5 seconds. Aim for about 590–610 words; the renderer refuses a story under 173 s, so add lines if it does (Instagram shows Reels of up to 3 minutes in the Reels tab). The engine speeds up slightly to fit, and refuses past that. Cut lines if it refuses. Reels over 90 seconds go to Facebook as a Page video, since Facebook Reels stop at 90.
   - Health facts: every number has a named source on the slide; never "cures", "treats" or "prevents"; say "a link, not proof" when the study is observational. Note the country the data comes from.
   - X posts under 280 characters and without links, because a link costs more. Instagram has a 2,200 character limit and allows 30 hashtags at most.
   - Fill in `safety` honestly. Set `hold: true` on anything that needs Grade's input.
6. Keep the library topped up. If any slot shows under 6 weeks left (⚠️ in the runway), add new items to that file in the same pull request: research them properly (named source, checked on the source's own page, country noted), mark them `ready`, and list them in the pull request description so Grade sees what was added.
7. Render, check, preview:
   ```
   npm run render -- content/<week>
   node engine/validate.mjs
   npm test
   REPO_URL=https://github.com/<owner>/intimova-content BRANCH=week/<week> npm run preview -- content/<week>
   ```
   Look at every rendered slide and at least 6 frames of each reel before opening the pull request. The preview ends with the library runway.
8. Commit to the branch `week/<week>`, push, and open a pull request titled `Intimova: week of <D Month>`, with `content/<week>/PREVIEW.md` as its description. End the description with a "News this week" section: for each news post, the headline, outlet, publish date and link, and anything you couldn't verify. If a news slot fell back to the library, say why.
9. Add a line to the Intimova work log in the roadmap doc.

## News slots: Tuesday and Thursday

Two posts a week build on real, recent news (Grade, 4 Dec 2026), so the feed reacts to what's happening. The other five days stay on the library. A news post never pads: if there's no good story, the day falls back to the library item the runway names.

| Day | News topic | Shape | Fallback |
| --- | --- | --- | --- |
| Tue | Sexual and reproductive health | Education carousel, 6–7 slides: cover (a hook question), the fact with its source, what it means, one practical tip, takeaway | the Tue item from `carousels.json` |
| Thu | Shopping safely online: e-commerce, payments, delivery, consumer protection, scams | Carousel, 5–6 slides: the news, the red flags or what it means, how Intimova handles it, takeaway | the Thu item from `asks.json` |

**Research**

1. Use the web search tools (WebSearch, or the Firecrawl tools when they're available). Look for news published in the 7 days before the run, Africa/Lagos time.
2. Search in this order: Nigerian sexual wellness, then Nigerian sexual and reproductive health (Tue) or Nigerian online retail, payments and delivery (Thu), then African news. Use global news only when local news is thin, and label it "global" on the slide and in the caption.
3. Open every article you use and confirm its publish date on the page. Skip anything you can't date, or that is older than 7 days.
4. Skip crime, sexual violence and abuse, scandals, celebrity gossip, politics, anything involving under-18s, and anything that would need explicit wording.
5. Skip a story already used: check `news.url` on the posts of the last 8 weeks.
6. Pick one story per slot. If none is good enough, use the fallback and say why in the pull request.

**Writing**

- Facts and figures come only from the linked article, with the outlet and date on the slide: `source` on a fact slide, `note` on a text slide. For example: "Source: Daily Trust, 1 Dec 2026, citing NACA's 2024 programme review."
- When the article reports someone else's data, name both ("CBN figures, reported by Brand Spur"). Don't use figures from opinion or contributor columns unless the original source is named.
- Quote a person only if the article quotes them directly.
- The health rules still apply: never "cures", "treats" or "prevents" in Intimova's voice, no health claims about products, and point people to a doctor or health facility. Stats that cover under-18s (e.g. "ages 15–24") may be quoted as reported, but the post speaks to adults.
- Facts about Intimova (Paystack checkout, plain packaging, delivery, CAC registration) come only from the `state/site/` copies of intimova.ng, as for any post.
- Record the story in `post.json`: `"news": { "headline": "…", "outlet": "…", "published": "YYYY-MM-DD", "url": "…" }`. Don't set `"library"` on a news post, so the day's library item rolls to a later week. If `safety.health_claim` is true, list the article link in `safety.health_sources`.

## Sunday run (18:00 WAT): apply Grade's comments

Read the open week pull request's comments. Make the changes, re-render the posts you touched (`--only <folder> --force`), update PREVIEW.md, and push to the same branch. Then reply to each comment saying what changed. If a comment asks for a different story on a news post, research a replacement under "News slots" above, or fall back to the day's library item if there's nothing good; keep the "News this week" section of the pull request description up to date.

## Engine notes

- `story.scenes[].lines[]` hold `text`, which takes `*emphasis*`. They can also set `style` (`hook`, `sub`, `big`, `punch`), `slow: true`, and `cue`. Use `heat` and `peak` on scenes, and `lights` on a line, to drive the background.
- Every reel gets an original score (`engine/reel/score.py`) timed to the same cues. The score cues are:
  - `pulse`: a scene. The heartbeat enters (when the longing starts).
  - `turn`: a line. A surprise chord and a new cello line (a key emotional beat).
  - `heat` and `peak`: scenes. The tempo climbs from 56 to about 100 bpm, the music brightens and builds, and an endlessly rising tone sits under it.
  - `lights`: a line. A hard cut to silence, then switch clicks and hum. Use it for any sudden reveal or interruption, not just lights.
  - `dread`: a line. One heavy heartbeat on the cliffhanger line.

  Every story should set `pulse`, `turn`, `heat` and `peak`. Stories without a sharp interruption can skip `lights` and `dread`; the music then plays through to the end card. Set `"music": "none"` on a story to make it silent.
- Slide types: `cover`, `myth`, `fact`, `text`, `takeaway`, `quote`. In sources, `_text_` means italic.
- Rendering needs Playwright with Chromium, ffmpeg, and python3 with numpy, scipy and Pillow. In a Claude cloud run, `bash scripts/cloud-setup.sh` sets these up.
