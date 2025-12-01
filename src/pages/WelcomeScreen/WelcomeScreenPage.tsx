import React from 'react';
import { Box, Typography, Button as MuiButton } from '@shared/mui';
import { styled } from '@mui/material/styles';
import { useNavigation } from '../../context/NavigationContext';
import { ROUTES } from '../../resources/routes-constants';
import { Navbar, WelcomeBanner } from '@components/index';
import { loginBackground, centriaLogo } from '@assets/index';
import { WelcomeScreenPageProps } from './WelcomeScreenPage.types';
import { welcomeScreenPageStyles } from './WelcomeScreenPage.styles';

const RootContainer = styled(Box)(() => welcomeScreenPageStyles.root);
const ContentContainer = styled(Box)(() => welcomeScreenPageStyles.contentContainer);
const RightSection = styled(Box)(() => welcomeScreenPageStyles.rightSection);
const FormContainer = styled(Box)(() => welcomeScreenPageStyles.formContainer);
const LogoSection = styled(Box)(() => welcomeScreenPageStyles.logoSection);
const Logo = styled('img')(() => welcomeScreenPageStyles.logo);
const ContentSection = styled(Box)(() => welcomeScreenPageStyles.contentSection);
const MobileWelcomeText = styled(Typography)(() => welcomeScreenPageStyles.mobileWelcomeText);
const MobilePortalTitle = styled(Typography)(() => welcomeScreenPageStyles.mobilePortalTitle);
const InstructionSection = styled(Box)(() => welcomeScreenPageStyles.instructionSection);
const InstructionTitle = styled(Typography)(() => welcomeScreenPageStyles.instructionTitle);
const InstructionList = styled('ul')(() => welcomeScreenPageStyles.instructionList);
const GetStartedButton = styled(MuiButton)(() => welcomeScreenPageStyles.getStartedButton);
const MobileBackground = styled(Box)(() => welcomeScreenPageStyles.mobileBackground);
const MobileBackgroundImg = styled('img')(() => welcomeScreenPageStyles.mobileBackgroundImg);
const MobileGradient = styled(Box)(() => welcomeScreenPageStyles.mobileGradient);

const WelcomeScreenPage: React.FC<WelcomeScreenPageProps> = ({ onGetStarted }) => {
  const { navigateTo } = useNavigation();

  const handleGetStarted = () => {
    if (onGetStarted) {
      onGetStarted();
    }
    navigateTo(ROUTES.PERSONAL_DETAILS);
  };

  return (
    <RootContainer>
      <Navbar />
      
      <MobileGradient />
      
      <ContentContainer>
        {/* Desktop Left Section - Welcome Banner */}
        <WelcomeBanner />

        {/* Right Section with Content */}
        <RightSection>
          <FormContainer>
            <LogoSection>
              <Logo src={centriaLogo} alt="Centria Logo" />
            </LogoSection>

            <ContentSection>
              {/* Mobile Welcome Text */}
              <MobileWelcomeText>Welcome to the</MobileWelcomeText>
              
              <MobilePortalTitle>
                Centria Autism Candidate Portal
              </MobilePortalTitle>

              <InstructionSection>
                <InstructionTitle>
                  Over the next few pages we will look to:
                </InstructionTitle>

                <InstructionList>
                  <li>Validate your information</li>
                  <li>Confirm your availability</li>
                  <li>Collect any relevant certifications and documents</li>
                </InstructionList>
              </InstructionSection>
            </ContentSection>

            <GetStartedButton onClick={handleGetStarted}>
              Get Started
            </GetStartedButton>
          </FormContainer>
        </RightSection>
      </ContentContainer>

      {/* Mobile Background */}
      <MobileBackground>
        <MobileBackgroundImg src={loginBackground} alt="" />
      </MobileBackground>
    </RootContainer>
  );
};

export default WelcomeScreenPage;
