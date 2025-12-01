import { ButtonProps as MuiButtonProps } from '@shared/mui';

export interface ButtonProps extends Omit<MuiButtonProps, 'variant'> {
  variant?: 'primary' | 'secondary' | 'outlined';
  fullWidth?: boolean;
}
