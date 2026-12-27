# Lessons of Design

Source of [lessons.design](https://lessons.design/): a static page with no build step.

- `index.html` holds the text. Each block carries its own position: `--x/--y/--w/--z` for desktop and `--mx/--my/--mw/--mz` for phones.
- `styles.css` holds the type styles and the scaling. Desktop is a 1360-unit grid that stops growing at 1600px; screens up to 600px use a 320-unit grid.
- `sketch.js` draws the hero scribbles like pen strokes, then shows the original images.
- `img/` and `fonts/` are served from here.

To preview it, run `python3 -m http.server` in this folder and open http://localhost:8000.
