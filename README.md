# VK-NEXTLABS Shared UI Library

A modern, scalable, enterprise-grade design system built with React 19, Next.js 15, Tailwind CSS, and Radix UI.

## Features

- **React 19 & Next.js 15 Ready**: Optimized for the latest React features.
- **TypeScript**: Fully typed components for a better developer experience.
- **Tailwind CSS 4**: Modern styling with OKLCH color support.
- **Dark Mode**: First-class support for light and dark themes.
- **Accessibility**: Built on Radix UI primitives for ARIA compliance.
- **Responsive**: Mobile-first design for all components.
- **Variants**: Clean variant management using Class Variance Authority (CVA).
- **Lucide Icons**: Consistent iconography throughout.

## Tech Stack

- **Framework**: React 19, Next.js 15
- **Styling**: Tailwind CSS 4, PostCSS
- **Primitives**: Radix UI
- **Icons**: Lucide React
- **Animation**: Framer Motion
- **Tooling**: pnpm, ESLint, Prettier, Storybook

## Getting Started

### Installation

```bash
pnpm install
```

### Development

```bash
pnpm run storybook
```

### Build

```bash
pnpm run build
```

## Folder Structure

```text
src/
├── components/     # Basic UI elements (Button, Badge, etc.)
├── data-display/   # Components for showing data (Table, Card, etc.)
├── feedback/       # User feedback (Progress, Skeleton, etc.)
├── forms/          # Input elements and form controls
├── hooks/          # Reusable React hooks
├── layouts/        # Layout components
├── lib/            # Utility functions (cn helper)
├── navigation/     # Navigation components (Sidebar, Navbar)
├── overlays/       # Overlays and Modals (Dialog, Drawer, Toast)
├── styles/         # Global styles and Tailwind config
├── themes/         # ThemeProvider and theme logic
└── utils/          # Helper utilities
```

## Theme System

The library uses a CSS variable-based theme system with OKLCH colors. Wrap your application with the `ThemeProvider`:

```tsx
import { ThemeProvider } from '@/themes/ThemeProvider'

function App({ children }) {
  return (
    <ThemeProvider defaultTheme="system" storageKey="vk-ui-theme">
      {children}
    </ThemeProvider>
  )
}
```

## Usage Example

```tsx
import { Button } from '@/components/Button'

export function MyComponent() {
  return (
    <Button variant="primary" size="lg" onClick={() => console.log('Clicked!')}>
      Click Me
    </Button>
  )
}
```

## Quality Standards

- **SOLID Principles**: Focused, single-responsibility components.
- **Accessible**: Keyboard navigation and screen reader support.
- **Performant**: Optimized for tree-shaking and minimal bundle size.

## License

MIT © VK-NEXTLABS
