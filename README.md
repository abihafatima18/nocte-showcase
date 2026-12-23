# Nocte: Scroll-Driven 3D Product Landing Page

A front-end-only landing page for a fictional perfume, **Nocte Eau de Parfum**. The hero is a 3D bottle that rotates, zooms and explodes into its parts as you scroll. Below it are About, Services, Reviews and Contact sections, plus a header and footer. There is no backend, no payment and no real form submission: the bag and variant selection live in React state, and the contact form only validates and shows a message.

## Page sections

| Section | Anchor | What it does |
| --- | --- | --- |
| Header | fixed | Brand, links to each section, Specs drawer, bag counter. Collapses to a Menu button below 1024px |
| Hero and product story | `#top` | Pinned 3D scroll story, four panels, finish picker and Add to bag |
| About | `#about` | Brand story and three stats |
| Services | `#services` | Three service cards |
| Reviews | `#reviews` | Three sample reviews with star ratings |
| Contact | `#contact` | Form with client-side validation and a demo success message, plus email and hours |
| Footer | none | Brand, links, concierge email, copyright |

Sections fade in as they scroll into view (`hooks/useReveal.js`). The copy for every section lives in `src/data/landing.js`, so edit it there.

## Setup

Requires Node 18 or newer.

```bash
npm install
npm run dev       # local dev server, usually http://localhost:5173
npm run build     # production build into dist/
npm run preview   # serve dist/ locally to test the production build
```

## 3D approach: React Three Fiber, procedural model

I chose **Option B (React Three Fiber)** and built the bottle from code instead of loading a model file.

- Every part is a `LatheGeometry` or `CylinderGeometry` (see `src/components/three/Bottle.jsx`): the glass flacon, liquid, collar, cap and label.
- The label wordmark is drawn onto a canvas texture at runtime.
- The environment lighting comes from three.js's bundled `RoomEnvironment`, so nothing is fetched over the network.

The benefit is that the site has no model, texture or video files to load, which keeps it fast and makes the 3D code easy to read. The trade-off is that procedural geometry looks less realistic than a photogrammetry or studio-rendered model. To use a real `.glb`, swap the `Bottle` component for a `useGLTF` version and keep the same `stateRef.explode` contract.

## How the scroll story works

`src/components/ScrollStory.jsx` renders a tall track, four viewport-heights per panel, with a sticky stage inside it.

| Panel | Scroll centre | 3D behaviour |
| --- | --- | --- |
| 1. Hero | 0.125 | Bottle turns slowly, camera pulls in |
| 2. Silhouette | 0.375 | Camera orbits higher |
| 3. Internal view | 0.625 | Camera moves in close, cap and collar lift off, label expands |
| 4. Final showcase | 0.875 | Bottle reassembles, camera pulls back, finish picker and CTA appear |

Scroll progress (0 to 1) is kept in a ref, not React state, so scrolling never re-renders the React tree. The camera and explode values are keyframed in `ProductScene.jsx` and eased with frame-rate-independent damping.

## Component structure

```
src/
  App.jsx                    Wires preloader, smooth scroll, scene and drawers
  main.jsx
  index.css                  Tailwind theme (colours, fonts) and small global rules
  components/
    Preloader.jsx            0 to 100% overlay until fonts and the first 3D frames are ready
    Navbar.jsx               Header: section links, Specs, bag counter, mobile menu
    Footer.jsx               Footer: brand, links, concierge email, copyright
    ScrollStory.jsx          Scroll track, sticky stage, panel cross-fades
    Hero.jsx                 Panel 1
    FeaturePanel.jsx         Panels 2 and 3
    FinalShowcase.jsx        Panel 4: finish picker, price, Add to bag
    VariantSelector.jsx      Finish switch, shared by the showcase
    DrawerShell.jsx          One slide-over shared by specs and bag
    SpecsDrawer.jsx          Specification list
    MockBag.jsx              Bag with quantity controls (no checkout)
    landing/
      About.jsx              About section with stats
      Services.jsx           Service cards
      Reviews.jsx            Sample review cards
      Contact.jsx            Contact form (validation only) and contact details
    three/
      ProductScene.jsx       R3F canvas, camera rig, scroll keyframes
      Bottle.jsx             Procedural bottle with explode parts and colour easing
  context/StoreContext.jsx   Variant, bag and drawer state (useReducer)
  hooks/
    useLenis.js              Lenis smooth scrolling (with anchor links), synced to GSAP's ticker
    usePreloader.js          Loading progress and minimum display time
    useReveal.js             Fade-in on scroll for elements marked data-reveal
  lib/gsap.js                GSAP + ScrollTrigger registered once
  data/product.js            Variants, specs, copy for each panel, price formatting
  data/landing.js            Copy for About, Services, Reviews and Contact
  utils/math.js              Keyframe sampling, smoothstep, clamp
```

## Performance and cleanup

- **Assets:** none to load. The only network requests are the Google Fonts stylesheet and the page itself.
- **Pixel ratio:** capped at 1.5 on phones and 2 on desktop.
- **Antialiasing:** disabled on phones.
- **Render pausing:** an IntersectionObserver stops the WebGL loop when the showcase scrolls out of view.
- **Cleanup:** every `useEffect` that creates something returns a teardown. Lenis is destroyed and its GSAP ticker callback removed. ScrollTrigger instances are killed. Materials, textures and the environment map are disposed. R3F disposes JSX-created geometries on unmount.
- **Reduced motion:** when `prefers-reduced-motion` is set, Lenis is skipped and the scroll cue stops animating.
- **Mobile:** below 768px the bottle is scaled down and raised above the copy. Panels switch to a bottom-aligned layout.

## Deployment (Vercel or Netlify)

Both platforms detect Vite automatically.

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node version:** 18 or newer

On Vercel, import the GitHub repository and deploy. On Netlify, use "Import from Git" with the same settings.

## Known limits

- The bottle is procedural, so it will look more stylised than a studio render.
- Google Fonts (Cormorant Garamond and Inter) load from the network. If they fail, the site falls back to Georgia and the system sans-serif, and the label redraws once the display font is ready.
- "Add to bag" and the bag are demo-only. Nothing is stored between visits.
- The reviews are sample text. Replace them in `src/data/landing.js` with real customer reviews before launch.
- The contact form checks its fields and shows a message, but sends nothing. To receive messages, connect it to an email service or an API in `Contact.jsx`.
