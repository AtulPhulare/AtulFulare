# Atul Fulare — Portfolio

A single static page (`index.html`) with no build step. Three.js (for the hero animation) and the Inter font load from CDNs.

## Adding your files

- **Resume:** put `resume.pdf` next to `index.html`.
- **Screenshots:** each project shows up to two phone screenshots from `images/`. If one is missing, the other is shown on its own; if both are missing, the card shows a designed phone mockup.

  | Project | Screenshot 1 | Screenshot 2 |
  |---|---|---|
  | Medimny | `images/medimny.png` | `images/medimny-2.png` |
  | Fan–Celebrity Video Calling | `images/video-calling.png` | `images/video-calling-2.png` |
  | Lunara | `images/lunara.png` | `images/lunara-2.png` |
  | Europea | `images/europea.png` | `images/europea-2.png` |
  | Limb-Lab | `images/limb-lab.png` | `images/limb-lab-2.png` |
  | ShopKya | `images/shopkya.png` | `images/shopkya-2.png` |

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
