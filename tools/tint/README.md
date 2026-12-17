# Chosen colours reach every part of a design

`lib/tint.js` holds the CSS that makes the colours a template fixed (a white card, a black band, a grey label)
follow the colours the user picks: a palette, the Brand colours or their own colours. A design with its own
colours (Own look, Each its own) never uses these rules; they apply only to `.bi-tint`.

- A fixed panel takes the role it already matched in the template's look, or the accent for strong colours,
  or the lighter (`--lt`) or darker (`--dk`) of background and text.
- Text on such a panel takes the partner colour, so it stays readable. Text on a panel that keeps a fixed
  colour (the colour cards, for example) keeps its own colour.

Rebuild after adding or changing templates: serve the repository on port 8799, empty `lib/tint.js`
(`export const tintCss = ``;` under the header comment), run `python3 gen.py` twice.
