# Helvety

Next.js web application for [helvety.com](https://helvety.com): Solutions catalog, local-only PDF Tools, and browser Image Editor.

Swiss Software Engineering - Applications, Extensions and Process Automation. **Engineered, Designed & Made in Switzerland.** (`private · simple · clean`)

## Routes

- `/` - Brand overview and product suite
- `/solutions` - [Solutions](https://helvety.com/solutions) catalog and detail pages; the Screen Tools download buttons always lead to the latest GitHub release
- `/pdf` - [PDF Tools](https://helvety.com/pdf) (local-only browser PDF merge, reorder, rotate, and extract)
- `/image-editor` - [Image Editor](https://helvety.com/image-editor) (local-only browser image annotation and resize)
- PDF Tools and Image Editor can be installed as separate apps in Chromium browsers. Once installed, they work offline and open files from the operating system
- `/about` - Company, values, and contact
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

## Links

- Website: [helvety.com](https://helvety.com)
- Solutions: [helvety.com/solutions](https://helvety.com/solutions)
- GitHub organization: [Helvety-by-Rubin](https://github.com/Helvety-by-Rubin)
- Legal: [Privacy Policy](https://helvety.com/privacy) · [Terms of Service](https://helvety.com/terms) · [Impressum](https://helvety.com/impressum)
- Contact: [contact@helvety.com](mailto:contact@helvety.com)

## License

Licensed under [AGPL-3.0-or-later](LICENSE). Copyright (C) 2026 Helvety by Rubin.
