# Meraki Instagram kit

Everything needed to make the clinic account's weekly posts without Dr. Parmar having to sit down and make them.
A scheduled run follows this file every Friday evening.

## The account
- Clinic account (renamed from @parmarsmiles to a Meraki handle). Patient-facing: trust and education first, bookings second.
- Professional account @dr.akshayparmar is separate and NOT part of this kit.
- Posted by Astra (his assistant) on Tuesday, Thursday and Sunday, early evening (6 to 8 pm ET).

## The three series
| Day | Series | Format | Template |
|---|---|---|---|
| Tuesday | Implant Basics (label: MERAKI · IMPLANT BASICS, or a matching label for the topic) | Animated reel, glass card + cross-section diagram, 25 to 30 s | `templates/edu-reel.html` |
| Thursday | Patient Guide (label: MERAKI · PATIENT GUIDE) | Carousel, 5 to 7 slides, 1080 x 1350 | `templates/carousel.html` |
| Sunday | Real Results | Before-and-after reel from real case photos, about 20 s | `templates/before-after-reel.html` |

## Brand (match drparmardds.com exactly)
- Colours: forest `#16291F`, cream `#F4EEE2`, oak `#C9A57A` (deep oak `#9C7A4E` on cream), moss `#C7D36F` for the Book button only.
- Type: Cormorant Garamond for headlines (italic oak for the feeling words), Inter for small text.
- Motion: the website's Meraki intro (m draws, implant settles, MERAKI breathes in, lifts away) at the start of reels; the mark draws again on the end card.
- No copied looks from other accounts: use references for ideas only.

## Rules for every post
1. Every caption and every end card says "Dr. Akshay Parmar, Prosthodontist" (New Jersey advertising rule).
2. Never mention the consultation fee or financing on Instagram.
3. No "best", "top", "painless", guarantees, prices or promises.
4. Any number or research claim needs a citation on the slide and a real link in the delivery notes. If it cannot be cited, cut it.
5. Draw only clean diagrams (shapes, cross-sections, arrows, labels). Never draw realistic faces, mouths, gums or surgery. Realism comes from his real photos.
6. Case photos: only cases already on drparmardds.com (`src/assets`) or new photos he emails (see below).
7. Captions: spoken, warm, plain English, short lines, no em dashes, 3 to 5 hashtags, end with "Book a consultation through the link in bio" and his name line.
8. Keep text out of the top 220 px and bottom 320 px of reels (Instagram covers those areas).
9. Clinical accuracy matters more than speed. Flag anything clinical he should check in the delivery note.

## How to make a post
- Copy the template into `posts/wNN-day-topic.html` and change only the content (titles, steps, photos).
- Reels: check stills first, then render once:
  `node social/render/stills.mjs social/posts/<file>.html social/out/check 2,8,15`
  `node social/render/reel.mjs social/posts/<file>.html social/out/<name>.mp4`
- Carousels: `node social/render/carousel.mjs social/posts/<file>.html social/out/<dir>`
- Setup in a fresh session: `npm ci` at the repo root, then `cd social && npm install`, and `npx playwright install chromium` if no Chrome is present.

## New case photos
He emails them to drparmardds@gmail.com with a subject starting `Meraki case`, saying which photo is before and which is after. The weekly run looks for these first and uses them for the Sunday reel.

## Tracking
- Our numbers: Astra emails weekly stats to drparmardds@gmail.com with the subject `Meraki IG weekly stats` (views, reach, likes, comments, saves, shares, follows, profile visits, link taps per post). If an Instagram analytics connector (Metricool or Windsor.ai) is connected, read it from there instead. Log every week in `performance/log.md`.
- Other accounts: each week, look at what is getting traction in implant, prosthodontic and smile content (start with @theprosthoguy, which he pointed to, then find more by search). Note patterns, not copies, in `research/trends.md`: hooks, length, format, what gets saves and shares.
- Each delivery ends with three lines: what worked last week, what we are changing, and why.

## Weekly run (Friday evening)
1. Pull the repo and set up (above).
2. Read `calendar.md` and take the next week marked `planned`. If none are left, plan the next 4 weeks in the same three series, informed by `performance/log.md` and `research/trends.md`, and add them to the calendar.
3. Check email for new `Meraki case` photos and `Meraki IG weekly stats`; update `performance/log.md`.
4. Do the trend research; update `research/trends.md`.
5. Build and render the three posts. Look at stills before every full render.
6. Deliver to Dr. Parmar: the two reels (MP4), the carousel slides (PNG), and ONE complete prompt for Astra with captions, alt text, post days and the reminder to send him a preview before posting.
7. Mark the week `delivered` in `calendar.md`, commit `social/` (not `social/out`) and push to main.
