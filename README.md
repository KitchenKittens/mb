# MZ Birthday Pages

An annual birthday website for Mizuho. Each year adds one new page, and earlier years stay viewable. Plain HTML, CSS and JavaScript with no build step, hosted with GitHub Pages from `main`.

## Flow

```
index.html  ──"▻ Click"──▶  loading.html  ──▶  messages23.html … messages27.html
(cover slideshow)           (year menu)         (one page per year)
```

`loading.html` redirects to the newest year page (currently `messages27.html`) after 30 seconds.

## Structure

```
index.html            Cover: photo slideshow (jQuery + slick, from CDN)
loading.html          Loading animation and the year menu (.year-menu-list)
messages23.html       23rd birthday: message board
messages24.html       24th: "24 Reasons Why" flip cards
messages25.html       25th: photo book
messages26.html       26th: timeline of 26 moments
messages27.html       27th: arcade slot machine
CSS/                  sanitize.css (shared reset), index.css, loading.css, messages23–27.css
JS/                   script.js (cover), loading.js, messages23–27.js
IMG/                  23rd photos and the cover photos (cover photos stay JPG)
IMG24/ … IMG27/       Photos and favicon for each year
```

## Yearly pages

| Age | Date | Concept | Items | Interaction | Content lives in | Look | Fonts |
|----|----|----|----|----|----|----|----|
| 23 | 2022/11/19 | Message board from friends and family | 32 people | Hover or tap a photo to open a message | HTML | Pastel pink to lavender | Noto Serif JP/KR |
| 24 | 2023/11/19 | "24 Reasons Why" | 24 cards | Flip cards, flip all front or back, back to top | HTML | Teal to pink; Dancing Script | Klee One, Macondo |
| 25 | 2024/11/19 | "25 Pages" photo book | Cover + 25 pages | Tap photo, swipe, jump to a page number | `pagesContent` array in JS | Teal, silver, gold; Bonheur Royale | Shadows Into Light |
| 26 | 2025/11/19 | "26 Moments of Us", A to Z timeline | 26 bubbles | Scroll reveal with drift on mobile, grid from 1024px, hearts and sparkles on tap | `messages` array in JS | Gold to soft rose | system font |
| 27 | 2026/11/19 | "27 Lucky Memories" arcade slot machine | 27 (3 reels × 9, 3 rare per reel) | ROLL, coin boost, jackpot, score, triple tap on the title | `MEMORIES` array in JS | Neon arcade | Press Start 2P, DotGothic16 |

## Common ground

**Idea**
- The number of items matches the age (26 moments, 27 memories). The 23rd page has one item per person.
- Each item pairs a photo with a short message.
- Each year has its own concept, interaction and visual theme. Do not reskin an old page.
- Messages are mostly Japanese, English, or a mix of both.

**Page layout**
- A title with the age, then the interactive content, then a footer.
- Footer lines: `Happy birthday Mizuho. NN歳おめでとう。` and `YYYY/11/19 To my dearest.`
- Each page links `sanitize.css`, one page-specific CSS file and one page-specific JS file, plus a year favicon.
- Responsive through CSS media queries. Breakpoints differ by year.
- No framework or bundler. Only the cover and the 23rd page use CDN libraries.

**Photos**
- Photos are WebP, resized so the long edge is at most 1200 px (quality 82), and page code refers to the `.webp` files.
- Exceptions: the seven cover photos in `IMG/` (`Acropolis`, `AthensSunset`, `Capri`, `EiffelNight`, `London`, `Panthenon`, `Santorini`) stay as JPG because the cover fills the screen at full size.
- Favicons stay as `.ico`.
- The original JPG and PNG files for 23–26 are still in the repository. The 27th originals have been removed.
- File names are case-sensitive once hosted. `.jpg` and `.JPG` are different files. Use relative paths.

## Adding a new year

For age `NN` (year = 1999 + NN):

1. Convert the photos to WebP (the `optimize-project-images` skill does this) and place them in `IMGNN/` with `faviconNN.ico`.
2. Create `messagesNN.html`, `CSS/messagesNN.css` and `JS/messagesNN.js`. Copy the nearest existing page as a starting point.
3. In `loading.html`, add `<li><a href="messagesNN.html">▻NNth Birthday</a></li>` to the end of `.year-menu-list`. The redirect in `JS/loading.js` sends visitors to the last link in that list.
4. Leave earlier pages and their assets unchanged unless fixing a bug.
5. Follow the common layout and footer above.

**Code**
- Keep content in one data array and generate repeated markup from it. Do not copy HTML or JS blocks per item.
- Use `defer` on scripts.
- Bind events once, or use event delegation, instead of one listener per item.
- Wrap scripts in an IIFE or module to avoid globals.
- Respect `prefers-reduced-motion`, and remove temporary effect elements after they finish (see `JS/messages27.js`).

**Loading efficiency** (higher priority than architecture)
- Resize photos before committing: about 1200 px on the long edge, WebP, ideally under 200 KB each. Never commit HEIC files.
- Lazy load anything off screen (`loading="lazy"`, `decoding="async"`), and preload only what is shown next.
- Request only the Google Fonts families and weights a page uses.
- Animate `transform` and `opacity` only, and stop animation loops that are not visible.
- Photos can contain GPS data. The conversion script removes it from the WebP copies, but the originals still have it.

**Before publishing**
- Open the cover, the year menu and the new page at phone width (about 390 px) and desktop width (1280 px or more).
- Check the console for errors and missing images.
- Count items against the age, and count the rare or special items.
- Check the date and age in the footer.

## Status

Measured on 31 December 2026 in a headless browser at phone width. The figures are the photos each page loads.

| Page | Photos before | Photos now |
|----|----|----|
| Cover (`index.html`) | 5.2 MB | 5.2 MB (kept as JPG) |
| 23rd (`messages23.html`) | 6.5 MB | 3.0 MB |
| 24th (`messages24.html`) | 45.5 MB | 5.8 MB |
| 25th (`messages25.html`) | 23.5 MB | 2.8 MB |
| 26th (`messages26.html`) | 22.6 MB | about 2 MB on open (photos load as you scroll) |
| 27th (`messages27.html`) | 151.8 MB | 3.8 MB |

Earlier problems that are now fixed:
- The 27th page no longer loads 152 MB of PNGs.
- The 24th, 25th and 26th pages use WebP photos.
- The 25th page no longer logs errors about missing previous and next buttons.
- The 23rd page loops over 32 people, matching the HTML.
- The loading page redirects to the newest page after 30 seconds.
- Unused JS files and HEIC photos have been removed.

## Remaining issues and ideas

1. **Original photos and location data.** The 23–26 JPG originals are still in the repository (about 116 MB in the working folder, and `.git` is about 263 MB). Some originals contain GPS data, which also stays in the Git history. Deleting the files is a separate decision, since the history keeps them.
2. **Unused file.** `IMG/London.webp` is not referenced, because the cover uses `London.JPG`. It can be deleted.
3. **26th page fallback.** `JS/messages26.js` has a fallback path, `photo${(i%26)+1}.jpg`, pointing at files that don't exist. It is used only if the message list is shorter than the number of bubbles.
4. **27th page preloading.** `JS/messages27.js` preloads all 27 photos on load (about 3.8 MB). This is acceptable, but lazy loading would save data on phones.
5. **Cover size.** The cover photos are still full-size JPGs. Converting them to a larger WebP (for example 2000 px) would save data while keeping the screen-filling quality.
6. **CDN dependencies.** The cover needs jQuery and slick, and the pages need Google Fonts. If a CDN is unavailable, the affected page looks wrong.
