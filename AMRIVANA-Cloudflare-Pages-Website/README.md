# AMRIVANA Bilingual Website

This package updates the existing AMRIVANA static website to support English and Marathi.

## Files
- `index.html` — English is the first-visit default; language selector is in the top-right header.
- `css/style.css` — responsive styling, retaining the AMRIVANA brand palette.
- `js/script.js` — language switching, remembered language preference, mobile navigation, and language-aware WhatsApp enquiries.

## Important
The package contains the website files at its root. In your GitHub repository, open the existing `amrivana/` folder and upload/replace these three files there:
- `index.html`
- `css/style.css`
- `js/script.js`

Do not upload the whole extracted folder as a new nested folder. Keep the repository structure as:
```
amrivana/
  index.html
  css/
    style.css
  js/
    script.js
```

Commit the changes to the `main` branch. Cloudflare Pages is already connected to GitHub and should automatically deploy the new version. Keep the existing Cloudflare build settings:
- Root directory: `amrivana`
- Build command: `exit 0`
- Build output directory: `.`

After deployment, open the production site and hard-refresh with Ctrl+F5. English is the default on a first visit. Once a visitor chooses Marathi or English, their preference is saved in that browser.

## Notes
- WhatsApp number retained: +91 98222 76824.
- No product prices, certification numbers, business address, or unconfirmed claims have been invented.
- Product visuals remain the existing emoji-style illustrations; replace with real product photographs when available.
