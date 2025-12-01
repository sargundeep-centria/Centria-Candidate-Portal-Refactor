import React, { useState } from 'react';
import { Box, Typography } from '@shared/mui';
import { useNavigation } from '../../context/NavigationContext';
import { ROUTES } from '../../resources/routes-constants';
import { styled } from '@mui/material/styles';
import {
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  CloudUpload as UploadIcon,
} from '@shared/mui';
import Navbar from '@components/Navbar';
import WizardTopBar from '@components/WizardTopBar';
import WizardSidebar from '@components/WizardSidebar';
import ConfirmationModal from '@components/ConfirmationModal';
import Dropdown from '@components/Dropdown';
import InputField from '@components/InputField';
import { CertificationsDocumentationData, CertificationsDocumentationPageProps } from './CertificationsDocumentationPage.types';
import { certificationsDocumentationPageStyles } from './CertificationsDocumentationPage.styles';

const Root = styled(Box)(() => certificationsDocumentationPageStyles.root);
const BoardContainer = styled(Box)(() => certificationsDocumentationPageStyles.boardContainer);
const WizardTopBarContainer = styled(Box)(() => certificationsDocumentationPageStyles.wizardTopBar);
const MainContainer = styled(Box)(() => certificationsDocumentationPageStyles.mainContainer);
const ToggleButton = styled(Box)(() => certificationsDocumentationPageStyles.toggleButton);
const MainBoard = styled(Box)(() => certificationsDocumentationPageStyles.mainBoard);
const ScrollContainer = styled(Box)(() => certificationsDocumentationPageStyles.scrollContainer);
const TitleSection = styled(Box)(() => certificationsDocumentationPageStyles.titleSection);
const TitleContainer = styled(Box)(() => certificationsDocumentationPageStyles.titleContainer);
const Title = styled(Typography)(() => certificationsDocumentationPageStyles.title);
const StatusChip = styled(Box)(() => certificationsDocumentationPageStyles.statusChip);
const StatusChipText = styled(Typography)(() => certificationsDocumentationPageStyles.statusChipText);
const FormContainer = styled(Box)(() => certificationsDocumentationPageStyles.formContainer);
const Description = styled(Typography)(() => certificationsDocumentationPageStyles.description);
const DescriptionBold = styled('span')(() => certificationsDocumentationPageStyles.descriptionBold);
const UploadText = styled(Typography)(() => certificationsDocumentationPageStyles.uploadText);
const BottomNav = styled(Box)(() => certificationsDocumentationPageStyles.bottomNav);
const BackButton = styled(Box)(() => certificationsDocumentationPageStyles.backButton);
const NextButton = styled(Box)(() => certificationsDocumentationPageStyles.nextButton);
const ChevronIconStyled = styled(ChevronLeftIcon)(() => certificationsDocumentationPageStyles.chevronIcon);
const ChevronRightIconStyled = styled(ChevronRightIcon)(() => certificationsDocumentationPageStyles.chevronIcon);
const ChevronRightLargeIcon = styled(ChevronRightIcon)(() => certificationsDocumentationPageStyles.chevronRightLargeIcon);
const FileUploadContainerBox = styled(Box)(() => certificationsDocumentationPageStyles.fileUploadContainerBox);
const FileInputBox = styled(Box)(() => certificationsDocumentationPageStyles.fileInputBox);
const HiddenInput = styled('input')(() => certificationsDocumentationPageStyles.hiddenInput);
const BackButtonTypography = styled(Typography)(() => certificationsDocumentationPageStyles.backButtonTypography);
const UploadIconStyled = styled(UploadIcon)(() => certificationsDocumentationPageStyles.uploadIcon);
const UploadButtonStyled = styled(Typography)(() => certificationsDocumentationPageStyles.uploadButton);

const CertificationsDocumentationPage: React.FC<CertificationsDocumentationPageProps> = ({
  onNext,
}) => {
  const { navigateTo } = useNavigation();
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);

  const [formData, setFormData] = useState<CertificationsDocumentationData>({
    hasRbtCertification: '',
    rbtCertificationNumber: '',
    hasFortyHourTraining: '',
    uploadedDocuments: [],
  });

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleBack = () => {
    navigateTo(ROUTES.CONFIRM_AVAILABILITY);
  };

  const handleNext = () => {
    setShowConfirmationModal(true);
  };

  const handleConfirmSubmit = () => {
    setShowConfirmationModal(false);
    
    // TODO: Add API call to save certifications and submit application when candidateService is implemented
    if (onNext) {
      onNext(formData);
    } else {
      navigateTo(ROUTES.SUBMISSION_SUCCESS);
    }
  };

  const handleCancelSubmit = () => {
    setShowConfirmationModal(false);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const files = Array.from(event.target.files);
      setFormData({ ...formData, uploadedDocuments: [...formData.uploadedDocuments, ...files] });
    }
  };

  const topSteps = [
    { number: 1, label: 'Your Profile', status: 'completed' as const },
    { number: 2, label: 'Employment Preferences', status: 'completed' as const },
    { number: 3, label: 'Confirm Availability', status: 'completed' as const },
    { number: 4, label: 'Certifications and Documentation', status: 'active' as const },
  ];

  const rbtOptions = ['Yes', 'No'];

  const trainingOptions = ['Yes', 'No'];

  return (
    <Root>
      <Navbar />
      <BoardContainer>
        <WizardTopBarContainer>
          <WizardTopBar steps={topSteps} currentStep={3} />
        </WizardTopBarContainer>
        <MainContainer>
          {!isSidebarOpen && (
            <ToggleButton onClick={toggleSidebar}>
              <ChevronRightLargeIcon />
            </ToggleButton>
          )}
          <WizardSidebar isOpen={isSidebarOpen} onToggle={toggleSidebar} currentStep={3} />
          <MainBoard>
            <ScrollContainer>
              <TitleSection>
                <TitleContainer>
                  <Title>Certifications and Documents</Title>
                  <StatusChip>
                    <StatusChipText>In Progress</StatusChipText>
                  </StatusChip>
                </TitleContainer>
              </TitleSection>
              <FormContainer>
                <Description>
                  This section is designed to collect any Registered Behavior Technician
                  documentation as well as other training documents.
                  {'\n\n'}
                  <DescriptionBold>Not registered or have no prior experience?</DescriptionBold> No
                  worries, this section is optional and not needed for all of our openings. Our
                  training program will ensure that you are equipped with the knowledge needed to
                  succeed in this position.
                </Description>

                <Dropdown
                  label='Do you currently hold an active "Registered Behavior Technician" (RBT) certification issued by the BACB?'
                  options={rbtOptions}
                  value={formData.hasRbtCertification}
                  onChange={(value) => setFormData({ ...formData, hasRbtCertification: value })}
                  required
                />

                {formData.hasRbtCertification === 'Yes' && (
                  <InputField
                    label="What is your RBT certification number?"
                    value={formData.rbtCertificationNumber}
                    onChange={(value) =>
                      setFormData({ ...formData, rbtCertificationNumber: value })
                    }
                  />
                )}

                <Dropdown
                  label="Have you completed an RBT 40-hour training certification?"
                  options={trainingOptions}
                  value={formData.hasFortyHourTraining}
                  onChange={(value) => setFormData({ ...formData, hasFortyHourTraining: value })}
                />

                {formData.hasFortyHourTraining === 'Yes' && (
                  <FileUploadContainerBox>
                    <Description>
                      Please upload a copy of your 40-hour training certification
                    </Description>
                    <Box
                      component="label"
                      htmlFor="file-upload"
                      sx={certificationsDocumentationPageStyles.uploadContainer}
                    >
                      <HiddenInput
                        id="file-upload"
                        type="file"
                        multiple
                        accept=".jpg,.jpeg,.png,.pdf,.doc,.docx"
                        onChange={handleFileUpload}
                      />
                      <UploadIconStyled />
                      <FileInputBox>
                        <UploadButtonStyled>
                          Upload documents
                        </UploadButtonStyled>
                      </FileInputBox>
                      <UploadText>Max File Size: 2MB, JPG, PNG, DOC and PDF</UploadText>
                    </Box>
                  </FileUploadContainerBox>
                )}
              </FormContainer>
            </ScrollContainer>
            <BottomNav>
              <BackButton onClick={handleBack}>
                <ChevronIconStyled />
                <BackButtonTypography>
                  Back
                </BackButtonTypography>
              </BackButton>
              <NextButton onClick={handleNext}>
                <BackButtonTypography>
                  Save & Submit
                </BackButtonTypography>
                <ChevronRightIconStyled />
              </NextButton>
            </BottomNav>
          </MainBoard>
        </MainContainer>
      </BoardContainer>
      <ConfirmationModal
        open={showConfirmationModal}
        onClose={handleCancelSubmit}
        onConfirm={handleConfirmSubmit}
      />
    </Root>
  );
};

export default CertificationsDocumentationPage;
