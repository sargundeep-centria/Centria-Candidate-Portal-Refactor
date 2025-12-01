export interface Step {
  number: number;
  label: string;
  status: 'completed' | 'active' | 'inactive';
}

export interface StepperProps {
  steps: Step[];
  currentStep: number;
}
