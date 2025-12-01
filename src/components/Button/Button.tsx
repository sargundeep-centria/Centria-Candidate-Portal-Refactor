import React from 'react';
import { Button as MuiButton } from '@shared/mui';
import { styled } from '@mui/material/styles';
import { ButtonProps } from './Button.types';
import { buttonStyles } from './Button.styles';

// Styled component using style objects
const StyledButton = styled(MuiButton)<{ buttonVariant?: string; isFullWidth?: boolean }>(
  ({ buttonVariant = 'primary', isFullWidth = false }) => ({
    ...buttonStyles.base,
    ...(buttonVariant === 'primary' && buttonStyles.primary),
    ...(buttonVariant === 'secondary' && buttonStyles.secondary),
    ...(buttonVariant === 'outlined' && buttonStyles.outlined),
    ...(isFullWidth && buttonStyles.fullWidth),
  })
);

const Button: React.FC<ButtonProps> = ({ 
  children,
  variant = 'primary',
  fullWidth = false,
  className,
  ...props 
}) => {
  return (
    <StyledButton 
      buttonVariant={variant}
      isFullWidth={fullWidth}
      className={className}
      disableElevation
      {...props}
    >
      {children}
    </StyledButton>
  );
};

export default Button;
