# FIKO Square — website

A destination for food and experiences. React + Vite site for the FIKO Square café.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
npm run preview  # serve the build
```

## Pages

The site uses a small hash router (`src/context/AppContext.jsx`), so it works on any static host with no server config.

| URL          | Page                          | File                    |
| ------------ | ----------------------------- | ----------------------- |
| `#home`      | Typed-logo intro → hero, story preview, experiences, journal, booking CTA | `pages/Home.jsx` |
| `#story`     | The Story of FIKO, scroll-lit text with a photo that changes as you read | `pages/About.jsx` |
| `#experiences` | Coffee, food, café dates, slow Sundays | `pages/Services.jsx` |
| `#gallery`   | Polaroids pegged on swaying bead chains, tap for a lightbox | `pages/Gallery.jsx` |
| `#enquire`   | Party hall booking for functions (name, email, phone + function type, date, time, guests, details) | `pages/Contact.jsx` |

## The intro

`components/common/Loader.jsx` reveals the logo letter by letter (F·I·K·O, then S·Q·U·A·R·E) with a blinking caret while it slowly zooms in, then the panel lifts away with a curved edge to reveal the hero photo. It plays only when a visitor lands on the home page, has a **Skip intro** button, and is reduced to a short fade for people who prefer reduced motion.

## Receiving hall bookings

The form has no backend yet. Open `src/utils/helpers.js` and paste a form endpoint (Formspree, Getform, your own API…) into `ENQUIRY_ENDPOINT`. Until then the form runs in preview mode and shows a note on the confirmation screen.

## Fonts

The display font is **Kalnia** (Google Fonts), the closest free match to the FIKO wordmark; **Jost** is used for body text and **Caveat** for handwritten captions. If you have the brand's own logo font, put the files in `src/assets/fonts/`, add an `@font-face` in `src/index.css`, and change `--display`.

## Editing content

- Experiences and the story text: `src/data/services.js`
- Gallery photos and captions: `src/data/gallery.js`
- Navigation: `src/data/navigation.js`
- Colours and fonts: the variables at the top of `src/index.css`
