# shinu

## Static “random Yes/No sentence” page

Open the project root in a static HTTP server (browsers block `fetch` for local JSON on `file://`):

```bash
npx serve .
```

Then visit the URL shown (e.g. `http://localhost:3000`).

- Edit sentences in [data/sentences.json](data/sentences.json) (`yes` and `no` arrays).
- Optional: to open `index.html` as a file without a server, you would need a small `data.js` that assigns data to `window` instead of `fetch`—the default is JSON + server.