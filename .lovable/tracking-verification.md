# Google Analytics consent installation

- Requested scope: supplied GA4 measurement ID G-HLXHECEMEB on the homepage and booking page with a consent banner. No Google Ads conversion event or account changes requested.
- Basic consent route: Google Analytics loads only when the shared analytics gate permits it. UK and other consent-required or unresolved regions wait for acceptance; other regions may run without a banner unless rejected. Global Privacy Control blocks the tag everywhere.
- One banner, equal Accept/Reject actions, optional analytics switch, saved choices, permanent settings link and dedicated privacy page. No advertising purpose is used because no advertising tag or conversion was installed.
- Consent defaults precede other scripts. The tag has a single initializer and no manual route page-view events; history-based page changes rely on GA4 enhanced measurement remaining enabled.
- Tests: 5 consent tests and 4 existing pricing tests passed. Browser checks verified UK pre-answer blocking, rejection, acceptance, saved acceptance on booking, withdrawal, reload blocking, Global Privacy Control, mobile layout and readable privacy-page access. No runtime errors observed.
- Google tag script returned HTTP 200 and configuration used G-HLXHECEMEB. No collection requests were observed during the browser check; Google Analytics receipt and reporting remain unverified. This does not claim advertising conversion tracking or attribution.
- Changes are not published by this installation. External hosting needs the updated source deployed.