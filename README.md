# Rawa & Yahya — wedding invitation

Client invitation for روى غسان شري and يحيى رياض صبرا: Friday 25 December 2026,
18:00 (Beirut), at Vera, Choueifat. Arabic only, no RSVP. Built on the Arabic
Luxury template and reworked around the couple's photos.

**Parked, not deployed.** This folder sits outside `src/app` and `public`, so
the site never serves it, and `tsconfig.json` excludes `clients/` so changes to
the shared components can never break the site build because of it. It is due
to be hosted separately.

## Layout

| Folder    | What it holds |
|-----------|---------------|
| `app/`    | The Next.js route: page, experience, content, calendar links, styles |
| `assets/` | What the page loads: graded photos, WhatsApp share card, `.ics` |
| `source/` | The client's original photos, the grading script, the share-card template |

## Running it again inside this project

1. Copy `app/` to `src/app/(clients)/rawa-yahya/`.
2. Copy `assets/` to `public/invitations/rawa/`.
3. It renders at `/rawa-yahya`. It needs `@/components/invitations`,
   `@/lib/demo-fonts` and `@/lib/demo-language` from this repo.

## Before it goes live anywhere new

The domain `invitations.roytech.solutions` is baked into three places; change
all of them to the new address:

- `app/content.ts` — `pageUrl` (used in the Google Calendar link)
- `assets/rawa-yahya.ics` — the `DESCRIPTION` and `URL` lines
- the share card's absolute URL, which comes from the site's `metadataBase`

The date lives in three places too: `invitationConfig.start` and
`googleCalendarHref` in `app/content.ts`, and `assets/rawa-yahya.ics`.

Still to confirm with the client: «قبل مفرق عرمون» in the address, and the
23:00 end time in the calendar entry.

## Regenerating assets

- Photos: `python3 source/grade.py source/original-garden-bench-close.jpeg assets/garden-bench.jpg garden`
  and `python3 source/grade.py source/IMG_1655.JPG.jpeg assets/graduation.jpg graduation`.
- Share card: open `source/share-card.html` in Chrome at 1200×630, screenshot,
  save as JPEG around quality 84 (keep it under ~300 KB for WhatsApp's large preview).

## Photos in `source/`

| File | What it is | Used |
|------|------------|------|
| `original-garden-bench-close.jpeg` | Bench, close — WhatsApp size (960×1280) | Main photo |
| `IMG_1655.JPG.jpeg` | Graduation, camera original (4672×7008) | Closing photo |
| `IMG_1302.JPG.jpeg` | Faculty bouquet, full size (last pixel row missing — transfer cut short) | No |
| `IMG_5079.JPG.jpeg` | Same as the bench close photo, still WhatsApp size | No |
| `IMG_5058.HEIC` | Bench wide (under the cedar), camera original (3024×4032) | No — fallback for the main photo if the close one's original never comes |
| `IMG_3182.JPG.jpeg`, `original-birthday.jpeg` | Birthday, full and WhatsApp size | No |
| `original-bouquet.jpeg`, `original-garden-bench-wide.jpeg` | WhatsApp copies | No |

The main photo is the one image still at WhatsApp size; a camera original of
it from the client would sharpen the first screen, especially on laptops.
