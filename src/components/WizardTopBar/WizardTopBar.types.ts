import { Step } from '../Stepper/Stepper.types';

export interface WizardTopBarProps {
  steps: Step[];
  currentStep: number;
  onNextStep?: () => void;
}
