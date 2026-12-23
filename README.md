# Friday Grasshopper Tips

[Open the website](https://tangowithbear.github.io/friday-grasshopper-tips/)

50 illustrated Grasshopper tips by Marina Smirnova, originally published on LinkedIn.

Swipe horizontally, use the left and right arrow keys, or open the index to jump to a tip. Select a visual to enlarge it. Each tip has its own link, for example [#50 · Minimum Spanning Tree](https://tangowithbear.github.io/friday-grasshopper-tips/#tip-50).

## Project files

- `index.html` contains the layout, styles and navigation.
- `tips.js` contains the numbered entries, dates and media paths.
- `media/` contains the images, animations and video.

GitHub Pages serves the root of the main branch. For local testing, run `python -m http.server 8000` from the repository root and open http://localhost:8000/. No build step is required.

The large animations for #27 and #40 are stored in numbered parts. The page loads them in order and displays the original GIFs without recompression.

