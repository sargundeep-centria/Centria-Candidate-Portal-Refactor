import React from 'react';
import { AppBar, Toolbar, Box, IconButton, MoreVert as MoreVertIcon } from '@shared/mui';
import { styled } from '@mui/material/styles';
import navbarLogoImg from '@assets/images/navbar-logo.png';
import { NavbarProps } from './Navbar.types';
import { navbarStyles } from './Navbar.styles';

const StyledAppBar = styled(AppBar)(() => navbarStyles.container);
const StyledToolbar = styled(Toolbar)(() => navbarStyles.toolbar);
const LogoContainer = styled(Box)(() => navbarStyles.logoContainer);
const LogoImage = styled('img')(() => navbarStyles.logo);
const ActionsContainer = styled(Box)(() => navbarStyles.actions);
const StyledIconButton = styled(IconButton)(() => navbarStyles.menuButton);
const StyledMoreVertIcon = styled(MoreVertIcon)(() => navbarStyles.menuIcon);

const Navbar: React.FC<NavbarProps> = ({ 
  logoSrc = navbarLogoImg,
  className 
}) => {
  return (
    <StyledAppBar position="static" className={className} elevation={0}>
      <StyledToolbar>
        <LogoContainer>
          <LogoImage 
            src={logoSrc} 
            alt="Centria Autism Logo" 
          />
        </LogoContainer>
        <ActionsContainer>
          <StyledIconButton aria-label="menu">
            <StyledMoreVertIcon />
          </StyledIconButton>
        </ActionsContainer>
      </StyledToolbar>
    </StyledAppBar>
  );
};

export default Navbar;
