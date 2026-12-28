# Supplied Regulatory Documents

Place only real, officially supplied document files in this folder:

- Page preview images (e.g., `page-01.png`, `page-02.png`, `page-03.png`)
- Original PDF (e.g., `maharashtra-clinical-establishments-bill-2026.pdf`)

Then update `src/data/documents.ts` with paths starting at `/documents/...`:

```ts
imageUrl: '/documents/page-01.png',
pdfUrl: '/documents/maharashtra-clinical-establishments-bill-2026.pdf',
```

Leaving `imageUrl` and `pdfUrl` as `null` keeps the clean empty placeholder frames active.
