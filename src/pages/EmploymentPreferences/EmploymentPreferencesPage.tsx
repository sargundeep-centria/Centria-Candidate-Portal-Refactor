import React, { useState, useEffect } from 'react';
import { Box, Typography, ChevronRight as ChevronRightIcon } from '@shared/mui';
import { useNavigation } from '../../context/NavigationContext';
import { ROUTES } from '../../resources/routes-constants';
import { styled } from '@mui/material/styles';
import { Navbar, WizardProgressStepper, WizardSidebar, WizardNavigation, Dropdown, Toggle, Checkbox, InputField } from '@components/index';
import { useSectionCompletion } from '@hooks/index';
import type { EmploymentPreferencesData } from '../../types/employmentPreferences';
import { EMPLOYMENT_TYPE_OPTIONS, LANGUAGE_OPTIONS } from '../../types/employmentPreferences';
import { employmentPreferencesPageStyles } from './EmploymentPreferencesPage.styles';
import { useAppDispatch, useAppSelector, toggleSidebar, setCurrentStep } from '@store/index';
import { updateEmploymentPreferences } from '../../store/slices/candidateSlice';
import { WizardSectionId } from '../../types/wizardSections';

const RootContainer = styled(Box)(() => employmentPreferencesPageStyles.root);
const PageContainer = styled(Box)(() => employmentPreferencesPageStyles.pageContainer);
const TopStepperContainer = styled(Box)(() => employmentPreferencesPageStyles.topStepperContainer);
const MainContainer = styled(Box)(() => employmentPreferencesPageStyles.mainContainer);
const SidebarGridItem = styled(Box)<{ isOpen: boolean }>(({ isOpen }) => ({
  ...employmentPreferencesPageStyles.sidebarGridItem,
  ...(isOpen ? {} : employmentPreferencesPageStyles.sidebarGridItemClosed),
}));
const ContentGridItem = styled(Box)(() => employmentPreferencesPageStyles.contentGridItem);
const ToggleButton = styled(Box)<{ isOpen: boolean }>(({ isOpen }) => ({
  ...employmentPreferencesPageStyles.toggleButton,
  ...(isOpen ? employmentPreferencesPageStyles.toggleButtonOpen : {}),
}));
const MainBoard = styled(Box)(() => employmentPreferencesPageStyles.mainBoard);
const ScrollContainer = styled(Box)(() => employmentPreferencesPageStyles.scrollContainer);
const ContentContainer = styled(Box)(() => employmentPreferencesPageStyles.contentContainer);
const InstructionText = styled(Typography)(() => employmentPreferencesPageStyles.instructionText);
const FormSection = styled(Box)(() => employmentPreferencesPageStyles.formSection);
const QuestionContainer = styled(Box)(() => employmentPreferencesPageStyles.questionContainer);
const QuestionLabel = styled(Typography)(() => employmentPreferencesPageStyles.questionLabel);
const QuestionNote = styled(Typography)(() => employmentPreferencesPageStyles.questionNote);
const Divider = styled(Box)(() => employmentPreferencesPageStyles.divider);
const ToggleContainer = styled(Box)(() => employmentPreferencesPageStyles.toggleContainer);
const ToggleLabel = styled(Typography)(() => employmentPreferencesPageStyles.toggleLabel);
const LanguagesContainer = styled(Box)(() => employmentPreferencesPageStyles.languagesContainer);
const LanguagesLabel = styled(Typography)(() => employmentPreferencesPageStyles.languagesLabel);
const LanguagesGrid = styled(Box)(() => employmentPreferencesPageStyles.languagesGrid);
const ToggleIconStyled = styled(ChevronRightIcon)(() => employmentPreferencesPageStyles.toggleIcon);
const ErrorText = styled(Typography)(() => employmentPreferencesPageStyles.errorText);

export interface EmploymentPreferencesPageProps {
  onNext?: () => void;
  onBack?: () => void;
}

const EmploymentPreferencesPage: React.FC<EmploymentPreferencesPageProps> = ({ onNext, onBack }) => {
  const { navigateTo } = useNavigation();
  const dispatch = useAppDispatch();
  const isSidebarOpen = useAppSelector((state) => state.ui.sidebar.isOpen);
  const savedEmploymentPreferences = useAppSelector((state) => state.candidate.profile.employmentPreferences);
  const { markComplete } = useSectionCompletion();
  
  const [formData, setFormData] = useState<EmploymentPreferencesData>({
    hoursPerWeek: '',
    workAtCenter: false,
    workInHome: false,
    avoidDogs: false,
    avoidCats: false,
    avoidSmoking: false,
    travelTime: '',
    willingToTransport: false,
    languagesSpoken: [],
  });
  const [errors, setErrors] = useState<Partial<Record<keyof EmploymentPreferencesData, string>>>({});

  useEffect(() => {
    dispatch(setCurrentStep(2));
  }, [dispatch]);

  useEffect(() => {
    if (savedEmploymentPreferences) {
      setFormData(savedEmploymentPreferences);
    }
  }, [savedEmploymentPreferences]);

  const handleToggleSidebar = () => {
    dispatch(toggleSidebar());
  };



  const handleLanguageChange = (language: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      languagesSpoken: checked
        ? [...prev.languagesSpoken, language]
        : prev.languagesSpoken.filter((l) => l !== language),
    }));
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof EmploymentPreferencesData, string>> = {};

    if (!formData.hoursPerWeek) {
      newErrors.hoursPerWeek = 'Please select your preferred hours per week';
    }

    if (!formData.workAtCenter && !formData.workInHome) {
      newErrors.workAtCenter = 'Please select at least one work setting preference';
    }

    if (formData.travelTime && isNaN(Number(formData.travelTime))) {
      newErrors.travelTime = 'Please enter a valid number of minutes';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigateTo(ROUTES.PERSONAL_DETAILS);
    }
  };

  const handleNext = () => {
    if (!validateForm()) {
      return;
    }
    
    // Save employment preferences to store
    dispatch(updateEmploymentPreferences(formData));
    
    markComplete(WizardSectionId.EMPLOYMENT_PREFERENCES);
    
    // TODO: Add API call to save employment preferences when candidateService is implemented
    if (onNext) {
      onNext();
    } else {
      navigateTo(ROUTES.CONFIRM_AVAILABILITY);
    }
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
              <ScrollContainer>
                <ContentContainer>
                  <InstructionText>
                    Your preferences will help us connect you with the most suitable job opportunities. Please
                    indicate your preferences below. Note that these are preferences only and are not guaranteed.
                  </InstructionText>
                  <FormSection>
                  <QuestionContainer>
                    <QuestionLabel>How many hours per week would you like to work?</QuestionLabel>
                    <Dropdown
                      label=""
                      value={formData.hoursPerWeek}
                      onChange={(value) => {
                        setFormData({ ...formData, hoursPerWeek: value });
                        setErrors({ ...errors, hoursPerWeek: '' });
                      }}
                      options={EMPLOYMENT_TYPE_OPTIONS}
                      placeholder="Select employment type"
                      error={errors.hoursPerWeek}
                    />
                    <QuestionNote>
                      Note: Selecting a preference does not guarantee that hours or jobs will be available.
                    </QuestionNote>
                  </QuestionContainer>

                  <Divider />

                  <ToggleContainer>
                    <ToggleLabel>Are you comfortable working at a local center?</ToggleLabel>
                    <Toggle
                      checked={formData.workAtCenter}
                      onChange={(checked) => {
                        setFormData({ ...formData, workAtCenter: checked });
                        setErrors({ ...errors, workAtCenter: '' });
                      }}
                    />
                  </ToggleContainer>

                  <ToggleContainer>
                    <ToggleLabel>Are you comfortable working in a client's home?</ToggleLabel>
                    <Toggle
                      checked={formData.workInHome}
                      onChange={(checked) => {
                        setFormData({ ...formData, workInHome: checked });
                        setErrors({ ...errors, workAtCenter: '' });
                      }}
                    />
                  </ToggleContainer>

                  {errors.workAtCenter && (
                    <ErrorText>
                      {errors.workAtCenter}
                    </ErrorText>
                  )}

                  <ToggleContainer>
                    <ToggleLabel>Would you prefer to avoid homes with dogs?</ToggleLabel>
                    <Toggle
                      checked={formData.avoidDogs}
                      onChange={(checked) => setFormData({ ...formData, avoidDogs: checked })}
                    />
                  </ToggleContainer>

                  <ToggleContainer>
                    <ToggleLabel>Would you prefer to avoid homes with cats?</ToggleLabel>
                    <Toggle
                      checked={formData.avoidCats}
                      onChange={(checked) => setFormData({ ...formData, avoidCats: checked })}
                    />
                  </ToggleContainer>

                  <ToggleContainer>
                    <ToggleLabel>Would you prefer to avoid smoking households?</ToggleLabel>
                    <Toggle
                      checked={formData.avoidSmoking}
                      onChange={(checked) => setFormData({ ...formData, avoidSmoking: checked })}
                    />
                  </ToggleContainer>

                  <Divider />

                  <QuestionContainer>
                    <QuestionLabel>
                      What is the maximum amount of time you are willing to travel to a job site?
                    </QuestionLabel>
                    <InputField
                      label=""
                      value={formData.travelTime}
                      onChange={(value) => {
                        setFormData({ ...formData, travelTime: value });
                        setErrors({ ...errors, travelTime: '' });
                      }}
                      placeholder="Enter time in minutes"
                      type="text"
                      error={errors.travelTime}
                    />
                    <QuestionNote>(In Minutes)</QuestionNote>
                  </QuestionContainer>

                  <QuestionContainer>
                    <ToggleContainer>
                      <ToggleLabel>Are you willing to transport a child in your vehicle?</ToggleLabel>
                      <Toggle
                        checked={formData.willingToTransport}
                        onChange={(checked) => setFormData({ ...formData, willingToTransport: checked })}
                      />
                    </ToggleContainer>
                    <QuestionNote>
                      Note: If you select yes, you will be required to provide a copy of your driver's license
                      and proof of insurance.
                    </QuestionNote>
                  </QuestionContainer>

                  <Divider />

                  <LanguagesContainer>
                    <LanguagesLabel>What languages do you speak? (Select all that apply)</LanguagesLabel>
                    <LanguagesGrid>
                      {LANGUAGE_OPTIONS.map((language) => (
                        <Checkbox
                          key={language}
                          label={language}
                          checked={formData.languagesSpoken.includes(language)}
                          onChange={(checked) => handleLanguageChange(language, checked)}
                        />
                      ))}
                    </LanguagesGrid>
                  </LanguagesContainer>
                </FormSection>
              </ContentContainer>
            </ScrollContainer>
            <WizardNavigation
              onBack={handleBack}
              onNext={handleNext}
            />
          </MainBoard>
        </ContentGridItem>
        </MainContainer>
      </PageContainer>
    </RootContainer>
  );
};

export default EmploymentPreferencesPage;
