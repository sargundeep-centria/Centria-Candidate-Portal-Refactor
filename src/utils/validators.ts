// Reusable form validation utilities

export const validators = {
  required: (value: string, fieldName: string): string | null =>
    value.trim() ? null : `${fieldName} is required`,

  email: (value: string): string | null =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? null : 'Please enter a valid email address',

  phone: (value: string): string | null =>
    /^\d{10,15}$/.test(value.replace(/\D/g, '')) ? null : 'Please enter a valid phone number',

  minLength: (min: number) => (value: string): string | null =>
    value.length >= min ? null : `Must be at least ${min} characters`,

  maxLength: (max: number) => (value: string): string | null =>
    value.length <= max ? null : `Must be at most ${max} characters`,
};

export type ValidationRule<T> = (value: T) => string | null;

/**
 * Generic field validation function
 * @param data - The form data object
 * @param rules - Validation rules for each field
 * @returns Object containing validation errors
 */
export const validateFields = <T extends Record<string, any>>(
  data: T,
  rules: Partial<Record<keyof T, Array<ValidationRule<any>>>>
): Partial<Record<keyof T, string>> => {
  const errors: Partial<Record<keyof T, string>> = {};
  
  Object.keys(rules).forEach((key) => {
    const fieldRules = rules[key as keyof T];
    if (!fieldRules) return;
    
    for (const rule of fieldRules) {
      const error = rule(data[key]);
      if (error) {
        errors[key as keyof T] = error;
        break;
      }
    }
  });
  
  return errors;
};
