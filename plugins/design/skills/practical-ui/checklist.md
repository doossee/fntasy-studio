# Self-check of a screen

Ten minutes before handing the screen over. Answer each question with yes, no or not applicable, and give one ground: a number, a word or a place on the screen. An answer without a ground does not count. A "no" where the product has decided otherwise is written as "no — the product's decision".

The author answers the list before handing over. A reviewer uses it for the look, next to `ux-rules` for the task and accessibility.

## A. Meaning

| No. | Question | Rule |
| --- | --- | --- |
| A1 | For three details picked at random, can you name the reason — what the person gains? | PU-BASE-2 |
| A2 | Is the cost of the frequent task counted (taps, scrolls, typing), and can it not be made shorter? | PU-BASE-3 |
| A3 | Are there no repeats, and no decoration that looks as if it means something? | PU-LESS-1, PU-LESS-2 |
| A4 | Do icons have labels, is the selected item visible, are the main actions in view? | PU-LESS-6, PU-LAY-15 |
| A5 | Does every value (colour, size, gap, shadow, radius) come from the design system's sets? | PU-BASE-5 |

## B. Colour

| No. | Question | Rule |
| --- | --- | --- |
| B1 | Text at least 4.5:1; large text, field borders and icon buttons at least 3:1 — in every theme? | PU-COL-1, PU-COL-10 |
| B2 | In a greyscale screenshot, can you still tell errors, links and states apart? | PU-COL-3 |
| B3 | Is the action colour used only on things that can be pressed? | PU-COL-7 |
| B4 | Are red, yellow and green used only for states, each with an icon or a word next to it? | PU-COL-4 |
| B5 | Is every colour a step of the palette, used in its role? | PU-COL-8 |

## C. Layout

| No. | Question | Rule |
| --- | --- | --- |
| C1 | With eyes half closed, can you see the main thing and the separate groups? | PU-LAY-5 |
| C2 | Are there at least three steps of spacing, and do gaps grow outwards? | PU-LAY-8 |
| C3 | Do borders and backgrounds stand only where spacing was not enough? | PU-LAY-2 |
| C4 | Does nothing that cannot be pressed look like a button or a link? | PU-LAY-3 |
| C5 | Does each block have one left edge and one alignment? | PU-LAY-11, PU-LAY-13 |
| C6 | Do the longest name and the largest amount fit, and can cut-off rows be told apart? | PU-LAY-16 |

## D. Text and type

| No. | Question | Rule |
| --- | --- | --- |
| D1 | Sizes from the scale; two weights; one typeface for text? | PU-TYPE-1, 3, 4 |
| D2 | Paragraphs: at least 18 px, line height at least 1.5, 40–80 characters per line, aligned to the leading edge? | PU-TYPE-5, 6, 8, 9 |
| D3 | Do the first two words of each line say what the line is about? | PU-COPY-4 |
| D4 | Read one after another, do the headings retell the screen? | PU-COPY-5, PU-COPY-8 |
| D5 | One thing, one word; numbers as digits; sentence case? | PU-COPY-2, 10, 11 |
| D6 | Does every link name where it leads? | PU-COPY-14 |

## E. Form

| No. | Question | Rule |
| --- | --- | --- |
| E1 | One column, label above the field, options stacked? | PU-FORM-1 |
| E2 | For every field, can you say what breaks without it? | PU-FORM-2 |
| E3 | Does every field show whether it is required? | PU-FORM-3 |
| E4 | Does the width of each field match the length of its answer? | PU-FORM-5 |
| E5 | Is the hint visible before typing, and not covered by the keyboard? | PU-FORM-7 |
| E6 | No text inside the field in place of a label; no "Enter…"? | PU-FORM-8 |
| E7 | A few options in view; a long list with search; a small number with a stepper? | PU-FORM-9, 10, 11 |
| E8 | Are checkboxes worded positively (the "yes" test)? | PU-FORM-13 |
| E9 | Border of an empty field and of a checkbox at least 3:1? | PU-FORM-16 |
| E10 | Does the error appear after sending, stand at the field and say what to do? | PU-FORM-17, 19 |
| E11 | Is a long form split into steps or into groups with headings? | PU-FORM-14, 15 |

## F. Buttons

| No. | Question | Rule |
| --- | --- | --- |
| F1 | Is there one filled button in the action colour on the screen? | PU-BTN-3 |
| F2 | In a greyscale screenshot, can you tell the three weights apart, and does none look disabled? | PU-BTN-2 |
| F3 | Does every inactive button have its reason next to it, and every locked feature a lock and the way to get it? | PU-BTN-6 |
| F4 | Are the order and the side of the buttons the same as in the product's other forms? | PU-BTN-7 |
| F5 | Is the label a verb and an object? | PU-BTN-8 |
| F6 | Are targets no smaller than the agreed minimum, with at least 8 between them? | PU-BTN-9 |
| F7 | Does the destructive action have friction in step with its weight, and is it not red before confirmation? | PU-BTN-11 |

## Record

```
Screen: Book a visit · 1280 and 390
E4 no — "Date of birth" and "Phone" are as wide as "Full name" (PU-FORM-5)
F1 yes — one filled button: "Book the visit"
…
Total: 31 yes of 36 applicable. No: E4, F4 (the product's decision), …
```
