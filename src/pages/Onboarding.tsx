import React from 'react';
import { OnboardingProvider } from './onboarding/context/OnboardingContext';
import { ToastProvider } from './onboarding/shared/Toast';
import OnboardingContent from './onboarding/components/OnboardingContent';

/**
 * Main Onboarding Page Component
 * Protected route accessible at /onboarding
 *
 * This page handles the Oliver onboarding bot experience
 * including interactive slide presentations and AI voice assistant integration.
 */
const Onboarding: React.FC = () => {
  return (
    <OnboardingProvider>
      <ToastProvider>
        <OnboardingContent />
      </ToastProvider>
    </OnboardingProvider>
  );
};

export default Onboarding;
