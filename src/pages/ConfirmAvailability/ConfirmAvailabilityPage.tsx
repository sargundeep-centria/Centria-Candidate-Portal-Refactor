import React, { useState } from 'react';
import { Box, Typography } from '@shared/mui';
import { useNavigation } from '../../context/NavigationContext';
import { ROUTES } from '../../resources/routes-constants';
import { styled } from '@mui/material/styles';
import {
  CheckCircleOutlined as CheckCircleIcon,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  Check as CheckmarkIcon,
} from '@shared/mui';
import Navbar from '@components/Navbar';
import WizardSidebar from '@components/WizardSidebar';

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const TIME_SLOTS = [
  { start: '8 AM', end: '9 AM' },
  { start: '9 AM', end: '10 AM' },
  { start: '10 AM', end: '11 AM' },
  { start: '11 AM', end: '12 PM' },
  { start: '1 PM', end: '2 PM' },
  { start: '2 PM', end: '3 PM' },
  { start: '3 PM', end: '4 PM' },
  { start: '4 PM', end: '5 PM' },
  { start: '5 PM', end: '6 PM' },
  { start: '6 PM', end: '7 PM' },
  { start: '7 PM', end: '8 PM' },
];

export interface ConfirmAvailabilityPageProps {
  onNext?: () => void;
  onBack?: () => void;
}

import { confirmAvailabilityPageStyles } from './ConfirmAvailabilityPage.styles';

const RootContainer = styled(Box)(() => confirmAvailabilityPageStyles.root);
const PageContainer = styled(Box)(() => confirmAvailabilityPageStyles.pageContainer);
const TopStepperContainer = styled(Box)(() => confirmAvailabilityPageStyles.topStepperContainer);
const TopStepper = styled(Box)(() => confirmAvailabilityPageStyles.topStepper);
const StepperContainer = styled(Box)(() => confirmAvailabilityPageStyles.stepperContainer);
const StepperItem = styled(Box)(() => confirmAvailabilityPageStyles.stepperItem);
const StyledCheckIcon = styled(CheckCircleIcon)(() => confirmAvailabilityPageStyles.checkIcon);
const StepNumber = styled(Box)(() => confirmAvailabilityPageStyles.stepNumber);
const StepNumberText = styled(Typography)(() => confirmAvailabilityPageStyles.stepNumberText);
const StepLabel = styled(Typography)(() => confirmAvailabilityPageStyles.stepLabel);
const StepDivider = styled(Box)(() => confirmAvailabilityPageStyles.stepDivider);
const MainContainer = styled(Box)(() => confirmAvailabilityPageStyles.mainContainer);
const ToggleButton = styled(Box)(() => confirmAvailabilityPageStyles.toggleButton);
const MainBoard = styled(Box)(() => confirmAvailabilityPageStyles.mainBoard);
const BoardContainer = styled(Box)(() => confirmAvailabilityPageStyles.boardContainer);
const TitleSection = styled(Box)(() => confirmAvailabilityPageStyles.titleSection);
const TitleContainer = styled(Box)(() => confirmAvailabilityPageStyles.titleContainer);
const PageTitle = styled(Typography)(() => confirmAvailabilityPageStyles.pageTitle);
const StatusChipLarge = styled(Box)(() => confirmAvailabilityPageStyles.statusChipLarge);
const StatusChipLargeText = styled(Typography)(() => confirmAvailabilityPageStyles.statusChipLargeText);
const ScrollContainer = styled(Box)(() => confirmAvailabilityPageStyles.scrollContainer);
const InstructionText = styled(Typography)(() => confirmAvailabilityPageStyles.instructionText);
const BoldText = styled('span')(() => confirmAvailabilityPageStyles.boldText);
const ScheduleGrid = styled(Box)(() => confirmAvailabilityPageStyles.scheduleGrid);
const DayHeader = styled(Box)(() => confirmAvailabilityPageStyles.dayHeader);
const DayHeaderLabel = styled(Box)(() => confirmAvailabilityPageStyles.dayHeaderLabel);
const DayColumn = styled(Box)(() => confirmAvailabilityPageStyles.dayColumn);
const TimeRow = styled(Box)(() => confirmAvailabilityPageStyles.timeRow);
const TimeCell = styled(Box)(() => confirmAvailabilityPageStyles.timeCell);
const TimeLabel = styled(Typography)(() => confirmAvailabilityPageStyles.timeLabel);
const SlotCell = styled(Box)<{ selected: boolean }>(({ selected }) => ({
  ...confirmAvailabilityPageStyles.slotCell,
  ...(selected ? confirmAvailabilityPageStyles.slotCellSelected : {}),
}));
const BottomNav = styled(Box)(() => confirmAvailabilityPageStyles.bottomNav);
const BackButton = styled(Box)(() => confirmAvailabilityPageStyles.backButton);
const NextButton = styled(Box)(() => confirmAvailabilityPageStyles.nextButton);
const ChevronIconStyled = styled(ChevronLeftIcon)(() => confirmAvailabilityPageStyles.chevronIcon);
const ChevronRightIconStyled = styled(ChevronRightIcon)(() => confirmAvailabilityPageStyles.chevronIcon);
const ChevronRightLargeIcon = styled(ChevronRightIcon)(() => confirmAvailabilityPageStyles.chevronRightLargeIcon);

const ConfirmAvailabilityPage: React.FC<ConfirmAvailabilityPageProps> = ({ onNext }) => {
  const { navigateTo } = useNavigation();
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  
  // Initialize all slots as checked/available (true = available/checked, false = unavailable/unchecked)
  const [availability, setAvailability] = useState<boolean[][]>(() => {
    return Array(TIME_SLOTS.length).fill(null).map(() => Array(DAYS_OF_WEEK.length).fill(true));
  });

  const toggleSlot = (timeIndex: number, dayIndex: number) => {
    setAvailability(prev => {
      const newAvailability = prev.map(row => [...row]);
      newAvailability[timeIndex][dayIndex] = !newAvailability[timeIndex][dayIndex];
      return newAvailability;
    });
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleBack = () => {
    navigateTo(ROUTES.EMPLOYMENT_PREFERENCES);
  };

  const handleNext = () => {
    // TODO: Add API call to save availability when candidateService is implemented
    if (onNext) {
      onNext();
    } else {
      navigateTo(ROUTES.CERTIFICATIONS_DOCUMENTATION);
    }
  };

  const handleStepClick = (stepIndex: number) => {
    console.log('Navigate to step:', stepIndex);
  };

  return (
    <RootContainer>
      <Navbar />
      
      <PageContainer>
        <TopStepperContainer>
          <TopStepper>
            <StepperContainer>
              <StepperItem onClick={() => handleStepClick(0)}>
                <StyledCheckIcon />
                <StepLabel>Your Profile</StepLabel>
                <StepDivider />
              </StepperItem>
              
              <StepperItem onClick={() => handleStepClick(1)}>
                <StyledCheckIcon />
                <StepLabel>Employment Preferences</StepLabel>
                <StepDivider />
              </StepperItem>
              
              <StepperItem onClick={() => handleStepClick(2)}>
                <StyledCheckIcon />
                <StepLabel>Confirm Availability</StepLabel>
                <StepDivider />
              </StepperItem>
              
              <StepperItem onClick={() => handleStepClick(3)}>
                <StepNumber>
                  <StepNumberText>4</StepNumberText>
                </StepNumber>
                <StepLabel>Certifications and Documentation</StepLabel>
              </StepperItem>
            </StepperContainer>
          </TopStepper>
        </TopStepperContainer>

        <MainContainer>
          {!isSidebarOpen && (
            <ToggleButton onClick={toggleSidebar}>
              <ChevronRightLargeIcon />
            </ToggleButton>
          )}

          <WizardSidebar isOpen={isSidebarOpen} onToggle={toggleSidebar} currentStep={2} />

          <MainBoard>
            <BoardContainer>
              <TitleSection>
                <TitleContainer>
                  <PageTitle>Confirm Availability</PageTitle>
                  <StatusChipLarge>
                    <StatusChipLargeText>In Progress</StatusChipLargeText>
                  </StatusChipLarge>
                </TitleContainer>
              </TitleSection>

              <ScrollContainer>
                <InstructionText>
                  Our schedules center around our clients and families. Please uncheck the dates/times in which you are <BoldText>unavailable to work.</BoldText>
                </InstructionText>

                <ScheduleGrid>
                  {/* Day headers */}
                  <DayHeader>
                    <DayHeaderLabel />
                    {DAYS_OF_WEEK.map((day, index) => (
                      <DayColumn key={index}>{day}</DayColumn>
                    ))}
                  </DayHeader>

                  {/* Time slots */}
                  {TIME_SLOTS.map((timeSlot, timeIndex) => (
                    <TimeRow key={timeIndex}>
                      <TimeCell>
                        <TimeLabel>
                          {timeSlot.start}
                          <br />
                          {timeSlot.end}
                        </TimeLabel>
                      </TimeCell>
                      {DAYS_OF_WEEK.map((_, dayIndex) => (
                        <SlotCell
                          key={`${timeIndex}-${dayIndex}`}
                          selected={availability[timeIndex][dayIndex]}
                          onClick={() => toggleSlot(timeIndex, dayIndex)}
                        >
                          {availability[timeIndex][dayIndex] && (
                            <CheckmarkIcon sx={confirmAvailabilityPageStyles.checkIconSize} />
                          )}
                        </SlotCell>
                      ))}
                    </TimeRow>
                  ))}
                </ScheduleGrid>
              </ScrollContainer>
            </BoardContainer>

            <BottomNav>
              <BackButton onClick={handleBack}>
                <ChevronIconStyled />
                Back
              </BackButton>
              <NextButton onClick={handleNext}>
                Save & Proceed
                <ChevronRightIconStyled />
              </NextButton>
            </BottomNav>
          </MainBoard>
        </MainContainer>
      </PageContainer>
    </RootContainer>
  );
};

export default ConfirmAvailabilityPage;
