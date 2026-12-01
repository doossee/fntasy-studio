# Typography

Twelve rules on typeface, weight, size, line height, line length, alignment, letter spacing and text on photos. They rest on chapter 5 of Practical UI (p. 163–191).

## PU-TYPE-1. One sans serif typeface

**Rule.** Use one sans serif typeface for the interface. Choose one that is proven and widely used, has several weights, has tall lowercase letters and open letter spacing (it reads better at small sizes), and supports the languages you need. If unsure, use the platform's system font. Use a monospaced font for code and for numbers that people compare.

**Why.** Three reasons: legibility, neutrality (the content matters, not the font), simplicity. Several typefaces at once are noise.

**How to check.** The screen has one typeface for body text. Every letter of every language in the product is drawn by it, not by a fallback font.

**Source.** Practical UI, p. 164–170.

## PU-TYPE-2. A second typeface only for headings

**Rule.** A second typeface can give the brand character, but only in headings, where poor legibility at small sizes does no harm. The mood of a typeface is a convention: sans serif reads as neutral and modern, serif as traditional, rounded as soft, handwritten as personal.

**Why.** A heading is large and short. Body text has to stay neutral and readable.

**How to check.** The second typeface does not appear in body text, labels or buttons.

**Source.** Practical UI, p. 171–172.

## PU-TYPE-3. Two weights: regular and bold

**Rule.** Bold (or semibold, if bold is too heavy) goes to headings and to whatever you emphasise. Regular goes to everything else. Very thin and very heavy styles are for large sizes only.

**Why.** Many weights are noise, and they are hard to apply consistently.

**How to check.** Count the weights on the screen: two.

**Source.** Practical UI, p. 173–174.

## PU-TYPE-4. Sizes come from a scale

**Rule.** Take the base size of body text and multiply it by a constant ratio. The book's example: 18 × 1.25 → 15 · 18 · 22 · 28 · 36 · 44 (values are rounded). A small ratio (1.125–1.2) suits apps and dashboards with a lot of detail. A large ratio (1.333–1.5) suits marketing pages. On a phone, swap a large scale for a smaller one so that headings do not wrap. Do not create a style nobody needs.

**Why.** Sizes that are related look right together, and a small set speeds up the choice.

**How to check.** Every font size on the screen comes from the scale. There are no more sizes than there are roles to fill.

**Source.** Practical UI, p. 175–177.

## PU-TYPE-5. Long text starts at 18 px

**Rule.** Text that people read in paragraphs (an article, a help page, a description) is no smaller than 18 px.

**Why.** People read a screen at arm's length. For reading, 14 px is too small.

**How to check.** Body text in an article is ≥ 18 px. The rule does not apply to labels or to rows of a working interface.

**Source.** Practical UI, p. 178.

## PU-TYPE-6. Line height of long text starts at 1.5

**Rule.** For paragraphs, use 1.5–2. Long lines, dark and heavy fonts, and fonts that look larger than their size need more.

**Why.** The gap between lines stops the eye from reading the same line twice.

**How to check.** `line-height` of paragraphs is ≥ 1.5.

**Source.** Practical UI, p. 179–180.

## PU-TYPE-7. The larger the text, the smaller the line height

**Rule.** A paragraph's line height is too much for a heading: with the same ratio, the gap between the lines of a heading turns out huge. Reduce the line height of large text (the book's example: 1.3 for a 24 px heading against 1.6 for 18 px text).

**Why.** Line height is set relative to size, while the eye needs roughly the same gap.

**How to check.** In a two-line heading, the lines hold together and do not look like two separate headings.

**Source.** Practical UI, p. 181.

## PU-TYPE-8. A line is 40–80 characters

**Rule.** A line of long text is 40–80 characters long, spaces included. Do not stretch text across the full width of the page: limit the block and place it on the left or in the centre.

**Why.** On a line that is too long, the start of the next line is hard to find. On a line that is too short, the eye tires of jumping back.

**How to check.** Count the characters in the longest line of a paragraph.

**Source.** Practical UI, p. 182–184.

## PU-TYPE-9. Align text left, centre only short text, never justify

**Rule.** Align body text to the left. Centre only headings and short phrases. Do not use justified text. Do not mix alignments.

**Why.** In centred text, every line starts in a new place. Justified text produces uneven spaces and "rivers" of white, which is especially hard for people with cognitive difficulties.

**How to check.** There are no centred paragraphs and no justified paragraphs.

**Source.** Practical UI, p. 185–186.

## PU-TYPE-10. Large headings get tighter letter spacing

**Rule.** The larger the text, the more you reduce the space between letters. Fonts made for large sizes usually do not need this.

**Why.** Typefaces for reading are drawn with wide gaps for the sake of small sizes. In a heading those gaps look loose.

**How to check.** The largest headings have a `letter-spacing` below zero. Small text has no reduction. The book gives no number: it depends on the typeface and the size.

**Source.** Practical UI, p. 187.

## PU-TYPE-11. Text on a photo stays readable

**Rule.** Do not put text straight onto a photograph. The options: a dark gradient under the text (in the book's example, from 90% at the edge to 0% towards the middle of the frame), a solid semi-transparent overlay (about 50%), a blurred background, a solid box behind the text. A text shadow adds contrast. The thresholds are the same: 4.5:1 and 3:1.

**Why.** Contrast on a photo changes from spot to spot. When the picture is swapped, the text disappears.

**How to check.** Text contrast is measured against the lightest part of the photo beneath it.

**Source.** Practical UI, p. 188–190.

## PU-TYPE-12. No pale grey text and no pure black text

**Rule.** Text is no lighter than the 4.5:1 threshold and is not black `#000` on white: use dark grey.

**Why.** Some people will not be able to read pale text. Maximum contrast is tiring to read.

**How to check.** Every level of text has a contrast of ≥ 4.5:1. The colour of body text is not pure black.

**Source.** Practical UI, p. 191.
