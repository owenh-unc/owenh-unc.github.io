# Editing Yidong Huang’s site

The current pages are plain HTML. Jekyll copies them without processing them.

- Edit the biography, featured research and experience in `index.html`.
- Update `publications.html` alongside `_bibliography/publications.bib`. The visible list, summaries and copyable citations live in the HTML.
- Add posts to `blog/` and list them in `blog/index.html`. The first post is `blog/idedit.html`.
- Shared styles, fonts and page interactions live in `assets/site.css`, `assets/*.woff2` and `assets/pages.js`. The homepage has its own inline player logic.

Open `index.html` locally to preview the site. After committing on `main`, the existing `_scripts/publish.sh` builds the site and publishes it to the `gh-pages` branch.
