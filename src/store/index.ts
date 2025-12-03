// Export Redux store, types, and hooks
export { store, useAppDispatch, useAppSelector } from './reducers/store';
export type { RootState, AppDispatch } from './reducers/store';

// Export UI actions
export {
  toggleSidebar,
  setSidebarOpen,
  setSidebarPinned,
  setGlobalLoading,
  resetUIState,
} from './slices/uiSlice';

// Export auth actions
export * from './slices/authSlice';

// Export wizard actions and selectors
export {
  setCurrentStep,
  completeStep,
  completeSteps,
  nextStep,
  previousStep,
  resetWizard,
  selectWizardSteps,
  selectCurrentStep,
  selectCanNavigateToStep,
} from './slices/wizardSlice';
export type { WizardStep } from './slices/wizardSlice';

// Export candidate actions and thunks
export * from './slices/candidateSlice';
