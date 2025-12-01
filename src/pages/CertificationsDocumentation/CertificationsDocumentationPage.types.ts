export interface CertificationsDocumentationData {
  hasRbtCertification: string;
  rbtCertificationNumber: string;
  hasFortyHourTraining: string;
  uploadedDocuments: File[];
}

export interface CertificationsDocumentationPageProps {
  onNext?: (data: CertificationsDocumentationData) => void;
  onBack?: () => void;
}
