# Venthus Content Guide

Quick map for where business content is managed before launch.

## Primary Content Sources

- `src/data/siteContent.js`: brand voice, page intros, philosophy, CTA labels, trust stats.
- `src/data/services.js`: service titles, descriptions, highlights, and icon mapping keys.
- `src/data/portfolio.js`: project entries, categories, tags, featured status, image paths.
- `src/data/testimonials.js`: testimonial quotes and client identity fields.
- `src/data/contact.js`: contact details, office hours, consultation label, social links.

## Placeholder Assets To Replace

- `/assets/placeholders/hero-event.jpg`
- `/assets/placeholders/about-team.jpg`
- `/assets/placeholders/project-01.jpg`
- `/assets/placeholders/project-02.jpg`
- `/assets/placeholders/project-03.jpg`
- `/assets/placeholders/project-04.jpg`
- `/assets/placeholders/project-05.jpg`
- `/assets/placeholders/project-06.jpg`

## Metadata Files

- `index.html`: title, description, favicon path, OG/Twitter base tags.
- `src/hooks/usePageTitle.js`: per-page title pattern.

## Next Content Actions

1. Finalize real service copy in `src/data/services.js`.
2. Replace placeholder portfolio items and imagery in `src/data/portfolio.js`.
3. Replace testimonial placeholders in `src/data/testimonials.js`.
4. Confirm final contact details and social links in `src/data/contact.js`.
5. Final brand and CTA tone pass in `src/data/siteContent.js`.
