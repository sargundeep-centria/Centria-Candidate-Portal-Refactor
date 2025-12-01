import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { Box, Typography } from '@shared/mui';
import { styled } from '@mui/material/styles';
import { dateDisplayStyles } from './DateDisplay.styles';

const Container = styled(Box)(() => dateDisplayStyles.container);
const DateText = styled(Typography)(() => dateDisplayStyles.text);

const DateDisplay: React.FC = () => {
  const [date, setDate] = useState('');

  /**
   * On component render sets the date state to current date and time
   */
  useEffect(() => {
    const interval = setInterval(() => {
      setDate(moment().toDate().toString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Container>
      <DateText>{date}</DateText>
    </Container>
  );
};

export default DateDisplay;
