
# Copilot Instructions

**React 19 + TypeScript 5.7 + Material UI + Vite 6**

See detailed guides: [Architecture](copilot/architecture.md) | [Components](copilot/components.md) | [Styling](copilot/styling.md) | [TypeScript](copilot/types.md) | [Forms](copilot/forms.md) | [Imports](copilot/imports.md)

## Component Structure
Every component MUST have 3 files:
- `ComponentName.tsx` - JSX + logic
- `ComponentName.styles.ts` - Style objects
- `ComponentName.types.ts` - TypeScript interfaces

## Styling Rules
- NO `.css`, `.scss`, or inline `style={{ }}` 
- ONLY Material UI `styled()` API with imported style objects

## Import Rules
```typescript
import { Navbar, Button } from '@components/index';
import { loginBackground, centriaLogo } from '@assets/index';
import { ChevronRight, CheckCircle } from '@shared/mui';
import { useForm } from '@hooks/useForm';
import { validators } from '@utils/validators';
```

## Forms
Use `useForm` hook with validators from `@utils/validators`

## TypeScript
- NO `any` type
- Explicit interfaces in `.types.ts` files

## Path Aliases
`@components @pages @hooks @utils @assets @shared @api @store @types`
