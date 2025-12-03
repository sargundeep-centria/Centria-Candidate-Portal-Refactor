import React from 'react';
import { Box, Typography, CheckCircle } from '@shared/mui';
import { styled } from '@mui/material/styles';
import { useAppSelector, selectWizardSteps, selectCurrentStep } from '@store/index';
import { wizardProgressStepperStyles } from './WizardProgressStepper.styles';

const Container = styled(Box)(() => wizardProgressStepperStyles.container);
const Stepper = styled(Box)(() => wizardProgressStepperStyles.stepper);
const StepperInner = styled(Box)(() => wizardProgressStepperStyles.stepperInner);
const StepItem = styled(Box)(() => wizardProgressStepperStyles.stepItem);
const CheckIcon = styled(CheckCircle)(() => wizardProgressStepperStyles.checkIcon);
const StepNumber = styled(Box)(() => wizardProgressStepperStyles.stepNumber);
const StepNumberText = styled(Typography)(() => wizardProgressStepperStyles.stepNumberText);
const StepLabel = styled(Typography)(() => wizardProgressStepperStyles.stepLabel);
const Divider = styled(Box)(() => wizardProgressStepperStyles.divider);

const WizardProgressStepper: React.FC = () => {
  const steps = useAppSelector(selectWizardSteps);
  const currentStep = useAppSelector(selectCurrentStep);
  const completedSections = useAppSelector((state) => state.candidate.completedSections);

  return (
    <Container>
      <Stepper>
        <StepperInner>
          {steps.map((step, index) => {
            const isCompleted = completedSections.includes(step.id);
            
            return (
              <React.Fragment key={step.id}>
                <StepItem>
                  {isCompleted ? (
                    <CheckIcon />
                  ) : (
                    <StepNumber>
                      <StepNumberText>{step.id}</StepNumberText>
                    </StepNumber>
                  )}
                  <StepLabel>{step.label}</StepLabel>
                </StepItem>
                {index < steps.length - 1 && <Divider />}
              </React.Fragment>
            );
          })}
        </StepperInner>
      </Stepper>
    </Container>
  );
};

export default WizardProgressStepper;
