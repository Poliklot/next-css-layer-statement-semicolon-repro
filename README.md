# Next.js CSS `@layer` statement semicolon repro

This is a minimal reproduction for a production CSS minification bug in Next.js webpack builds.

## Reproduce

```bash
npm install
npm run build
npm run inspect-css
```

## Expected

The built CSS should keep a valid cascade layer statement boundary:

```css
@layer reset,tokens,base,components,utilities;@layer reset{...}
```

or otherwise output valid equivalent CSS.

## Actual

The built CSS removes the semicolon between the layer statement and the following layer block:

```css
@layer reset, tokens, base, components, utilities
@layer reset{...}
```

That invalid CSS causes the following `@layer reset { ... }` reset block to be ignored by the browser. In real apps this can make production styles differ from development styles, for example anchors become underlined again and form controls fall back to `content-box` sizing.

## Workaround

Replacing the layer statement with empty layer blocks keeps the output valid:

```scss
@layer reset {}
@layer tokens {}
@layer base {}
@layer components {}
@layer utilities {}
```
