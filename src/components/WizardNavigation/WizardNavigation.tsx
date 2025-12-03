import React from 'react';
import { Box, ChevronLeft, ChevronRight } from '@shared/mui';
import { styled } from '@mui/material/styles';
import { WizardNavigationProps } from './WizardNavigation.types';
import { wizardNavigationStyles } from './WizardNavigation.styles';

const Container = styled(Box)(() => wizardNavigationStyles.container);
const BackButton = styled(Box)(() => wizardNavigationStyles.backButton);
const NextButton = styled(Box)(() => wizardNavigationStyles.nextButton);
const ChevronLeftIcon = styled(ChevronLeft)(() => wizardNavigationStyles.chevronIcon);
const ChevronRightIcon = styled(ChevronRight)(() => wizardNavigationStyles.chevronIcon);
const Placeholder = styled(Box)(() => wizardNavigationStyles.placeholder);

const WizardNavigation: React.FC<WizardNavigationProps> = ({
  onBack,
  onNext,
  nextLabel = 'Save & Proceed',
  backLabel = 'Back',
  showBack = true,
  disableNext = false,
}) => {
  return (
    <Container>
      {showBack && onBack ? (
        <BackButton onClick={onBack}>
          <ChevronLeftIcon />
          {backLabel}
        </BackButton>
      ) : (
        <Placeholder />
      )}
      
      <NextButton 
        onClick={onNext}
        sx={{ 
          ...(disableNext && { 
            pointerEvents: 'none',
            opacity: 0.4,
          })
        }}
      >
        {nextLabel}
        <ChevronRightIcon />
      </NextButton>
    </Container>
  );
};

export default WizardNavigation;
