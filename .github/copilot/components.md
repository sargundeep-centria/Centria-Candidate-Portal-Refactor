# Component Guidelines

## Mandatory 3-File Structure

**Every component MUST have:**

```
ComponentName/
├── ComponentName.tsx         # JSX + logic + styled components
├── ComponentName.styles.ts   # Style objects
└── ComponentName.types.ts    # TypeScript interfaces
```

## Component Pattern

**ComponentName.types.ts:**
```typescript
import { ButtonProps as MuiButtonProps } from '@mui/material';

export interface ButtonProps extends Omit<MuiButtonProps, 'variant'> {
  variant?: 'primary' | 'secondary';
  fullWidth?: boolean;
}
```

**ComponentName.styles.ts:**
```typescript
export const buttonStyles = {
  base: {
    fontFamily: "'Mulish', sans-serif",
    fontSize: '14px',
    textTransform: 'none' as const,
    borderRadius: '30px',
  },
  primary: {
    backgroundColor: '#0057b8',
    color: '#ffffff',
    '&:hover': { backgroundColor: '#004494' },
  },
};
```

**ComponentName.tsx:**
```typescript
import { Button as MuiButton } from '@mui/material';
import { styled } from '@mui/material/styles';
import { ButtonProps } from './Button.types';
import { buttonStyles } from './Button.styles';

const StyledButton = styled(MuiButton)<{ buttonVariant?: string }>(
  ({ buttonVariant = 'primary' }) => ({
    ...buttonStyles.base,
    ...(buttonVariant === 'primary' && buttonStyles.primary),
  })
);

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', ...props }) => (
  <StyledButton buttonVariant={variant} {...props}>
    {children}
  </StyledButton>
);

export default Button;
```

## Rules

- ✅ Functional components with React hooks
- ✅ Single responsibility per component
- ✅ Export interfaces from `.types.ts`
- ✅ TypeScript - no `any` type
- ✅ Conditional styling with props
- ❌ No large/small components - proper size/scope

## Layout Components

Use `AuthLayout` for auth pages:
```typescript
import { AuthLayout } from '@components/index';

<AuthLayout showBanner={true}>
  {/* Your content */}
</AuthLayout>
```

## Page Structure

Same pattern as components:
```
PageName/
├── PageNamePage.tsx
├── PageNamePage.styles.ts
├── PageNamePage.types.ts
└── index.ts  # Re-exports page
```
