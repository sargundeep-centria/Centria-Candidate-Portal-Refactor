import { useCallback } from 'react';
import { useAppDispatch } from '@store/index';
import { toggleSectionCompletion } from '../store/slices/candidateSlice';
import { WizardSectionId } from '../types/wizardSections';

/**
 * Custom hook to manage wizard section completion
 * Provides a simplified API for marking sections as complete/incomplete
 */
export const useSectionCompletion = () => {
  const dispatch = useAppDispatch();

  const markComplete = useCallback(
    (sectionId: WizardSectionId) => {
      dispatch(toggleSectionCompletion({ sectionId, isComplete: true }));
    },
    [dispatch]
  );

  const markIncomplete = useCallback(
    (sectionId: WizardSectionId) => {
      dispatch(toggleSectionCompletion({ sectionId, isComplete: false }));
    },
    [dispatch]
  );

  return {
    markComplete,
    markIncomplete,
  };
};
