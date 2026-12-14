# What we learned from users
Each insight names its source.

## 2026-12-13 (Product shift)
1. **The trial button leads to a Log in form.** Every "Start 14-day free trial" and "Start with …" button on the website opens the app at "Your language", then "Log in". "Create new account" is the last control on that screen, below the email, password, Log in and Forgot password. A new contractor has to scroll and find it. Source: walk of the web app build in `docs/app` at phone size as a new visitor, 2026-12-13 (the live site could not be reached from this run; `docs/` is what the live site serves).
2. **When AI stops, the reason is in English only.** The messages for a paused AI budget, a used-up day and a missing plan are written on the server and are not in the app's catalog, so a contractor using the app in Vietnamese or Spanish reads them in English. Source: `supabase/functions/ai/index.ts`, `supabase/functions/_shared/aiBudget.ts`; none of these sentences is in `src/i18n/catalog.json`.
3. **The built-in bathroom job under-prices a common hall bath.** Tub with tile surround, contractor supplies fixtures: no tub and shower trim kit, no baseboard after the new tile floor, and wall paint priced by floor area comes to less than an hour of labor for the room. Source: two jobs run through `buildEstimate` and read line by line as a GC would, 2026-12-13 (hall bath 40 SF with tub; 900 SF LVP on slab, which gave backlog item 5).

No user evidence yet: 0 support messages (Growth log, 2026-12-13); store reviews are not readable without the CEO's sign-in. Today's ranking rests on the walk and the expert review.
