Keep before/after interaction in the reusable BeforeAfterSlider component so all gallery comparisons share initial state and accessible controls.
Bundle gallery photographs as local imports so standalone hosting serves the same images as the preview.
Use the shared consent module for all analytics permissions and load the Google tag once through the consent-aware initializer; this keeps both pages and withdrawals consistent.
Gate the combined Google Tag Manager container on both analytics and advertising permission, and refresh after withdrawal to unload executed container code; unverified container tags must not inherit analytics-only permission.
Keep one app-wide cookie banner and a separate privacy route so visitors can read the policy before choosing.