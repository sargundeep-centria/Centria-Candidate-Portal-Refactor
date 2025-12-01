import React from 'react';
import { Box } from '@shared/mui';
import { styled } from '@mui/material/styles';
import { ToggleProps } from './Toggle.types';
import { toggleStyles } from './Toggle.styles';

const Container = styled(Box)<{ disabled?: boolean }>(({ disabled }) => ({
  ...toggleStyles.container,
  ...(disabled ? toggleStyles.containerDisabled : {}),
}));

const Track = styled(Box)<{ checked: boolean }>(({ checked }) => ({
  ...toggleStyles.track,
  ...(checked ? toggleStyles.trackChecked : {}),
}));

const Thumb = styled(Box)<{ checked: boolean }>(({ checked }) => ({
  ...toggleStyles.thumb,
  ...(checked ? toggleStyles.thumbChecked : {}),
}));

const Toggle: React.FC<ToggleProps> = ({ checked, onChange, disabled = false }) => {
  const handleClick = () => {
    if (!disabled) {
      onChange(!checked);
    }
  };

  return (
    <Container onClick={handleClick} disabled={disabled}>
      <Track checked={checked} />
      <Thumb checked={checked} />
    </Container>
  );
};

export default Toggle;
