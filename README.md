# Atul Fulare — Portfolio

A static site with no build step. Three.js (for the hero animation) and the Inter font load from CDNs.

## Project structure

```
index.html            Page markup
css/style.css         All styles (dark/light themes, layout, responsive rules)
js/theme-init.js      Runs in <head> before paint: applies the saved theme, defines shotFail()
js/main.js            Theme toggle, nav, scroll reveal and other page behaviour
js/hero-scene.js      Three.js hero animation (loaded deferred)
js/gallery.js         Screenshot galleries and full-size viewer in personal-project case studies
images/               Project screenshots and college logos
```

## Adding your files

- **Resume:** `Atul_Fulare_Flutter_Developer_Resume.pdf` next to `index.html`. It's linked from the nav "Resume" button (opens in a new tab) and the hero "Download Resume" button. If you rename it, update both links in `index.html`.
- **Screenshots:** each project shows up to two phone screenshots from `images/`. If one is missing, the other is shown on its own; if both are missing, the card shows a designed phone mockup.

  | Project | Screenshot 1 | Screenshot 2 |
  |---|---|---|
  | Medimny | `images/medimny.png` | `images/medimny-2.png` |
  | Europea | `images/europea.png` | `images/europea-2.png` |
  | Limb-Lab | `images/limb-lab.png` | `images/limb-lab-2.png` |
  | ShopKya | `images/shopkya.png` | `images/shopkya-2.png` |

- **Folder-based projects (any number of screenshots):** all personal projects each have their own folder (Lunara and the video calling apps also use folders, but only for their two card images). Name the files `1.png`, `2.png`, `3.png` … with no gaps (up to 30). `.jpg` works too and is much smaller for screenshots. `1.png` and `2.png` appear on the card; all of them appear in a swipeable gallery in the case study, and clicking one opens a full-size viewer (arrow keys / buttons to move, Esc to close). If the folder is empty, the card shows its phone mockup and the gallery is hidden.

  | Project | Folder |
  |---|---|
  | Fan–Celebrity Video Calling (card only) | `images/video-calling/` |
  | Lunara (card only) | `images/lunara/` |
  | Muscles Up | `images/muscles-up/` |
  | pdfCraft | `images/pdfcraft/` |
  | TrueDo | `images/truedo/` |
  | Around Us | `images/around-us/` |

  Use portrait screenshots (about 1080×2340). To use `.jpg` or `.webp`, change the `src` in `index.html`.

## Preview locally

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

## Deploy (free)

- **Netlify:** drag this folder onto https://app.netlify.com/drop
- **Vercel:** `npx vercel` in this folder (no framework, no build command)
- **GitHub Pages:** push to a repo → Settings → Pages → deploy from the `main` branch, root folder.
  Name the repo `AtulPhulare.github.io` to serve it at `https://atulphulare.github.io/`.
