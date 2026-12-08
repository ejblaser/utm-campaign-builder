# UTM Campaign Builder

A free, local-first browser utility developed by Blaser Consulting. Generate individual campaign URLs or bulk client-footer tracking links. Supports source, medium, campaign, content, term and ID; preserves unrelated query parameters and fragments; exports CSV.

## Run locally
Serve this directory with `python -m http.server 8000` and open http://localhost:8000/. The static files can also be deployed on an HTTPS website. No external dependencies or backend are needed. Browser clipboard access may require HTTPS or localhost.

## Tests
Run `node --test tests/*.test.mjs` with Node 24.

## Status
Initial development version 0.1.0. Browser UI acceptance testing and deployment are pending. Read the privacy and security documentation before use.

Developed by [Blaser Consulting](https://blaserconsulting.com/). MIT License.
