# WHIRR Contracting LLC — Homepage

Static, responsive homepage built from the Figma design. Plain HTML/CSS with a small bit of JavaScript for the mobile nav and contact-form submission. No build step.

## Files

```
whirr-site/
├── index.html          # Homepage
├── css/
│   └── styles.css      # All styles
├── js/
│   └── script.js       # Mobile nav + form handling
└── images/             # All design assets
```

## Local preview

Just open `index.html` in a browser, or serve the folder with any static server, e.g.:

```bash
# Python 3
python3 -m http.server 8000

# Node (with npx)
npx serve
```

Then visit http://localhost:8000.

## Connecting the contact form to bids@whirrcontracting.com

The form is scaffolded for **Formspree** (recommended — free for low volume, no backend needed).

### Setup (5 minutes)

1. Go to https://formspree.io and sign up using `bids@whirrcontracting.com`.
2. Create a new form. Formspree will give you an endpoint that looks like:
   `https://formspree.io/f/abcdwxyz`
3. In `index.html`, find this line:
   ```html
   <form class="get-started__form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST" novalidate>
   ```
   and replace `YOUR_FORM_ID` with the ID Formspree gave you (the `abcdwxyz` part).
4. Submit a test message from the live site, then verify the email arrives in the inbox.

That's it. No API keys are exposed to the public — Formspree's endpoint is meant to be public.

### Alternative options

- **Netlify Forms** — if deploying to Netlify, add `data-netlify="true"` to the `<form>` and Netlify will handle submissions automatically.
- **Custom backend** — replace the `action` URL with your own endpoint (e.g., a Node/Express route, AWS Lambda, etc.). The JS in `js/script.js` already POSTs `FormData` and expects a JSON response — adjust as needed.
- **Do NOT** put SMTP credentials, SendGrid API keys, or any secret directly in this frontend code. Frontend code is public, so any key embedded here is leaked the moment the site is deployed.

## Deployment

Any static host works. Easiest options:

### Netlify (drag-and-drop)

1. Sign up at https://app.netlify.com
2. Drag the entire `whirr-site/` folder onto the dashboard.
3. Netlify deploys it on a `*.netlify.app` URL immediately.
4. To use a custom domain (e.g., `whirrcontracting.com`), go to **Site settings → Domain management** and follow the instructions.

### Vercel

1. Push this folder to a GitHub repository.
2. Import the repo at https://vercel.com/new — no build settings needed (it's static).
3. Add the custom domain under **Project → Settings → Domains**.

### Traditional hosting (cPanel, FTP, etc.)

Upload the contents of `whirr-site/` to the public web root (often `public_html/` or `www/`). Make sure `index.html` is at the top level of that directory.

## Browser support

Modern evergreen browsers (Chrome, Edge, Firefox, Safari). The `linear-gradient(... text)` clip used for the heading style works in all of these.

## What's NOT included yet

This first delivery is the **Homepage** only. The header links for About, Services, Capability Statement, and Contact Us point to `about.html`, `services.html`, `capability.html`, and `contact.html` — those pages are next.
