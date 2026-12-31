# Meridian

Compare one meeting across time zones. Pick a UTC date and time, add the places you need, and copy the local times for your team.

Data source: [IANA tzdb 2026a](https://github.com/eggert/tz/blob/2026a/zone1970.tab). The data is bundled as a snapshot. Browser-dependent calculations and rendering happen locally.

Run `npm ci` and `npm run dev` with Node.js 24. Run `npm run build` for a static export. GitHub Actions deploys the export to GitHub Pages under /`meridian-planner`.
