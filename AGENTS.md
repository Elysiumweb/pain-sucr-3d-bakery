<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- The 3D scene (`src/components/site/Scene3D.tsx`) is one fixed canvas layered between section backgrounds and section content; it is lazy-loaded client-side only through `SceneMount`. Why: three.js must never run during SSR, and the layering is what lets the model float behind text and cards.
- Each page section is marked `data-stage`, and the model's pose per section lives in the `POSES_*` arrays in the same order. Why: adding or reordering a section without updating the poses desynchronises the scroll choreography.
- Shop facts (hours, address, phone, reviews) live only in `src/lib/site-content.ts`. Why: one place to update when they change.
- Photos are self-hosted generated visuals in `src/assets/photos/` and the 3D croissant is generated procedurally in `src/components/site/Scene3D.tsx` (no external asset URLs). Why: `lovable-assets` `/__l5e/...` pointers only resolve on Lovable's hosting — used elsewhere (e.g. Vercel) every image 404s and the GLB fails to load, leaving an empty page and no croissant.
