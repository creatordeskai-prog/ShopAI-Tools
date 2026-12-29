# ShopAI Tools — migration

The maintained directory is moving to https://madebuyable.com/ai-tools-for-online-stores/.

Do **not** merge this branch before the destination has been deployed and independently verified by the reviewer. Render remains unchanged: build `npm run build`, publish `dist`. Each existing HTML route emits a zero-delay HTML refresh, canonical URL, and visible fallback link to the same destination, with no analytics or forms on legacy pages. These are static HTML redirects, not HTTP 301 responses. `npm run check` checks the exact legacy route inventory and redirect markup. The previous listing source remains in `tools.json` for historical maintenance; the maintained directory lives on MadeBuyable.
