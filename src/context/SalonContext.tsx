import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  BookingRecord,
  BookingStatus,
  initialSampleBookings,
  ownerDemoCredentials,
  SalonService,
  services as allServices,
} from '../data/salonData';

interface SalonContextValue {
  selectedServiceIds: string[];
  selectedServices: SalonService[];
  toggleService: (serviceId: string) => void;
  addService: (serviceId: string) => void;
  removeService: (serviceId: string) => void;
  clearSelectedServices: () => void;
  bookings: BookingRecord[];
  addBooking: (booking: Omit<BookingRecord, 'id' | 'createdAt' | 'status'>) => BookingRecord;
  updateBookingStatus: (bookingId: string, status: BookingStatus) => void;
  isOwnerLoggedIn: boolean;
  loginOwner: (email: string, passcode: string) => boolean;
  logoutOwner: () => void;
}

const SalonContext = createContext<SalonContextValue | undefined>(undefined);

const CART_STORAGE_KEY = 'yamala_selected_services_v1';
const BOOKINGS_STORAGE_KEY = 'yamala_demo_bookings_v1';
const OWNER_AUTH_KEY = 'yamala_owner_demo_auth_v1';

export const SalonProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [bookings, setBookings] = useState<BookingRecord[]>(() => {
    try {
      const saved = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as BookingRecord[]) : initialSampleBookings;
    } catch {
      return initialSampleBookings;
    }
  });

  const [isOwnerLoggedIn, setIsOwnerLoggedIn] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(OWNER_AUTH_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(selectedServiceIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [selectedServiceIds]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings]);

  const selectedServices = allServices.filter((s) => selectedServiceIds.includes(s.id));

  const toggleService = (serviceId: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId) ? prev.filter((id) => id !== serviceId) : [...prev, serviceId],
    );
  };

  const addService = (serviceId: string) => {
    setSelectedServiceIds((prev) => (prev.includes(serviceId) ? prev : [...prev, serviceId]));
  };

  const removeService = (serviceId: string) => {
    setSelectedServiceIds((prev) => prev.filter((id) => id !== serviceId));
  };

  const clearSelectedServices = () => {
    setSelectedServiceIds([]);
  };

  const addBooking = (
    input: Omit<BookingRecord, 'id' | 'createdAt' | 'status'>,
  ): BookingRecord => {
    const newRecord: BookingRecord = {
      ...input,
      id: `YML-${Math.floor(1050 + Math.random() * 8900)}`,
      status: 'Pending',
      createdAt: new Date().toISOString(),
      isSampleData: false,
    };
    setBookings((prev) => [newRecord, ...prev]);
    return newRecord;
  };

  const updateBookingStatus = (bookingId: string, status: BookingStatus) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status } : b)),
    );
  };

  const loginOwner = (email: string, passcode: string): boolean => {
    const valid =
      email.trim().toLowerCase() === ownerDemoCredentials.email.toLowerCase() &&
      passcode.trim() === ownerDemoCredentials.passcode;
    if (valid) {
      setIsOwnerLoggedIn(true);
      try {
        sessionStorage.setItem(OWNER_AUTH_KEY, 'true');
      } catch {
        // Ignore storage errors
      }
    }
    return valid;
  };

  const logoutOwner = () => {
    setIsOwnerLoggedIn(false);
    try {
      sessionStorage.removeItem(OWNER_AUTH_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <SalonContext.Provider
      value={{
        selectedServiceIds,
        selectedServices,
        toggleService,
        addService,
        removeService,
        clearSelectedServices,
        bookings,
        addBooking,
        updateBookingStatus,
        isOwnerLoggedIn,
        loginOwner,
        logoutOwner,
      }}
    >
      {children}
    </SalonContext.Provider>
  );
};

export function useSalon(): SalonContextValue {
  const ctx = useContext(SalonContext);
  if (!ctx) {
    throw new Error('useSalon must be used inside SalonProvider');
  }
  return ctx;
}
