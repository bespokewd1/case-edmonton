<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- Events live in src/data/events.ts as a typed static list (no backend); pages show a "coming soon" state when it's empty.
- Shared page head/SEO comes from pageHead() in src/lib/site.ts so each route sets unique title, description and canonical.
- The homepage uses a responsive grid: introduction/photo/actions in mobile order, with an inline desktop action group; manual photo carousel controls use the shared Button component for accessible interaction.
- All CASE brand placements use the shared Logo component and its proportionally sized mascot beside the full name, so header, footer and Members stay consistent.
- Keep the optimized CASE logo as a bundled source-controlled image and the matching favicon as a square public PNG, ensuring brand assets also work in standalone Netlify deployments.

- Header-specific navigation stays in SiteHeader; use dedicated pages where available and route sections otherwise, keeping footer navigation independent so header refinements preserve page access.

- Benefits has a dedicated /benefits route with client-supplied static copy in src/data/benefits.ts; keep article sources alongside their sections so health content retains attribution.

- Reserve future photography with the shared blank PhotoPlaceholder instead of image elements or carousel controls, so pages never request generated photos while awaiting client assets.

- Activity illustrations come from src/data/clipart.ts and render through ClipArtPanel; files are bundled in src/assets/clipart with their public-domain source listed in SOURCES.md, so every image stays traceable, non-AI and deployable on Netlify.

- Newsletter has a dedicated /newsletter route: each issue's PDF lives in public/newsletters and its pages are pre-rendered WebP images bundled under src/assets/newsletters/<year-month>, so issues read well on phones (no embedded PDF viewer) and work on Netlify.
