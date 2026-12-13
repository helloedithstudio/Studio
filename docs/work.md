# Publishing a project

1. Save one clean desktop screenshot in `public/work/`. Aim for a landscape capture around 1440 × 850. Keep browser controls, personal data and credentials out of the frame. Use an image the maker has approved for public display.
2. Add one entry to `projects` in `lib/projects.ts`. Use a unique lowercase slug with hyphens. Array order controls the gallery and next-project navigation.
3. Use the actual pixel width and height. The same file supplies the cover, animated preview, detail page and social preview. The gallery applies colour, numbering and motion automatically. Each twelve-second loop reveals the interface and highlights the caption. Use `question` for a short opening line about the person using the product. For a custom moment, add a scene in `ProjectPromo.tsx` and scope its styles to the project slug.
4. Name the maker and project type. Label independent work accurately. Write one short caption, describe the visitor’s task and explain one design decision with a specific example.
5. Open the public deployment in a signed-out browser. Set `url` to its verified HTTPS address. Omit it for unpublished work so visitors can open the full-size screenshot. Keep repository and admin links out of this field.

Run `npm run build`. Check the gallery, direct case URL, external destination, contact dialog and next/back navigation on desktop and mobile. Verify keyboard focus, pause, replay and the still preview under reduced motion.
