import React from 'react';
import { Box } from '@shared/mui';
import { styled } from '@mui/material/styles';
import Navbar from '../../Navbar';
import WelcomeBanner from '../../WelcomeBanner';
import { AuthLayoutProps } from './AuthLayout.types';
import { authLayoutStyles } from './AuthLayout.styles';

const RootContainer = styled(Box)(() => authLayoutStyles.root);
const PageContainer = styled(Box)(() => authLayoutStyles.pageContainer);

/**
 * Reusable layout component for authentication-related pages
 * Includes Navbar and optional WelcomeBanner with consistent styling
 */
const AuthLayout: React.FC<AuthLayoutProps> = ({ children, showBanner = true }) => {
  return (
    <RootContainer>
      <Navbar />
      {showBanner && <WelcomeBanner />}
      <PageContainer>{children}</PageContainer>
    </RootContainer>
  );
};

export default AuthLayout;
