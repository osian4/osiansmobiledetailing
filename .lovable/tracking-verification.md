# Google Tag Manager consent installation

- Requested scope: supplied Google Tag Manager container GTM-5MR24VJK on the homepage and booking page with a consent banner. No Google Ads conversion event or account changes requested.
- Container contents: unverified — the user could not confirm what tags are configured inside GTM-5MR24VJK. Because the container may hold advertising tags, neither purpose alone permits it: the container loads only when both analytics and advertising are accepted.
- Basic consent route: the container loads only when the shared consent gate permits it. UK and other consent-required or unresolved regions wait for acceptance; other regions may run without a banner unless either purpose is rejected. Global Privacy Control blocks the container everywhere.
- One banner, equal Accept/Reject actions, separate analytics and advertising switches, saved choices, permanent settings link and dedicated privacy page.
- Consent defaults precede other scripts. The container has a single initializer and no manual route page-view events; history-based page changes rely on whatever page-view tag is configured inside the container.
- Tests: 5 consent tests, 4 GTM tests and 4 existing pricing tests passed. Type check clean.
- Browser checks verified: banner on first visit with no container before an answer, rejection keeps the container off, acceptance loads exactly one `gtm.js?id=GTM-5MR24VJK` script and a `_ga` cookie appears (so the container's own Google tag ran), the booking page keeps the saved acceptance, withdrawing advertising removes the container, clears accessible Google cookies and reloads into the blocked state, and a reload stays blocked. No console errors.
- Unverified: which tags actually fire inside the container, and whether Google Analytics or Ads reports receive data. This does not claim advertising conversion tracking or attribution.
- Changes are not published by this installation. External hosting needs the updated source deployed.
