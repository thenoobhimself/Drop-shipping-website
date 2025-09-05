import React, { createContext, useContext, useState, ReactNode } from 'react';

interface ReservationData {
  firstName: string;
  lastName: string;
  email: string;
}

interface ReservationContextType {
  reservation: ReservationData | null;
  setReservation: (data: ReservationData) => void;
}

const ReservationContext = createContext<ReservationContextType | undefined>(undefined);

export const useReservation = () => {
  const context = useContext(ReservationContext);
  if (!context) {
    throw new Error('useReservation must be used within a ReservationProvider');
  }
  return context;
};

interface ReservationProviderProps {
  children: ReactNode;
}

export const ReservationProvider: React.FC<ReservationProviderProps> = ({ children }) => {
  const [reservation, setReservation] = useState<ReservationData | null>(null);

  return (
    <ReservationContext.Provider value={{ reservation, setReservation }}>
      {children}
    </ReservationContext.Provider>
  );
};