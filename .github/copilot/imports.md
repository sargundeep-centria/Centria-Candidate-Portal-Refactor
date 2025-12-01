# Imports

## Always Use Barrel Exports

### Components
```typescript
import { Navbar, InputField, Button } from '@components/index';
```

### Assets
```typescript
import { loginBackground, centriaLogo } from '@assets/index';
```

### Icons & MUI
```typescript
import { ChevronRight, CheckCircle, Box } from '@shared/mui';
```

### Hooks
```typescript
import { useForm } from '@hooks/useForm';
```

### Utilities
```typescript
import { validators } from '@utils/validators';
```

## Path Aliases
`@components @pages @hooks @utils @assets @shared @api @store @types`

## Relative Imports
Only within same component folder:
```typescript
import { ButtonProps } from './Button.types';
import { buttonStyles } from './Button.styles';
```

## Asset Rule
Never use Figma URLs. Always download to `assets/` and import via barrel.
