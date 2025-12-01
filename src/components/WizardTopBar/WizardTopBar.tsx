import React from 'react';
import { Box, ChevronRight as ChevronRightIcon } from '@shared/mui';
import { styled } from '@mui/material/styles';
import Stepper from '../Stepper';
import { WizardTopBarProps } from './WizardTopBar.types';
import { wizardTopBarStyles } from './WizardTopBar.styles';

const Container = styled(Box)(() => wizardTopBarStyles.container);
const InnerContainer = styled(Box)(() => wizardTopBarStyles.innerContainer);
const ChevronIcon = styled(ChevronRightIcon)(() => wizardTopBarStyles.chevronIcon);

const WizardTopBar: React.FC<WizardTopBarProps> = ({ steps, currentStep }) => {
  return (
    <Container>
      <InnerContainer>
        <Stepper steps={steps} currentStep={currentStep} />
        <ChevronIcon />
      </InnerContainer>
    </Container>
  );
};

export default WizardTopBar;
