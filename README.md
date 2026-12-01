# Tracing Ingredients Across Long Procedural Videos

Project website for the VOSTRA task, EPIC-VOSTRA dataset and MemTrace method.

## Publishing

The complete static website is in `site/`. All asset paths are relative, so it works under a GitHub Pages project subpath.

1. Push this repository to the confirmed IntelliGOlabs project repository on branch `main`.
2. In repository Settings → Pages, select GitHub Actions as the publishing source.
3. Run the Deploy project website workflow, or push a change to `main`.

No local data directories, credentials, or model checkpoints are required.

## Optional carrot visit counter

The counter is disabled until configured. No analytics requests are made and no fake visitor number is shown in that state.

1. Create a GoatCounter site for this project.
2. Enable “Allow adding visitor counts on your website” in its settings.
3. Set `site` to its public HTTPS URL and `allowedHosts` to the final website hostname in `site/analytics-config.js`.
4. Commit and push. The carrot badge displays the total count supplied by the service.

This is a provider-defined visit count, not a click-through rate. The public count may be cached for up to four hours. Do not put an API token in the frontend. Preview and file:// opens are excluded unless explicitly allowed.

Documentation: https://www.goatcounter.com/help/visitor-counter
GitHub Pages workflow: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages
