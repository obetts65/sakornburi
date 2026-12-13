# Sakornburi

Plain static site, no build step. Five pages: index, accommodation, cafe,
gallery, contact. Deploy the folder as-is (Vercel: framework preset "Other").

- `assets.js` is the single source for every image URL, the gallery array,
  the seven stays and their Airbnb/LINE links. Swap image URLs there if Wix
  hotlinking breaks or the Media Manager originals arrive (og:image and
  favicon also sit in each page head).
- Gallery currently holds the 14 real site photographs with known URLs.
  The 47 Wix gallery originals drop into the `GALLERY` array as {src, alt}.
- No prices, reviews, phone or email: none exist on the source site.
  Booking is LINE (https://line.me/ti/p/~obetts65), plus verified Airbnb
  links for stays 01-05. Dormitories are LINE-only.
- `preview/` screenshots are layout QA only: this VM cannot reach
  static.wixstatic.com or Google Fonts, so photos were stubbed locally
  and fonts fell back to Georgia. Check real photos after first deploy.
