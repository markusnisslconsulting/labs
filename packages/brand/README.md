# Consulting brand assets

`@markusnisslconsulting/brand` is the versioned identity source for Labs and a portable asset
package for the main site. It contains local font files, logo variants, colour
mapping and consumer-specific styles. It has no React or Tailwind runtime
dependency. `src/index.ts` owns the mapping; `brand:generate` updates its CSS
adapters and `brand:build` rejects drift.

## Labs

Import the UI styles, then the consulting adapter once at the application entry:

```ts
import "@markusnisslconsulting/ui/styles.css";
import "@markusnisslconsulting/brand/labs.css";
```

The adapter fills existing semantic roles and a few component slots, such as the hover colours. It applies to an unbranded root and
explicit `data-brand="consulting"` scopes. The UI package supplies the coaching palette, spacing and type metrics. Import `fonts.css` alone when the application supplies its own
mapping. Font faces are loaded from the bundled assets, with `font-display: swap`;
there is no font-service request at runtime.

The interface role keeps the UI library's existing Atkinson/system fallback
stack in both brands; only the body and display stacks are remapped. Explicit
consulting scopes also set their corners, type metrics, elevation and default
density, so nesting one inside coaching does not inherit the coaching geometry.
A `data-density` attribute on that scope overrides its default density.

Atkinson provides regular/bold and regular italic in Latin and Latin Extended.
The Bricolage files have weight 200–800 and optical-size 12–96 axes, with Latin,
Latin Extended and Vietnamese subsets. The CSS advertises that weight range.
Other characters use the declared fallback stack; no broader language coverage
is claimed.

## Main-site adoption

Install both packages from npm. No build or runtime import may point to a sibling
checkout.

A Tailwind 4 site that serves the faces from its own URLs imports:

```css
@layer theme, tokens, base, components, print, overrides, utilities;
@import "tailwindcss";
@import "@markusnisslconsulting/ui/styles/tokens/typed.css";
@import "@markusnisslconsulting/ui/styles/tokens/primitive.css";
@import "@markusnisslconsulting/ui/styles/tokens/semantic.css";
@import "@markusnisslconsulting/ui/styles/visually-hidden.css";
@import "@markusnisslconsulting/brand/ui.css";
@import "@markusnisslconsulting/brand/site.css";
```

`site.css` holds the Tailwind theme and the responsive editorial values, `ui.css`
maps the brand to the UI library. `tailwind.css` and `labs.css` are the same two
files with the bundled fonts. `@markusnisslconsulting/ui/styles.css` adds element defaults, such
as paragraph spacing, that would change a site with its own. The site's unlayered
rules win over component styles, so scope them away from a component's content,
including a global `:focus-visible` rule: a field draws its ring on the wrapper of
`.uix-field-input`.

Bundle the packages for server rendering, because components import their CSS:
`ssr: { noExternal: [/^@markusnisslconsulting\//] }` in the Vite configuration.

The consulting site and public Labs pages share `consulting.editorial` and
`consulting.narrow`. Edit these in `src/index.ts`, regenerate both adapters, and
inspect **Foundations / Typography / Public Pages** in Storybook. The UI adapter
`@markusnisslconsulting/ui/styles/editorial.css` scopes the public hierarchy to opt-in classes.
Embedded tools and control labels keep their UI sizes.

## Colour mapping

Consulting uses navy `#172b4d` on paper `#f5f6f8` and sky `#a8cef9` on dark surfaces. Tint `#dce8f8` and field `#e8eef6` separate sections. Seal red `#e5173f` marks short rules, and seal ink `#c41235` marks arrows, hovered links and focused links on light surfaces. Both switch to sky on dark surfaces. Actions stay navy, and danger states keep their own status colour.

## Logo

Preserve the supplied 600:291 aspect ratio, leave clear space, and use at least
24 CSS pixels of height in digital layouts. The main-site brand reference defines
clear space by the height of one peak. Use navy on light surfaces, white on dark
surfaces, and black for single-colour reproduction. Do not stretch, rotate or add shadows.
Give a standalone image a meaningful name; use empty alt text when adjacent text
already names the same link. A monochrome mask may follow the text role for theme
and forced-colour compatibility.

The stable `logo.webp` files in the site and Storybook public folders are
compatibility copies. A test verifies them against this package's navy asset.

## Provenance and licenses

The [license file](./LICENSE) lists the terms for logos, fonts and code.
The repository's `provenance.json` records the source revision and asset hashes. Font bytes are
unchanged from the main site's local assets. The copied CSS was consolidated to
declare Bricolage's actual variable-weight range.

- [Atkinson Hyperlegible](https://github.com/googlefonts/atkinson-hyperlegible)
  — copyright Braille Institute of America; included OFL 1.1 license.
- [Bricolage Grotesque](https://github.com/ateliertriay/bricolage)
  — copyright Bricolage Grotesque Project Authors; included OFL 1.1 license.

Distribute the files under `licenses/` with the fonts. Labs includes them in the
public workbench at `font-licenses/`, linked from Foundations / Brands. The MN
logos are Markus Nissl's identity assets; inclusion does not grant a general
right to use the mark for another identity.
