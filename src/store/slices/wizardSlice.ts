import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// ==========================================
// Wizard State Interface
// ==========================================

export interface WizardStep {
  id: number;
  label: string;
  isCompleted: boolean;
  route: string;
}

interface WizardState {
  steps: WizardStep[];
  currentStep: number;
}

// ==========================================
// Initial State
// ==========================================

const initialState: WizardState = {
  steps: [
    { id: 1, label: 'Your Profile', isCompleted: false, route: '/personal-details' },
    { id: 2, label: 'Employment Preferences', isCompleted: false, route: '/employment-preferences' },
    { id: 3, label: 'Confirm Availability', isCompleted: false, route: '/confirm-availability' },
    { id: 4, label: 'Certifications and Documentation', isCompleted: false, route: '/certifications-documentation' },
  ],
  currentStep: 1,
};

// ==========================================
// Wizard Slice
// ==========================================

const wizardSlice = createSlice({
  name: 'wizard',
  initialState,
  reducers: {
    // Set current step
    setCurrentStep: (state, action: PayloadAction<number>) => {
      state.currentStep = action.payload;
    },
    
    // Mark a step as completed
    completeStep: (state, action: PayloadAction<number>) => {
      const step = state.steps.find(s => s.id === action.payload);
      if (step) {
        step.isCompleted = true;
      }
    },
    
    // Mark multiple steps as completed
    completeSteps: (state, action: PayloadAction<number[]>) => {
      action.payload.forEach(stepId => {
        const step = state.steps.find(s => s.id === stepId);
        if (step) {
          step.isCompleted = true;
        }
      });
    },
    
    // Navigate to next step
    nextStep: (state) => {
      if (state.currentStep < state.steps.length) {
        // Mark current step as completed
        const currentStep = state.steps.find(s => s.id === state.currentStep);
        if (currentStep) {
          currentStep.isCompleted = true;
        }
        // Move to next step
        state.currentStep += 1;
      }
    },
    
    // Navigate to previous step
    previousStep: (state) => {
      if (state.currentStep > 1) {
        state.currentStep -= 1;
      }
    },
    
    // Reset wizard state
    resetWizard: (state) => {
      state.steps = initialState.steps;
      state.currentStep = initialState.currentStep;
    },
  },
});

// ==========================================
// Selectors
// ==========================================

export const selectWizardSteps = (state: { wizard: WizardState }) => state.wizard.steps;
export const selectCurrentStep = (state: { wizard: WizardState }) => state.wizard.currentStep;
export const selectCanNavigateToStep = (stepId: number) => (state: { wizard: WizardState }) => {
  const targetStep = stepId;
  const currentStep = state.wizard.currentStep;
  
  // Can navigate to current step or any completed step, or the next step after a completed one
  if (targetStep === currentStep) return true;
  if (targetStep < currentStep) return true;
  
  // Can go to next step if all previous steps are completed
  const allPreviousCompleted = state.wizard.steps
    .filter(s => s.id < targetStep)
    .every(s => s.isCompleted);
  
  return allPreviousCompleted;
};

// ==========================================
// Export Actions and Reducer
// ==========================================

export const {
  setCurrentStep,
  completeStep,
  completeSteps,
  nextStep,
  previousStep,
  resetWizard,
} = wizardSlice.actions;

export default wizardSlice.reducer;
