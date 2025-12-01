import { useState } from 'react';
import { validateFields, ValidationRule } from '../utils/validators';

interface UseFormOptions<T> {
  initialData: T;
  validationRules?: Partial<Record<keyof T, Array<ValidationRule<any>>>>;
  onSubmit?: (data: T) => void | Promise<void>;
}

/**
 * Custom hook for form state management with validation
 * @param options - Configuration options for the form
 * @returns Form state and handlers
 */
export const useForm = <T extends Record<string, any>>({
  initialData,
  validationRules,
  onSubmit,
}: UseFormOptions<T>) => {
  const [formData, setFormData] = useState<T>(initialData);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * Handle field value change and clear error for that field
   */
  const handleChange = (field: keyof T) => (value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  /**
   * Validate all form fields
   * @returns true if form is valid, false otherwise
   */
  const validate = (): boolean => {
    if (!validationRules) return true;
    
    const newErrors = validateFields(formData, validationRules);
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Check if form has any values filled
   */
  const isFormDirty = (): boolean => {
    return Object.keys(formData).some(
      (key) => formData[key] !== initialData[key]
    );
  };

  /**
   * Check if all required fields are filled (basic check)
   */
  const isFormValid = (): boolean => {
    return Object.values(formData).every((value) => {
      if (typeof value === 'string') return value.trim() !== '';
      if (typeof value === 'boolean') return true;
      return value != null;
    });
  };

  /**
   * Reset form to initial state
   */
  const reset = () => {
    setFormData(initialData);
    setErrors({});
    setIsSubmitting(false);
  };

  /**
   * Handle form submission with validation
   */
  const handleSubmit = async () => {
    if (!validate()) return false;
    
    if (onSubmit) {
      setIsSubmitting(true);
      try {
        await onSubmit(formData);
        return true;
      } catch (error) {
        console.error('Form submission error:', error);
        return false;
      } finally {
        setIsSubmitting(false);
      }
    }
    
    return true;
  };

  return {
    formData,
    errors,
    isSubmitting,
    handleChange,
    validate,
    reset,
    setFormData,
    setErrors,
    isFormDirty,
    isFormValid,
    handleSubmit,
  };
};
