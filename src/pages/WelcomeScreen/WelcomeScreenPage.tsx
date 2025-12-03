import React, { useState } from 'react';
import { Box, Typography, Button as MuiButton } from '@shared/mui';
import { styled } from '@mui/material/styles';
import { useNavigation } from '../../context/NavigationContext';
import { ROUTES } from '../../resources/routes-constants';
import { Navbar, WelcomeBanner } from '@components/index';
import { loginBackground, centriaLogo } from '@assets/index';
import { WelcomeScreenPageProps } from './WelcomeScreenPage.types';
import { welcomeScreenPageStyles } from './WelcomeScreenPage.styles';
import { useAppDispatch, useAppSelector } from '../../store';
import { getCandidateDetailsThunk } from '../../store/slices/candidateSlice';
import { setGlobalLoading } from '../../store/slices/uiSlice';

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
  const dispatch = useAppDispatch();
  const applicationId = useAppSelector((state) => state.auth.applicationId);
  const loading = useAppSelector((state) => state.candidate.loading);

  const handleGetStarted = async () => {
    try {
      if (applicationId) {
        dispatch(setGlobalLoading(true));
        await dispatch(getCandidateDetailsThunk({ applicationId })).unwrap();
        dispatch(setGlobalLoading(false));
      }
      
      if (onGetStarted) {
        onGetStarted();
      }
      
      navigateTo(ROUTES.PERSONAL_DETAILS);
    } catch (error) {
      dispatch(setGlobalLoading(false));
      navigateTo(ROUTES.PERSONAL_DETAILS);
    }
  };

  return (
    <RootContainer>
      <Navbar />
      
      <MobileGradient />
      
      <ContentContainer>
        <WelcomeBanner />

        <RightSection>
          <FormContainer>
            <LogoSection>
              <Logo src={centriaLogo} alt="Centria Logo" />
            </LogoSection>

            <ContentSection>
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

            <GetStartedButton onClick={handleGetStarted} disabled={loading}>
              Get Started
            </GetStartedButton>
          </FormContainer>
        </RightSection>
      </ContentContainer>

      <MobileBackground>
        <MobileBackgroundImg src={loginBackground} alt="" />
      </MobileBackground>
    </RootContainer>
  );
};

export default WelcomeScreenPage;
