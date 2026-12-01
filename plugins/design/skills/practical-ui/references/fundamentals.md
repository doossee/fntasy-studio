# Fundamentals

Ten rules on how to judge any interface decision: by risk, by reason, by cost. They rest on chapter 1 of Practical UI (p. 14–44); the rules in the other files apply this way of thinking.

## PU-BASE-1. Judge a decision by the risk it puts on a person

**Rule.** For every detail, ask who might fail to read it, understand it or press it. The weaker a person's sight, experience and motor control, the higher the risk, so design for those people. The floor is WCAG 2.1 AA.

**Why.** Testing with people catches the big failures and lets the small ones through. And nobody knows in advance who will use the product.

**How to check.** Name the risk the detail creates or removes. Three common ones: thin, pale text (some people will not read it), an icon with no label (people will not know what it does), a coloured heading (people will take it for a link). Simplify anything vague before testing with people, not after.

**Source.** Practical UI, p. 15–16.

## PU-BASE-2. Every detail has a reason

**Rule.** Each element and each style can be explained in one sentence about what it does for the person. If it cannot, remove it.

**Why.** Logic in place of taste speeds decisions up and gives you an argument in a dispute. "It feels cleaner" and "I'm not keen on it" prove nothing.

**How to check.** Pick three details on the screen at random and name the reason for each. In a clinic booking app: "the appointment time is the largest text on the card, because people check it first", "the clinic's address is quieter than the time, so the time stands out". No reason means the detail is not needed.

**Source.** Practical UI, p. 17–18.

## PU-BASE-3. Count the cost of an action

**Rule.** The cost of an action is everything a person spends on a task: looking, scrolling, searching, reading, pressing, waiting, typing, remembering. For a frequent task, count that cost and bring it down: put the action next to the thing it acts on and make it large, remove distractions, cut the number of choices.

**Why.** The more an action costs, the more often people abandon it. A cost you have counted is a cost you can reduce.

**How to check.** Write the count before and after. Moving a meeting in a team calendar: "3 taps, one scroll and a typed date → 2 taps". For a small number, such as how many parcels to collect, a dropdown costs two taps and a scroll; a stepper costs one tap.

**Source.** Practical UI, p. 19–21.

## PU-BASE-4. Leave less for the person to think about

**Rule.** Remove what makes people think for nothing: extra styles, extra information, extra decisions. Break large things into small groups and steps. Use what people already know. Make the same things look the same. Show importance through hierarchy.

**Why.** Attention spent on the interface is taken from the task.

**How to check.** A large form or a long choice is split into steps or groups. Nowhere on the screen does a person have to hold something in memory to carry on.

**Source.** Practical UI, p. 22–23.

## PU-BASE-5. Values come from ready-made sets

**Rule.** A design system is three things: predefined style options (colours with roles, text sizes, spacing, shadows, corner radii), reusable components (from small to large: a button, a card, a page template), and rules for when to use what. A value outside the set is an error.

**Why.** A limited choice gives the same result every time and saves time. Without usage rules, even a good set of components drifts apart.

**How to check.** Every colour, font size, gap, shadow and radius on the screen has a name from the set. The book's sets are: spacing 8 · 16 · 24 · 32 · 48 · 80, three shadows, and three radii (8, 16 and 32, for small, medium and large elements).

**Source.** Practical UI, p. 24–32.

## PU-BASE-6. Accessibility is for everyone, including people who use a magnifier or a screen reader

**Rule.** The minimum is WCAG level AA (the book cites version 2.1; the thresholds named in these rules are the same in 2.2). Keep two ways of using a screen in mind. A screen reader reads elements aloud one at a time, so headings, links and buttons must make sense without the text around them. A screen magnifier shows a small part of the screen, so keep related things close together and important things at the left edge.

**Why.** Everyone is limited at some moment: bright sun, a hand that is busy, tiredness. What helps a person with low vision helps everyone else too.

**How to check.** Read only the headings in a row, then only the buttons and links: is it clear what is where? Cover the right two thirds of the screen: is the main action still visible?

**Source.** Practical UI, p. 33–37.

## PU-BASE-7. Familiar over invented

**Rule.** A text field, a checkbox, a radio button, a link and a dropdown look the way people know them from other products and from their own platform. Invent only where the product differs from the rest.

**Why.** Nobody has to learn what is familiar (Jakob's law). It is also cheaper: fewer tests and less rework.

**How to check.** For each control, you can name what it resembles in the apps people already use. An unusual look for a field or a button is allowed only with a stated reason.

**Source.** Practical UI, p. 38–39, 41, 44.

## PU-BASE-8. The frequent case first

**Rule.** Optimise the screen for what most people do. Rare cases do not decide how it is built (the 80/20 rule).

**Why.** A small share of the features brings most of the value and most of the complaints.

**How to check.** Name the most frequent task on the screen: it takes the shortest path. Rare things are reachable but do not come first.

**Source.** Practical UI, p. 40.

## PU-BASE-9. The same things look and work the same

**Rule.** Inside the product, similar elements match in look and in behaviour. Across products, the usual conventions hold: a link is underlined, a checkbox is a square with a tick, a field is a rectangle with its label above.

**Why.** Predictability cuts the number of errors: people do not have to learn again each time.

**How to check.** The same button, badge and field match on two screens. The usage rules are written down. The book's own list: actions in the action colour, sentence case, buttons and text on the left, no disabled buttons, the key word first, short and plain wording.

**Source.** Practical UI, p. 42–44.

## PU-BASE-10. Simple is cheaper

**Rule.** Use what already exists where you can: an icon set, an existing design system, standard fields. Ask a developer how to get the same result in a simpler way.

**Why.** A simple design costs less to build and is easier for a person to understand. The time saved goes to what matters to the product.

**How to check.** For every non-standard component, there is an answer to why the standard one did not fit.

**Source.** Practical UI, p. 41.
