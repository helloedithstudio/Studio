# Publishing a project

1. Save one clean desktop screenshot in `public/work/`. Aim for a landscape capture around 1440 × 850. Keep browser controls, personal data and credentials out of the frame. Use an image the maker has approved for public display.
2. Add one entry to `projects` in `lib/projects.ts`. Use a unique lowercase slug with hyphens. Array order controls the gallery and next-project navigation.
3. Use the actual pixel width and height. The same file supplies the gallery, case study and social preview. Each card defaults to a framed website on a 4:3 canvas. For an individual composition, scope the crop and background to `[data-cover="slug"]` in `app/globals.css`. Keep the full interface on the case page.
4. Name the maker and project type. Label independent work accurately. Include the maker’s approved avatar, affiliation, GitHub handle and public contact email. Explain the problem, one visual decision and the technical flow. Use `artwork` for a dedicated illustration shared by the gallery and design section. Otherwise set `crop` to the background position and size of the detail, describe it in `detail` and add verified technical tags.
5. Open the public deployment in a signed-out browser. Set `url` to its verified HTTPS address. Omit it for unpublished work so visitors can open the full-size screenshot. Keep repository and admin links out of this field.

Run `npm run build`. Check the gallery, direct case URL, external destination, contact dialog and next/back navigation on desktop and mobile. Verify keyboard focus, hover states and reduced motion.
