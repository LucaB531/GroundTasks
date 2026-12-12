# Color rules

GroundTasks is plain black, white and grey by default. Color is added only
through the palette below, so the same name always means the same color
everywhere in the app.

## Base

- Every Nuxt UI color role (`primary`, `secondary`, `success`, `info`,
  `warning`, `error`, `neutral`) is set to Tailwind's `neutral` in
  `vite.config.js`. Nuxt UI components are therefore black, white and grey
  unless a rule below says otherwise.
- Greys come from Nuxt UI's neutral tokens (`text-default`, `text-muted`,
  `text-dimmed`, `text-highlighted`, `bg-default`, `border-default`…) or from
  Tailwind's `neutral-*` shades. They are not counted as colors.

## Palette

When asked to "color something <name>", use exactly this Tailwind color and
shade, and nothing else:

| Name | Tailwind color | Example classes |
|---|---|---|
| primary | `sky-400` | `text-sky-400`, `bg-sky-400`, `border-sky-400` |
| red | `red-500` | `text-red-500`, `bg-red-500`, `border-red-500` |
| orange | `amber-500` | `text-amber-500`, `bg-amber-500`, `border-amber-500` |
| teal | `teal-500` | `text-teal-500`, `bg-teal-500`, `border-teal-500` |
| green | `green-600` | `text-green-600`, `bg-green-600`, `border-green-600` |
| yellow | `yellow-300` | `text-yellow-300`, `bg-yellow-300`, `border-yellow-300` |
| purple | `purple-600` | `text-purple-600`, `bg-purple-600`, `border-purple-600` |
| blue | `blue-800` | `text-blue-800`, `bg-blue-800`, `border-blue-800` |

Names follow what you ask for, not Tailwind's names: "orange" is Tailwind's
`amber`. Tailwind's own `orange` is not used.

"primary" is the app's main color, `sky-400`. It's a palette name like the
others: it is not Nuxt UI's `primary` color role, which stays neutral (see
rule 4), so `color="primary"` and `text-primary` are still grey. Use the
`sky-400` classes.

To add a color, add a row here first, then use it in the app.

## Rules

1. Only colors listed in the palette are used. A color that isn't listed is
   added to the palette (with its exact shade) before it's used.
2. One name, one shade: "red" is always `red-500`, never `red-400` or
   `red-600`.
3. Use the same shade for text, backgrounds, borders and icons.
4. Don't add colors through Nuxt UI's color roles (`color="error"`,
   `text-primary`…); those all map to neutral. Use the palette's Tailwind
   classes instead.
