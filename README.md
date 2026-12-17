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
