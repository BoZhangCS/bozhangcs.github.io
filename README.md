# Bo Zhang (张博) — Academic Homepage

Live site: [https://bozhangcs.github.io](https://bozhangcs.github.io)

## Structure

Zero-build static site hosted directly from `main` on GitHub Pages (`.nojekyll`):

- `index.html` — Page shell
- `styles.css` — Split-pane layout, typography, light/dark themes, and scroll reveal styles
- `data.js` — All profile, news, publications, and CV/service data (edit this file to update content)
- `app.js` — Client-side view rendering, filtering, BibTeX copy, and scroll reveal
- `assets/` — Profile photo, school logo, favicon, and slides PDF

## Local Preview

```bash
python3 -m http.server 8765
```

Then open `http://127.0.0.1:8765/`.
