# Al Homsi Aluminium & Glass

Static website for the aluminium frames, glass, and kitchens & interiors workshop in Al Aras (Industrial Area), Al Ain.

## Pages

- Home — `index.html`
- About — `about.html`
- Contact — `contact.html`
- FAQ & booking — `faq.html`
- Finishes & materials — `finishes.html`
- How we work — `how-we-work.html`
- Project ideas — `project-ideas.html`
- Services — `services.html`
- Aluminium frames — `services/aluminium-frames.html`
- Glass — `services/glass.html`
- Kitchens & interiors — `services/kitchens-interiors.html`

## Deployment

Import the repository into Vercel as a static project with the Other preset and the repository root as the project directory. Deploy directly with zero install or build steps. The included configuration publishes the root, retains the .html URLs and serves the custom 404 page for missing addresses.

The configured origin is `https://al-homsi-aluminium.vercel.app`. When moving domains, run `node scripts/set-site-url.mjs https://real-domain` before deployment. It updates the HTML metadata, sitemap, robots file and this README. Running it again with the same origin is safe.

## Mobile loading

Responsive WebP images have srcset, sizes and intrinsic width and height. Each photo hero has a matching high-priority preload and high fetch priority on the image. Images below the hero load lazily with asynchronous decoding. The single stylesheet uses self-hosted WOFF2 fonts with font-display swap. Each page preloads the fonts used above the fold. JavaScript is deferred.

Run `node qa/check.mjs`, `node qa/sloplint.mjs` and `node qa/lh.mjs` from the repository root with the shared QA dependencies and Chrome available. Lighthouse records mobile scores and layout shift per content page.

## Content notes

The owner still needs to confirm the WhatsApp number 056 666 9663. The Google rating could not be read live, so the closing section links to “Read our reviews on Google” without displaying a star rating. Photographs marked “Style inspiration” illustrate ideas and do not depict the client's work.
