import React from 'react';
import { Box, Typography } from '@shared/mui';
import { styled } from '@mui/material/styles';
import DateDisplay from '@components/DateDisplay';
import { homePageStyles } from './HomePage.styles';

const Root = styled(Box)(() => homePageStyles.root);
const Title = styled(Typography)(() => homePageStyles.title);
const Content = styled(Box)(() => homePageStyles.content);

const HomePage: React.FC = () => {
  return (
    <Root>
      <Title variant="h1">Welcome to Candidate Portal!</Title>
      <Content>
        <DateDisplay />
      </Content>
    </Root>
  );
};

export default HomePage;
