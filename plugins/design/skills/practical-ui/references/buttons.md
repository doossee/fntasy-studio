# Buttons

Eleven rules on buttons: their weights, how many a screen gets, where they sit, what they say, how big they are, and how hard a destructive one is to press. They rest on chapter 8 of Practical UI (p. 250–279).

## PU-BTN-1. Three button weights

**Rule.** Show how important an action is with three styles. **Primary**: filled with the action colour, white text. **Secondary**: no fill, border and text in the action colour. **Tertiary**: text in the action colour with an underline, like a link. Add a smaller and a larger size if needed.

**Why.** Three steps are easy to understand, and more than colour separates them: a fill, a border, an underline.

**How to check.** Every button on the screen is one of the three styles; there is no home-made fourth. The action colour on the secondary button's border and text is the book's advice, given for consistency. What is required is that the weights can be told apart (PU-BTN-2). A neutral secondary button is acceptable as long as it does not look disabled.

**Source.** Practical UI, p. 251.

## PU-BTN-2. Weights differ without colour, and none looks disabled

**Rule.** Avoid these mistakes: a secondary button with a fill weaker than 3:1 against the background (the shape of the button disappears); a light grey secondary button (it looks disabled); two filled buttons that differ only in shade; different shapes for buttons with the same job; a tertiary button that differs from text only in colour. Requirements: the button's edge has at least 3:1 against the background; the button's text has at least 4.5:1; where two weights share a style, the contrast between them is at least 3:1; the gap between buttons is at least 8 (PU-BTN-9), and the book's author uses 16 to be safe. Measure the edge contrast against the surface the button sits on. Disabled buttons are not counted.

**Why.** Buttons of equal weight compete. People with a colour vision deficiency do not see a difference made by colour alone.

**How to check.** Take a greyscale screenshot. Primary, secondary and tertiary are still distinct, and none looks unavailable.

**Source.** Practical UI, p. 252–257.

## PU-BTN-3. One primary button

**Rule.** A screen has one primary button, and it sits on the most important action. If no single action is the most important, all actions are secondary or tertiary.

**Why.** The primary button says what to do next. Several primary buttons say that everything matters, which says nothing.

**How to check.** Count the filled buttons in the action colour on the screen: one or none.

**Source.** Practical UI, p. 258–259.

## PU-BTN-4. Equal actions get equal buttons

**Rule.** When the choice belongs to the person and the options are equal ("Accept invite" / "Decline invite"), both buttons are secondary.

**Why.** Highlighting one of them pushes the person towards that answer.

**How to check.** A question with no "right" answer has no primary button.

**Source.** Practical UI, p. 260.

## PU-BTN-5. Tertiary for repeated and destructive actions

**Rule.** Style as tertiary the actions that repeat in every row ("Archive" beside each parcel in a list) and the destructive actions.

**Why.** They must not compete with the main action of the screen. A quiet button is also harder to press by accident.

**How to check.** In a list with an action in every row, the most noticeable element is still the main button of the screen.

**Source.** Practical UI, p. 261.

## PU-BTN-6. No disabled buttons

**Rule.** A grey, inactive button is a last resort. Do one of these instead. Keep the submit button active and show the errors when it is pressed. Remove an action that is not available, and say why it is missing. On a paid or locked feature, show a normal button with a lock icon and explain how to get access. If a disabled button is still needed, write the reason next to it or in a tooltip, and make sure the keyboard can reach the button.

**Why.** A disabled button does not say what is missing, is hard to see and cannot be reached from the keyboard. The person gets stuck.

**How to check.** Every inactive button has its reason next to it. Every locked feature has a lock and the way to get access. Blocking a button briefly while a request runs, to stop a double press, is a different case: the book says nothing about it.

**Source.** Practical UI, p. 262–266.

## PU-BTN-7. Buttons on the left, most important first

**Rule.** A row of buttons starts at the left edge with the main one. On a phone the buttons stack at full width, with the main one on top. A small dialog may use either side, but the product uses one side everywhere (the book's author chooses the left). In a multi-step form the main button is on the left, and "Back" is a tertiary button at the top left, above the form. Exception: a single field with its button to the right (search, a newsletter sign-up).

**Why.** The eye runs down the left edge. On a wide screen or under a screen magnifier, a button on the right gets missed. A "Back" at the bottom next to the main button gets pressed by mistake, and the person loses what they entered.

**How to check.** The position and the order of buttons are the same in every form and dialog of the product.

**Source.** Practical UI, p. 267–271.

## PU-BTN-8. Label: a verb and an object

**Rule.** A button names the action and the thing it acts on: "Book appointment", "Delete reminder". Not "Confirm", "Done" or "Proceed" with no object.

**Why.** People look at buttons first, and a screen reader lists them without the text around them.

**How to check.** Read the buttons alone: it is clear what each one will do. Two cases without an object are acceptable, and the book's own examples use them: an action in a list row, where the row itself is the object (say, "Archive" beside a parcel), and "Cancel" as the way out of a form or a dialog.

**Source.** Practical UI, p. 272.

## PU-BTN-9. Target 48 × 48, gap of at least 8

**Rule.** A button, or any other element that can be pressed, is at least 48 × 48. That is slightly above the 44 × 44 that WCAG recommends, and a multiple of the 8 step. Make frequent targets larger. Leave at least 8 between targets. For a small element, extend the press area beyond its visible edge, and show that area where possible.

**Why.** A small target is hard to hit with limited motor control or with one hand. A large area that cannot be seen still gets aimed at as a small one.

**How to check.** Measure the press area of the smallest elements and the gap between neighbours. The book speaks of buttons and controls. It says nothing about a link inside a sentence (WCAG makes an exception for that).

**Source.** Practical UI, p. 273–274.

## PU-BTN-10. An icon and its text have the same weight

**Rule.** The stroke of the icon is close to the thickness of the letters, and the size of the icon is close to the size of the text. If no match can be found and the icon is heavier, mute its tone.

**Why.** The pair reads as one thing when neither part pulls harder than the other.

**How to check.** Squint at the screen: the icon and the label are equally noticeable.

**Source.** Practical UI, p. 275–276.

## PU-BTN-11. Friction on destructive actions grows with the loss

**Rule.** The more a person can lose, the harder the action is to press. Before the action: the button is quiet, sits away from the frequent buttons and, if needed, is tucked behind something the person has to open first. Do not make it red: red draws the eye. A small loss gets a confirmation question. A noticeable loss gets a red button and an icon in the confirmation, and the text names the consequence. A very large loss (deleting a shared team calendar with all its events) also gets a consent checkbox. Best of all, let the person undo the action.

**Why.** A deletion made by mistake costs more than one extra press. Undo removes the risk itself.

**How to check.** For every destructive action, name its level of friction and what justifies it. Where possible, there is an "Undo".

**Source.** Practical UI, p. 277–279.
