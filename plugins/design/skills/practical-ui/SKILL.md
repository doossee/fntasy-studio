---
name: practical-ui
description: "Designs interface screens from the project's design system (DESIGN-SYSTEM.md, tokens and kit made by the design-system skill) and the UI rules: 102 rules in eight groups (fundamentals, less is more, colour, layout and spacing, typography, copywriting, forms, buttons), restated in our own words from the book Practical UI by Adham Dannaway, each with why and how to check it. Use when designing, building or changing a screen from a design system, a form, buttons, a palette, spacing, type or interface text, when a design choice is argued by taste, or when someone asks why a screen looks the way it does."
---
# practical-ui

102 rules for how a screen looks and reads. Each rule says **what to do, why, how to check it**, and names the page of the book it rests on. The wording and the examples are ours; the book is credited, not copied (see `references/sources.md`).

`practical-ui` is for making the screen. The other skill of this plugin, `ux-rules`, checks what people can do on it: the Laws of UX rules and the WCAG 2.2 criteria. WCAG stands above both.

## Four questions for any detail

The rules rest on one idea: every detail of an interface has a reason that can be said out loud. "It looks better" is not a reason.

1. **Risk.** Who will not be able to read it, understand it or hit it? (PU-BASE-1)
2. **Reason.** Why is it here, in one sentence about what the person gains? No sentence, no element. (PU-BASE-2)
3. **Interaction cost.** How many looks, taps, scrolls and keystrokes does the frequent task take? Count before and after. (PU-BASE-3)
4. **Load.** What does the person have to remember, compare or decide alone? (PU-BASE-4)

## How to use

### Making a screen

1. **Read the system.** Open the project's `DESIGN-SYSTEM.md`, `tokens.json` or `tokens.css`, and `kit.html`. If there is none, stop and run the `design-system` skill first: a screen is not drawn before the system is accepted.
2. **Write the screen's question and what leads.** One sentence on what the person comes to this screen to do, and which element leads: the one primary action or the one fact they look for (PU-BASE-2, PU-LAY-4, PU-BTN-3).
3. **Lay it out** with the layout and spacing rules: groups by spacing first, containers only where spacing is not enough, gaps that grow outwards, one left edge, the narrowest screen first (PU-LAY-1, 2, 7, 8, 11, PU-LESS-7).
4. **Build only from the system.** Use the system's components in the styles and states its kit shows, and only its colours, sizes, gaps, radii, shadows, durations and formats. A value that is missing is a question to the system — change its answers and generate again — never an inline value (PU-BASE-5, PU-BASE-9).
5. **Apply the rules** below for what the screen holds: text, forms, buttons, colour.
6. **Answer `checklist.md`** with yes or no and one ground for each answer.
7. **Check with `ux-rules`**: the task walked through, and the WCAG criteria.

### Other uses

- **Designing or building:** open the file for what you are making (the tables below). You do not need the whole set.
- **Values come from sets.** Take colours, sizes, gaps, radii and shadows from the product's design system, not by eye (PU-BASE-5). If the product has none, make one with the `design-system` skill; the numbers in "The book's numbers" below are what it starts from.
- **The product's own decisions come first.** Where the product has already decided otherwise (button side, spacing scale, target size), follow the product and write the difference in one line ("PU-BTN-7: buttons on the left; this product puts them on the right"). Changing such a decision is the owner's call.
- **A rule is a tool, not a law.** The question is whether the screen got better for a person doing their task. When following a rule would hurt the task, say so and do not follow it.
- **Before handing the screen over:** answer `checklist.md` with yes or no and one ground for each answer.
- **Reviewing a finished screen:** use `ux-rules` for the task and accessibility, and `checklist.md` for the look.

## Rules

**Fundamentals** — `references/fundamentals.md`

| Rule | In one line |
| --- | --- |
| PU-BASE-1 | Judge a decision by the risk it puts on a person |
| PU-BASE-2 | Every detail has a reason |
| PU-BASE-3 | Count the cost of an action |
| PU-BASE-4 | Leave less for the person to think about |
| PU-BASE-5 | Values come from ready-made sets |
| PU-BASE-6 | Accessibility is for everyone, including people who use a magnifier or a screen reader |
| PU-BASE-7 | Familiar over invented |
| PU-BASE-8 | The frequent case first |
| PU-BASE-9 | The same things look and work the same |
| PU-BASE-10 | Simple is cheaper |

**Less is more** — `references/less-is-more.md`

| Rule | In one line |
| --- | --- |
| PU-LESS-1 | Remove information nobody needs |
| PU-LESS-2 | Style carries information, not decoration |
| PU-LESS-3 | Fashionable effects are not a foundation |
| PU-LESS-4 | Underline links in text, but not menus, tabs or cards |
| PU-LESS-5 | Disclose on request |
| PU-LESS-6 | Minimal does not mean simple |
| PU-LESS-7 | The narrowest screen first |
| PU-LESS-8 | Fewer choices, faster decisions |

**Colour** — `references/colour.md`

| Rule | In one line |
| --- | --- |
| PU-COL-1 | Contrast: 4.5:1 for text, 3:1 for large text and interface elements |
| PU-COL-2 | Run a second contrast check with APCA, above all on dark backgrounds |
| PU-COL-3 | Meaning is never carried by colour alone |
| PU-COL-4 | Three system colours, for state only |
| PU-COL-5 | Colour shows importance |
| PU-COL-6 | Black and white first |
| PU-COL-7 | One brand colour, and it goes on what can be pressed |
| PU-COL-8 | Palette: one colour, five steps, a role for each |
| PU-COL-9 | A brand colour that carries a meaning, or is too light |
| PU-COL-10 | Dark palette: the same roles, reversed |
| PU-COL-11 | Light by default, dark on purpose |

**Layout and spacing** — `references/layout-spacing.md`

| Rule | In one line |
| --- | --- |
| PU-LAY-1 | Four cues show that elements belong together |
| PU-LAY-2 | Use a container only where spacing is not enough |
| PU-LAY-3 | What looks alike works alike; what differs looks different |
| PU-LAY-4 | Make the order of importance visible |
| PU-LAY-5 | Run the squint test |
| PU-LAY-6 | Depth: three shadow levels, and higher means more important |
| PU-LAY-7 | Take every gap from a spacing scale |
| PU-LAY-8 | Spacing grows from the inside out |
| PU-LAY-9 | When in doubt, give more space |
| PU-LAY-10 | Lay out the main blocks on a 12-column grid |
| PU-LAY-11 | Keep one straight left edge |
| PU-LAY-12 | Align different text sizes on one line by the baseline |
| PU-LAY-13 | Use fewer kinds of alignment |
| PU-LAY-14 | Put the action next to its object and make the target large |
| PU-LAY-15 | Show what matters; if something is hidden, show that it exists |
| PU-LAY-16 | The screen does not break on long data |
| PU-LAY-17 | Compose photos by the rule of thirds |

**Typography** — `references/typography.md`

| Rule | In one line |
| --- | --- |
| PU-TYPE-1 | One sans serif typeface |
| PU-TYPE-2 | A second typeface only for headings |
| PU-TYPE-3 | Two weights: regular and bold |
| PU-TYPE-4 | Sizes come from a scale |
| PU-TYPE-5 | Long text starts at 18 px |
| PU-TYPE-6 | Line height of long text starts at 1.5 |
| PU-TYPE-7 | The larger the text, the smaller the line height |
| PU-TYPE-8 | A line is 40–80 characters |
| PU-TYPE-9 | Align text left, centre only short text, never justify |
| PU-TYPE-10 | Large headings get tighter letter spacing |
| PU-TYPE-11 | Text on a photo stays readable |
| PU-TYPE-12 | No pale grey text and no pure black text |

**Copywriting** — `references/copywriting.md`

| Rule | In one line |
| --- | --- |
| PU-COPY-1 | Use fewer words |
| PU-COPY-2 | Write in sentence case |
| PU-COPY-3 | Use plain words |
| PU-COPY-4 | Put the main point first |
| PU-COPY-5 | Write as an inverted pyramid |
| PU-COPY-6 | Avoid abbreviations |
| PU-COPY-7 | Keep all capitals for short labels only |
| PU-COPY-8 | Use headings that give the answer, and lists instead of solid text |
| PU-COPY-9 | No "my" or "your" in field labels |
| PU-COPY-10 | One thing, one word |
| PU-COPY-11 | Write numbers as digits |
| PU-COPY-12 | End only full sentences with a full stop |
| PU-COPY-13 | Give neighbouring blocks text of the same length |
| PU-COPY-14 | A link names where it leads |

**Forms** — `references/forms.md`

| Rule | In one line |
| --- | --- |
| PU-FORM-1 | One column, label above the field |
| PU-FORM-2 | Ask only for what the service needs |
| PU-FORM-3 | Every field shows whether it is required |
| PU-FORM-4 | Ask a question instead of showing an optional field |
| PU-FORM-5 | Field width hints at the length of the answer |
| PU-FORM-6 | Fields look the way people expect |
| PU-FORM-7 | The hint sits above the field and is always visible |
| PU-FORM-8 | Text inside a field does not replace the label |
| PU-FORM-9 | Up to about ten options stay in view |
| PU-FORM-10 | A long list gets a search with suggestions |
| PU-FORM-11 | A small number gets a stepper |
| PU-FORM-12 | Two states: a checkbox or a toggle |
| PU-FORM-13 | Word a checkbox in the positive |
| PU-FORM-14 | Split a long form into steps |
| PU-FORM-15 | A form that cannot be split gets groups under headings |
| PU-FORM-16 | Field border contrast is at least 3:1 |
| PU-FORM-17 | An error says what happened, why, and what to do |
| PU-FORM-18 | The label sits close to its own field |
| PU-FORM-19 | Validate on submit |

**Buttons** — `references/buttons.md`

| Rule | In one line |
| --- | --- |
| PU-BTN-1 | Three button weights |
| PU-BTN-2 | Weights differ without colour, and none looks disabled |
| PU-BTN-3 | One primary button |
| PU-BTN-4 | Equal actions get equal buttons |
| PU-BTN-5 | Tertiary for repeated and destructive actions |
| PU-BTN-6 | No disabled buttons |
| PU-BTN-7 | Buttons on the left, most important first |
| PU-BTN-8 | Label: a verb and an object |
| PU-BTN-9 | Target 48 × 48, gap of at least 8 |
| PU-BTN-10 | An icon and its text have the same weight |
| PU-BTN-11 | Friction on destructive actions grows with the loss |

## The book's numbers

| What | Value | Rule |
| --- | --- | --- |
| Contrast of text under 18 px | at least 4.5:1 | PU-COL-1 |
| Contrast of large text, a field border, an icon button, a checkbox | at least 3:1 | PU-COL-1, PU-FORM-16 |
| Spacing scale | 8 · 16 · 24 · 32 · 48 · 80 (a dense interface may step by 4) | PU-LAY-7 |
| Gap inside a group | smaller than the gap between groups; gaps grow outwards | PU-LAY-8 |
| Target | 48 × 48, at least 8 between targets | PU-BTN-9 |
| Long text | from 18 px, line height from 1.5, 40–80 characters per line | PU-TYPE-5, 6, 8 |
| Headings | tighter line height than body text; large headings get tighter letter spacing | PU-TYPE-7, 10 |
| Font weights | two: regular and bold | PU-TYPE-3 |
| Primary button | one per screen | PU-BTN-3 |
| Form | one column, label above the field | PU-FORM-1 |
| Options shown without a dropdown | about 10 or fewer | PU-FORM-9 |

The contrast figures are the WCAG 2.2 thresholds (1.4.3, 1.4.11); the rest are the book's.

## Mistakes these rules catch

| Mistake | Rule |
| --- | --- |
| A pale grey field border; pale placeholder text standing in for a label | PU-FORM-16, PU-FORM-8 |
| An error shown by red alone | PU-COL-3 |
| A badge or an icon that looks like a button; a coloured heading that looks like a link | PU-LAY-3 |
| Two filled buttons side by side; a secondary button that looks disabled | PU-BTN-2, PU-BTN-3 |
| A greyed-out button with no explanation | PU-BTN-6 |
| A full-width field for four digits | PU-FORM-5 |
| A checkbox worded as a negative | PU-FORM-13 |
| A link that says only where to click, not where it leads | PU-COPY-14 |
| The same gap everywhere | PU-LAY-8 |
| Long names cut so that rows cannot be told apart | PU-LAY-16 |
| Delete as a red button in plain view | PU-BTN-11 |

## What the rules do not cover

The book says nothing on data tables, app navigation, empty and loading states, motion, or interfaces in several languages. Decide those by the four questions above and by the screens the product already has; `ux-rules` checks the result.
