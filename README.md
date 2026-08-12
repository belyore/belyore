# belyore

> **Terminal advertising, responsibly.**

**belyore** places beautiful, unskippable 30-second ads in the one place developers cannot look away from: the terminal, mid-install. Packages stay free. Maintainers get paid. You watch the whole thing.

**Official website:** [belyore.com](https://belyore.com/)

## Highlights

- A responsive, editorial landing page for the belyore product
- Animated terminal simulation with countdown and playback controls
- Showcase, formats, pricing, roadmap, and notes sections
- Anchor navigation with an accessible mobile menu
- Dark terminal atmosphere with inline SVG and CSS-generated visuals
- Reduced-motion support and SEO metadata for the official site

## Run locally

Requirements: Node.js 20+ and npm, pnpm, or another compatible package manager.

```bash
npm install
npm run dev
```

The development server will print the local URL. Create a production build with:

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  App.tsx       # Product page and interactive sections
  index.css     # Design tokens, layout, motion, and responsive styles
  main.tsx      # Application entry point
public/
  favicon.svg
```

## License

MIT © belyore