export interface PersonalDetailsPageProps {
  onNext?: (data: PersonalDetailsData) => void;
  onBack?: () => void;
}

export interface PersonalDetailsData {
  firstName: string;
  lastName: string;
  email: string;
  mobilePhone: string;
  address: string;
}
