# Koottu photo guide

Photos sell the feeling of going out. Every card, event page, venue, shop and Nearby row has one. This guide keeps them looking good and keeps the app light on data. Modelled on how Airbnb treats listing photos.

## What a good Koottu photo shows
- **People mid-action, not posing.** Hands on clay, a shot being played, a table laughing. Faces turned away or partly out of frame are fine and safer.
- **The place and the light.** Warm evening light, daylight on a turf, café lamps. Avoid flash and hard midday shadows.
- **One clear subject.** It must read at 56 px (thumbnail) and at full width.
- **Kerala where we can.** Local streets, food, venues. Generic stock only when nothing local fits.

## Avoid
- Text, logos, watermarks or posters inside the photo (they clash with our type and fail at small sizes).
- Recognisable faces of people who did not agree to be shown. Never photos of members as map pins.
- Heavy filters, black and white, collages, dark photos where nothing reads.
- Alcohol as the subject, anything unsafe, anything gendered as "for girls" or "for boys".

## Framing and crops
| Use | Size drawn | Ratio | Notes |
|---|---|---|---|
| Event card | full width x 168 | about 2:1 | Subject in the middle third; top-left corner kept quiet for the tag |
| Deal card | full width x 140 | about 2.5:1 | Product or shop front |
| Event page | full width x 200 | about 2:1 | Close button sits top right |
| Thumbnail (rows, Nearby) | 56 x 56 | 1:1 | Centre crop must still read |

Cards are photo on top, words below on white. At most one tag on the photo (top left, white or sun background). No text over photos, so no scrims needed.

## Keeping it light on data
- Store the **Unsplash id, credit, dominant colour and alt text**, never a full URL. `Photo` builds the URL.
- `Photo` asks for the size we draw, rounded up to 160 / 320 / 480 / 720 / 960 px (so caches hit), at most 2x pixel density, **quality 60**, `auto=format` (WebP or AVIF when the phone supports it), `fit=crop`.
- The dominant colour fills the box until the photo arrives, so nothing jumps.
- A typical card photo is 25 to 45 KB; a thumbnail under 8 KB. A full Join feed of 8 events is well under 0.5 MB.
- Later: a data-saver setting that drops to thumbnails only on mobile data.

## Where photos come from
1. The host's or shop's own photo (best). Hosts get this guide when they upload.
2. The private Unsplash collection **Koottu** (11 photos so far). Credit the photographer on the event page.
3. Nothing generic? Use the venue's photo.

## Alt text
Short and plain: what is happening, not what it means. "Hands shaping clay on a wheel", not "Creative pottery experience".
