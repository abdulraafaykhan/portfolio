# UI Context

## Theme

Light and dark, both first class, with a system option. The visual
language is minimal and technical: neutral zinc surfaces, hairline
borders, generous whitespace, one accent (primary) used sparingly for
interactive elements. No gradients, no glassmorphism.

## Colors

shadcn-style HSL variables in `src/app/globals.css`. Components use the
Tailwind token classes (`bg-background`, `text-foreground`, `border`,
`text-muted-foreground`, etc.), never raw hex values.

| Role            | CSS Variable              |
| --------------- | ------------------------- |
| Page background | `--background`            |
| Surface         | `--card`                  |
| Primary text    | `--foreground`            |
| Muted text      | `--muted-foreground`      |
| Primary accent  | `--primary`               |
| Border          | `--border`                |
| Ring / focus    | `--ring`                  |
| Destructive     | `--destructive`           |

## Typography

| Role      | Font       | Variable            |
| --------- | ---------- | ------------------- |
| UI text   | Geist Sans | `--font-geist-sans` |
| Code/mono | Geist Mono | `--font-geist-mono` |

## Border Radius

| Context           | Class             |
| ----------------- | ----------------- |
| Inline / small UI | `rounded-md`      |
| Cards / panels    | `rounded-xl`      |
| Buttons / inputs  | `rounded-md`      |

## Component Library

shadcn/ui patterns implemented in `src/components/ui/` (button, badge,
card, input, label, textarea, section, avatar, dropdown-menu). New
primitives follow the same CVA + Radix structure.

## Layout Patterns

- Container: centered, `2rem` side padding, max width `1400px`.
- Header: sticky top bar, monogram on the left, nav center/right,
  Settings dropdown (theme) on the far right.
- Footer: bottom border, copyright left, nav links right.
- Page sections: `Section` component with a small muted label and a large
  heading, consistent across pages.
- List items (career, education): heading link with badge, subtitle, date
  range, bullet list. Dates in `Month, YYYY` format.
- Cards (projects): media area, title, description, tag chips, link row.

## Icons

Lucide React for UI icons (stroke based). Brand icons (GitHub, LinkedIn)
and tech tag marks are small inline SVG components in
`src/components/icons/`. Tag marks are brand-colored letter tiles where
no official mark is available.
