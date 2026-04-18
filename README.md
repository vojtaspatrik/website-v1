# Vojtas Medical Art portfolio rebuild

This is a static portfolio website scaffold based on the current structure of vojtasmedicalart.com, rebuilt with a stronger specialist positioning and a cleaner case-study-oriented layout.

## What changed

- Replaced the brochure-style homepage with a stronger hero and clearer positioning
- Kept the existing project set and restructured it as expandable gallery-driven case studies
- Rebuilt services into clearer offer categories
- Removed the unfinished feel of the original services page
- Simplified the contact section to reduce friction
- Added a gallery lightbox and project filtering
- Added a small animated "Hi" in the hero section

## Files

- `index.html` — main site markup
- `styles.css` — styling
- `app.js` — filtering, gallery, navigation, contact form mailto handling
- `data/projects.js` — editable project and media data model
- `assets/images/*.svg` — placeholder project covers and gallery panels

## How to edit content

### Project data
All portfolio items live in `data/projects.js`.

Each project has:
- `title`
- `category`
- `summary`
- `deliverables`
- `tags`
- `cover`
- `media[]`

To swap placeholders for your real work, replace the image paths in `cover` and `media[].src` with your actual image or video files.

### Contact details
Contact links are in `index.html` under the `#contact` section.

### Styling
Site colours, spacing, and radii are controlled in the `:root` block at the top of `styles.css`.

## Suggested next pass

1. Replace placeholder SVGs with real project stills and motion thumbnails
2. Add project-specific writeups with tools, role, client context, and output type
3. Split into separate pages if you want recruiter-only work or password-protected content
4. Connect the form to Formspree, Netlify Forms, or a custom backend if you want real submissions instead of `mailto:`

## Notes

This version is intentionally static and portable. You can host it on Netlify, Vercel static hosting, GitHub Pages, or any standard web host.
