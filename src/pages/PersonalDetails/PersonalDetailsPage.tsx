import React, { useState } from 'react';
import { Box, Typography, Button as MuiButton, ChevronRight, ChevronRightOutlined, CheckCircle } from '@shared/mui';
import { styled } from '@mui/material/styles';
import { useNavigation } from '../../context/NavigationContext';
import { ROUTES } from '../../resources/routes-constants';
import { Navbar, InputField, WizardSidebar } from '@components/index';
import { useForm } from '@hooks/useForm';
import { validators } from '@utils/validators';
import { PersonalDetailsPageProps, PersonalDetailsData } from './PersonalDetailsPage.types';
import { personalDetailsPageStyles } from './PersonalDetailsPage.styles';

const RootContainer = styled(Box)(() => personalDetailsPageStyles.root);
const PageContainer = styled(Box)(() => personalDetailsPageStyles.pageContainer);
const TopStepper = styled(Box)(() => personalDetailsPageStyles.topStepper);
const StepperContainer = styled(Box)(() => personalDetailsPageStyles.stepperContainer);
const StepperItem = styled(Box)(() => personalDetailsPageStyles.stepperItem);
const CheckIcon = styled(CheckCircle)(() => personalDetailsPageStyles.checkIcon);
const StepNumber = styled(Box)(() => personalDetailsPageStyles.stepNumber);
const StepNumberText = styled(Typography)(() => personalDetailsPageStyles.stepNumberText);
const StepLabel = styled(Typography)(() => personalDetailsPageStyles.stepLabel);
const StepDivider = styled(Box)(() => personalDetailsPageStyles.stepDivider);
const MainContainer = styled(Box)(() => personalDetailsPageStyles.mainContainer);
const ToggleButton = styled(Box)(() => personalDetailsPageStyles.toggleButton);
const MainBoard = styled(Box)(() => personalDetailsPageStyles.mainBoard);
const BoardContainer = styled(Box)(() => personalDetailsPageStyles.boardContainer);
const TitleSection = styled(Box)(() => personalDetailsPageStyles.titleSection);
const TitleContainer = styled(Box)(() => personalDetailsPageStyles.titleContainer);
const PageTitle = styled(Typography)(() => personalDetailsPageStyles.pageTitle);
const StatusChipLarge = styled(Box)(() => personalDetailsPageStyles.statusChipLarge);
const StatusChipLargeText = styled(Typography)(() => personalDetailsPageStyles.statusChipLargeText);
const ScrollContainer = styled(Box)(() => personalDetailsPageStyles.scrollContainer);
const InstructionText = styled(Typography)(() => personalDetailsPageStyles.instructionText);
const BoldText = styled('span')(() => personalDetailsPageStyles.boldText);
const FormContainer = styled(Box)(() => personalDetailsPageStyles.formContainer);
const BottomNav = styled(Box)(() => personalDetailsPageStyles.bottomNav);
const SaveButton = styled(MuiButton)(() => personalDetailsPageStyles.saveButton);
const ChevronIconStyled = styled(ChevronRight)(() => personalDetailsPageStyles.chevronIcon);
const ToggleIconStyled = styled(ChevronRightOutlined)(() => personalDetailsPageStyles.toggleIcon);

const PersonalDetailsPage: React.FC<PersonalDetailsPageProps> = ({ onNext }) => {
  const { navigateTo } = useNavigation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Use custom form hook with validation
  const { formData, errors, handleChange, validate, isFormValid } = useForm<PersonalDetailsData>({
    initialData: {
      firstName: '',
      lastName: '',
      email: '',
      mobilePhone: '',
      address: '',
    },
    validationRules: {
      firstName: [(v) => validators.required(v, 'First name')],
      lastName: [(v) => validators.required(v, 'Last name')],
      email: [(v) => validators.required(v, 'Email'), validators.email],
      mobilePhone: [(v) => validators.required(v, 'Mobile phone'), validators.phone],
      address: [(v) => validators.required(v, 'Address')],
    },
  });

  const handleSaveAndProceed = () => {
    if (!validate()) return;
    
    // TODO: Add API call to save personal details when candidateService is implemented
    if (onNext) {
      onNext(formData);
    } else {
      navigateTo(ROUTES.EMPLOYMENT_PREFERENCES);
    }
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleStepClick = (stepIndex: number) => {
    console.log('Navigate to step:', stepIndex);
  };

  return (
    <RootContainer>
      <Navbar />
      
      <PageContainer>
        <TopStepper>
          <StepperContainer>
            <StepperItem onClick={() => handleStepClick(0)}>
              <CheckIcon />
              <StepLabel>Your Profile</StepLabel>
              <StepDivider />
            </StepperItem>
            
            <StepperItem onClick={() => handleStepClick(1)}>
              <CheckIcon />
              <StepLabel>Employment Preferences</StepLabel>
              <StepDivider />
            </StepperItem>
            
            <StepperItem onClick={() => handleStepClick(2)}>
              <CheckIcon />
              <StepLabel>Confirm Availability</StepLabel>
              <StepDivider />
            </StepperItem>
            
            <StepperItem onClick={() => handleStepClick(3)}>
              <StepNumber>
                <StepNumberText>4</StepNumberText>
              </StepNumber>
              <StepLabel>Certifications and Documentation</StepLabel>
            </StepperItem>
          </StepperContainer>
        </TopStepper>

        <MainContainer>
          {!isSidebarOpen && (
            <ToggleButton onClick={toggleSidebar}>
              <ToggleIconStyled />
            </ToggleButton>
          )}

          <WizardSidebar isOpen={isSidebarOpen} onToggle={toggleSidebar} currentStep={0} />

          <MainBoard>
            <BoardContainer>
              <TitleSection>
                <TitleContainer>
                  <PageTitle>Your Profile</PageTitle>
                  <StatusChipLarge>
                    <StatusChipLargeText>In Progress</StatusChipLargeText>
                  </StatusChipLarge>
                </TitleContainer>
              </TitleSection>

              <ScrollContainer>
                <InstructionText>
                  Please confirm your personal details. Please note that you need to use your <BoldText>legal first and last name</BoldText> as listed on your Driver's License or government-issued ID:
                </InstructionText>

                <FormContainer>
                  <InputField
                    label="First Name"
                    value={formData.firstName}
                    onChange={handleChange('firstName')}
                    placeholder="John"
                    required
                    error={errors.firstName}
                  />
                  
                  <InputField
                    label="Last Name"
                    value={formData.lastName}
                    onChange={handleChange('lastName')}
                    placeholder="Hammes"
                    required
                    error={errors.lastName}
                  />
                  
                  <InputField
                    label="Email"
                    value={formData.email}
                    onChange={handleChange('email')}
                    placeholder="john.hammes@gmail.com"
                    type="email"
                    required
                    error={errors.email}
                  />
                  
                  <InputField
                    label="Mobile Phone"
                    value={formData.mobilePhone}
                    onChange={handleChange('mobilePhone')}
                    placeholder="(480) 891-0245"
                    type="tel"
                    required
                    error={errors.mobilePhone}
                  />
                  
                  <InputField
                    label="Address"
                    value={formData.address}
                    onChange={handleChange('address')}
                    placeholder="27777 Inkster Road Farmington Hills"
                    required
                    error={errors.address}
                  />
                </FormContainer>
              </ScrollContainer>
            </BoardContainer>

            <BottomNav>
              <Box />
              
              <SaveButton 
                onClick={handleSaveAndProceed} 
                disabled={!isFormValid()}
              >
                Save & Proceed
                <ChevronIconStyled />
              </SaveButton>
            </BottomNav>
          </MainBoard>
        </MainContainer>
      </PageContainer>
    </RootContainer>
  );
};

export default PersonalDetailsPage;
