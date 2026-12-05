# Readability check for shuffled looks

`photos/safe.json` lists, for every template, the photo and colour pairs that a shuffle or a refresh may use.
Each pair was rendered in the studio in the portrait and landscape formats, every text was measured against
what is drawn behind it (WCAG contrast, 30th percentile and median over the pixels under the text),
and only pairs where all text stayed readable were kept (at most 8 per template).

Run it again after adding templates or photos:

1. Serve the repository on port 3400 (`python3 -m http.server 3400`).
2. `python3 run.py START END SEED` for slices of the template list (four slices in parallel take about two minutes).
3. Merge the `out_*.json` files and rebuild `studio/photos/safe.json` (photo|palette|saturation|slot photos per entry).
