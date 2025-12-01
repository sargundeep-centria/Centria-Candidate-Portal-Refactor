import React from 'react';
import { Box, Typography } from '@shared/mui';
import { styled } from '@mui/material/styles';
import { Step, StepperProps } from './Stepper.types';
import { stepperStyles } from './Stepper.styles';

const StepperContainer = styled(Box)(() => stepperStyles.container);
const StepItem = styled(Box)(() => stepperStyles.stepItem);
const StepCircleContainer = styled(Box)(() => stepperStyles.stepCircleContainer);
const StepCircleCompleted = styled(Box)(() => stepperStyles.stepCircleCompleted);
const StepCircleInactive = styled(Box)(() => stepperStyles.stepCircleInactive);
const StepNumberCompleted = styled(Typography)(() => stepperStyles.stepNumberCompleted);
const StepNumberInactive = styled(Typography)(() => stepperStyles.stepNumberInactive);
const StepLabelCompleted = styled(Typography)(() => stepperStyles.stepLabelCompleted);
const StepLabelInactive = styled(Typography)(() => stepperStyles.stepLabelInactive);
const Divider = styled(Box)(() => stepperStyles.divider);
const DividerLine = styled(Box)(() => stepperStyles.dividerLine);

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <StepperContainer>
      {steps.map((step, index) => (
        <React.Fragment key={step.number}>
          <StepItem>
            <StepCircleContainer>
              {step.status === 'completed' ? (
                <StepCircleCompleted>
                  <StepNumberCompleted>{step.number}</StepNumberCompleted>
                </StepCircleCompleted>
              ) : (
                <StepCircleInactive>
                  <StepNumberInactive>{step.number}</StepNumberInactive>
                </StepCircleInactive>
              )}
            </StepCircleContainer>
            
            {step.status === 'completed' ? (
              <StepLabelCompleted>{step.label}</StepLabelCompleted>
            ) : (
              <StepLabelInactive>{step.label}</StepLabelInactive>
            )}
            
            {index < steps.length - 1 && (
              <Divider>
                <DividerLine />
              </Divider>
            )}
          </StepItem>
        </React.Fragment>
      ))}
    </StepperContainer>
  );
};

export default Stepper;
