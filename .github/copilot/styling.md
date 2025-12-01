# Styling Guidelines

## MANDATORY: No CSS Files

- ❌ **NO** `.css` or `.scss` files
- ❌ **NO** inline styles (`style={{ }}`)
- ✅ **ONLY** Material UI `styled()` API

## Required Pattern

**1. Define style objects in `.styles.ts`:**
```typescript
export const containerStyles = {
  base: {
    display: 'flex',
    flexDirection: 'column' as const,
    padding: '20px',
  },
  mobile: {
    '@media (max-width: 1024px)': {
      padding: '10px',
    },
  },
};
```

**2. Import and use in component:**
```typescript
import { styled } from '@mui/material/styles';
import { Box } from '@mui/material';
import { containerStyles } from './Component.styles';

const Container = styled(Box)(containerStyles.base);
```

**3. Conditional styling with props:**
```typescript
const Sidebar = styled(Box)<{ isOpen: boolean }>(({ isOpen }) => ({
  width: isOpen ? '400px' : '0px',
  opacity: isOpen ? 1 : 0,
  transition: 'width 0.3s ease, opacity 0.3s ease',
}));
```

## Responsive Design

**Mobile-first approach:**
- Mobile: `@media (max-width: 1024px)`
- Desktop: `@media (min-width: 1025px)`

**Layout rules:**
- Root: `height: '100vh'`, `overflow: 'hidden'`
- Page: `flex: 1`, `overflow: 'hidden'`
- Scrollable areas: `flex: 1`, `overflowY: 'auto'`

## Material UI Usage

**Import from `@shared/mui`:**
```typescript
import { Box, Typography, Button, ChevronRight } from '@shared/mui';
```

**Use `sx` prop only for:**
- One-off overrides
- Dynamic values (e.g., icon sizes)

```typescript
<CheckCircleIcon sx={{ width: 24, height: 24 }} />
```

## Type Safety

Use `as const` for literal types:
```typescript
{
  position: 'fixed' as const,
  flexDirection: 'column' as const,
}
```

## Why This Approach?

- **Type safety**: Catch CSS errors at compile time
- **Maintainability**: Styles separated from logic
- **Consistency**: Same pattern everywhere
- **No CSS management**: No file imports, no cascading issues
