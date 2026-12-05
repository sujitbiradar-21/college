# College Website Template

A fast, responsive, white-label website template for colleges. Plain HTML, CSS and JavaScript, so there is no build step.

## Structure

```
index.html            Page markup
404.html              Not-found page
assets/css/style.css  All styling (colours are CSS variables)
assets/js/config.js   ★ All college content: edit this file per client
assets/js/main.js     Rendering, slider, mobile menu (no need to edit)
assets/images/        Put logos and photos here
.github/workflows/    Auto-deploy to GitHub Pages
```

## Customise for a college

1. Open `assets/js/config.js` and replace the name, tagline, colours, menu, courses, news, notices, testimonials and contact details.
2. Add logo and photos to `assets/images/`.
3. Update `<title>` and the meta description in `index.html`.
4. Paste the college's Google Maps embed in the "Find Us" box in `index.html`.

## Deploy on GitHub Pages

1. Create a new repository on GitHub (for example `college-website`).
2. Upload all files from this folder, or from a terminal:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/college-website.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages**, set **Source** to **GitHub Actions**.
4. Push to `main`. The site goes live at `https://<your-username>.github.io/college-website/`.

### Custom domain

In **Settings → Pages → Custom domain**, enter the college's domain, then add a DNS record at the registrar:
- `CNAME` record: `www` → `<your-username>.github.io`
- For the root domain, `A` records pointing to GitHub Pages' IP addresses (see GitHub docs).

## Notes

- Replace placeholder content and imagery with the client's own. Don't reuse another institution's logo, text or photos.
- Menu links default to `#`; point them to real inner pages as you build them.
