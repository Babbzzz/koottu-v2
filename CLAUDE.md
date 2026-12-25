# Koottu v2: notes for Claude Code

Book or host an event, and find people to go with you. The full PRD is the Claude Doc "Koottu v2 PRD (for approval)"; `docs/PRD.md` is the short version every session reads. Don't re-read the long docs or the design canvas: tokens and rules are already in this repo.

## Stack
- Expo SDK 58, React Native 0.88, TypeScript. Android and web first, iOS later.
- The app talks only to `src/api` (`KoottuApi` in `port.ts`). Adapters: `mock.ts` now, `http.ts` (our Hono API) next. Screens never import a vendor SDK.
- Database: one Supabase project (production `jasiibnlduwzyecyflex`), `city_id` on every row, row-level security on every table, a test for every rule. v1 staging gets paused after its data is copied.

## Design rules (from the v2 design system, tokens.json v4)
- Colours, type, spacing, radii and shadows only from `src/theme/tokens.ts`.
- Modes: Join violet, Host teal, Explore amber. Nearby is a view, not a mode: it sits to the LEFT of the mode screen (swipe right or tap the rounded-square map button, bottom left). The mode switcher is a floating pill, bottom right. Top bar is the Koottu logo only. pop and sun only with ink text. Safety red only for safety.
- Font pair: text through `T`. Reading styles (display 28, title 22, heading 17, subhead, body 15, label, caption 14) use the phone's own font. Baloo Chettan 2 only for small accents: `tag` (badges, "By host"), `meta` (dates, subtitles), `kicker`. Never below 14 px. Keep things small and calm.
- Every button is a 52 px pill with a 4 px lower edge in the mode's deep colour. Filter chips are 36 px with 12 px corners (hitSlop to 44). Tap targets at least 44 px.
- Photos everywhere, data-light: only through `Photo` (`src/ui/photo.tsx`), store the Unsplash id + dominant colour + alt. Follow `docs/PHOTOS.md`. Cards are photo on top, words below (no text over photos).
- Motion: only transform and opacity, springs from `src/theme/motion.ts`, respect reduced motion. No Lottie, no animated blur or shadows.
- WCAG 2.1 AA: labels on every control, 4.5:1 text contrast, colour is never the only signal.

## Product rules
- Members pay the ticket plus a 1% payment fee, always shown before paying (`priceWithFee`). Koottu absorbs 1.36%.
- Partner events are booked with their own host. "Find people to go with": RSVP, get matched into a small temporary group (minimum 2, recommended 4), its group chat opens a day before and is deleted 7 days after the event; afterwards ask "Would you go out with them again? Why, or why not?". Warn about last-minute cancellations.
- Payment page shows ticket, Razorpay fee (2% + GST), "Koottu pays our share" as a minus, what you pay, what it pays for, and trust signals.
- 1-on-1 and different-gender matching are opt-in only; gender is never used to rank anyone. First 1-on-1 meet in a public place before 9 pm.
- Trust scores stay private; only badges show. People are never map pins.
- Copy: English, warm, short, sentence case. Never assume gender. Never show "Spark".

## Checks
- `npm run typecheck`, then `npx expo export -p web --output-dir /tmp/v2web` and screenshot changed screens only.
- Branches `feat/...` or `fix/...`, PR into `main`.
