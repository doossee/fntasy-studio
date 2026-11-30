# WCAG 2.2: what to check on a screen

The success criteria of WCAG 2.2 (W3C Recommendation) that a design or a screen review can check, levels A and AA, plus two AAA criteria often asked for. Each is restated in our words with how to check it. WCAG stands above the LAW-* rules: when a law and a criterion disagree, the criterion wins.

A failure of level A or AA on the main task is a defect, not a matter of taste. Cite it as `WCAG-x.y.z` with what was measured or tried.

## Perceivable

| Rule | Level | What must be true | How to check |
| --- | --- | --- | --- |
| WCAG-1.1.1 Non-text content | A | Every image, icon and control that carries meaning has a text alternative; decorative images are hidden from assistive technology | Read the accessibility tree or `alt`/`aria-label`; icon-only buttons have a name that says what they do |
| WCAG-1.3.1 Info and relationships | A | Structure seen on screen (headings, lists, tables, labels tied to fields, groups) is also in the markup | Headings are `h1–h6`, tables have header cells, each field has a label linked to it |
| WCAG-1.3.4 Orientation | AA | The screen works in portrait and landscape unless one is essential | Rotate the device or the emulator |
| WCAG-1.3.5 Identify input purpose | AA | Fields asking for the person's own data (name, email, phone, address) say what they are, so browsers can fill them | `autocomplete` values on those fields |
| WCAG-1.4.1 Use of colour | A | Colour is never the only way to show meaning (errors, status, links in text, selected items, chart series) | View in greyscale: everything still tells apart |
| WCAG-1.4.3 Contrast (minimum) | AA | Text 4.5:1 against its background; large text (at least 18 pt, or 14 pt bold) 3:1 | Measure each text colour pair in every theme, and over images at the lightest spot |
| WCAG-1.4.4 Resize text | AA | Text enlarges to 200% without losing content or function | Browser zoom 200%: nothing cut off or overlapping |
| WCAG-1.4.5 Images of text | AA | Text is real text, not a picture of text, except logos | Try selecting the text |
| WCAG-1.4.10 Reflow | AA | At 320 CSS px wide nothing needs sideways scrolling, except content that needs two dimensions (tables, maps) | Set the viewport to 320 px |
| WCAG-1.4.11 Non-text contrast | AA | Control boundaries, states, focus indicators and meaningful icons and graphics reach 3:1 against what is next to them | Measure input borders, toggle tracks, checkbox outlines, icons |
| WCAG-1.4.12 Text spacing | AA | Nothing breaks when line height is 1.5×, paragraph spacing 2×, letter spacing 0.12× and word spacing 0.16× the font size | Apply those values with a user stylesheet |
| WCAG-1.4.13 Content on hover or focus | AA | Tooltips and pop-ups shown on hover or focus can be dismissed without moving the pointer, can be hovered themselves, and stay until dismissed | Hover and tab to every tooltip |

## Operable

| Rule | Level | What must be true | How to check |
| --- | --- | --- | --- |
| WCAG-2.1.1 Keyboard | A | Everything works with a keyboard alone | Tab through the whole task without a mouse |
| WCAG-2.1.2 No keyboard trap | A | Focus can always move away from any element, including dialogs and embedded widgets | Tab into and out of every component |
| WCAG-2.2.1 Timing adjustable | A | Time limits can be turned off, adjusted or extended, except where the limit is essential | Find every timeout, session expiry and countdown |
| WCAG-2.2.2 Pause, stop, hide | A | Content that moves, blinks or scrolls by itself for more than 5 seconds can be paused, stopped or hidden | Carousels, tickers, animated banners |
| WCAG-2.3.1 Three flashes | A | Nothing flashes more than three times a second | Look at animations and video |
| WCAG-2.4.1 Bypass blocks | A | Repeated blocks (navigation) can be skipped | A "skip to content" link or landmarks |
| WCAG-2.4.2 Page titled | A | Each page has a title that says what it is | The browser tab text |
| WCAG-2.4.3 Focus order | A | Focus moves in an order that keeps the meaning | Tab: the order follows the reading and task order |
| WCAG-2.4.4 Link purpose | A | Each link says where it goes, alone or with its sentence | No "click here" or bare "more" |
| WCAG-2.4.6 Headings and labels | AA | Headings and labels describe the topic or purpose | Read headings and labels alone |
| WCAG-2.4.7 Focus visible | AA | The keyboard focus is always visible | Tab: every focused element shows a clear indicator |
| WCAG-2.4.11 Focus not obscured | AA | The focused element is not entirely hidden by sticky headers, footers, banners or dialogs | Tab near sticky elements |
| WCAG-2.5.1 Pointer gestures | A | Anything done with a multi-point or path gesture (pinch, swipe) can also be done with a single tap or click | Every swipe or pinch has a button |
| WCAG-2.5.2 Pointer cancellation | A | Actions fire on release, not on press, or can be undone or aborted | Press, slide off, release: nothing happens |
| WCAG-2.5.3 Label in name | A | The accessible name of a control contains its visible label | Voice users say what they see |
| WCAG-2.5.4 Motion actuation | A | Functions triggered by shaking or tilting also have a normal control and can be turned off | Shake-to-undo and similar |
| WCAG-2.5.7 Dragging | AA | Anything done by dragging can also be done without dragging | Sortable lists, sliders, maps |
| WCAG-2.5.8 Target size (minimum) | AA | Targets are at least 24 × 24 CSS px, or a 24 px circle centred on a smaller target does not touch another target or another small target's circle; inline links are exempt | Measure hit areas at phone width |
| WCAG-2.5.5 Target size (enhanced) | AAA | Targets are at least 44 × 44 CSS px | Often adopted for touch screens |

## Understandable

| Rule | Level | What must be true | How to check |
| --- | --- | --- | --- |
| WCAG-3.1.1 Language of page | A | The page states its main language | `lang` on `<html>` |
| WCAG-3.1.2 Language of parts | AA | Passages in another language are marked | `lang` on those passages |
| WCAG-3.2.1 On focus | A | Moving focus to an element does not change the context (no page change, no submit) | Tab through fields |
| WCAG-3.2.2 On input | A | Changing a setting does not change the context unless the person was told in advance | Selects and radio buttons that navigate on change |
| WCAG-3.2.3 Consistent navigation | AA | Navigation repeated on several pages stays in the same order | Compare pages |
| WCAG-3.2.4 Consistent identification | AA | Things with the same function are labelled the same way across pages | Same icon and word for the same action |
| WCAG-3.2.6 Consistent help | A | Help (contact, chat, FAQ) appears in the same place on every page that has it | Compare pages |
| WCAG-3.3.1 Error identification | A | An input error is detected, the field is identified and the error is described in text | Make mistakes in each field |
| WCAG-3.3.2 Labels or instructions | A | Fields have visible labels or instructions; a placeholder alone is not a label | Look at every field while typing in it |
| WCAG-3.3.3 Error suggestion | AA | When a fix is known, the error message suggests it | "Card number is 2 digits short", not "Invalid" |
| WCAG-3.3.4 Error prevention (legal, financial, data) | AA | Submissions that commit money, legal agreements or change stored data can be reviewed, corrected, confirmed or reversed | Payment and deletion steps |
| WCAG-3.3.7 Redundant entry | A | Information already given in the same process is filled in or selectable, not asked again | Walk a multi-step form |
| WCAG-3.3.8 Accessible authentication (minimum) | AA | Signing in does not require a memory or puzzle test unless an alternative or help is offered (pasting passwords and password managers work) | Try pasting into the password field |

## Robust

| Rule | Level | What must be true | How to check |
| --- | --- | --- | --- |
| WCAG-4.1.2 Name, role, value | A | Every control has an accessible name, a role and a state that assistive technology can read (custom switches, tabs, menus included) | Accessibility tree; a `div` that acts as a switch fails |
| WCAG-4.1.3 Status messages | AA | Status messages (saved, added to cart, 3 results) are announced without moving focus | A live region on such messages |

## Limits

This is a design-level subset, not a full accessibility audit. Testing with a screen reader, keyboard-only users and people with disabilities finds problems a screenshot cannot. Criteria about media (captions, audio description) are not listed.
