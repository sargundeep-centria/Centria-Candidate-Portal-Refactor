import React from 'react';
import { Box, Typography } from '@shared/mui';
import { styled } from '@mui/material/styles';
import { useNavigate } from 'react-router';
import { ROUTES } from '../../resources/routes-constants';
import { notFoundPageStyles } from './NotFoundPage.styles';

const Root = styled(Box)(() => notFoundPageStyles.root);
const Title = styled(Typography)(() => notFoundPageStyles.title);
const HomeLink = styled(Typography)(() => notFoundPageStyles.homeLink);

const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  const redirectToHomePage = () => {
    navigate(ROUTES.HOME);
  };

  return (
    <Root>
      <Title variant="h1">Oops 404!</Title>
      <HomeLink onClick={redirectToHomePage}>
        Homepage
      </HomeLink>
    </Root>
  );
};

export default NotFoundPage;
