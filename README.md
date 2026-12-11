# Isaac Romero — Technical Portfolio

A static GitHub Pages portfolio focused on architecture and workflow evidence for .NET technical-lead roles.

## Privacy model

The product repositories remain private. Publish only:

- sanitized screenshots;
- conceptual architecture diagrams;
- fictional or redacted workflow states;
- non-sensitive technology and responsibility summaries.

Do not publish connection strings, environment files, personal data, live request identifiers, internal URLs, customer names, source code, or production metrics without approval.

## Local preview

Open `index.html` directly or serve the directory with any static server:

```powershell
python -m http.server 8000
```

## Adding screenshots

Place sanitized images in `assets/screens/`, then replace the corresponding `.screen-placeholder` generated in `script.js` with an image element:

```html
<img src="assets/screens/document-management-workspace.webp" alt="Sanitized document management workspace">
```

Preferred format: WebP, 1600 × 1000 or larger, under 300 KB where practical. Before publishing, redact internal hosts, request identifiers, credentials, customer names, and pricing.

## GitHub Pages

The repository is intentionally framework-free. Configure Pages to deploy from the root of the `main` branch.
