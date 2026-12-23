# Changelog

Per component, not per repository.

A breaking change to `Select` is a major version for everyone importing
`Select` and nothing at all for a team that does not. A single version
number for the whole library cannot express that, so every entry below
names the component it concerns and the level of the change.

Levels, in the sense a consumer cares about:

- **breaking** — existing code stops compiling or changes behaviour. Needs
  a codemod, or a written reason why one is impossible.
- **added** — new surface, safe to ignore.
- **fixed** — behaviour now matches what the documentation already
  claimed. Worth reading: a component that was announcing its state twice
  was not "working" before.
- **internal** — no change to `packages/ui/api-surface.md`.

`packages/ui/api-surface.md` is how you tell those apart without reading
the implementation: it holds every component's exported signatures with
the prose stripped, and `nx run ui:api-surface` fails when it drifts. If
that file changed, this one needs an entry.

## 0.2.0 — 2026-12-23

### added

- **Button** — `--uix-button-font`, `--uix-button-font-weight` and
  `--uix-button-line-height` for every size, `--uix-button-font-size` and
  `--uix-button-pad-x` for the medium one, and `--uix-button-lg-font-size`,
  `--uix-button-lg-pad-x` and `--uix-button-lg-gap` for the large one.
- **Card** — `--uix-card-pad-x` and `--uix-card-pad-y`.
- **ArticleCard** — `alignRows` lines up cover, meta, title and summary with the
  cards beside it. `--uix-article-card-title-font-size` and
  `--uix-article-card-gap` set the type and spacing, and
  `--uix-card-media-ratio` on the card changes the shape of its cover.
- **Section** — `--uix-section-title-font-size`, `--uix-section-heading-gap` and
  `--uix-section-content-min`.
- **QuestionList** — `--uix-question-list-pad-y`.
- **Steps** — `variant="plain"` shows 01, 02 without a circle.
  `--uix-steps-number-bg` fills the number.
- **SiteBand, SiteHeader, SiteFooter** — `--uix-siteband-gutter` and
  `--uix-siteband-compact-pad-y`, which can be set on the header or footer.
- **Field, TextField, Textarea, Select** — `--uix-field-max-width` sets the width
  limit; `none` on a form lets its fields fill the column.

### fixed

- **SiteHeader** — the menu button and the links in the open menu are at least
  44 pixels high, and the button is as wide.
- **Button** — a link rendered as a button uses the interface typeface and centres
  a wrapped label, as a button does. A wrapped label no longer touches the edges.
- **Textarea** — the scrollbar and the resize handle sit at the edge of the frame,
  not beside the text.
- **Fields, Checkbox, RadioGroup, SignupForm** — at least 44px tall on touch
  screens, in every density.
- **RadioGroup** — keyboard focus is visible, and `required` holds back a native
  form until an option is chosen.
- **Print** — every theme prints with its light colours. Fields print without
  placeholders, a textarea prints all of its text, and checked options stay
  recognizable.

## 0.1.1 — 2026-12-23

No change to the components. The first version staged by the release workflow.

## 0.1.0 — 2026-12-23

The first published version. This section is the whole history until then.

### breaking

- **Consulting colours** — navy, sky and tint replace red for actions. The
  `seal` and `seal-ink` Tailwind keys remain for short rules and link accents.
  Use `--uix-accent` for actions and `--uix-status-danger` for errors in place
  of `--uix-red-600`. The choice depends on the meaning of the control, so it
  requires a manual review.

- **agent-stream, undo-machine** — removed. Nothing in the workspace used them.

- **Coaching** uses a violet palette, Bricolage Grotesque headings and Atkinson
  Hyperlegible body text. Import `@markusnisslconsulting/ui/styles/brands/coaching.css` after
  `@markusnisslconsulting/ui/styles.css` to enable `data-brand="coaching"`.

### fixed

- **Accordion, Checkbox, CommandPalette, Dialog, Drawer, Menu, NumberField,
  Popover, ProgressBar, SplitButton, Switch, Tabs, Tooltip** — built on the
  stable `@base-ui/react` instead of its deprecated pre-release. Escape closes
  only the topmost of several open tooltips.
- **Consulting type** — display and card titles are set less tightly, so letters no
  longer touch at large sizes. On public pages, navigation and links that look
  like buttons use the display font.
- **Textarea** — `rows` is listed among its properties.
- **Accordion** — the arrow keys wrap around, and Home and End reach the first
  and last section.
- **Toaster** — each toast carries its own live region, and the stack stays
  reachable from an open dialog.
- **Dialog, Drawer, Menu, Popover** — popups opened inside a dialog appear above
  it. AlertDialog ignores clicks outside and makes the page inert, as Dialog
  does. With `modal={false}` or `modal="trap-focus"` the page stays operable
  and has no backdrop.
- **Combobox, CommandPalette** — Enter picks the highlighted entry when sections
  are interleaved, and Enter that confirms an input method composition picks
  nothing. Combobox shows the label of its value and closes when focus leaves.
  CommandPalette starts with an empty query on every opening.
- **Form** — `busy` refuses a second submit, the first failed submit focuses the
  error summary, and removed fields leave it. NumberField's summary link reaches
  its input.
- **Checkbox, Switch** — showing or clearing an error keeps focus and the
  uncontrolled state.
- **DatePicker** — clearing the field clears the value, ranges can be typed, and
  the calendar closes when focus leaves.
- **InlineEdit** — leaving the field saves without pulling focus back.
- **Toolbar, Tree** — one tab stop follows focus and survives a disabled or
  removed control. Text fields in a Toolbar keep Home, End and the arrow keys.
- **Refs** — a `ref` passed to Dialog, Drawer, Textarea, Combobox,
  CommandPalette, Toolbar or Tree no longer disables their own behaviour.

- **Drawer** — with `modal={false}`, working in the page leaves the panel open.
- **Combobox** — choosing an option reports the cleared query to
  `onQueryChange`.
- **Button** — a disabled `link` button keeps its plain look.
- **Field, Combobox** — in a right-to-left page, left-to-right hints, errors and
  options start at the right edge.
- **Drawer** — the panel and its backdrop cover positioned page headers.
- **Checkbox, Switch** — the label of a disabled control looks disabled.
- **Checkbox, RadioGroup** — partial and selected marks use a system colour in
  high contrast.
- **Pagination** — in a narrow container the arrows sit at the edges.
- **SiteHeader** — the menu closes on a click or focus outside it.
- **ArticleCard** — `featured` has no tinted background and puts the artwork
  after the text.
- **Token export** — `--uix-accent` is `semantic.accent.default`, and
  `--uix-accent-on-dark` is no longer missing.

- **NumberField, TagInput, Combobox** — a form receives their values: the plain
  number, one entry per tag or choice, and the value of an option instead of
  its label.
- **FileUpload** — dropped files follow `accept` and `multiple`.
- **DataTable** — stays filled when rows disappear while scrolled down. Selecting
  all rows keeps the selection on other pages.
- **Textarea** — the counter follows a controlled value and a form reset.
- **TagInput, Combobox, FileUpload** — removing an entry keeps keyboard focus.
- **Toaster** — stays available while a Dialog or Drawer is open, and a timed
  dismissal uses the current `onDismiss`.
- **Stepper** — a failed step keeps `aria-current` when it is the current one.
- **Chip** — `onClick` runs beside `onActiveChange`; `preventDefault` cancels the
  toggle.
- **IconButton** — a disabled link no longer activates.
- **SplitButton** — the menu keeps the brand and density of its button.
- **Card, Columns, AppShell, Split** — their size slots work when set on an
  ancestor. The matching props win over them.
- **Combobox, DatePicker, TagInput, Menu, Popover** — look disabled when they are.
- **LabsStrings** — a nested provider adds to the one around it. New keys:
  `pageOf`, `morePeople`, `stepState` and `filesRefused`.
- **AvatarGroup, ArticleCard, Breadcrumb, PracticeCase, Section, ServiceCard,
  Spinner** — carry `"use client"`, so they work in React Server Components
  applications.
- **Design token export** — the sans font stack has the type `fontFamily`, not
  `dimension`.
- **Print** — tooltip triggers are printed; the tooltip text is not.

- **RadioGroup.Option** inherits the group name, selection and change handler.

- **Button** — neutral solid actions now use the tinted surface and primary
  text tokens, with a defined border to distinguish them from primary actions.
- **DatePicker** — calendar cells grow to accommodate additional content
  such as a price at compact density.

- **InlineEdit** — the trigger’s accessible name includes the visible value
  or placeholder and the localized edit action.

- **DataTable** — narrow viewports scroll horizontally while preserving readable
  column widths. Selection columns also reserve room for density-scaled padding.

- **Guides** — accessibility coverage and limitations are described in the
  Accessibility guide. The separate Conformance page and empty status tables
  have been removed.

- **Appearance** — explicit density settings take precedence over brand defaults,
  including nested scopes. Choice controls, calendar cells and internal spacing
  now follow the density scale. Portaled overlays retain their containing brand,
  density and direction.
- **Direction** — Storybook supplies the interaction direction as well as the DOM
  attribute. Toolbar, Tree and DatePicker keys follow visual order in RTL;
  Switch, Pagination, Drawer and ProgressBar mirror within their own direction
  scope. Builds preserve direction selectors independently of document language.

- **Brand tokens** — nested brand scopes resolve their own focus ring and soft
  accent instead of inheriting the containing brand's colours.

- **Field** — allows its grid column to shrink inside narrow padded containers.
  Native input sizing in WebKit no longer pushes the field row beyond its parent.

- **Menu** — falls back to a vertical placement when neither side has room for a horizontal popup.

- **AppShell** — stacks navigation above the page at narrow container widths without collapsing main content. Full-page Storybook examples use an unpadded canvas and isolated docs previews.
- **Stepper** — wraps complete steps within narrow containers instead of widening the page.

- **Panel** — no longer sets an outer margin. It had
  `margin: 0 0 var(--uix-gap-xl)`, which is a component claiming space
  outside itself: a decision that depends on what it sits next to, which the
  component cannot know, and which breaks outright when a sibling is
  conditional. Found by `Stack`'s first test on its first run.

  **Breaking for callers that relied on that margin.** Wrap them in a
  `Stack`, which is where the space comes from now. The two places in this
  repository that needed it are migrated.

- **PageHeader** — renders a `div`, not a `header`. `header` is a `banner`
  landmark unless it is inside `main`, `section`, `article`, `aside` or
  `nav`, which makes the element's meaning a property of where the caller
  put it. axe caught it on the story's first run: four of them in one frame
  are four banners, and a page with an `AppShell` header plus one of these
  has two. `AppShell` owns the banner.

- **Combobox, CommandPalette, DataTable, DatePicker, Drawer, EmptyState,
  FileUpload, InlineEdit, Select, Stepper, TagInput, Textarea, Tree** — 28
  `color` declarations were being dropped by the browser, so those elements
  inherited instead of taking the colour they asked for.

  `--uix-text-body`, `--uix-text-heading`, `--uix-text-caption` and
  `--uix-text-ui` are **font sizes**. The colour family is
  `--uix-text-primary`, `--uix-text-secondary`, `--uix-text-disabled` and
  `--uix-text-on-accent`. Two families under one prefix, and the size family
  reads like a colour, so `color: var(--uix-text-caption)` is a line anyone
  would write. It is also `color: 0.75rem`, which is not a colour, and CSS
  drops the whole declaration in silence — no browser warning, nothing in
  the build.

  Visible where the colour carried meaning. DatePicker's out-of-month days
  were meant to be dimmer than the month's own and measured identical, so a
  calendar of August showed the last five days of July in August's ink.
  Elsewhere the token happened to resolve to the colour the element
  inherited anyway, and those declarations now say what was always
  rendered.

  `tokens.spec.ts` refuses a colour property naming a non-colour token, and
  the registry knows every token's type, so it is exact rather than a guess
  at names.

- **AvatarGroup** — faces overlap by a fifth instead of a third, so an
  avatar no longer covers the initials underneath it, and the "+2" counter is
  a circle the same size as the faces beside it.

  Both came from the same mistake: every geometric value in the stylesheet
  was a fraction of `--uix-control-sm`, `-md` or `-lg`. Those are control
  heights — what a button is tall — while an avatar's diameter is set in
  `Avatar.css` as a plain width. They agree at `md` by coincidence, both
  2.5rem, and disagree at the other two: 2rem against 1.6rem at `sm`, 3rem
  against 3.5rem at `lg`. So the overlap was a fifth of the wrong number, and
  the counter was 32px beside 25.6px faces at `sm` and 48px beside 56px at
  `lg`.

  The counter's size at `sm` and `lg` was never in a story, which is why
  nothing had drawn it. Both are in the matrix now.

  A fifth rather than a quarter because `sm` sets the limit: measured at 3x,
  a pair of initials ends 19.0px into a 25.6px circle and coverage begins at
  `face - overlap - 2`, so the overlap can be at most 5.3px there — 20%. At
  `md` and `lg` the limits are 24% and 26%.

- **Select** — the value now sits on the middle of its own field. Under
  `appearance: base-select` the select _is_ the button and the button is a
  flex container; with a fixed `block-size` and no `padding-block` its
  content sat at the start, so the value rendered 7px above centre while the
  chevron beside it was centred.

  Nothing that measures boxes could see it — the row, the control and the
  chevron all reported the same midpoint, because the misalignment was
  between the control's box and its own glyphs. Measured at 3x over the
  field: the text's centre was row 39 broken and row 60 fixed, against a box
  centre of 60.

- **Select** — the popup is the width of the field, and the chosen value no
  longer moves when it opens.

  The popup anchors to the `<select>`, and the box a reader sees is the
  `.uix-field-row` around it. The select sat inside that row's padding,
  sharing it with the chevron, so a 384px field held a 334px select and a
  332px popup — 52px narrower than the field, inset 14px on one side and
  38px on the other. The horizontal padding now belongs to the select and
  the chevron overlays its end, so the anchor is the field.

  The checkmark moved from the front of a row to the end. Leading, it opened
  a 20px column the options had and the field did not, so the value read at
  one x when closed and another when open.

- **SplitButton** — at `sm` and `lg` the two halves rendered as two
  lozenges with the page showing between them. `Button.css` sets the
  `border-radius` shorthand under `.uix-button[data-size="sm"]` and
  `[data-size="lg"]`, specificity (0,2,0) against the squaring rule's
  (0,1,0), and a shorthand resets all four corners — so the inner radius
  came back whatever the source order. `md` was correct, which is why it
  went unnoticed. The squaring rule now carries three classes so it wins
  outright rather than on order, which matters when either file can arrive
  in a lazily loaded chunk.

- **Textarea** — it had no border and no background. `uix-field-input` is
  deliberately `border: none; background: transparent`, because every field
  here draws its frame on the `uix-field-row` wrapper, and this component put
  that class on the control with no row around it. It rendered as text on the
  page with a resize handle floating at the corner. `data-invalid` sat on an
  element no rule selects, so the error state never showed either.

  Nothing caught it: the accessibility tests, the interaction tests and the
  whole audit suite passed on a control with no border. A screenshot caught
  it. `browser/runtime.spec.ts` now asserts the computed border and
  background, and that an invalid textarea's border differs from a valid
  one's.

- **FileUpload** — the remove button rendered on a line of its own below the
  progress bar. The row is a three-column grid and the bar spans `1 / -1`, so
  it opens a second row; the button, being the last child with no placement,
  was auto-flowed after it into row three. Every cell is placed explicitly
  now, and a test asserts the name, the size and the button share a line.

- **Stepper** — a comment claimed a connector line that nothing drew. It has
  one vertically, where the circles are stacked and the line has a column to
  itself. Horizontally there is still none, and now there is a reason
  written down: the labels sit beside their circles on exactly the centre
  line a connector would occupy, so drawing one struck every label through.

- **AvatarGroup** — the overflow counter overlaps the faces again. The
  overlap was `.item + .item` and the component rendered every visually
  hidden name after every avatar, so a run of spans sat between the last face
  and the counter, the adjacent-sibling selector matched nothing, and the
  counter lost its negative margin. Each person is one element now, holding
  the face and that person's name, and the rule is `:not(:first-child)`.
  Found in a screenshot; `browser/runtime.spec.ts` measures the geometry now.
- **Select** — the popup is drawn by this system where
  `appearance: base-select` is supported: our surface, our radius, our accent
  on the highlighted row, one chevron rather than two. Behind `@supports`, so
  everywhere else is unchanged and the element stays a real `<select>`. Its
  width still cannot be set — measured against Chromium 151, author sizing on
  `::picker(select)` is ignored while background and border apply — so
  `Combobox` remains the answer when the popup's geometry matters.
- **Field** — compute `aria-describedby` from the error actually in force,
  not from the `error` prop. A form-supplied error rendered its message and
  set `aria-invalid` while `aria-describedby` pointed at nothing: visibly
  correct, silent to a screen reader, and invisible to every visual test.
  The same split, in `Checkbox`, `Switch` and `RadioGroup`, skipped the
  message wrapper entirely.
- **Form** — render the error summary once. Fields register in an effect,
  so on the first pass no error had an owner and every one took the branch
  meant for an error whose field the form does not render. The summary
  therefore rendered the messages with no field names, then replaced them
  with links. That subtree is `role="alert"`. Measured writes to it: **5
  before, 1 after** — four of them announcements of the same errors.
  `browser/announce.spec.ts` counts them now.
- **Tooltip** — set `role="tooltip"` on the popup and point the trigger's
  `aria-describedby` at it. Measured against Base UI `1.0.0-rc.0` the
  trigger had neither, so the hint reached no screen reader at all while
  the component's own docs said Base UI announced it.
- **Field, Checkbox, Switch, RadioGroup** — stop appending the word
  "required" to the label. `required` on the control is a programmatic
  state every reader announces, so the word made it say so twice: the
  computed accessible name came out `"Required required"`.
- **Slider** — hold the uncontrolled value. It put `defaultValue` on the
  input and displayed `defaultValue ?? min` for ever, so the number beside
  the thumb stopped being true the moment anyone moved it.
- **Dialog** — give the backdrop a box. It carried a colour and a
  `z-index` and no `position`, so it laid out at height 0 and every modal
  in the library opened over an undimmed page.
- **Menu** — style disabled items. The prop was accepted and changed
  nothing, so a disabled row was the same picture as an available one.
- **SegmentedControl, Switch** — use `--uix-bg-raised` for the selected
  segment and the thumb. `--uix-bg-surface` is the lightest surface role
  on light and not on dark, so both sank into their own track in the dark
  theme.
- **Banner** — change the fill per severity, not only a 4px edge. All four
  severities shared one background.
- **Alert** — put the dismiss control at the far edge rather than against
  the end of the title.
- **Pagination** — declare a width. `container-type: inline-size` means
  the width cannot come from the contents, so in a shrink-to-fit parent it
  collapsed to about 40px and rendered as four stacked lines.
- **Every field** — the built package shipped ten components whose
  stylesheet import pointed at a file the build never wrote. TextField had
  no stylesheet at all.

### added

- **QuestionList** — questions and answers on native `details`. The answers are
  in the server-rendered HTML and open without JavaScript.
- **Steps** — a numbered explanation as a connected list or as columns.
- **SignupForm** — one email field and its button, with a status line. The
  caller owns validation, the request and the consent text.
- **Section** — `layout="beside"` places the heading next to the content, and
  `eyebrow` puts a short line above it.
- **Styles** — `@markusnisslconsulting/ui/styles/visually-hidden.css` is a separate file for sites
  that use components without `styles.css`. Fields set their own text colour, so
  they stay readable on a dark section.
- **ArticleCard and ServiceCard** — `renderLink` takes a router link in place of
  `href`, which is now optional.

- **Button, Accordion, ArticleCard, ServiceCard, PracticeCase** — component
  slots for hover, focus and decorative accents. The consulting brand fills
  them; a custom `--uix-button-accent-bg` keeps its own hue on hover.

- **Modern** is available in the Storybook brand selector and through
  `@markusnisslconsulting/ui/styles/brands/modern.css` with `data-brand="modern"`.
- **Stepper** accepts `Stepper.Step` children alongside the existing array API.

- **SegmentedControl** — custom Option children with a string value now
  participate in group selection. Call `preventDefault()` in the option’s
  click handler to cancel a selection.

- **Card and Panel** — both headers accept an optional `actions` slot.
  Panel.Header and Panel.Body forward native attributes and refs. Custom
  Panel roots preserve explicit accessible labels.

- **SiteBand, SiteHeader and SiteFooter** — measured section backgrounds,
  responsive navigation and footer links. The consulting theme uses navy on
  light backgrounds and sky on dark backgrounds.
- **ServiceCard, ArticleCard and PracticeCase** — service summaries, article
  previews and case descriptions with caller-supplied content.
- **PageHeader, Badge and Button** — optional hero, eyebrow and link variants.
  Existing prop defaults are unchanged.

- **DirectionProvider** — exported from `@markusnisslconsulting/ui` for applications to pair with
  the DOM `dir` attribute at the root or in a section with its own direction.

- **Workbench** — logo downloads, typography and colour specimens, writing guidance, and a composed workshop example. Guides include runnable preference and form examples with their source.

- **brand** — local Atkinson Hyperlegible and Bricolage Grotesque assets, font
  licenses, logo variants and generated Labs/Tailwind mappings in `@markusnisslconsulting/brand`.
  Site and Storybook now load the consulting body/display faces. Generic UI
  consumers opt into the brand adapter; existing component APIs are unchanged.

- **AppShell, Section, PageHeader, Stack, Cluster, Columns, Container,
  Split** — the composition layer. Eight primitives for the level above the
  component, where the rules that make assembly safe used to live in a
  designer's head.

  The library had fifty components and nothing at all for putting them on a
  page: no layout primitive, no page shell, no way to state that spacing
  belongs to a container. That level was carried by whoever was building the
  screen, and it is the level a generator works at.

  - `Stack` and `Cluster` own the space between children, so no component
    has to. `Columns` is a reflowing grid with a named minimum instead of a
    breakpoint. `Split` is a main beside a side that collapses on its own
    container rather than on the viewport, so it behaves the same inside a
    drawer. `Container` holds the two numbers every page shares — the
    measure and the page gutter.
  - `AppShell` puts `header`, `nav`, `main` and `footer` on the page once,
    as real elements. Written per page these come out as four `div`s and
    nothing reports it.
  - `Section` and `PageHeader` take their heading level from position, via
    `src/heading.tsx`. A component cannot know how deeply it was nested, and
    passing the level as a prop moves that problem to a caller who no longer
    has a view of the whole page.

- **Heading, HeadingLevelProvider, useHeadingLevel, nextHeadingLevel** — the
  heading-level context, exported for components that render their own.

- **Tokens** — `--uix-measure-prose`, `--uix-measure-app`,
  `--uix-page-gutter`, `--uix-appshell-nav`, `--uix-split-side`,
  `--uix-split-main-min`, `--uix-columns-min`, and the `--uix-text-display`
  role for a page title.

- **Card** — `Card.Media`, a banner image slot, and
  `--uix-card-media-ratio` to theme it. The slot sizes the box rather than
  the picture, because a grid of cards whose images keep their own ratios
  starts every title at a different height. `ratio` overrides it per card,
  and the docstring says what that costs: the crop is real, and a portrait
  in a 16:9 box loses its top and bottom.

- **CommandPalette** — `hints`, the key legend along the bottom, on by
  default and showing the three keys the palette binds. It is `aria-hidden`:
  the field is a combobox, so a screen reader already announces the arrows
  and Enter, and reading the legend aloud would put three sentences in front
  of the reader every time it opens. `hints={null}` removes it, a node
  replaces it.

- **Strings** — `paletteNavigate`, `paletteSelect`, `paletteClose` and
  `paletteEscKey`. The last one is a key cap and not a sentence, and it is
  here because "Esc" is "Echap" on a French keyboard.

- **Textarea** — text longer than a line. `resize` is left to the browser:
  `resize: none` is the most common line in a textarea's stylesheet and it
  removes the one control the platform gives somebody whose text does not fit
  the box, which is WCAG 1.4.4 dressed as a design decision. `autoGrow` is
  opt-in and capped, and the character counter is announced only in the last
  fifth — a live region beside a field being typed into reads the number over
  the letters otherwise.
- **DatePicker** — a text input with a calendar beside it, not a calendar
  alone: typing is faster for anyone who knows the date, and a month grid is
  thirty-five stops to reach one day. Dates are `YYYY-MM-DD` strings, never
  `Date` objects — `new Date("2026-08-27")` is midnight UTC, which is the 26th
  in Los Angeles, so a date entered in Berlin reads a day early in California
  for some users and not others. The week starts where `Intl` says the locale
  starts it (`de-DE` Monday, `en-US` Sunday), the grid is one tab stop with
  arrows that page the month by themselves, and refused days are shown and
  struck through rather than removed.
- **Combobox** — async options through `onQueryChange` (which turns local
  filtering off, because filtering an answer a server gave hides rows it
  deliberately returned), multiple selection with each held value removable
  by name, and an `option` render prop. Same combobox-over-listbox pattern as
  `CommandPalette`: focus stays in the field, `aria-activedescendant` reports
  the highlighted row.
- **CommandPalette** — reaching any action by typing. A `combobox` over a
  `listbox` inside a modal dialog, and **focus stays in the text field**
  while `aria-activedescendant` reports the highlighted row: moving DOM focus
  onto each row as the arrows walk it would take focus out of the input, and
  the next letter typed would go nowhere. The result count is announced when
  the _count_ changes rather than when the query does, so typing eight
  characters that match the same three rows announces once. A disabled
  command is shown and announced as disabled rather than filtered out — one
  that vanishes when it cannot be used is one the reader concludes does not
  exist.
- **Tree** — a hierarchy the reader navigates, as `role="tree"` with one tab
  stop for the whole thing: a hundred-node tree is one stop rather than a
  hundred, and the stop sits on the selected row so leaving and returning
  does not send anyone back to the top. Arrows do the work, including the two
  that carry the structure — right opens a closed branch and then steps into
  an open one, left closes an open branch and then steps out to the parent.
  `aria-level`, `aria-setsize` and `aria-posinset` are on every item, because
  a flat list of `treeitem`s conveys none of that on its own.
- **FileUpload** — choosing files to send somewhere, with the result of each
  one visible. The drop zone is a `<label>` wrapping a real
  `<input type="file">`, not a div with a drop handler: a div can be dropped
  on and cannot be reached, focused or activated from a keyboard, and there
  is nothing to add back that a browser has not already done better. Drag and
  drop is the enhancement. Each `<progress>` names its own file, because "68
  per cent" says nothing when three are in flight — and progress is
  deliberately _not_ announced, since a live region that fires on every
  percentage point is a reader nobody can use.
- **InlineEdit** — one value in a dense layout, usually read and
  occasionally changed. The reading state is a `<button>`, not a div with a
  click handler and not a flat text field: a button says "this does
  something" and is reachable with Tab, while a flat input says "type here"
  and swallows the arrow keys of anyone navigating past it. The switch
  between the two announces through a `role="status"`, because replacing a
  button with a text field changes what the control _is_. Escape restores,
  Enter commits, and a refused change keeps the reader in the editor.
- **TagInput** — a set of short free-text values the reader builds up. The
  tags are a list so a reader can count them, and each remove button carries
  the tag it removes in its accessible name: a column of buttons all called
  "Remove" is the usual failing of this pattern. Removing announces through a
  `role="status"`, because Backspace deletes something _elsewhere_ on the
  screen and a reader focused in the input would otherwise get nothing.
  Enter with a draft adds a tag and does not submit the surrounding form;
  Enter on an empty field is the form's again.
- **Toolbar** — a row of controls that act on the same thing, with
  `role="toolbar"`, a name, and **one tab stop for the whole group**. That
  last part is the only reason to reach for this instead of a `div` with a
  gap: eight buttons in a row are eight tab stops on the way to the content
  below them, and arrow keys move between them instead. The roving ring is
  read from the DOM at each key press, not from a prop — one `SplitButton`
  contributes two controls, a conditional control comes and goes, and a
  disabled one has to drop out.
- **Stepper** — a fixed sequence with where-you-are and what-is-left. An
  ordered list inside a `nav` named by `label`, with `aria-current="step"` on
  the current item, because the visual position in a row of circles answers
  "where am I" for exactly one kind of reader. Each state is a fill **and** a
  word in a visually hidden span: colour alone is WCAG 1.4.1, and the mark
  inside a completed circle is `aria-hidden` so it cannot carry the meaning
  either. Finished steps become buttons when `onStepChange` is passed; steps
  ahead never do, because a control that looks available and then refuses is
  worse than one plainly not there yet.
- **Drawer** — a panel of detail or controls beside the thing it belongs to.
  Sides are logical (`inline-start`, `inline-end`, `block-end`), so a details
  panel lands on the side the reading ends on rather than a fixed edge of the
  screen. `modal` is the prop that matters: a filter panel is meant to be
  used _with_ the list beside it, and making that list inert defeats the
  panel. Non-modal draws no scrim, because a scrim over an operable page
  tells the reader the opposite of the truth and swallows the clicks it looks
  like it is inviting.
- **Dialog, AlertDialog, Field, `useFieldMessages`** — exported from the
  package root. They were reachable only as `@markusnisslconsulting/ui/components/Dialog`;
  `import { Dialog } from "@markusnisslconsulting/ui"` did not compile while every other
  component did. A gate now checks the barrel against the directory.
- **EmptyState** — the place where a list or table would be, when there is
  nothing to show. A polite `role="status"`, because the text usually
  appears _because of something the reader did_ and a result that renders
  silently leaves a screen reader user waiting. The heading is opt-in: a
  component that guessed `<h2>` would corrupt the heading outline of every
  page that put an empty state inside a card.
- **SplitButton** — one default action with variants behind an arrow. Two
  real buttons, not one button with two click regions, so both halves are
  reachable and each has its own name. `menuLabel` is required because the
  arrow is icon-only and "More" is useless on a page with three of them.
  `SplitButton.Item`/`.Separator`/`.Group` are `Menu`'s parts re-exported.
- **AvatarGroup** — the handful of people attached to one thing. The names
  of everyone past `max` are in the counter's own label, because "+3" tells
  a sighted reader there is more to see and tells a screen reader nothing.
  `person` renders a face yourself, for a presence dot or a link.
- **DataTable** — columns and rows as data, with sorting (`aria-sort` on the
  header cell, a real `<button>` inside it), selection keyed by row rather
  than by index so it survives a sort, `table-layout: fixed` column widths,
  a sticky header, and virtualisation. `Table` stays what it is: markup with
  styling, for a table you wrote yourself.

  Virtualising reports `aria-rowcount` for the whole set and each rendered
  row its true `aria-rowindex`. Without those, a windowed table announces
  the length of its window — "row 12 of 24" in a table of ten thousand,
  which is worse than not virtualising because it is confidently wrong.
  `browser/runtime.spec.ts` measures all of it, including that the sticky
  header does not move while the body scrolls.

- **Form** — the layer above the field. `Form` takes errors by field name,
  the shape a server returns them in, and each field finds its own: a
  caller cannot route an error to the wrong field or forget to route it.
  With `Form.Summary` (a `role="alert"` region whose links move focus to
  the control, not just the viewport), `Form.Actions`, `Form.Group` (a real
  fieldset and legend), a `busy` state, and `summaryOn` to choose between
  showing errors on submit and showing errors the form was handed.
  Native submission is prevented unless an `action` is set, because a form
  with nowhere to go reloads the page and loses what was typed.
- **Checkbox, Switch** — `name`, so a form can route an error to them.
  These three plus `RadioGroup` carry their own label and so do not go
  through `Field`, which is why they were the only fields in the library
  that could not receive a server error. "You must accept the terms" is
  the canonical form error and it had no home.
- **Field** — owns label, hint, error, required and the aria wiring, and
  hands back one object to spread. Before it, nine field components all
  took `label`, two took `hint`, one took `error` and none took
  `required`.
- **Select, Combobox, NumberField, Slider, SearchInput, Checkbox,
  RadioGroup, Switch** — `hint`, `error` and `required`.
- **Menu, Popover** — `open`, `defaultOpen`, `onOpenChange`, `side`,
  `align`. Both rendered their root with no props, so their open state was
  unreachable from outside.
- **NumberField, Slider** — `label` accepts a node again. It was typed
  `string` because the accessible name came from `aria-label`.
- **Chip** — `disabled`. The stylesheet had styled `:disabled` since the
  component existed while the type rejected the prop.

### breaking

- **AvatarGroup, Combobox, DatePicker, TagInput, Tree** — the render prop is
  called `item` in all of them. It was `person`, `option`, `day`, `tag` and
  `node`, and `item` already on `CommandPalette` and `FileUpload`: seven
  names for one idea, so a consumer learned it seven times and guessed wrong
  six.

  Rename the prop, nothing else. The signature each one had is unchanged —
  `item` receives exactly what its old name did.

  No codemod, because nothing outside this repository used any of them: the
  labs site imports six components and none of these render props. A codemod
  for a prop with no callers is a file that has to be maintained to do
  nothing.

  Two render props kept their own names and the difference is real, not
  grandfathering. `Stepper`'s `marker` replaces the circle inside a step
  rather than the step, and called `item` it would promise the label and the
  connector too. `InlineEdit`'s `display` replaces the reading state, where
  there is no collection and so no item. `Field`'s function-as-children is a
  React idiom older than this library. `packages/ui/test/api.spec.ts` holds
  the list, ties each exception to the one component it was granted for, and
  fails on a name that is neither `item` nor listed.

- **Combobox** — replaced. It was an `<input list>` over a `datalist`, which
  is to say the operating system's own picker: honest, very small, and unable
  to express async options, multiple selection or custom rows. Those three
  are the reasons the component now does the work itself.

  What changes for a caller: `options` takes `ComboboxOption` descriptors as
  well as strings; `value` is `string | string[] | null` and is an array
  exactly when `multiple` is set; `Combobox.Option` is gone, because a
  `datalist`'s only legal child was an `<option>` and the list is no longer a
  `datalist` — pass descriptors, or the new `option` render prop. `Select`
  still covers the short-fixed-list case the `datalist` version was good at,
  and costs a fraction of this.

### internal

- **Deployment** — consumes the exact successful CI artifact, retains versioned assets, verifies FTPS transfers, and restores prior entry files when promotion or browser smoke checks fail. Private journals support recovery after interrupted jobs; manual rollback selects a retained CI run and attempt.

- **Workbench** — expose the discoverable Vitest browser project, story Code panel and initialized boolean controls. Keep event documentation separate from editable Controls and disable onboarding notices.

- **Build cache** — a gate's own implementation is now an input to it. Seven
  cached targets are implemented by a file in `tooling/checks/` and none counted it:
  editing `tooling/checks/stories/coverage.ts` so the check must fail still reported
  "Story coverage passed — 49 components" from the cache. A broken or
  weakened gate would have replayed its previous verdict until something else
  in the project changed.
- **Workspace configuration** — every project declares `lint` and
  `typecheck`, checked by a gate. `nx run-many` runs a target for the projects
  that have it and reports nothing about the ones that do not, so `ui-mcp`
  arrived unlinted and carried a real boundary violation through three green
  CI runs.
- **KEYBOARD_MAP** — exported from the package root, beside `allTokens`. Both
  are machine-readable contract data and a consumer had no way to reach the
  keyboard map except by importing another package's source file.
- **`@labs/ui-mcp`** — an MCP server over the inventory, the keyboard map, the
  token registry and the API surface. Four tools and one resource over stdio;
  it answers only from files that already have a gate behind them, which is
  the constraint rather than a convenience — there is no second source to go
  stale. Not part of `@markusnisslconsulting/ui`; a separate private package.
- **Release process** — a change to `packages/ui/api-surface.md` now requires
  a `CHANGELOG.md` entry, enforced in CI against the same base `nx affected`
  uses. The surface file made "which component moved" a line in a diff; this
  is what makes somebody say what it meant.
- **Documentation** — reference checks detect links to missing source files and
  inventory entries for missing components.
- **Build cache** — cached test targets declare the workspace documents and
  configuration files they read. Changing those inputs invalidates cached results.
- **Build cache** — `build-storybook` no longer uses the `production` input
  set, which excludes `*.stories.tsx`. A Storybook build is made of stories,
  so editing one left the cache warm: measured at `Cache: 1/1 hit (100%)`
  with the change never reaching `dist`. Four gates depend on that build and
  were therefore exercising the previous stories. `nx.json` has a `storybook`
  named input now, and `packages/ui/test/build.spec.ts` asserts both it and
  the deliberate exclusion on `build`.
- **Packaging** — `tooling/checks/prepare-dist.mjs` now gives inferred type imports
  their extension too. It rewrote `from "./X"` and not `import("./X")`, which
  is the shape TypeScript emits for an inferred type — so a consumer on
  node16 module resolution got a declaration pointing at a module Node
  cannot resolve. Caught by `attw`.

- One focus contract in `base.css` replacing thirteen per-component rings
  and fourteen components with none.
- `disabled` expressed in colour rather than opacity across eleven
  components; `--uix-opacity-disabled` deprecated with a removal window.
- Shared stylesheets are their own build entries.
- Interaction tests carry `!dev`: 81 of 156 stories were tests shown as
  examples.
