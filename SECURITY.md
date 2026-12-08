# Security Policy

## Supported versions

| Version | Supported |
| --- | --- |
| 1.0.x | Yes |
| Earlier versions | No |

## Reporting a vulnerability

Report security concerns privately, not through public issues.

Preferred: [Submit a private vulnerability report](https://github.com/ejblaser/utm-campaign-builder/security/advisories/new).

Alternative: eblaser@blaserconsulting.com.

Include the affected version, environment, description, potential impact and relevant non-sensitive details. Do not include real credentials, personal information or confidential campaign data. We aim to acknowledge reports promptly and coordinate remediation and disclosure.

## Security and privacy design

The standalone application processes input locally, limits input sizes, rejects non-HTTP(S) destinations and embedded credentials, renders output as text, and escapes CSV cells. It uses no third-party runtime dependencies. Tracking URLs may themselves be shared with other services when used; do not include confidential data. No absolute security guarantee is made.

See [PRIVACY.md](PRIVACY.md) for details.

## Updates

Security fixes are distributed through [GitHub releases](https://github.com/ejblaser/utm-campaign-builder/releases).
