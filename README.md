
## Building locally

The Makefile holds the local tasks. Run `make help` to see all targets.

- `make install` installs the npm dependencies.
- `make dev` starts the local Hugo server with drafts.
- `make build` builds the production site into `public/`.
- `make post name=<slug>` creates a new post bundle.
- `make clean` removes build artefacts.

Source repository of my blog @ https://blog.faboo.org/

Uses [HUGO](https://gohugo.io/) to build a static web page that is hosted on [Cloudflare](https://dash.cloudflare.com/). Cloudflare runs `make build`.

