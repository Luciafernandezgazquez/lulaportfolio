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

### PaMí

PaMí is available at /projects/pami from its carousel card, with its own Vercel rewrite for direct requests and refreshes. src/pages/Pami.jsx and Pami.css compose the page from src/data/pami.js: main artwork and year, the synchronized label slideshow beside the vertical Label Design heading, the description, the front and back bottle compositions, and the Branding and Packaging badges. The page passes its own categories to ProjectLayout, so the carousel keeps its existing Branding label.

Sizing follows Komvida. The editorial column is 83% of the content width, capped so the header and 16:9 artwork fit the first viewport. Every measurement from the 1440 px design (1320 px column) is expressed in --px, one design pixel at the rendered column width, via container query units. At 1440 × 900 each element sits within 1–2 px of the design scaled to that column. Copy stays at 18 px with the same line breaks as the design.

ImagePairSlideshow keeps all three label pairs mounted and drives the front and back frames from one shared index. Every 3 seconds it decodes both upcoming images, then changes the index, so both labels swap in the same frame with no transition or blank frame. Hover never pauses it. Controls appear on hover or focus: previous, pause/resume and next, plus arrow keys. Reduced motion disables autoplay but keeps manual navigation.

All page images are served from public/images/pami with lowercase ASCII names: pami-main-artwork.jpg, pami-label-{red,white,rose}-{front,back}.jpg and pami-bottles-{front,back}-{900,1800}.png. The accented PAMÍ_PROJECT folder can be requested in two Unicode spellings, and Safari failed to load images from it. The originals stay in public/PAMÍ_PROJECT.

The bottle mockups are 18 MB, 11673 × 8253 px PNGs. The web copies are transparent PNGs at 900 and 1800 px. AVIF was dropped because Chrome decodes large macOS-encoded AVIFs with transparency as fully transparent. Both use the same symmetric crop (x 2436–9236, y 900–7350), and CSS margins restore the remaining canvas spacing.

The original green PaMí artwork is not in the project. pami-main-artwork.jpg is an interim crop from the design screenshot, excluding its drop shadow. Replace it with the original export of the same name.

Every page image has a max-height of the viewport minus the header, with object-fit: contain. Label frames take their size from their first image rather than a fixed ratio.

### Wilder

Wilder is available at /projects/wilder from its carousel card, with its own Vercel rewrite. src/pages/Wilder.jsx and Wilder.css compose it from src/data/wilder.js. It uses the same 83% editorial column and --px design units as PaMí. Inside the two research columns, --col is one design pixel of a 640 px column, so the scattered sketch layout scales as a unit on mobile.

- Hero: WILDER_SLIDESHOW6.
- Intro: the poster beside the copy, the year and the trimmed social mockup.
- Slides: ProjectSlideshow rotates WILDER_SLIDESHOW1, 2, 3 and 4. WILDER_SLIDESHOW5 (Spatial Experience) is static. The updated slide files are matched to their slots by content, not number, and their URLs carry a ?v=2 cache-busting query.
- Sketches: five sketches scale to 1.06 on hover, each with its zone dot.
- AI images: CrossfadeSlideshow fades between them every 3 seconds.
- Floor plan: the legend and plan, with the plan shown in multiply blend so its white background takes the page colour.

Zone colours are shared by the legend and the sketch dots. The flower-grid sketch (IMG_7652) is anchored to the yellow dot, which appears on its own in the design.

Web copies with lowercase ASCII names live in public/images/wilder. Originals stay in public/WILDER_PROJECT. The floor plan came from ~/Downloads (floorplan-correctie-def-crop-blowup-756x1551-aangepast-628x1288.jpg).

ProjectSlideshow now imports its own ProjectSlideshow.css. Komvida.css keeps only Komvida’s slideshow size, scoped to .komvida.

### Peter Pan

Peter Pan is available at /projects/peter-pan from its carousel card, with its own Vercel rewrite. src/pages/PeterPan.jsx and PeterPan.css compose it from src/data/peterPan.js. Every image is static. The page is a size container, so --px (one design pixel of the 83% editorial column, capped by the hero's aspect ratio) also sizes the full-bleed footer band.

- Hero: PETER_PAN1.
- Second row: PETER_PAN2 (poster and small cover) and PETER_PAN3 (gradient circle) at their design positions, with 2026 at the bottom right.
- Grid: PETER_PAN5 (open spreads), PETER_PAN4 (stacked books), the description centred beside PETER_PAN6 (floating books).
- Footer: an edge-to-edge band in #95BFE7, the background colour of PETER_PAN7, with the silhouette trimmed from that image and an outlined white Editorial pill.

ProjectLayout accepts optional footerArt, and ProjectParagraphs supports { br: true } for a forced line break. The design breaks before “the fear of growing up”; on mobile that break is hidden.

Web copies with lowercase ASCII names live in public/images/peter-pan. Originals stay in public/PETERPAN_PROJECT. PNGs are trimmed only to their visible content or flat background.

### On Bloom

On Bloom is available at /projects/on-bloom from its carousel card, with its own Vercel rewrite. src/pages/OnBloom.jsx and OnBloom.css compose it from src/data/onBloom.js, and the images live in public/images/on-bloom. The hero mockup fits the viewport uncropped. A reveal area follows, about 1.5–2 viewport heights tall, with the description at its top left and 2026 beside it. The description keeps the design's line breaks on desktop and wraps naturally on mobile. The footer image spans the full width, with the Photography and Editorial pills centred over it.

src/components/projects/PhotoReveal.jsx (geometry in revealLayout.js) reveals the 21 photographs once each, in random order:
- With a mouse, a photo appears at the cursor after every 140 px of movement. It fades in over 0.3 s from 95% scale and stays in place.
- Photos are 150–260 px wide (portraits 140–175 px) and scale with the area.
- Photos keep 24 px clear of every element marked data-reveal-avoid. They never touch each other and stay fully inside the area. A blocked spot is skipped until the next movement.
- Each photo remembers where it first appeared. Resizing re-lays the photos from those positions, so they never permanently move or disappear.
- On touch screens, taps reveal photos, and so does scrolling, with the step scaled so one pass reveals them all.
- Reduced motion places every photo at once in a stable scattered layout.
- A "Show all photographs" button appears on keyboard focus.

### Starbucks

Starbucks is available at /projects/starbucks from its carousel card, with its own Vercel rewrite. src/pages/Starbucks.jsx and Starbucks.css compose it from src/data/starbucks.js, and the images live in public/images/starbucks. Every image is static.
- The hero is STARBUCKS_1 trimmed to the three posters, with the shadows between them flattened onto the page background. It fits the first viewport. On narrow screens the three posters are stacked from separate crops; picture sources stop each layout downloading the other's images.
- An interactive Three.js cup sits on the left, in the static cups mockup's box (src/components/projects/Cup3D.jsx and cupScene.js). It is a tapered paper cup with a rolled rim and a ridged black lid. CUP_PRINT (starbucks-cup-print.webp) is tiled in a staggered pattern and mapped log-polar on the unrolled cone, so the artwork is never stretched. Soft key lighting and a contact shadow match the mockup, and the background stays transparent. The cup turns slowly; dragging or the arrow keys spin it, and it renders only while on screen. Three.js loads as a separate chunk on this page only. Without WebGL, or with reduced motion, the static mockup (STARBUCKS2) is shown instead. The right-aligned text keeps the design's line breaks on wide screens, and 2026 sits level with the bottom of the cups. On narrow screens the text follows the cups.
- The poster wall (STARBUCKS_3) is centred, followed by the flat illustrations (STARBUCKS_4, 5 and 6: US Open, Fourth of July, Christmas) in a centred row of three.

### STAP

STAP is available at /projects/stap from its carousel card, with its own Vercel rewrite. src/pages/Stap.jsx and Stap.css compose it from src/data/stap.js, and the media live in public/images/stap.
- The hero (STAP_1) fits the first viewport, with 2026 right-aligned below it.
- The configurator recording plays on the left (906 of 1320 design px), through src/components/projects/LoopingVideo.jsx: autoplaying, muted, looping and inline, with no controls. The muted attribute is set directly for iOS.
  - The MP4 is H.264, 1920 × 1084, about 3 Mbit/s and 8.3 MB, with no audio and its index at the start of the file. The recording's 4 px grey top edge is trimmed.
  - It is an interim encode made with macOS AVFoundation because ffmpeg was not installed; re-encode with ffmpeg once available. VIDEO_STAP.mov stays in public/STAP_PROJECT as the backup.
  - The poster is the first frame. Reduced motion shows the configurator's final frame as a still.
- The video is a link to the live configurator (https://my-lamp-omega.vercel.app), opening in a new tab, with a pointer cursor, a 1.02 hover scale (none with reduced motion) and a focus outline.
- The right-aligned text keeps the design's line breaks on wide screens, and the UX/UI and 3D pills sit 194 design px below the video. On narrow screens the video goes full width above the text.

All seven project detail pages are built.
