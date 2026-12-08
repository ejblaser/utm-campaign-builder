# UTM Campaign Builder

[![Release](https://img.shields.io/github/v/release/ejblaser/utm-campaign-builder)](https://github.com/ejblaser/utm-campaign-builder/releases/latest)
[![License](https://img.shields.io/github/license/ejblaser/utm-campaign-builder)](LICENSE)
[![UTM Builder tests](https://github.com/ejblaser/utm-campaign-builder/actions/workflows/tests.yml/badge.svg?branch=main)](https://github.com/ejblaser/utm-campaign-builder/actions/workflows/tests.yml)
[![Template checks](https://github.com/ejblaser/utm-campaign-builder/actions/workflows/template-check.yml/badge.svg?branch=main)](https://github.com/ejblaser/utm-campaign-builder/actions/workflows/template-check.yml)

A free, open-source, local-first campaign link builder developed by [Blaser Consulting](https://blaserconsulting.com/). Generate consistent tracking URLs for analytics, marketing campaigns and client website credits.

## Features

- Individual UTM link generation with source, medium, campaign, content, term and ID.
- Bulk generation for up to 500 source domains per batch.
- Blaser Consulting client footer preset.
- Copy generated links or export results to CSV.
- Preserve unrelated query parameters and URL fragments.
- Responsive interface; no backend, account or third-party runtime dependencies.

## Download and run

[Download v1.0.0](https://github.com/ejblaser/utm-campaign-builder/releases/download/v1.0.0/UTM-Campaign-Builder-v1.0.0.zip) or browse [all releases](https://github.com/ejblaser/utm-campaign-builder/releases).

Extract the archive, open a terminal in that folder and run:

```sh
python -m http.server 8000
```

Open http://localhost:8000/ in your browser. Alternatively, deploy the static files on an HTTPS website. Clipboard access may require HTTPS or localhost.

## Usage

Enter a complete HTTP(S) destination URL, source, medium and campaign; optional fields refine attribution. For bulk mode, enter one source domain per line instead of a single source. Generate links, then copy or export the results. Existing supported UTM parameters are replaced. Review generated links before sharing them.

## Security and privacy

Campaign data is processed in browser memory. The standalone application does not intentionally transmit or persist entered campaign values. Avoid putting secrets or personal information in tracking URLs. See the [privacy policy](PRIVACY.md) and [security policy](SECURITY.md).

## Tests

Run `node --test tests/*.test.mjs` with Node.js 24. GitHub Actions also runs Chromium acceptance checks and validates required documentation.

## Support

For ordinary bugs and suggestions, use [GitHub Issues](https://github.com/ejblaser/utm-campaign-builder/issues). Report security concerns privately as described in [SECURITY.md](SECURITY.md).

See the [changelog](CHANGELOG.md) for version history.

## License

[MIT License](LICENSE). Developed by Blaser Consulting.
