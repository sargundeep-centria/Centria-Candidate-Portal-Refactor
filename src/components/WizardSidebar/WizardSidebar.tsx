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

const WizardSidebar: React.FC<WizardSidebarProps> = ({ isOpen, onToggle, currentStep }) => {
  const sidebarSteps: SidebarStep[] = [
    {
      icon: <Box component="img" src={articleIcon} alt="Article" sx={sidebarStyles.stepIcon} />,
      label: 'Your Profile',
      status: currentStep === 0 ? 'in-progress' : currentStep > 0 ? 'completed' : 'not-started',
    },
    {
      icon: <Box component="img" src={supervisorAccountIcon} alt="Supervisor Account" sx={sidebarStyles.stepIcon} />,
      label: 'Employment Preferences',
      status: currentStep === 1 ? 'in-progress' : currentStep > 1 ? 'completed' : 'not-started',
    },
    {
      icon: <Box component="img" src={comedyMaskIcon} alt="Comedy Mask" sx={sidebarStyles.stepIcon} />,
      label: 'Confirm Availability',
      status: currentStep === 2 ? 'in-progress' : currentStep > 2 ? 'completed' : 'not-started',
    },
    {
      icon: <Box component="img" src={localLibraryIcon} alt="Local Library" sx={sidebarStyles.stepIcon} />,
      label: 'Certifications and Documentation',
      status: currentStep === 3 ? 'in-progress' : currentStep > 3 ? 'completed' : 'not-started',
    },
  ];

  const handleStepClick = (stepIndex: number) => {
    console.log('Navigate to step:', stepIndex);
  };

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
          <SidebarItem onClick={() => handleStepClick(index)}>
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
