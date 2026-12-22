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