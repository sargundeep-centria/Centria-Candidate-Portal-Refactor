import { useState, useCallback } from 'react';
import { AlertColor } from '@shared/mui';

export interface ToastState {
  open: boolean;
  message: string;
  severity: AlertColor;
}

export interface UseToastReturn {
  toast: ToastState;
  showToast: (message: string, severity?: AlertColor) => void;
  hideToast: () => void;
}

export const useToast = (): UseToastReturn => {
  const [toast, setToast] = useState<ToastState>({
    open: false,
    message: '',
    severity: 'info',
  });

  const showToast = useCallback((message: string, severity: AlertColor = 'info') => {
    setToast({
      open: true,
      message,
      severity,
    });
  }, []);

  const hideToast = useCallback(() => {
    setToast((prev) => ({ ...prev, open: false }));
  }, []);

  return { toast, showToast, hideToast };
};
