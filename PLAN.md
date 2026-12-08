# Lucía Fernandez portfolio

## Scope and architecture

The first stage delivers the Home page in the existing React and Vite application. Run `npm run dev` for local review, `npm run lint` for ESLint and `npm run build` for the production bundle in `dist/`.

| File | Responsibility |
| --- | --- |
| `src/main.jsx` and `src/App.jsx` | Mount React and render Home at the entry point. |
| `src/index.css` | Register the web font and define shared colour and typography variables. |
| `src/pages/Home.jsx` and `Home.css` | Compose the navigation, artwork, introduction and year. Own the responsive layout and visual treatments. |
| `src/components/Navigation.jsx` | Render the navigation from labels and optional destinations. |
| `src/components/Typewriter.jsx` | Animate the name, reserve its full width and respond to changes in motion preference. |
| `src/components/RotatingArtwork.jsx` | Track pointer angles and ease the artwork around its visible centre. |

## Visual identity and reference

The global background is `--color-background: #F2F3F1`. Text, the rule, the caret and navigation use `--color-primary: #EBB4A2`. The `--font-display` family uses the supplied Neue Haas Grotesk Display Pro 65 Medium WOFF at weight 500. The font filename in the original assets is `NeueHaasDisplay-Mediu.woff`.

At the 1440 × 1024 reference size, the composition has 60 px side margins. About and Projects sit at the upper right. The visible circle is centred near (706, 433) and spans approximately 616 px. The lower-left introduction uses 78 px type with 94 px between baselines. Its two lines read “Hi” and “I’m Lucía Fernandez”. The 243 px rule sits beside 2026 at the lower right.

## Implemented interactions

- The introduction starts with the full name. After a 1.8 second hold, the name erases at 60 ms per character. Following a 350 ms pause, the next name types at 90 ms per character. The cycle runs through Lucía Fernandez, Lula and Lu. A blinking caret follows the current text.
- An invisible copy of the full name reserves its width. The heading exposes a stable accessible name throughout the animation.
- The original artwork lives at `public/images/CIRCLE_HOME.png`. Its visible 950 × 947 px bounds start at (503, 238) in the 2000 × 1333 px PNG. CSS positions the original image inside those bounds so the rotor turns around the visible centre.
- Mouse movement anywhere on the page controls rotation. The first pointer position establishes the angle. Later movements accumulate the shortest signed angular difference. Time-based easing settles to the final angle and stops requesting frames.
- Touch leaves the artwork static. Reduced motion displays the full name without a caret and keeps the artwork in its initial orientation. Effects release listeners, timers and pending frames when their components unmount.
- Navigation uses Regular at rest and Bold on hover, keyboard focus or the active page. Each label reserves its bold width. About links to its page. Projects links to the carousel page.

## Responsive layout

The navigation, artwork and introduction occupy separate grid rows. The artwork scales against viewport width, height and the space available in its row. Landscape layouts keep the introduction and year on a shared baseline. Square and portrait layouts centre the artwork in the available space and place the year on a separate right-aligned row beneath the introduction.

## Review and next stage

- Home implementation, responsive styling and motion behaviours are complete.
- Review the local Home page against the supplied design. The written timing reference guided the name animation.
- Individual project pages remain pending.
- GitHub and Vercel publication are pending local design approval.

## About page

`src/pages/About.jsx` and `About.css` implement the 1440 × 1024 reference with a static Home logo, shared navigation, three right-aligned biography paragraphs in Neue Haas Display Roman and a lower-left CV link. About uses the Bold face in the active navigation state. The biography narrows and the page scrolls as needed on small screens.

Native links connect Home and About. The Vercel rewrite serves the React entry point for direct visits to `/about`. The CV pill switches from solid to outlined over 180 ms on hover or keyboard focus. It opens the supplied `/CV_LUCIA_FERNANDEZ.pdf` in a new tab.

## Projects page

The shared navigation connects Home, About and Projects. A scoped Vercel rewrite serves direct visits to /projects. The introduction, carousel and contact section follow the long desktop composition and stack on narrow viewports.

The project catalogue in src/data/projects.js stores the seven supplied artworks in filename order. Each project lists its assigned categories. Detail page paths are pending. The initial selection is the fourth card, matching the middle capsule in the reference. All cards preserve the original 940 × 840 composition.

ProjectCarousel tracks one fractional position outside React. Perspective, horizontal distance, depth and inward rotation follow that position. Repeated slots wrap beyond the visible stage. Mouse and touch dragging track directly, then settle to the nearest project. Neighbour clicks, keyboard arrows and indicators share the same 560 ms ease-out. Reduced motion snaps directly. The browser retains vertical touch scrolling.

Individual pages are pending. The carousel displays the nearest project’s category artwork from public/Buttons, keeping shared labels mounted between projects. The contact form validates required fields and email, then posts to the Portfolio Formspree endpoint with inline delivery feedback. The email and phone links work independently.

## Individual project pages

Komvida is available at /projects/komvida from its central carousel card. Its explicit Vercel rewrite serves direct requests and refreshes. The shared PortfolioHeader links back to Home and Projects. ProjectLayout provides the header and category footer, while each project chooses its own content and arrangement.

The catalogue entry references src/data/komvida.js for slide descriptions, mockups and editorial copy. ProjectSlideshow supports keyboard, click and touch navigation. It mounts the current image and immediate neighbours, keeps a fixed aspect ratio, and respects reduced motion. The Komvida page uses the two-column image grid and project-specific blue-grey copy. The billboard asset was recovered from page 2 of the original Komvida brand manual because the supplied 04 mockup JPEG was a single pixel.

Pamí, Wilder, Peter Pan, On Bloom, Starbucks and STAP detail pages remain pending.
