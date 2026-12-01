# Colour

Eleven rules on colour: contrast, colour as a carrier of meaning, the palette, and light and dark themes. They rest on chapter 3 of Practical UI (p. 60–103).

## PU-COL-1. Contrast: 4.5:1 for text, 3:1 for large text and interface elements

**Rule.** Follow WCAG level AA (the book cites version 2.1; these thresholds are the same in 2.2). Text up to and including 18 px has at least 4.5:1 against its background. Large text (24 px and up in regular weight, or 18 px and up in bold) has at least 3:1. So do the parts of the interface that tell people what a control is: a field border, a checkbox, a switch, an icon button. Pure decoration has no requirement.

**Why.** Below these ratios, people with low vision miss the detail. So does everyone else in sunlight.

**How to check.** Measure the six places where screens fail most often: the close icon, secondary text, a field border, placeholder text inside a field, text on a filled button, a link.

**Source.** Practical UI, p. 61–62.

## PU-COL-2. Run a second contrast check with APCA, above all on dark backgrounds

**Rule.** The WCAG 2 ratio sometimes disagrees with the eye. White text on an orange button "fails", though it reads better than black text. On a dark background, text "passes" and reads badly. The APCA method (from the WCAG 3 draft) gives a number that depends on the size and weight of the text, and on which colour is the text and which is the background. Reference values: 90 is preferred for body text from 14 px; 75 is the minimum for body text from 18 px; 60 is for other text from 24 px (or 16 px bold); 45 is for large text from 36 px (or 24 px bold) and for interface elements; 30 is the floor for placeholder text in a field and for a disabled button; 15 is for non-text details.

**Why.** A formal "pass" does not mean people can read it.

**How to check.** Where formal accessibility counts, WCAG 2 decides; aim to pass both checks. In a dark theme, check the doubtful pairs with APCA.

**Source.** Practical UI, p. 63–66.

## PU-COL-3. Meaning is never carried by colour alone

**Rule.** Whatever differs by colour also differs by something else. A field error has an icon, a thicker border, a tinted background and text. A link has an underline. A state has an icon or a word.

**Why.** Some people cannot tell red from green, and some see no colour at all.

**How to check.** Take a greyscale screenshot. The error, the link and the states are still easy to tell apart.

**Source.** Practical UI, p. 67–68, 70.

## PU-COL-4. Three system colours, for state only

**Rule.** Red means an error or something urgent, yellow means a warning, green means success. Use them for nothing else. Text in these colours has at least 4.5:1, an icon or an element has at least 3:1, and an icon or a word always sits next to the colour.

**Why.** Everyone knows the traffic-light meanings. Using them as decoration lies about the state.

**How to check.** Every red, yellow and green spot on the screen is a state, and each one has an icon or a word.

**Source.** Practical UI, p. 69–70.

## PU-COL-5. Colour shows importance

**Rule.** What matters more is more saturated and has more contrast. An action takes a saturated colour, a heading is darker than body text, secondary text is lighter. Loud hues such as red go only to the most urgent thing.

**Why.** A clear order of importance lets people scan the screen fast.

**How to check.** The three levels of text differ in tone. The brightest element on the screen is the main action or an urgent state.

**Source.** Practical UI, p. 71–72.

## PU-COL-6. Black and white first

**Rule.** Build the screen without colour first: spacing, sizes, layout, contrast. Add colour only where it means something. Do not put pure black on white; use dark grey.

**Why.** Layout mistakes show up better without colour. Maximum contrast tires the eyes during reading.

**How to check.** A greyscale screenshot reads well and stays ordered. The body text colour is not `#000`.

**Source.** Practical UI, p. 76–78, 191.

## PU-COL-7. One brand colour, and it goes on what can be pressed

**Rule.** Give the brand colour to the things people press: links and buttons. Keep it off everything that is not interactive, such as headings and decorative icons. If the brand has several colours, actions get the one with the most contrast, and the rest go to occasional decoration. The action colour has at least 4.5:1 against the background; darken a weak one slightly (on a dark background, lighten it).

**Why.** One colour teaches people what can be pressed. A coloured heading gets taken for a link.

**How to check.** Everything in the action colour can be pressed. The reverse is not required: a pressable element needs no colour if other signs mark it (PU-LESS-4).

**Source.** Practical UI, p. 79–84.

## PU-COL-8. Palette: one colour, five steps, a role for each

**Rule.** Start from the brand colour and change its saturation and brightness (the HSB model suits this) to get the action colour and five steps from darkest to lightest. On a light background: **primary** is the action colour (≥ 4.5:1 against the lightest background); **darkest** is for headings and body text (≥ 4.5:1); **dark** is for secondary text (≥ 4.5:1); **medium** is for the borders people recognise a control by, such as fields and checkboxes (≥ 3:1); **light** is for decorative borders and dividers (no requirement); **lightest** is the second background; white is the main background. If you prefer a neutral look, use the same steps with no saturation. Make hover and pressed states with transparency, not with new colours.

**Why.** When each step has a role and a contrast threshold, nobody chooses a colour again on every screen, and accessibility holds without extra work.

**How to check.** Every colour on the screen is one of the steps, used in its role. Test the palette on a real screen where all the steps appear together.

**Source.** Practical UI, p. 85–93.

## PU-COL-9. A brand colour that carries a meaning, or is too light

**Rule.** If the brand colour is red, yellow or green, colour the actions with the darkest step (or with blue), so that they do not compete with states. If the brand colour is light, set the button text in a dark step and give the button a border of at least 3:1, or darken the colour slightly.

**Why.** A red "Book appointment" button reads as danger. White text on yellow cannot be read.

**How to check.** The action colour is not the colour of an error, a warning or success. Text on a filled button has at least 4.5:1.

**Source.** Practical UI, p. 94–97.

## PU-COL-10. Dark palette: the same roles, reversed

**Rule.** The main background is the darkest step, and the second background is the dark step. Headings are white. Secondary text takes the lightest step (≥ 4.5:1), field borders take the light step (≥ 3:1), decorative borders take the medium step. Lighten the action colour until it has at least 4.5:1 against the dark background. A dark brand colour gets white text on the button and a border.

**Why.** Details get lost more easily on dark. The roles and the thresholds stay the same; the values change.

**How to check.** Measure the same six places from PU-COL-1 in the dark theme.

**Source.** Practical UI, p. 98–101.

## PU-COL-11. Light by default, dark on purpose

**Rule.** A light interface is the safe choice: people are used to it and it reads well. Choose dark for character (a dramatic or expensive look), and watch contrast with extra care. Light and dark areas can be combined to separate groups. A decorative photo can have its colour temperature shifted towards the palette; this does not apply to product photos.

**Why.** The evidence that dark is easier on the eyes is contradictory. In bright light, dark details are harder to see.

**How to check.** A dark area on a light screen separates a group. It is not there as decoration.

**Source.** Practical UI, p. 73–75, 102–103.
