# @markusnisslconsulting/ui

Accessible React components and design tokens, built on
[Base UI](https://base-ui.com). Browse every component, its properties and its
stories in [Storybook](https://labs.markusnissl.com/storybook/).

```sh
npm install @markusnisslconsulting/ui
```

```tsx
import "@markusnisslconsulting/ui/styles.css";
import { Button } from "@markusnisslconsulting/ui/components/Button";

export function Save() {
  return <Button>Save</Button>;
}
```

A component import brings its own CSS, so the application needs a bundler that
handles CSS imports. For server rendering with Vite, bundle the package:
`ssr: { noExternal: ["@markusnisslconsulting/ui"] }`.

React 19 is required. While the version starts with 0, a new minor version may
contain breaking changes; a patch does not. See the
[changelog](https://github.com/markusnisslconsulting/labs/blob/main/CHANGELOG.md).
