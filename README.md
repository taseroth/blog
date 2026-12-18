
[![Netlify Status](https://api.netlify.com/api/v1/badges/dc21b9ba-01a9-4bb1-9def-aab7964ff2e3/deploy-status)](https://app.netlify.com/projects/blog-bert-radke/deploys)

## Building locally

The Makefile holds the local tasks. Run `make help` to see all targets.

- `make install` installs the npm dependencies.
- `make dev` starts the local Hugo server with drafts.
- `make build` builds the production site into `public/`.
- `make post name=<slug>` creates a new post bundle.
- `make clean` removes build artefacts.

Source repository of my blog @ https://blog.faboo.org/

Uses [HUGO](https://gohugo.io/) to build a static web page that is hosted on [Netlify](https://www.netlify.com/). Netlify runs `make build`.

[![Netlify Status](https://api.netlify.com/api/v1/badges/dc21b9ba-01a9-4bb1-9def-aab7964ff2e3/deploy-status)](https://app.netlify.com/sites/blog-bert-radke/deploys)
