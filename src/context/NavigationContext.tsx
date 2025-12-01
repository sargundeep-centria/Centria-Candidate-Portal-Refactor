import React, { createContext, useContext, useState, ReactNode } from 'react';
import { ROUTES, RouteType } from '../resources/routes-constants';

export type PageType = RouteType;

interface NavigationContextType {
  currentPage: PageType;
  navigateTo: (page: PageType) => void;
  applicationId: string | null;
  setApplicationId: (id: string) => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export const NavigationProvider: React.FC<{ children: ReactNode; applicationId?: string }> = ({ 
  children, 
  applicationId: initialApplicationId 
}) => {
  const [currentPage, setCurrentPage] = useState<PageType>(ROUTES.LOGIN);
  const [applicationId, setApplicationId] = useState<string | null>(initialApplicationId || null);

  const navigateTo = (page: PageType) => {
    setCurrentPage(page);
  };

  return (
    <NavigationContext.Provider value={{ currentPage, navigateTo, applicationId, setApplicationId }}>
      {children}
    </NavigationContext.Provider>
  );
};

export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within NavigationProvider');
  }
  return context;
};
