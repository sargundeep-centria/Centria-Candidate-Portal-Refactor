import { Step } from './Stepper.types';

export interface WizardTopBarProps {
  steps: Step[];
  currentStep: number;
  onNextStep?: () => void;
}
