export interface SidebarStep {
  icon: React.ReactNode;
  label: string;
  status: 'in-progress' | 'completed' | 'not-started';
}

export interface WizardSidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  currentStep: number;
}
