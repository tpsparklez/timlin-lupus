# Timlin Lupus and Lupus Nephritis website

A plain HTML/CSS/JS site with no build step. Open `index.html` in a browser to preview it.

## Change practice info
Every page reads the phone, fax, email, hours and links from the `SITE` settings at the top of `site.js`. Edit them there.

- `donateUrl`: link to the donation page.
- `formEndpoint`: URL of a form service for the contact form (for example Formspree). Until it's set, the form asks people to call or email.

## Pages
`index` · `lupus` (What is Lupus?) · `care` · `about` · `research` (MRI study + Donate) · `contact`

The photo is in `images/dr-timlin.jpg`.

## Custom domain
The site is served at https://timlinadvancedlupus.com (set by the `CNAME` file). The domain is registered at Namecheap.

## Hosting on GitHub Pages
Upload everything in this folder, including the `images` folder, to a repo. Then go to Settings → Pages → Deploy from branch → `main` / root.
