import React from 'react';
import { Box, Typography, TextField as MuiTextField } from '@shared/mui';
import { styled } from '@mui/material/styles';
import { InputFieldProps } from './InputField.types';
import { inputFieldStyles } from './InputField.styles';

const Container = styled(Box)(() => inputFieldStyles.container);
const LabelContainer = styled(Box)(() => inputFieldStyles.labelContainer);
const Asterisk = styled(Typography)(() => inputFieldStyles.asterisk);
const Label = styled(Typography)(() => inputFieldStyles.label);
const StyledTextField = styled(MuiTextField)(() => inputFieldStyles.textField);
const ErrorText = styled(Typography)(() => inputFieldStyles.errorText);

const InputField: React.FC<InputFieldProps> = ({
  label,
  value,
  onChange,
  placeholder,
  required = false,
  type = 'text',
  error,
  disabled = false,
}) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  return (
    <Container>
      <LabelContainer>
        {required && <Asterisk>*</Asterisk>}
        <Label>{label}</Label>
      </LabelContainer>
      
      <StyledTextField
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        type={type}
        error={!!error}
        disabled={disabled}
        variant="outlined"
        fullWidth
      />
      
      {error && <ErrorText>{error}</ErrorText>}
    </Container>
  );
};

export default InputField;
