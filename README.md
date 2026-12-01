# Tracing Ingredients Across Long Procedural Videos

Project website for the VOSTRA task, EPIC-VOSTRA dataset and MemTrace method.

## Publishing

The complete static website is in `site/`. All asset paths are relative, so it works under a GitHub Pages project subpath.

1. Push this repository to the confirmed IntelliGOlabs project repository on branch `main`.
2. In repository Settings → Pages, select GitHub Actions as the publishing source.
3. Run the Deploy project website workflow, or push a change to `main`.

No local data directories, credentials, or model checkpoints are required.

## Background analytics

GoatCounter tracks visits on the production hostname configured in `site/analytics-config.js`. No visitor badge or count is displayed, and the website does not request the public counter endpoint. Local previews and file:// opens are excluded.

Only the public site URL is stored in the frontend; do not add API tokens or other secrets.

Documentation: https://www.goatcounter.com/help/start
