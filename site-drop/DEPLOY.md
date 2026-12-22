# Launch films: put these live

Do step 1 first. It has a deadline: 8:00 AM Pacific, Tuesday December 22.

## 1. Film pages on building.givemeprompts.com

Copy everything in `films/` to the web root so the pages open at:

- https://building.givemeprompts.com/films/donna/
- https://building.givemeprompts.com/films/freebuff/
- https://building.givemeprompts.com/films/petual/
- https://building.givemeprompts.com/films/gojiberry/
- https://building.givemeprompts.com/films/maple/

These pages are unlisted. Do not add them to the building page's list and do not redesign them. They already follow that site's security rules (no inline styles or scripts).

## 2. Case studies on givemeprompts.com

`site-drop/site/` mirrors the site's own folders: five pages under `work/case/` and their images under `assets/cases/`. `install.sh` copies all of it, videos included:

    cd site-drop && ./install.sh /path/to/building-root /path/to/main-site-root

The header, menu and footer were copied from the live Lights On page on December 21, 2026. If the site builds those from a template, use the template's current version and keep the page body, the `csf` classes on `<body>` and the `theme.css` link in the head. Each case study has its own look on purpose. Do not move them back to the plain black style.

## 3. Cards on the films page

- In `/work/films/`, paste `films-page-cards.html` at the top of the "Launch and product films" grid, before Lights On. Keep the order.
- Update the count from "9 films" to "14 films".
- Add the five pages to `data/price_tags.json` as launch films, "From $5,500", and rebuild `/work/all/projects.json` so they get the price chip.
- Add the same five to `/portfolio/` using that page's own card format. Titles, lines and images are in `films-page-cards.html`.

## 4. One phone bug to fix sitewide

In `assets/hub/hub.css`, at 620px and under, `.case-gallery` uses `grid-auto-columns:minmax(0,86%)`. That lets the pictures shrink to tiny thumbnails on every case study. Change it to `grid-auto-columns:86%`.

## 5. Check it

Deploy both sites, then run `./check.sh`. Every line has to say ok. Then open two of the pages on a phone width and press Play.
