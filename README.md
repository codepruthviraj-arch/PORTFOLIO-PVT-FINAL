# Portfolio

This is my portfolio website. I built it with help from Codex.

Website: https://prithvii.vercel.app

## Tech stack

React, TypeScript, and Vite.

## Local development

Install Node.js and npm, then run:

Clone: `git clone https://github.com/codepruthviraj-arch/PORTFOLIO-PVT-FINAL.git`

Install: `cd PORTFOLIO-PVT-FINAL` and `npm install`

Start the development server: `npm run dev`

## Editing case studies

Edit the `projects` array in [src/lib/content.ts](src/lib/content.ts). Its order controls the gallery and the “Next project” link, which wraps to the first entry. Keep each slug unique and stable because it forms the public URL `/work/<slug>`.

To add videos, put a `videos` array on the project. This example uses existing entries from the event campaign.

```ts
videos: [
  { source: "x-2LphCY0ig" },
  { source: "https://vimeo.com/1236281801?share=copy&fl=sv&fe=ci" },
],
```

Use a bare YouTube ID, a numeric Vimeo share URL, or a full `https://player.vimeo.com/video/…` URL to preserve player options. Entries appear in array order. Set `title` for a descriptive iframe label or leave it out to use the project name and video number. Set `allowAutoplay: true` only when the player needs autoplay permission. Omitting `videos` or leaving it empty shows the site's existing fallback short.

## Contributing

Please open an issue for bugs or ideas. For changes, open a pull request with a description and how you tested it.

- Run `npm test` for the Vitest suite and `npm run lint` for ESLint.
- Run `npm run build` to check the production build.
- For case study changes, open the gallery, follow the project link, and check the video order and “Next project” link on narrow and wide screens. The automated tests check iframe attributes without playing remote media.
- Edit routes in `src/routes/`. The router generates `src/routeTree.gen.ts` automatically.

## License

Licensed under the [MIT License](LICENSE).
