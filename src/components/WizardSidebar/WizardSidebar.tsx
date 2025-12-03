import React from 'react';
import { Box, IconButton } from '@shared/mui';
import { styled } from '@mui/material/styles';
import leftPanelCloseIcon from '@assets/images/left-panel-close.svg';
import articleIcon from '@assets/images/article-icon.svg';
import supervisorAccountIcon from '@assets/images/supervisor-account-icon.svg';
import comedyMaskIcon from '@assets/images/comedy-mask-icon.svg';
import localLibraryIcon from '@assets/images/local-library-icon.svg';
import { SidebarStep, WizardSidebarProps } from './WizardSidebar.types';
import { sidebarStyles } from './WizardSidebar.styles';
import { useAppSelector, selectWizardSteps, selectCurrentStep } from '@store/index';

const Sidebar = styled(Box)<{ isOpen: boolean }>(({ isOpen }) => ({
  ...sidebarStyles.sidebar,
  ...(isOpen ? {} : sidebarStyles.sidebarClosed),
}));

const SidebarTopBar = styled(Box)(() => sidebarStyles.sidebarTopBar);
const SidebarItem = styled(Box)(() => sidebarStyles.sidebarItem);
const SidebarLabel = styled(Box)(() => sidebarStyles.sidebarLabel);
const StatusChip = styled(Box)<{ status: 'in-progress' | 'completed' | 'not-started' }>(({ status }) => ({
  ...sidebarStyles.statusChip,
  ...(status === 'in-progress' ? sidebarStyles.statusChipInProgress : {}),
  ...(status === 'completed' ? sidebarStyles.statusChipCompleted : {}),
}));
const StatusChipText = styled(Box)(() => sidebarStyles.statusChipText);
const Divider = styled(Box)(() => sidebarStyles.divider);

const WizardSidebar: React.FC<WizardSidebarProps> = ({ isOpen, onToggle }) => {
  const steps = useAppSelector(selectWizardSteps);
  const currentStep = useAppSelector(selectCurrentStep);
  const completedSections = useAppSelector((state) => state.candidate.completedSections);

  const icons = [articleIcon, supervisorAccountIcon, comedyMaskIcon, localLibraryIcon];

  const sidebarSteps: SidebarStep[] = steps.map((step, index) => {
    const isCompleted = completedSections.includes(step.id);
    const isCurrent = currentStep === step.id;
    
    return {
      icon: <Box component="img" src={icons[index]} alt={step.label} sx={sidebarStyles.stepIcon} />,
      label: step.label,
      status: isCompleted ? 'completed' : isCurrent ? 'in-progress' : 'not-started',
    };
  });

  return (
    <Sidebar isOpen={isOpen}>
      <SidebarTopBar>
        <IconButton sx={{ padding: 0 }} onClick={onToggle}>
          <Box
            component="img"
            src={leftPanelCloseIcon}
            alt="Close panel"
            sx={sidebarStyles.closeIcon}
          />
        </IconButton>
      </SidebarTopBar>

      {sidebarSteps.map((step, index) => (
        <React.Fragment key={index}>
          <SidebarItem>
            {step.icon}
            <SidebarLabel>{step.label}</SidebarLabel>
            <StatusChip status={step.status}>
              <StatusChipText>
                {step.status === 'in-progress' ? 'In Progress' : step.status === 'completed' ? 'Complete' : 'Not Started'}
              </StatusChipText>
            </StatusChip>
          </SidebarItem>
          {index < sidebarSteps.length - 1 && <Divider />}
        </React.Fragment>
      ))}
    </Sidebar>
  );
};

export default WizardSidebar;
