# TypeScript Guidelines

## Rules

- ❌ **NO** `any` type
- ✅ Explicit, strict types
- ✅ Export interfaces from `.types.ts` files
- ✅ Generic types where appropriate

## Component Props

**Always define interfaces:**
```typescript
// Button.types.ts
import { ButtonProps as MuiButtonProps } from '@mui/material';

export interface ButtonProps extends Omit<MuiButtonProps, 'variant'> {
  variant?: 'primary' | 'secondary' | 'outlined';
  fullWidth?: boolean;
  onClick?: () => void;
}
```

## Form Types

**Use generic form hook types:**
```typescript
// With useForm hook
const { formData, errors, handleChange } = useForm<{
  firstName: string;
  email: string;
}>({
  initialData: { firstName: '', email: '' },
  validationRules: { /* ... */ },
});
```

## API Types

**Define in `api/types/api.types.ts`:**
```typescript
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface User {
  id: string;
  name: string;
  email: string;
}
```

## Validation Types

**Validator functions return string or undefined:**
```typescript
export type ValidatorFn = (value: string) => string | undefined;

export const validators = {
  required: (value: string, fieldName: string): string | undefined => {
    return value.trim() ? undefined : `${fieldName} is required`;
  },
  email: (value: string): string | undefined => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value) ? undefined : 'Invalid email format';
  },
};
```

## State Types

**Local state:**
```typescript
const [isOpen, setIsOpen] = useState<boolean>(false);
const [userData, setUserData] = useState<User | null>(null);
```

**Redux state:**
```typescript
// In types/
export interface AppState {
  auth: AuthState;
  user: UserState;
}
```

## Shared Types

Place in `types/` for cross-cutting concerns:
```typescript
// types/employmentPreferences.ts
export interface EmploymentPreferences {
  jobType: 'full-time' | 'part-time' | 'contract';
  location: string[];
  salary: SalaryRange;
}
```

## Type Assertions

Use for const values:
```typescript
{
  position: 'fixed' as const,
  textTransform: 'none' as const,
}
```
