# Next Accordion

![NPM Version](https://img.shields.io/npm/v/%40archoleat%2Fnext-accordion)
![NPM Downloads](https://img.shields.io/npm/dm/%40archoleat%2Fnext-accordion)
![Specs](https://img.shields.io/github/actions/workflow/status/archoleat/next-accordion/spec.yaml?label=Specs)
![Commitlint](https://img.shields.io/github/actions/workflow/status/archoleat/next-accordion/commitlint.yaml?label=Commitlint)
![Editorconfig](https://img.shields.io/github/actions/workflow/status/archoleat/next-accordion/editorconfig.yaml?label=Editorconfig)
![Prettier](https://img.shields.io/github/actions/workflow/status/archoleat/next-accordion/prettier.yaml?label=Prettier)
![ESLint](https://img.shields.io/github/actions/workflow/status/archoleat/next-accordion/eslint.yaml?label=ESLint)
![Remark](https://img.shields.io/github/actions/workflow/status/archoleat/next-accordion/remark.yaml?label=Remark)
![Zero Deps](https://img.shields.io/badge/zero_dependencies-blue)
![AI](https://img.shields.io/badge/AI-red)

## Table of Contents

- [Installation](#installation)
- [Usage](#usage)
- [Styling](#styling)
- [Props](#props)
- [Types](#types)
- [Contributing](#contributing)
- [License](#license)

Animated panels for React 18+ and Next.js, built with native `<details>`
and `<summary>` elements.

## Installation

```shell
bun i @archoleat/next-accordion
```

## Usage

### Single item

```tsx
import { AccordionItem } from '@archoleat/next-accordion';

export const Delivery = () => (
  <AccordionItem trigger="When will my order arrive?">
    Delivery takes 3–5 business days.
  </AccordionItem>
);
```

### List of items

Add `exclusive` to keep only one panel open at a time. Omit it to let
each panel open independently.

```tsx
import { Accordion } from '@archoleat/next-accordion';

const items = [
  { id: 1, trigger: 'Delivery', content: 'Allow 3–5 business days.' },
  { id: 2, trigger: 'Returns', content: 'Return items within 30 days.' },
];

export const Faq = () => (
  <Accordion className="faq" defaultOpenId={1} exclusive items={items} />
);
```

### Compound components

You can pass `AccordionItem` children instead of `items`. Use stable keys
if the order can change.

```tsx
import { Accordion, AccordionItem } from '@archoleat/next-accordion';

export const Faq = () => (
  <Accordion exclusive>
    <AccordionItem key="delivery" trigger="Delivery">
      Allow 3–5 business days.
    </AccordionItem>
    <AccordionItem key="returns" trigger="Returns">
      Return items within 30 days.
    </AccordionItem>
  </Accordion>
);
```

### Controlled state

In Next.js, use a Client Component for state and callbacks.
Set `openId` to `null` to close every panel.

```tsx
'use client';

import { useState } from 'react';
import { Accordion, type AccordionOpenIdType } from '@archoleat/next-accordion';

const items = [
  { id: 1, trigger: 'Delivery', content: 'Allow 3–5 business days.' },
  { id: 2, trigger: 'Returns', content: 'Return items within 30 days.' },
];

export const Faq = () => {
  const [openId, setOpenId] = useState<AccordionOpenIdType>(1);

  return (
    <Accordion
      exclusive
      items={items}
      onOpenIdChange={setOpenId}
      openId={openId}
    />
  );
};
```

## Styling

`Accordion` renders a `<ul>` with one `<li>` per panel. Style the list
with `className` and target each panel by its native attributes.

```css
.faq {
  list-style: none;
  margin: 0;
  padding: 0;
}

.faq details[open] > summary {
  font-weight: bold;
}

.faq details[data-disabled] {
  opacity: 0.5;
}
```

## Props

### Accordion

Pass either `items` or `children`. The group state props apply only in
`exclusive` mode. Use numeric IDs for data, string keys for keyed children
or zero-based indexes for unkeyed children.

<!-- lint disable maximum-line-length -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `AccordionItemDataType[]` | — | Each item needs a unique numeric `id`, a `trigger` and `content`. |
| `children` | `ReactNode` | — | Direct `AccordionItem` children. |
| `className` | `string` | — | Class for the list. |
| `exclusive` | `boolean` | `false` | Close other panels when one opens. |
| `defaultOpenId` | `AccordionOpenIdType` | `null` | Initially open panel. |
| `openId` | `AccordionOpenIdType` | — | Controlled panel ID. |
| `onOpenIdChange` | `(id: AccordionOpenIdType) => void` | — | Receives the requested ID or `null`. |

### AccordionItem

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `ReactNode` | Required | Summary label. |
| `children` | `ReactNode` | Required | Panel content. Use `content` in an `items` array. |
| `defaultOpen` | `boolean` | `false` | Start expanded. |
| `open` | `boolean` | — | Controlled state. |
| `onOpenChange` | `(open: boolean) => void` | — | Receives the requested state. |
| `disabled` | `boolean` | `false` | Prevent toggling the panel. |
| `duration` | `number` | `300` | Milliseconds. Set to `0` to skip animation. |
| `easing` | `string` | `'ease-in-out'` | Animation timing function. |
| `icon` | `ReactNode` or `(open: boolean) => ReactNode` | — | Icon after the label. |
| `disableTriggerSelection` | `boolean` | `false` | Prevent text selection on the label. |
| `triggerClassName` | `string` | — | Class for the summary. |
| `contentClassName` | `string` | — | Class for the content wrapper. |

<!-- lint enable maximum-line-length -->

Native attributes such as `className` and `id` apply to `<details>`.
Animations respect `prefers-reduced-motion`.

## Types

Import `AccordionProps`, `AccordionItemProps`, `AccordionItemDataType`
and `AccordionOpenIdType` from `@archoleat/next-accordion`.
The open ID is a number, a string or `null`.

## Contributing

Please read [**CONTRIBUTING**](https://github.com/archoleat/.github/blob/main/CONTRIBUTING.md)
to start contributing.

## License

This project is licensed under the [**MIT license**](LICENSE).
