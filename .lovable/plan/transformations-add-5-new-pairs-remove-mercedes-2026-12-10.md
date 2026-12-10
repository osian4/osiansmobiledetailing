# Transformations: add 5 new pairs, remove Mercedes

## What changes
- Remove the Mercedes headlight pair (currently top right).
- Add 5 new before/after pairs, matched by file name:
  1. GT-R interior
  2. Range Rover rear
  3. Range Rover wheel
  4. Range Rover boot
  5. Range Rover interior
- Final gallery: 8 pairs — Abarth, Seats, Wheels, then the 5 new ones.
- Same slider as now: starts on Before, drag right to reveal After, green/grey labels, no captions.

## Fitting them on the page
- Desktop: 4 across in 2 neat rows, filling the section width.
- Tablet: 2 across (4 rows).
- Phone: 1 per row, full width, as now.

## Technical details
- Copy the 10 uploaded photos into `src/assets/` as local imports (project rule: gallery photos are bundled locally), resized/compressed for web.
- Edit the `transformations` array in `src/pages/Index.tsx`: drop Mercedes imports/entry, add 5 entries with Telford-detailing alt text; delete the unused Mercedes files.
- Grid: `grid gap-4 sm:grid-cols-2 lg:grid-cols-4` within `max-w-7xl`.
- Update the Transformations memory to list the new pairs.

## Verification
- Build check, then browser check on desktop and phone: 8 sliders shown, each starts on Before, dragging reveals After, no Mercedes.
