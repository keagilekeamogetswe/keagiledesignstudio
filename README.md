# Keagile Design Studio

## Present the site

Run `npm.cmd run showcase` in the project folder on Windows and open [the local presentation](http://127.0.0.1:3510). Keep that terminal running. If the site is already open there, you can use the running copy.

Use Chrome or Edge in full screen (F11). Start at the top of the homepage. The right and left arrow keys step through the story. The mouse wheel, trackpad and scrollbar let you move at your own pace.

- Pause on the pencil sketch. Scroll slowly to reveal the materials and then the furnished room.
- In the four studies, use the round buttons for additional photographs. Selecting a study moves the scroll position to that scene.
- In Selected work, open Kganya Weave or Homes with a story. The silent films loop in view. Click or tap a film to pause or resume it, or to start it with reduced motion enabled. Use browser Back to return to the portfolio.
- Finish with Step into your dream space. The brief stays in the browser. The visitor reviews and copies it, then sends it through Instagram.

The site serves its fonts, photographs and clips locally. Social and press links need internet access. On shorter screens and with reduced motion enabled the project list stacks vertically and the study buttons remain available.

## Development

Use Node.js 22 or 24. On a fresh checkout run `npm ci --legacy-peer-deps` to install the locked dependencies. Start the development server with `npm run dev` and open [localhost](http://localhost:3000).

Run `npm run lint` to check the code. After editing, stop the showcase server and run `npm run build` before starting it again.

## Static export

Run `npm run build` to generate the static site in `out/`. Publish the contents of that folder to a static web host; a Node.js server is not required. Routes are exported as directories with `index.html` files.

This export uses unoptimized local images. Features that require a Next.js server at request time are not available in static hosting.

- Studio links, project descriptions and service information live in `app/home/studio-content.ts`.
- Add numbered JPGs to `public/img/meterial/{category}/{category}-{number}.jpg`. Keep the existing spelling of the directory name.
- The production routes include `/work`, individual `/work/[slug]` stories, `/studio`, `/studio#press`, `/services` and `/enquire`.
- Before any public deployment, move any private source material out of `public/unprocessed`. Everything under `public` can be served directly by Next.js.
