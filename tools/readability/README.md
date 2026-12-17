# Readability check for shuffled looks

`studio/photos/safe.json` lists, for every template, the photo and colour pairs that a shuffle or a refresh may use.

- Photos come only from the themes that suit the template (`studio/photos/themes.json`): sport photos for Sport
  templates, portraits for fashion, music, people and team posts, architecture, nature, animals and art for the
  Swiss, minimal, editorial and professional layouts. `themes_for()` in `run.py` decides per template.
- Each candidate pairs a photo with the template's own colours or any palette, so a light photo can carry dark
  text and a dark photo light text.
- Every candidate is rendered in the studio in the portrait and landscape formats, every text is measured against
  what is drawn behind it (WCAG contrast, 30th percentile and median over the pixels under the text), and the
  best readable pairs are kept (up to 10 per template). Templates without a photo get palettes checked the same way.

A shuffle never shows the same pair twice in a row. In the studio a last check runs on top: text that sits
straight on a photo is compared with the part of the photo under it and turns black or white if it would drown.

Run it again after adding templates or photos:

1. Serve the repository on port 3400 (`python3 -m http.server 3400`).
2. `python3 run.py START END SEED` for slices of the template list (four slices in parallel take about six minutes).
   `ONLY=id1,id2 NCAND=48` re-checks a few templates with more candidates.
3. Merge the `/tmp/va/out_*.json` files into `studio/photos/safe.json` (photo|palette|saturation|slot photos per entry).
