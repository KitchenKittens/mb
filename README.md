# mb
# MZ Birthday Pages

An annual birthday website for Mizuho. Each year adds one new page to the same site, and earlier years stay viewable. Plain HTML, CSS and JavaScript with no build step, shared through GitHub.

## Flow

```
index.html  ──"▻ Click"──▶  loading.html  ──▶  messagesNN.html (one per year)
(cover slideshow)           (year menu)
```

`loading.html` also redirects to `messages.html` (the 23rd) after 60 seconds.

## Structure

```
index.html          Cover: photo slideshow (jQuery + slick, from CDN)
loading.html        Animated loading text and the list of years
messages.html       23rd page (no year suffix)
messages24..27.html One page per later year
CSS/  sanitize.css (shared reset), index.css, loading.css, messages*.css
JS/   script.js (cover), loading.js, messages*.js
IMG/                Cover photos and 23rd page photos
IMG24/ .. IMG27/    Photos and favicon for each year
```

`JS/messages.js` and `JS/messages2.js` are earlier versions of the 23rd page script. No page loads them; `messages.html` uses `messages3.js`.

## Yearly pages

| Age | Date | Concept | Items | Interaction | Content lives in | Look and fonts |
|----|----|----|----|----|----|----|
| 23 | 2022/11/19 | Digital message board from friends and family | 32 people | Hover or tap a photo, open a message modal | HTML | Pastel pink to lavender; Noto Serif JP/KR |
| 24 | 2023/11/19 | "24 Reasons Why" | 24 cards | Flip cards, flip all front or back, back to top | HTML | Teal to pink; Dancing Script, Klee One, Macondo |
| 25 | 2024/11/19 | "25 Pages" photo book | Cover + 25 pages | Tap photo, swipe, jump to a page number | `pagesContent` array in JS | Teal, silver, gold; Bonheur Royale, Shadows Into Light |
| 26 | 2025/11/19 | "26 Moments of Us", A to Z timeline | 26 bubbles | Scroll reveal with drift on mobile, grid from 1024px, hearts and sparkles on tap | `messages` array in JS | Gold to soft rose; system font |
| 27 | 2026/11/19 | "27 Lucky Memories" arcade slot machine | 27 (3 reels x 9, 3 rare per reel) | ROLL, coin boost, jackpot, score, hidden triple tap on the title | `MEMORIES` array in JS | Neon arcade; Press Start 2P, DotGothic16 |

## Common ground

**Idea**
- The number of items equals the age (26 moments, 27 memories). The 23rd is the exception, with one item per person.
- Each item pairs a photo with a short message.
- Each year uses a new concept, interaction and visual theme. Do not reskin an old one.
- Messages are mainly in Japanese, English, or a mix of both.

**Page layout**
- Title with the age, then the interactive content, then a footer.
- Footer lines: `Happy birthday Mizuho. NN歳おめでとう。` and `YYYY/11/19 To my dearest.`
- `<meta name="viewport">`, `sanitize.css`, one page-specific CSS file, one page-specific JS file, a year favicon.
- Works on both phone and desktop through CSS media queries. Breakpoints differ by year.
- No framework or bundler. Only the cover uses libraries (jQuery, slick).

## Adding a new year

For age `NN` (year = 1999 + NN):

1. Create `messagesNN.html`, `CSS/messagesNN.css`, `JS/messagesNN.js` and `IMGNN/` with `faviconNN.ico`.
2. Add `<a href="messagesNN.html">▻NNth Birthday</a>` to the `<h2>` in `loading.html`. Use the right suffix (31st, 32nd, 33rd).
3. Keep earlier pages and their assets unchanged unless fixing a bug.
4. Follow the common layout and footer above.

### Code
- Keep content in one data array and generate repeated markup from it. Do not copy a block of HTML or JS per item.
- Load scripts with `defer`.
- Bind events once, or use event delegation, instead of adding one global listener per item.
- Wrap scripts in an IIFE or module to avoid globals.
- Respect `prefers-reduced-motion`, and remove temporary effect elements after they finish (see `messages27.js`).

### Loading efficiency (priority over architecture)
- Resize photos before committing: about 1200px on the long edge, WebP or JPEG, ideally under 200 KB each. Never commit camera originals, large PNG photos or HEIC.
- Lazy load anything off screen (`loading="lazy"`, `decoding="async"`), and preload only what is shown next.
- Add `preconnect` for Google Fonts and request only the families and weights used.
- Animate `transform` and `opacity` only, and stop animation loops that are not visible.

### Files
- File names are case-sensitive once hosted. `.jpg` and `.JPG` are different files.
- Use relative paths.

### Before publishing
- Open the cover, the year menu and the new page at phone width (about 390px) and desktop width (1280px or more).
- Check the console for errors and missing images.
- Count the items against the age and count the rare or special items.
- Check the date and age in the footer.

## Known issues and possible enhancements

Measured in December 2026. Sizes are what a headless browser downloaded from the repository during the first few seconds, excluding CDN files.

| Page | Issue | Suggested fix |
|----|----|----|
| `messages27.html` | About 152 MB: all 27 PNG photos are preloaded | Resize and convert to WebP, preload smaller copies |
| `messages24.html` | About 45 MB | Resize photos, lazy load the card backs |
| `messages25.html` | About 24 MB | Resize photos, load pages near the current one |
| `messages26.html` | About 18 to 23 MB | Resize photos (already lazy loaded) |
| `messages25.js` | Console error: `prev-btn` and `next-btn` do not exist in the HTML | Add the buttons or remove the two lines |
| `messages3.js` | Loops over 36 people but the page has 32, so it throws at 33 | Select the elements that exist and use delegation |
| `loading.html` | Auto redirect still goes to the 23rd page | Point it at the newest page, or remove it |
| Unused files | `messages.js`, `messages2.js`, `IMG26/IMG_3280.HEIC`, `IMG26/photo_.jpg`, `IMG/Szymon3.JPG`, `IMG/profile cat.jpg` | Delete after confirming |

`IMG25/` also holds 19 files that no page references, mostly copies of `IMG24/` photos. They can go after confirming.