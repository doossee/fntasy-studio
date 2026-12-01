# Forms

Nineteen rules for forms: layout, required and optional fields, hints, choice controls, long forms, borders, error messages and validation. They rest on chapter 7 of Practical UI (p. 213–249).

## PU-FORM-1. One column, label above the field

**Rule.** Fields run in one column from top to bottom. The label sits above its field, not to the left of it. Checkboxes and radio options stack vertically. Only short, related fields share a row: the start and end time of a meeting, for example.

**Why.** The eye moves one way, down. Nobody has to decide which field comes next, and nobody misses a field in a second column, which stays out of view under a screen magnifier. A label on the left leaves either a wide, uneven gap before the field or a ragged left edge, and it does not fit on a narrow screen.

**How to check.** Trace the path of the eye through the form: it is a straight line down with no zigzag. "Short and related" means parts of one value, or a pair of fields that hold a few characters each. Two independent fields side by side, such as a patient's name next to the reason for the visit, already make a second column.

**Source.** Practical UI, p. 214–218.

## PU-FORM-2. Ask only for what the service needs

**Rule.** Ask only for what you cannot deliver the service without. Where you need personal details, say why next to the field.

**Why.** Every field adds work for the person, more mistakes, more abandoned forms and more code to build.

**How to check.** For every field you can say what breaks without it.

**Source.** Practical UI, p. 219.

## PU-FORM-3. Every field shows whether it is required

**Rule.** Mark an optional field with the word "optional" in its label. Mark a required field with an asterisk or with the word "required". The asterisk needs a note at the top of the form that explains it, and it is not red. The word is more reliable and needs no note. A single note at the top saying that everything is required unless marked is not enough. You may leave required fields unmarked in three cases: the product has no optional fields at all; the form is short and familiar (signing in, resetting a password); the screen asks one question.

**Why.** People skip notes above a form. A person with a cognitive difficulty must see the answer at the field itself. A red asterisk reads as an error.

**How to check.** Every field has a sign or a word in its label: an asterisk or "required" on a required field, "optional" on an optional one. A field with no mark means the answer is no, except in the three cases above.

**Source.** Practical UI, p. 220, 222–226.

## PU-FORM-4. Ask a question instead of showing an optional field

**Rule.** Replace an optional field with a question. In a clinic booking form, a checkbox "I need an interpreter" comes first. Once it is ticked, a required "Language" field appears.

**Why.** People who do not need it never see an extra field. People who do need it get an ordinary required field.

**How to check.** The screen has no optional field that matters only to people who want a service or a feature (a reminder, an interpreter). A checkbox stands in its place, and the field appears after the tick. Optional details that do not depend on the person's choice (a comment for the courier, a middle name) fall outside this rule.

**Source.** Practical UI, p. 221, 51.

## PU-FORM-5. Field width hints at the length of the answer

**Rule.** A field is just wide enough for the value you expect. A six-character booking reference gets a narrow field; the reason for a visit gets a wide one. Where the length varies, size the field for the most common case or the longest one. Giving every field the same width "to keep things tidy" is a mistake.

**Why.** Width tells people how much to type. A wide field for a short answer makes them doubt.

**How to check.** The field's width roughly equals the longest expected value in characters plus the inner padding. A field for a code, a year, a quantity, a date or a phone number is not as wide as a field for a name or an address. The book gives no number. It also says nothing about narrow screens where fields run the full width; do not apply the rule there.

**Source.** Practical UI, p. 227–228.

## PU-FORM-6. Fields look the way people expect

**Rule.** A field is a rectangle with its label outside. A label inside the border makes an empty field look filled in. When an option is styled as a tile, it keeps its selection mark: a circle for "one of", a square with a tick for "several".

**Why.** Without the familiar mark people cannot tell whether they may pick several, or whether the tile is a link.

**How to check.** The look of every control tells you what to do with it: type, pick one, or pick several.

**Source.** Practical UI, p. 229–230.

## PU-FORM-7. The hint sits above the field and is always visible

**Rule.** The hint for a field sits between the label and the field. Do not hide a critical hint in a tooltip. State requirements (how long a password must be, which format a date takes) before the person types.

**Why.** The autofill list and the on-screen keyboard cover the space below a field. A hint that arrives after typing is already an error.

**How to check.** Put the cursor in the field on a phone: the hint stays visible together with the keyboard. When a field has both a hint and an error, both sit between the label and the field. The book does not set their order; put the error closer to the field.

**Source.** Practical UI, p. 231–232.

## PU-FORM-8. Text inside a field does not replace the label

**Rule.** Every field has a short, permanent label above it. If it needs an explanation, add a hint under the label. Pale text inside the field is, as a rule, not needed at all. Labels and hints do not tell the person to type: write "Tracking number", not "Enter your tracking number". It is a field already. One exception: a lone search field, where the text inside has a contrast of at least 4.5:1 and the field has a label for screen readers.

**Why.** Text inside a field vanishes with the first character, looks like a value already entered, and is almost always too pale.

**How to check.** Fill in the form and look again: for every field it is still clear what it holds.

**Source.** Practical UI, p. 233–234.

## PU-FORM-9. Up to about ten options stay in view

**Rule.** Show about 10 options or fewer as radio buttons, not as a dropdown. Where space matters more, a dropdown is acceptable.

**Why.** A dropdown takes several precise movements and hides the options. It also looks filled in, so people skip it. Radio buttons take one tap, and every option is visible and easy to compare.

**How to check.** There are no dropdowns with a small number of options, or a reason is named (lack of space).

**Source.** Practical UI, p. 235.

## PU-FORM-10. A long list gets a search with suggestions

**Rule.** Replace scrolling through a long list with a field that suggests matches as the person types. It suits cases where people know what they are looking for (a city, a colleague). Show about 10 suggestions or fewer. Put in bold the part where the suggestions differ, not the letters the person typed. If the list is long and unfamiliar, split it into two dependent fields (speciality, then doctor).

**Why.** Finding by a word is faster than finding by eye. Many suggestions stall the choice.

**How to check.** Lists longer than the screen have a search. No more than ten suggestions are visible at a time.

**Source.** Practical UI, p. 236–237.

## PU-FORM-11. A small number gets a stepper

**Rule.** A quantity that changes by ones is entered with a stepper: a minus button, the number, a plus button. The buttons are 48 × 48 each, sit in a horizontal row, and carry plus and minus signs. Arrows do not work: people confuse them with a dropdown. The person can also type the number by hand. A stepper does not suit large ranges.

**Why.** One tap replaces "open, scroll, pick". In the book's example six taps and three scrolls become four taps.

**How to check.** "How many" fields with a typical value of 0–10 are steppers.

**Source.** Practical UI, p. 238–239.

## PU-FORM-12. Two states: a checkbox or a toggle

**Rule.** For a yes-or-no choice where "no" is the default, use one checkbox or one toggle, not a dropdown and not two radio options. Use a checkbox when the choice takes effect after the submit button, and a toggle when it takes effect at once. The label says what happens in the "on" state.

**Why.** It takes fewer taps than a dropdown and less space than two options. The difference between a checkbox and a toggle is a promise about when the choice takes effect.

**How to check.** A toggle has no button beside it that saves the form; a checkbox has one.

**Source.** Practical UI, p. 240–241.

## PU-FORM-13. Word a checkbox in the positive

**Rule.** A checkbox label describes what happens when it is ticked: "Remind me the day before", not "Do not remind me the day before".

**Why.** A tick next to a negative is a double negative.

**How to check.** Replace the tick with the word "yes" and read the phrase. "Yes, do not remind me…" is negative wording: rewrite it.

**Source.** Practical UI, p. 242.

## PU-FORM-14. Split a long form into steps

**Rule.** Split a long form into steps by meaning: 30 questions make 6 steps of 5, not 30 steps. Before the start, say how long it takes and what the person will need. Questions go from easy to hard. Progress is visible ("Step 3 of 5"). Before confirming, the person can review and change what they entered. After confirming, they see a confirmation and what happens next.

**Why.** One small task at a time is less daunting. Being close to the end pushes people to finish.

**How to check.** The form has a step counter, a review step and a final message. Each step holds fields related by meaning. The book gives no number for "long"; the sign is that people abandon the form before they reach the end.

**Source.** Practical UI, p. 243.

## PU-FORM-15. A form that cannot be split gets groups under headings

**Rule.** Collect related fields into groups with headings.

**Why.** A grouped form looks shorter and clearer.

**How to check.** In a long form without steps, group headings separate fields on different topics.

**Source.** Practical UI, p. 244.

## PU-FORM-16. Field border contrast is at least 3:1

**Rule.** The border of an input field has a contrast of at least 3:1 against the background. The same holds for any element people recognise by its edge: a button, a toggle, a stepper, a checkbox, a radio option.

**Why.** The border is what tells a field apart from everything else. People with low vision do not see a pale border, and neither does anyone else in bright light. It is one of the most common mistakes.

**How to check.** Measure the contrast of an empty field's border and an empty checkbox's border against the surface they sit on (the page or a card), in every theme. Disabled elements do not count.

**Source.** Practical UI, p. 245.

## PU-FORM-17. An error says what happened, why, and what to do

**Rule.** An error message names the problem, the cause and the step that fixes it. It does not blame the person, and it uses everyday words. The heading and the button of the message are descriptive, so nobody has to read the rest: a heading "That time has just been taken" with a button "Choose another time".

**Why.** An error with no way out is a dead end.

**How to check.** Every error message contains an action that clears the error.

**Source.** Practical UI, p. 246.

## PU-FORM-18. The label sits close to its own field

**Rule.** The distance from a label to its field is clearly smaller than the distance between fields (in the book's example, 4 against 16–32).

**Why.** Otherwise it is unclear which field the label belongs to. When the label is close, the eye takes in the label and the field in one glance.

**How to check.** The gap from a label to its field is several times smaller than the gap from a field to the next label (in the example, four times or more). Equal gaps mean the answer is no.

**Source.** Practical UI, p. 247.

## PU-FORM-19. Validate on submit

**Rule.** Show errors after the form is submitted, not while the person types. At the top of the form, list the errors as links; each link puts the cursor in its field. The message sits above the field. An error is red and carries an icon. Validation while typing fits three cases: password requirements, a character limit, and whether a name is already taken.

**Why.** An error after the first letter distracts and annoys. The keyboard and autofill cover a message below the field.

**How to check.** Start typing an invalid value and move to the next field: no error shows until you submit. Submit a long form empty: a list appears at the top, and a click on an item moves you to its field.

**Source.** Practical UI, p. 248–249.
