# 0001 — Base UI as the headless foundation for interactive components

Status: accepted (2026-08)

## Context

Interactive components need focus management, roving tabindex, ARIA wiring
and positioning. Implementing that ourselves means testing that behaviour
ourselves; a headless library delivers it already tested.

## Decision

Interactive components (Checkbox, Switch, Accordion, Tabs, Tooltip,
Progress) sit on `@base-ui/react` parts. Native platform
elements stay where the widget itself is the best accessibility (Button,
RadioGroup, TextField, Select, Breadcrumb, Pagination). Styling goes
through Base UI's `data-*` state attributes.

## Consequences

- The accessibility behaviour of interactive parts is Base UI's tested
  surface; our stories check markup, styling and semantics, not the
  interaction implementation.
- Slider and Combobox are implemented natively. They predate the stable
  release of Base UI.
- Where Base UI leaves part of a pattern out, the component adds it: arrow
  keys in Accordion, `aria-modal` and `inert` in Dialog and Drawer, the
  description in Tooltip.
- Base UI is a dependency in the product bundle (size checked).
