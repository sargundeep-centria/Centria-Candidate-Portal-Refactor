# Forms

## Always Use `useForm` Hook
```typescript
import { useForm } from '@hooks/useForm';
import { validators } from '@utils/validators';

const { formData, errors, handleChange, validate, isFormValid } = useForm({
  initialData: { firstName: '', email: '' },
  validationRules: {
    firstName: [(v) => validators.required(v, 'First name')],
    email: [validators.email],
  },
});
```

## In JSX
```typescript
<InputField
  value={formData.firstName}
  onChange={handleChange('firstName')}
  error={errors.firstName}
/>
```

## Validators
- `validators.required(value, 'Field name')`
- `validators.email(value)`
- `validators.phone(value)`
- `validators.minLength(n)(value)`
- `validators.maxLength(n)(value)`

## Hook API
```typescript
{
  formData,
  errors,
  handleChange,
  validate,
  reset,
  setFormData,
  setErrors,
  isFormDirty,
  isFormValid,
  handleSubmit,
}
```
