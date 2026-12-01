# Layout and spacing

Seventeen rules on grouping, order of importance, depth, the spacing scale, the grid, alignment, target size and long data. They rest on chapter 4 of Practical UI (p. 104–162).

## PU-LAY-1. Four cues show that elements belong together

**Rule.** Four cues make a group. A shared container (a border, a shadow or a background) is the strongest. The others are closeness, a similar look and a shared line (a list or a row). Combine the cues.

**Why.** Small groups of related elements put the screen in order and make it faster to read.

**How to check.** For every group on the screen, name the cue that makes it. A group that already holds by two or three cues at once (close together, alike, on one line) does not need a container.

**Source.** Practical UI, p. 105–106, 109–111, 115–119.

## PU-LAY-2. Use a container only where spacing is not enough

**Rule.** Add a border or a background where distance alone does not say what belongs to what. Example: delivery notes differ in length, so the gaps between them are unequal. The courier's name under one note ends up closer to the next note than to its own. Everywhere else, make the group with spacing.

**Why.** A container overrides spacing, but every container is noise. A container around every group clutters the screen.

**How to check.** Take the border away in your head. If the group still reads as a group, the border is not needed.

**Source.** Practical UI, p. 107–108, 117–119.

## PU-LAY-3. What looks alike works alike; what differs looks different

**Rule.** People expect elements that look alike to behave alike. So nothing that cannot be pressed is styled as if it can. An icon in a frame and in the action colour looks like a button. So does a status badge with the same shape and fill as the primary button. Give the badge a different shape (rounder), a quiet background and a status colour, not the action colour. One element in a row of identical ones may differ a little: the suggested slot in a row of meeting times.

**Why.** A false button makes people press and get nothing. A real button next to its look-alikes gets lost.

**How to check.** Show the screen to someone and ask what can be pressed. Pass: they name only what can be pressed. The most noticeable element in each group is the one that is meant to be.

**Source.** Practical UI, p. 111–114.

## PU-LAY-4. Make the order of importance visible

**Rule.** Six tools show importance: size, colour, contrast, the space around an element, position (higher and earlier) and depth. Work in this order: split the information into sections; put it in order inside each section and between sections; then style it by importance. The main thing is large, bold and in the darkest colour. Secondary things are smaller, regular weight and quieter. Icons are outlined and muted. Remove labels that the content makes obvious ("Date:" in front of "14 March"). On a phone, the main action and its total can be pinned to the bottom of the screen, under the thumb.

**Why.** When everything is equally noticeable, the eye does not know where to start.

**How to check.** Name what a person sees first, second and third, and compare that with the order of importance. The first and the last item in a row are remembered better than the middle ones.

**Source.** Practical UI, p. 120–127.

## PU-LAY-5. Run the squint test

**Rule.** Squint, step back, shrink the screen or blur it. It must stay clear what the main thing is and what the screen is for. If groups merge, there is too little space between them.

**Why.** Blur removes detail and leaves only hierarchy and groups.

**How to check.** On a blurred screenshot, the main element and the separate groups are visible.

**Source.** Practical UI, p. 128, 145.

## PU-LAY-6. Depth: three shadow levels, and higher means more important

**Rule.** Keep a set of three shadows. The small sharp one lifts an element slightly; the large soft one lifts it high. Light falls from above. The shadow takes the darkest step of the palette, not black. A light surface on a darker background looks raised even without a shadow. The more important an element, the higher it sits. In a team calendar the pinned week bar sits above the scrolling day grid, and the main button sits above the bar.

**Why.** Height is one more tool of hierarchy. Random shadows break it.

**How to check.** The screen has no more than three kinds of shadow, and the order of heights matches the order of importance.

**Source.** Practical UI, p. 129–131.

## PU-LAY-7. Take every gap from a spacing scale

**Rule.** Use a set of spacing values built on a step of 8: 8, 16, 24, 32, 48, 80 (XS–XXL). A step of 4 is allowed in dense interfaces. The larger the value, the bigger the jump to the next one. Set sizes in points (1x), not in physical pixels.

**Why.** Fewer options give a more even screen and quicker decisions. Nudging by the pixel gives 11, 27 and 29 where 16 and 32 belong.

**How to check.** Every gap on the screen is a value from the scale.

**Source.** Practical UI, p. 134–136.

## PU-LAY-8. Spacing grows from the inside out

**Rule.** The closer the relation between elements, the smaller the distance between them. A screen is rectangles inside rectangles: the innermost ones get the smallest spacing, and each level outwards gets more. The book's example: 8 between lines of text in a card and 24 for the card's padding. Then 32 between cards and between columns, and 80 between page sections. Write the value down as a rule for each role ("card padding is 24").

**Why.** One gap for everything makes the screen cramped and leaves it without groups.

**How to check.** The screen uses at least three different steps of the scale, and an outer gap is always larger than the inner one.

**Source.** Practical UI, p. 137–143.

## PU-LAY-9. When in doubt, give more space

**Rule.** Torn between two steps of the scale, take the larger. Empty space is a working element, not a leftover.

**Why.** Tight spacing hides groups and hierarchy. Generous spacing makes the screen look simpler.

**How to check.** Run the squint test (PU-LAY-5): neighbouring elements can be told apart.

**Source.** Practical UI, p. 144–145.

## PU-LAY-10. Lay out the main blocks on a 12-column grid

**Rule.** Align the large blocks of a page to 12 flexible columns. Small things inside the blocks follow the spacing scale. The gutters between columns stay empty and are narrower than the columns (32 on a wide screen and 16 on a phone in the example). Page margins are wider on a large screen (80 and 16). A narrow screen has fewer columns: three cards of 4 columns each become a stack.

**Why.** The more elements sit on shared lines, the more ordered the screen looks. And 12 divides by 2, 3, 4 and 6.

**How to check.** The edges of the main blocks land on grid lines, and nothing sits in the gutters.

**Source.** Practical UI, p. 146–149.

## PU-LAY-11. Keep one straight left edge

**Rule.** Text and whatever sits with it (an icon, a heading, a link) start on one vertical line. An icon must not wedge in between the heading and the text and break the edge. Put it above the text or to the left of the whole block. Centre only short text.

**Why.** The eye returns to the same point at the start of every line.

**How to check.** Draw a vertical line along the left edge of the block. The heading, the text and the link all start on it.

**Source.** Practical UI, p. 150–151.

## PU-LAY-12. Align different text sizes on one line by the baseline

**Rule.** A large number and a small caption next to it ("128" and "parcels in transit") align on the line the letters stand on. Do not align them by the middle of their height.

**Why.** Centred, the small text floats on its own. On the baseline it is tied to the number.

**How to check.** The bottom edges of the large and the small letters on the line coincide.

**Source.** Practical UI, p. 151–152.

## PU-LAY-13. Use fewer kinds of alignment

**Rule.** One block has one alignment, preferably left. Remove mixes such as a centred heading, left-aligned text and a right-aligned icon. When there is little text, everything may be centred, and then the button takes the full width.

**Why.** Every new alignment makes the eye look for a new line to hold on to.

**How to check.** Count the alignments in a block: one, rarely two (for example, a map thumbnail on the right while everything else is on the left).

**Source.** Practical UI, p. 153–155.

## PU-LAY-14. Put the action next to its object and make the target large

**Rule.** The closer and the larger a target, the faster a person hits it (Fitts's law). An action sits next to the thing it acts on. Open and close are in the same place. Menu items are large rows, and the edge of the area that takes the press is visible. Aim for a target of 48 × 48.

**Why.** Small gains on a frequent action add up.

**How to check.** From the place a person has just pressed, the next target is a short move away, and the target is no smaller than 48.

**Source.** Practical UI, p. 156–158.

## PU-LAY-15. Show what matters; if something is hidden, show that it exists

**Rule.** People do not use what they cannot see. If there is room, show the important sections and actions; do not put them away in a menu. If something has to be hidden, leave a hint: the edge of the next card shows at the edge of the screen.

**Why.** People miss what was hidden for the sake of a clean look.

**How to check.** The main actions of the screen are visible without a press. In a row that scrolls sideways, the last visible item is cut off.

**Source.** Practical UI, p. 159.

## PU-LAY-16. The screen does not break on long data

**Rule.** Do not design for short words and small numbers only: a long name, a large amount and a rare case must fit. Do not hide overflow: the component wraps the line or the text gets smaller. If text still has to be cut and the lines differ at the end, cut the middle.

**Why.** Cutting the end makes lines that differ only in their last words look the same. "Weekly review: Design" and "Weekly review: Sales" both turn into "Weekly review…".

**How to check.** Put in the longest name and the largest number: nothing is cut off. Lines that are cut can still be told apart.

**Source.** Practical UI, p. 160.

## PU-LAY-17. Compose photos by the rule of thirds

**Rule.** Divide the frame into thirds with two vertical and two horizontal lines. Put the main subject on one of the four points where the lines cross, and the horizon on one of the horizontal lines.

**Why.** Central symmetry looks frozen. An off-centre subject gives the picture movement.

**How to check.** This applies only to decorative photos (a landing page, covers). On those, the subject sits on a crossing point, not in the dead centre.

**Source.** Practical UI, p. 161–162.
