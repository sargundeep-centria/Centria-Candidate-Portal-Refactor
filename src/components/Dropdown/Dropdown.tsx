import React, { useState, useRef, useEffect } from 'react';
import { Box, Typography, KeyboardArrowDown as KeyboardArrowDownIcon } from '@shared/mui';
import { styled } from '@mui/material/styles';
import { DropdownProps } from './Dropdown.types';
import { dropdownStyles } from './Dropdown.styles';

const Container = styled(Box)(() => dropdownStyles.container);
const Label = styled(Typography)(() => dropdownStyles.label);
const DropdownButton = styled(Box)<{ disabled?: boolean }>(({ disabled }) => ({
  ...dropdownStyles.dropdownButton,
  ...(disabled ? dropdownStyles.dropdownButtonDisabled : {}),
}));
const DropdownText = styled(Typography)<{ isPlaceholder?: boolean }>(({ isPlaceholder }) => ({
  ...dropdownStyles.dropdownText,
  ...(isPlaceholder ? dropdownStyles.placeholder : {}),
}));
const DropdownMenu = styled(Box)(() => dropdownStyles.dropdown);
const Option = styled(Box)(() => dropdownStyles.option);
const ErrorText = styled(Typography)(() => dropdownStyles.errorText);

const Dropdown: React.FC<DropdownProps> = ({
  label,
  value,
  onChange,
  options,
  placeholder = 'Select an option',
  error,
  disabled = false,
  required = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleToggle = () => {
    if (!disabled) {
      setIsOpen(!isOpen);
    }
  };

  const handleSelect = (option: string) => {
    onChange(option);
    setIsOpen(false);
  };

  return (
    <Container ref={dropdownRef}>
      {label && (
        <Label>
          {required && (
            <Box component="span" sx={dropdownStyles.requiredAsterisk}>*</Box>
          )}
          {label}
        </Label>
      )}
      <DropdownButton onClick={handleToggle} disabled={disabled}>
        <DropdownText isPlaceholder={!value}>
          {value || placeholder}
        </DropdownText>
        <KeyboardArrowDownIcon
          sx={{
            ...dropdownStyles.icon,
            ...(isOpen ? dropdownStyles.iconOpen : {}),
          }}
        />
        {isOpen && (
          <DropdownMenu>
            {options.map((option, index) => (
              <Option key={index} onClick={() => handleSelect(option)}>
                {option}
              </Option>
            ))}
          </DropdownMenu>
        )}
      </DropdownButton>
      {error && <ErrorText>{error}</ErrorText>}
    </Container>
  );
};

export default Dropdown;
