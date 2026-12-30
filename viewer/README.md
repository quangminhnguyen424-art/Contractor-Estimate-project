# 3D from drawings

A drawing set (PDF) becomes a "house spec" (plain JSON), and everything else reads that spec.

| Part | Where |
|---|---|
| House spec: levels, rooms, walls, openings, roofs, decks, stairs, finishes; validation | `src/engine/house/spec.ts` |
| Wall and roof shapes, takeoff, corrections, checks, furniture, colors | `src/engine/house/*.ts` |
| Reading: sorting pages, one call per floor, one for the outside, putting it together | `src/engine/house/read.ts`, `readPlans.ts` |
| Server: limits, budget guard, prompts, Claude call | `supabase/functions/_shared/houseHandler.ts`, `houseRead.ts`, `supabase/functions/house/` |
| Tables, client link, approval | `supabase/migrations/20261228000000_house_models.sql` |
| Contractor's screen (web only) | `src/ui/web/House3D.tsx`, `HousePlan.tsx`, `src/app/model3d.web.tsx` |
| 3D page: client link `?t=`, sample `?sample`, frame `?embed` | this folder, built to `model.html` and `model.js` in `docs/` and `public/` |

After changing anything in `viewer/` or `src/engine/house/`: `node scripts/build-model-page.mjs` (a test fails when it is stale).

Rules it keeps: the takeoff never carries a price; a line gets money only from a price-book task whose labor and materials
the contractor set themselves, or from a unit price they type. The PDF is opened in the browser and never uploaded or stored.
Furniture is illustration, placed by rule, and never counted.

`HouseView.renderAt(seconds)` draws any moment of the build film exactly, so a film export can step through it frame by frame.
Photo-real pictures: `src/engine/house/render.ts` is the interface; no service is connected.

## Going live (each step needs the CEO's yes)
1. Apply the migration.
2. Deploy the `house` function, then set `HOUSE_3D_ON=1`. Optional: `HOUSE_READS_PRO`, `HOUSE_READS_TEAM`, `HOUSE_READS_BETA` (drawing sets a month).
3. Read a few real drawing sets on a test account and compare the rooms with the plans.
4. Merge, then build the web app with `EXPO_PUBLIC_HOUSE3D=1 node scripts/build-web-hosted.mjs`.
5. Privacy text: say that pages of drawings the user picks are sent to the AI provider.
