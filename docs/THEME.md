# BusinessApp Design System

Production theme and typography reference for the MSME-focused Indian business app.

## Design principles

- **Trustworthy and calm** — deep emerald primary on warm neutral surfaces
- **Readable for long sessions** — 16px minimum body text, comfortable line heights
- **Bilingual** — DM Sans (English/Latin) + Noto Sans Gujarati
- **Minimal decoration** — no neon, no heavy gradients, no pure black/white
- **Business-first** — invoice amounts, payment status, and analytics colors are first-class tokens

## Architecture

```
src/app/theme/
├── tokens.ts          # Primitives (ramps, font families, icon sizes)
├── colors.ts          # Semantic + business color tokens
├── typography.ts      # Text variant definitions
├── spacing.ts         # Spacing scale + touch targets
├── radius.ts          # Border radius tokens
├── shadows.ts         # React Native shadow objects
├── light.ts / dark.ts # Composed theme objects
├── theme-provider.tsx # Hydration + NativeWind colorScheme bridge
├── use-theme.ts       # Primary theme hook
└── index.ts           # Barrel exports
```

Tailwind mirrors semantic tokens via CSS variables in `global.css` and `tailwind.config.js`.

## Using tokens

### NativeWind classes (preferred for UI)

```tsx
<View className="rounded-md border border-border bg-background p-4">
  <Text className="text-text-primary">Primary text</Text>
  <Text className="text-text-secondary">Secondary text</Text>
  <Text variant="invoiceAmount" className="text-analytics-revenue">
    ₹1,24,500
  </Text>
</View>
```

### Programmatic access (ActivityIndicator, charts, SVG)

```tsx
import { useTheme } from '@app/theme';

const { colors, isDark, setMode } = useTheme();

<ActivityIndicator color={colors.primary} />;
```

### Typography variants

| Variant               | Use                            |
| --------------------- | ------------------------------ |
| `display`             | Hero numbers                   |
| `heading1`–`heading3` | Screen and section titles      |
| `title`               | List row titles                |
| `body`                | Primary content (16px)         |
| `caption`             | Meta, timestamps               |
| `label`               | Form labels, badges            |
| `button`              | Button labels                  |
| `invoiceAmount`       | Billing amounts (tabular nums) |

Legacy aliases `h1`, `h2`, `h3`, `bodySm` map to the new variants for backward compatibility.

## Color tokens

### Semantic (light / dark)

| Token         | Light     | Dark      |
| ------------- | --------- | --------- |
| primary       | `#0F6B52` | `#3CB792` |
| background    | `#F6F8F7` | `#141A18` |
| card          | `#FFFFFF` | `#232C29` |
| textPrimary   | `#1A2421` | `#EDF2F0` |
| textSecondary | `#4A5752` | `#A8B5B0` |

### Invoice status

- `paid`, `pending`, `overdue`, `draft`, `cancelled`

Use: `text-invoice-paid`, `Badge variant="paid"`

### Analytics

- `revenue`, `expense`, `profit`, `customers`, `inventory`

Use: `text-analytics-revenue`

## Gujarati typography

When locale is `gu` (`useLocale().locale === 'gu'`):

- Text component switches to **Noto Sans Gujarati**
- Line height increases slightly (`leading-relaxed`)
- Minimum 16px for body content

Test both languages in **Settings → Theme Showcase**.

## Dark mode

1. User selects Light / Dark / System in Settings
2. Preference persists to MMKV (`theme_mode`)
3. `ThemeProvider` syncs Zustand → NativeWind `colorScheme.set()`
4. CSS variables in `global.css` update semantic colors
5. StatusBar and React Navigation use `useTheme()` colors

Dark backgrounds use deep green-gray (`#141A18`), not AMOLED black.

## Accessibility

- **Contrast**: semantic pairs target WCAG AA
- **Font scaling**: `allowFontScaling` enabled on Text and Input
- **Touch targets**: minimum 44dp (`min-h-touch`, `min-h-touch-comfort` for buttons)
- **Tabular numbers**: invoice amounts use `fontVariant: ['tabular-nums']`

## AI / tooling export

Flat JSON-friendly tokens are exported from `tokens.ts`:

```ts
import { designTokensFlat } from '@app/theme';
```

Use this for AI features, documentation generators, or design tooling.

## Fonts setup

Fonts live in `assets/fonts/`:

- DMSans-Regular, Medium, SemiBold, Bold
- NotoSansGujarati-Regular, Medium, SemiBold, Bold

After adding fonts, run:

```bash
npx react-native-asset
```

Then rebuild the native app.

## Preview

Open **Settings tab → Open Theme Showcase** for a live component gallery.
