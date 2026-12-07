# Helvety

Swiss Software Engineering - Applications, Extensions and Process Automation.

**Engineered, Designed & Made in Switzerland.** (`private · simple · clean`)

This repository contains the [helvety.com](https://helvety.com) Next.js web application:

- `/` - Brand overview & product suite
- `/store/products` - Product catalog & detail pages
- `/pdf` - Helvety PDF (local-only browser PDF toolkit)
- `/image-editor` - Helvety Image Editor (local-only browser image annotation)
- `/impressum`, `/privacy`, `/terms` - Swiss legal notices

## Development

```bash
bun install
bun run dev
```

## Quality Checks

```bash
bun run ci:check
bun run build
```

## License

Licensed under [AGPL-3.0-or-later](LICENSE). Copyright (C) 2026 Helvety by Rubin.
