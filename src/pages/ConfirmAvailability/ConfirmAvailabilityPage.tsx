import React, { useState, useEffect } from 'react';
import { Box, Typography } from '@shared/mui';
import { useNavigation } from '../../context/NavigationContext';
import { ROUTES } from '../../resources/routes-constants';
import { styled } from '@mui/material/styles';
import {
  ChevronRight as ChevronRightIcon,
  Check as CheckmarkIcon,
} from '@shared/mui';
import { Navbar, WizardSidebar, WizardNavigation, WizardProgressStepper } from '@components/index';
import { useSectionCompletion } from '@hooks/index';
import { useAppDispatch, useAppSelector, toggleSidebar, setCurrentStep } from '@store/index';
import { updateAvailability } from '../../store/slices/candidateSlice';
import { WizardSectionId } from '../../types/wizardSections';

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
const MainContainer = styled(Box)(() => confirmAvailabilityPageStyles.mainContainer);
const SidebarGridItem = styled(Box)<{ isOpen: boolean }>(({ isOpen }) => ({
  ...confirmAvailabilityPageStyles.sidebarGridItem,
  ...(isOpen ? {} : confirmAvailabilityPageStyles.sidebarGridItemClosed),
}));
const ContentGridItem = styled(Box)(() => confirmAvailabilityPageStyles.contentGridItem);
const ToggleButton = styled(Box)<{ isOpen: boolean }>(({ isOpen }) => ({
  ...confirmAvailabilityPageStyles.toggleButton,
  ...(isOpen ? confirmAvailabilityPageStyles.toggleButtonOpen : {}),
}));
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
const ChevronRightLargeIcon = styled(ChevronRightIcon)(() => confirmAvailabilityPageStyles.chevronRightLargeIcon);

const ConfirmAvailabilityPage: React.FC<ConfirmAvailabilityPageProps> = ({ onNext }) => {
  const { navigateTo } = useNavigation();
  const dispatch = useAppDispatch();
  const isSidebarOpen = useAppSelector((state) => state.ui.sidebar.isOpen);
  const { markComplete } = useSectionCompletion();
  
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

  const handleToggleSidebar = () => {
    dispatch(toggleSidebar());
  };

  const handleBack = () => {
    navigateTo(ROUTES.EMPLOYMENT_PREFERENCES);
  };

  const handleNext = () => {
    // Save availability to store
    const preferredDays = availability.flatMap((timeRow, timeIndex) => 
      timeRow.map((isAvailable, dayIndex) => 
        isAvailable ? {
          preferredDay: DAYS_OF_WEEK[dayIndex],
          preferredFrom: TIME_SLOTS[timeIndex].start,
          preferredTo: TIME_SLOTS[timeIndex].end,
        } : null
      ).filter(day => day !== null)
    ).filter(day => day !== null);

    dispatch(updateAvailability({
      duration: 'Week',
      totalTimeInHours: '0',
      preferredDays: preferredDays as any,
    }));
    
    markComplete(WizardSectionId.CONFIRM_AVAILABILITY);
    
    // TODO: Add API call to save availability when candidateService is implemented
    if (onNext) {
      onNext();
    }
    navigateTo(ROUTES.CERTIFICATIONS_DOCUMENTATION);
  };

  useEffect(() => {
    dispatch(setCurrentStep(3));
  }, [dispatch]);

  return (
    <RootContainer>
      <Navbar />
      
      <PageContainer>
        <WizardProgressStepper />

        <MainContainer>
          {!isSidebarOpen && (
            <ToggleButton isOpen={isSidebarOpen} onClick={handleToggleSidebar}>
              <ChevronRightLargeIcon />
            </ToggleButton>
          )}

          <SidebarGridItem isOpen={isSidebarOpen}>
            <WizardSidebar isOpen={isSidebarOpen} onToggle={handleToggleSidebar} />
          </SidebarGridItem>

          <ContentGridItem>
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

              <WizardNavigation
                onBack={handleBack}
                onNext={handleNext}
              />
            </MainBoard>
          </ContentGridItem>
        </MainContainer>
      </PageContainer>
    </RootContainer>
  );
};

export default ConfirmAvailabilityPage;
