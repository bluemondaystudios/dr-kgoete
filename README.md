# Dr Kabelo Kgoete Medical Practice – website

Website for **Dr K.M. Kgoete – Ga-Moloi Medical Centre**
Domain: <https://www.drkgoetemedicalcentre.co.za>

A fast, mobile-first static site (plain HTML, CSS and JavaScript, with no build step).

## Structure

```
index.html            Single-page site (About, Services, Eye care, IV drips, Contact)
assets/css/styles.css Styles (brand colours from the practice signage)
assets/js/main.js     Mobile menu, scroll animations, appointment form → WhatsApp
assets/img/           Logo (SVG) and clinic photos
CNAME                 Custom domain for GitHub Pages
robots.txt, sitemap.xml
```

## Preview locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy

Any static host works (GitHub Pages, Netlify, Cloudflare Pages, or cPanel hosting).

**GitHub Pages:** go to Settings → Pages and deploy from the `main` branch, root folder.
At your `.co.za` DNS provider, add:

| Type  | Name | Value |
|-------|------|-------|
| CNAME | www  | `bluemondaystudios.github.io` |
| A     | @    | 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 |

Then tick **Enforce HTTPS**.

## Still to confirm with the practice

- Consulting hours (currently "Please call to confirm consulting hours")
- Full street address and a Google Maps pin (the "Get directions" button currently searches for "Ga-Moloi Medical Centre")
- Accepted medical aids and cash fees, if they should be listed
- Wording of each service description
