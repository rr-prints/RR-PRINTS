# RR Prints website

A simple, modern, minimal website for RR Prints (Bengaluru). Plain HTML, CSS and JavaScript. No build tools, no frameworks, no external requests.

## What is inside

```
rr-prints-website/
├── index.html              The website (all the text lives here)
├── 404.html                Page shown when a link is wrong
├── css/style.css           All styling (colours are at the top, under "Design tokens")
├── js/main.js              Menu, product picker and the WhatsApp enquiry form
├── assets/
│   ├── fonts/              Bricolage Grotesque + Instrument Sans (free, open licence)
│   └── images/
│       ├── hero.svg        Picture at the top of the page
│       ├── about-press.svg Picture in the About section
│       ├── og-image.png    Preview picture when the link is shared
│       ├── brand/          Logo mark and app icons
│       └── products/       One picture per print product (SVG)
│           └── png/        The same pictures as PNG, for WhatsApp / Instagram / print catalogues
├── favicon.svg / .ico      Browser tab icon
├── apple-touch-icon.png    Phone home-screen icon
├── site.webmanifest        Lets phones treat the site like an app
├── robots.txt              Tells search engines they may index the site
└── .nojekyll               Tells GitHub Pages to serve the files as they are
```

## Put it on GitHub Pages

1. Unzip this folder.
2. In your GitHub repository, click **Add file → Upload files**.
3. Drag in the **contents** of the folder (`index.html`, `css`, `js`, `assets` and the rest), not the zip and not the outer folder. `index.html` must sit at the top level of the repo.
4. Commit the changes.
5. Go to **Settings → Pages**. Under **Source** choose **Deploy from a branch**, then pick `main` and `/ (root)`, and Save.
6. Wait 1–3 minutes, then open `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/`.

## Common edits

| What | Where |
| --- | --- |
| Phone number, email, address | `index.html`, search for `9019752533`, `rrprints702` and `Bengaluru` |
| WhatsApp number used by the form | `js/main.js`, the `WHATSAPP_NUMBER` line (country code + number, no `+`) |
| Wording | `index.html` |
| Brand colour | `css/style.css`, `--accent` (and `--accent-dark` for hover) |
| Add or remove a product | Copy one `<a class="product">` block in `index.html` and add an option in the form's `<select>` |

## Use your own photos

The pictures are illustrations. To use real photos, save your photo in `assets/images/products/` and change the file name in the matching `<img src="...">` line in `index.html` (for example `business-cards.svg` becomes `business-cards.jpg`). Photos at 1200 × 900 px work best. Keep them under 300 KB each so the page stays fast.

## After you publish

- Open `index.html`, find `og:image` near the top and replace the value with the full address, for example `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/assets/images/og-image.png`. This makes the preview picture appear when the link is shared on WhatsApp or social media.
- Check the phone number, email and business hours are correct.

## Fonts

Bricolage Grotesque and Instrument Sans are licensed under the SIL Open Font License. The licence files are in `assets/fonts/`.


## Photography
The site now uses real photographic images from Unsplash for the hero, product cards and about section. Photos are loaded from Unsplash download endpoints; an internet connection is required to display them. Review the Unsplash License before publishing: https://unsplash.com/license.


Brand assets: the site uses a minimal RR monogram as its in-page logo. Favicon, app-icon and web-manifest files have been removed as requested.
