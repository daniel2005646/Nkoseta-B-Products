# Nkoseta B Products – website

Plain HTML / CSS / JavaScript. No build step, no Node, no installs.
Double-click `index.html` to open it, or upload the whole folder to any web host.

## Folder structure

```
nkoseta-b-products/
├── index.html          Home
├── about.html          About us
├── products.html       Products, prices, combo deals
├── services.html       Services
├── contact.html        Contact details + enquiry form
├── css/
│   └── styles.css      All styling
├── js/
│   └── main.js         Mobile menu, product filter, enquiry form, footer year
├── images/
│   ├── nkoseta-logo.jpg
│   ├── dishwashing-5l.png
│   ├── cream-cleaner-2l.png
│   ├── pine-gel-1kg.jpg
│   ├── thick-bleach.jpg
│   └── favicon.png
└── downloads/
    └── Nkoseta-B-Products-Price-List-2026.pdf
```

## About the images

The product photos and logo in `images/` were cropped from screenshots of the
Lovable preview, so they are fairly small. They look fine on screen, but for the
sharpest result replace them with your original files, keeping the SAME file names
(`nkoseta-logo.jpg`, `dishwashing-5l.png`, `cream-cleaner-2l.png`,
`pine-gel-1kg.jpg`, `thick-bleach.jpg`).

`downloads/Nkoseta-B-Products-Price-List-2026.pdf` is a simple price list generated
from the prices on the site. Replace it with your real designed price list (same name).

## Where to edit things

| What                         | Where                                              |
|------------------------------|----------------------------------------------------|
| Prices / product text        | `products.html` (and the 3 cards in `index.html`)  |
| Phone, email, WhatsApp       | Search & replace in all `.html` files, and `EMAIL` at the top of `js/main.js` |
| Colours                      | `:root { ... }` at the top of `css/styles.css`     |
| Business hours               | Footer of every page + `contact.html`              |

## Make the contact form send emails straight to your inbox (optional, free)

Out of the box, the "Send enquiry" button opens Gmail in a new tab with the enquiry
typed in (the customer presses Send), and "Send on WhatsApp" opens WhatsApp the same way.

To have enquiries land in your inbox automatically, with no email app needed:
1. Go to https://web3forms.com, enter blessing30maseko@gmail.com and click "Create Access Key".
2. They email you an access key (a long code like `a1b2c3d4-....`).
3. Open `js/main.js`, find the line `var WEB3FORMS_KEY = "";` and paste the key between the quotes.
4. Upload the site again. The form now sends enquiries directly to your Gmail.
