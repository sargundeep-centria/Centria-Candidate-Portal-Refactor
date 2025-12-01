import React from 'react';
import { Box, Typography } from '@shared/mui';
import { styled } from '@mui/material/styles';
import backgroundImage from '@assets/images/login-background.png';
import { WelcomeBannerProps } from './WelcomeBanner.types';
import { welcomeBannerStyles } from './WelcomeBanner.styles';

const LeftSection = styled(Box)(() => welcomeBannerStyles.leftSection);
const GradientOverlay = styled(Box)(() => welcomeBannerStyles.gradientOverlay);
const BackgroundImageContainer = styled(Box)(() => welcomeBannerStyles.backgroundImageContainer);
const BackgroundImg = styled('img')(() => welcomeBannerStyles.backgroundImg);
const WelcomeTextContainer = styled(Box)(() => welcomeBannerStyles.welcomeTextContainer);
const WelcomeText = styled(Typography)(() => welcomeBannerStyles.welcomeText);
const PortalTitle = styled(Typography)(() => welcomeBannerStyles.portalTitle);

const WelcomeBanner: React.FC<WelcomeBannerProps> = ({ className }) => {
  return (
    <LeftSection className={className}>
      <BackgroundImageContainer>
        <BackgroundImg src={backgroundImage} alt="" />
      </BackgroundImageContainer>
      <GradientOverlay />
      <WelcomeTextContainer>
        <WelcomeText>Welcome to the</WelcomeText>
        <PortalTitle>
          Centria Autism Candidate Portal
        </PortalTitle>
      </WelcomeTextContainer>
    </LeftSection>
  );
};

export default WelcomeBanner;
