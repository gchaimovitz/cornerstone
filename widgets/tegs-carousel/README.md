# TEGS Responsive Carousel

Custom BigCommerce Page Builder widget introduced with the TEGS Cornerstone 6.23.0 carousel modernization.

## Widget registration

- Name: TEGS Responsive Carousel
- Widget template UUID: `8a89bdd2-e3ba-4679-978e-2432e2f934af`
- API endpoint: `/stores/{store_hash}/v3/content/widget-templates`
- Required API permission: Content — Modify
- Template source: `template.html`
- Schema source: `schema.json`

Use POST for initial registration and PUT with the existing widget template UUID for updates. Never commit API credentials to Git.

## Theme configuration

1. Enable Show Carousel in Page Builder.
2. Enable Use TEGS Responsive Carousel.
3. Place the widget in the `home_tegs_carousel` region.
4. Remove surrounding Page Builder padding for full-width rendering.
5. Configure desktop and mobile banners.
6. Save and publish.

Disabling Use TEGS Responsive Carousel restores the native Cornerstone carousel.

## Banner specifications

| Device | Dimensions | Aspect ratio |
|---|---|---|
| Desktop | 1920 × 600 px | 16:5 |
| Mobile | 800 × 800 px | 1:1 |

Mobile images are selected below 551px. Supply descriptive ALT text and destination URLs.

## Promotion scheduling

Each slide supports optional start and end dates using YYYY-MM-DD format.

- Scheduling uses America/Toronto time.
- Start and end dates are inclusive.
- Blank dates impose no corresponding restriction.
- Invalid or reversed dates exclude the slide.
- Scheduling is evaluated on page load using the client clock.
- Maintain at least one evergreen banner to prevent the carousel from collapsing when all promotions expire.

## Known limitations

- Play/Pause may overlap the floating search control.
- Disabling Play/Pause while autoplay is enabled presents an accessibility concern.
- Reduced-motion preferences disable autoplay.
- Expired banner images may still be downloaded.
- Widget registration, placements, banner images and Page Builder settings are stored in BigCommerce, independently of Git.

## Production validation — December 22, 2026

- Automated tests: 198 passed.
- Stencil compilation and bundling: passed.
- Desktop and mobile production testing: passed.

| Metric | Desktop | Mobile |
|---|---:|---:|
| CLS | 0.0021 | 0.0141 |
| LCP | 2.18 s | 2.20 s |
| FCP | 1.81 s | 1.91 s |

These are throttled laboratory measurements, not real-world field data. INP remains unverified.

A residual 44px mobile content shift remains documented for future investigation.

## Rollback

Disable the custom carousel setting to restore the native carousel, or reactivate the previous production theme.

Previous stable Git release: `tegs-cornerstone-6.23.0-refactor.1`.

## TEGS Carousel — Configurable Transitions (carousel.2)

### Page Builder Settings

| Setting | Default |
| --- | --- |
| Autoplay | Enabled |
| Slide duration | 5000 ms |
| Transition type | Crossfade |
| Transition duration | 600 ms |
| Navigation arrows | Enabled |
| Pagination dots | Enabled |

Supported transitions:

- Crossfade (`fade`)
- Horizontal slide (`slide`)
- Instant (`none`)

Transition duration is limited to 0–2000 ms. Invalid or missing transition settings fall back to crossfade at 600 ms.

### Accessibility

- Autoplay pauses on hover and focus.
- The browser's `prefers-reduced-motion` preference disables autoplay and animated transitions.
- Windows Animation effects settings can influence this browser preference.
- Single-slide carousels do not autoplay or display navigation controls.

### Implementation

- `widgets/tegs-carousel/schema.json`
- `widgets/tegs-carousel/template.html`
- `assets/js/theme/common/carousel/index.js`
- `assets/js/theme/tegs/carousel-transition.js`
- `assets/js/theme/tegs/carousel-transition.spec.js`

Page Builder controls use boolean and select schema types. Existing responsive image sizing and Eastern Time promotion scheduling are retained.

### Production Validation — December 22, 2026

- 226 automated tests passed across 17 suites.
- Stencil bundle and hosted theme deployment successful.
- Reduced-motion protection verified in Chrome on Windows.
- Production widget template and version UUIDs retained.
- All five original slide configurations preserved.
- Production autoplay and crossfade confirmed working.
- Temporary test widget template removed.
- Original widget template, schema, 179 widget records and 179 placement records backed up outside the repository.

Production widget template UUID: `8a89bdd2-e3ba-4679-978e-2432e2f934af`.

### Rollback

The previous theme release is `tegs-cornerstone-6.23.0-carousel.1`. For a complete rollback, restore the previous theme and, if required, the backed-up widget template, schema and configuration. Widget templates are store-level resources and are not automatically rolled back when switching themes.

Post-deployment Core Web Vitals field validation remains pending.