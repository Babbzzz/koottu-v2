# Koottu v2, short PRD

Full version: Claude Doc "Koottu v2 PRD (for approval)", approved 13 Dec 2026.

- **Four experiences:** Join (find and book, get matched), Host (create, pick a space, invite friends first), Explore (local shops with offers), and Nearby (to the left: swipe right or tap the map button; everything around you on a map and list).
- **Event sources:** Koottu events (paid through Koottu, held by Razorpay Route until the event) and partner events (booked with their host; Koottu forms the group).
- **Friends:** after a shared check-in, both agree. Hosts invite friends and past attendees first.
- **Matching rounds:** host invites, then best fit (12 h), then the next 1.5x (6 h), then open to all. Fairness boost for anyone who missed out. Pods of 4 to 6 inside big events.
- **Score:** interests 30%, reliability 20%, energy and size fit 15%, fairness 15%, ties 10% (capped), distance and time 10%. Hard rules first: blocks, audience rules, 18+.
- **Trust:** private 0 to 100 score; badges New, Member, Trusted host, Steward. Hosting ladder: free host (8 people, public places), host (20, paid), trusted host (50), partner (business KYC).
- **Ratings:** event stars, host thumbs, private "would go again" per person, reports go to moderation.
- **Data:** first name, verified phone, 18+ ID check, home area, 5 interests, energy 1 to 5, group size, time windows, budget, languages. One optional micro-question a week. Never: religion, caste, politics, income, contacts, location history.
- **Fees:** member pays 1% (shown), Koottu absorbs 1.36%; Koottu fee 10% of tickets (5% introductory) from the host's share. Refund in full up to 24 h before.
- **Mocks until live:** Razorpay (test mode), Playspots, Famto.
- **Build phases:** 0 foundations, 1 API + database + onboarding, 2 Join, 3 Host, 4 Nearby map (MapLibre + OSM), 5 Explore, 6 matching, ratings, trust, friends, 7 MCP server, admin, security and accessibility audit.
