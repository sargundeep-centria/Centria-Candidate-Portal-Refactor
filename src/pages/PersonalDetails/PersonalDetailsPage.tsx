import React, { useState, useEffect } from 'react';
import { Box, Typography, ChevronRightOutlined } from '@shared/mui';
import { styled } from '@mui/material/styles';
import { useNavigation } from '../../context/NavigationContext';
import { ROUTES } from '../../resources/routes-constants';
import { Navbar, InputField, WizardSidebar, WizardNavigation, WizardProgressStepper } from '@components/index';
import { useForm, useSectionCompletion } from '@hooks/index';
import { validators } from '@utils/validators';
import { PersonalDetailsPageProps, PersonalDetailsData } from './PersonalDetailsPage.types';
import { personalDetailsPageStyles } from './PersonalDetailsPage.styles';
import { useAppDispatch, useAppSelector, toggleSidebar, setCurrentStep } from '@store/index';
import { updateUserInfo, updateContactDetails } from '../../store/slices/candidateSlice';
import { formatPhoneNumber } from '../../utility/functions';
import { WizardSectionId } from '../../types/wizardSections';

const RootContainer = styled(Box)(() => personalDetailsPageStyles.root);
const PageContainer = styled(Box)(() => personalDetailsPageStyles.pageContainer);
const MainContainer = styled(Box)(() => personalDetailsPageStyles.mainContainer);
const SidebarGridItem = styled(Box)<{ isOpen: boolean }>(({ isOpen }) => ({
  ...personalDetailsPageStyles.sidebarGridItem,
  ...(isOpen ? {} : personalDetailsPageStyles.sidebarGridItemClosed),
}));
const ContentGridItem = styled(Box)(() => personalDetailsPageStyles.contentGridItem);
const ToggleButton = styled(Box)<{ isOpen: boolean }>(({ isOpen }) => ({
  ...personalDetailsPageStyles.toggleButton,
  ...(isOpen ? personalDetailsPageStyles.toggleButtonOpen : {}),
}));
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
const ToggleIconStyled = styled(ChevronRightOutlined)(() => personalDetailsPageStyles.toggleIcon);

const PersonalDetailsPage: React.FC<PersonalDetailsPageProps> = ({ onNext }) => {
  const { navigateTo } = useNavigation();
  const dispatch = useAppDispatch();
  const isSidebarOpen = useAppSelector((state) => state.ui.sidebar.isOpen);
  const candidateProfile = useAppSelector((state) => state.candidate.profile);
  const { markComplete } = useSectionCompletion();

  const { formData, errors, handleChange, validate, isFormValid, setFormData } = useForm<PersonalDetailsData>({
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

  useEffect(() => {
    dispatch(setCurrentStep(1));
  }, [dispatch]);

  useEffect(() => {
    if (candidateProfile.user || candidateProfile.contactDetails) {
      const updatedData: PersonalDetailsData = {
        firstName: candidateProfile.user?.firstName || '',
        lastName: candidateProfile.user?.lastName || '',
        email: candidateProfile.user?.email || '',
        mobilePhone: formatPhoneNumber(candidateProfile.contactDetails?.phoneNumber || ''),
        address: candidateProfile.contactDetails?.address1 || '',
      };
      
      if (Object.values(updatedData).some(value => value !== '')) {
        setFormData(updatedData);
      }
    }
  }, [candidateProfile, setFormData]);

  const handleSaveAndProceed = () => {
    if (!validate()) return;
    
    dispatch(updateUserInfo({
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
    }));
    
    dispatch(updateContactDetails({
      phoneNumber: formData.mobilePhone,
      address1: formData.address,
    }));
    
    markComplete(WizardSectionId.YOUR_PROFILE);
    
    // TODO: Add API call to save personal details to backend when needed
    if (onNext) {
      onNext(formData);
    } else {
      navigateTo(ROUTES.EMPLOYMENT_PREFERENCES);
    }
  };

  const handleToggleSidebar = () => {
    dispatch(toggleSidebar());
  };

  return (
    <RootContainer>
      <Navbar />
      
      <PageContainer>
        <WizardProgressStepper />

        <MainContainer>
          {!isSidebarOpen && (
            <ToggleButton isOpen={isSidebarOpen} onClick={handleToggleSidebar}>
              <ToggleIconStyled />
            </ToggleButton>
          )}

          <SidebarGridItem isOpen={isSidebarOpen}>
            <WizardSidebar isOpen={isSidebarOpen} onToggle={handleToggleSidebar} />
          </SidebarGridItem>

          <ContentGridItem>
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
                      required
                      error={errors.firstName}
                    />
                    
                    <InputField
                      label="Last Name"
                      value={formData.lastName}
                      onChange={handleChange('lastName')}
                      required
                      error={errors.lastName}
                    />
                    
                    <InputField
                      label="Email"
                      value={formData.email}
                      onChange={handleChange('email')}
                      type="email"
                      required
                      error={errors.email}
                    />
                    
                    <InputField
                      label="Mobile Phone"
                      value={formData.mobilePhone}
                      onChange={handleChange('mobilePhone')}
                      type="tel"
                      required
                      error={errors.mobilePhone}
                      disabled
                    />
                    
                    <InputField
                      label="Address"
                      value={formData.address}
                      onChange={handleChange('address')}
                      required
                      error={errors.address}
                    />
                  </FormContainer>
                </ScrollContainer>
              </BoardContainer>

              <WizardNavigation
                onNext={handleSaveAndProceed}
                showBack={false}
                disableNext={!isFormValid()}
              />
            </MainBoard>
          </ContentGridItem>
        </MainContainer>
      </PageContainer>
    </RootContainer>
  );
};

export default PersonalDetailsPage;
