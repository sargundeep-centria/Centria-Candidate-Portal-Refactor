import React from 'react';
import { Box, Typography, Check as CheckIcon } from '@shared/mui';
import { styled } from '@mui/material/styles';
import { CheckboxProps } from './Checkbox.types';
import { checkboxStyles } from './Checkbox.styles';

const Container = styled(Box)<{ disabled?: boolean }>(({ disabled }) => ({
  ...checkboxStyles.container,
  ...(disabled ? checkboxStyles.containerDisabled : {}),
}));

const CheckboxBox = styled(Box)<{ checked: boolean }>(({ checked }) => ({
  ...checkboxStyles.checkbox,
  ...(checked ? checkboxStyles.checkboxChecked : {}),
}));

const Label = styled(Typography)(() => checkboxStyles.label);

const Checkbox: React.FC<CheckboxProps> = ({ label, checked, onChange, disabled = false }) => {
  const handleClick = () => {
    if (!disabled) {
      onChange(!checked);
    }
  };

  return (
    <Container onClick={handleClick} disabled={disabled}>
      <CheckboxBox checked={checked}>
        {checked && <CheckIcon sx={{ width: 12, height: 12, color: '#ffffff' }} />}
      </CheckboxBox>
      <Label>{label}</Label>
    </Container>
  );
};

export default Checkbox;
