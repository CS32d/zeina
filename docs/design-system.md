# Event Box Design System

## Technology

- React and TypeScript
- Tailwind CSS v4
- Local Cairo fonts
- RTL-first layout
- Reusable typed components

## Structure

- src/styles/tokens.css: centralized design tokens
- src/styles/base.css: global styles
- src/components/ui: reusable UI primitives
- src/components/common: shared business components
- src/assets/icons: local Figma SVG assets
- src/features/dev/pages: component showcase

## UI Components

- Button
- IconButton
- Input
- SearchInput
- FilterChip
- SelectField

## Shared Components

- CategoryCard
- PackageCard
- Navbar
- Footer

## Development

npm install
npm run dev

Preview: /dev/design-system

The showcase is available only in development mode.

## Quality Checks

npm run lint
npm run build
git diff --check

## Guidelines

- Use semantic design tokens instead of hardcoded colors.
- Reuse components instead of duplicating markup.
- Pass dynamic content through typed props.
- Preserve RTL, keyboard access and responsive layouts.
- Keep API logic separate from presentation components.

## Pending Visual Review

Cards, Navbar and Footer require final Figma verification.
Showcase images and content are temporary demonstration data.
Shared layouts will be integrated during page implementation.
