# Koottu v2: notes for Claude Code

Book or host an event, and find people to go with you. The full PRD is the Claude Doc "Koottu v2 PRD (for approval)"; `docs/PRD.md` is the short version every session reads. Don't re-read the long docs or the design canvas: tokens and rules are already in this repo.

## Stack
- Expo SDK 58, React Native 0.88, TypeScript. Android and web first, iOS later.
- The app talks only to `src/api` (`KoottuApi` in `port.ts`). Adapters: `mock.ts` now, `http.ts` (our Hono API) next. Screens never import a vendor SDK.
- Database: one Supabase project (production `jasiibnlduwzyecyflex`), `city_id` on every row, row-level security on every table, a test for every rule. v1 staging gets paused after its data is copied.

## Design rules (from the v2 design system, tokens.json v4)
- Colours, type, spacing, radii and shadows only from `src/theme/tokens.ts`.
- Modes: Join violet, Host teal, Explore amber. Nearby is a view (swipe left), not a mode. pop and sun only with ink text. Safety red only for safety.
- Text through `T` with a `v` style (display, title, heading, subhead, body, label, caption). Baloo Chettan 2 only. Never below 14 px.
- Every button is a 52 px pill with a 4 px lower edge in the mode's deep colour. Tap targets at least 44 px.
- Motion: only transform and opacity, springs from `src/theme/motion.ts`, respect reduced motion. No Lottie, no animated blur or shadows.
- WCAG 2.1 AA: labels on every control, 4.5:1 text contrast, colour is never the only signal.

## Product rules
- Members pay the ticket plus a 1% payment fee, always shown before paying (`priceWithFee`). Koottu absorbs 1.36%.
- Partner events are booked with their own host; Koottu forms groups to go together (minimum 2, recommended 4) and warns about last-minute cancellations.
- 1-on-1 and different-gender matching are opt-in only; gender is never used to rank anyone. First 1-on-1 meet in a public place before 9 pm.
- Trust scores stay private; only badges show. People are never map pins.
- Copy: English, warm, short, sentence case. Never assume gender. Never show "Spark".

## Checks
- `npm run typecheck`, then `npx expo export -p web --output-dir /tmp/v2web` and screenshot changed screens only.
- Branches `feat/...` or `fix/...`, PR into `main`.
