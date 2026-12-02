import { createContext, useContext } from 'react';

const ProfileContext = createContext(null);

export function ProfileProvider({ value, children }) {
  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

export function useProfile() {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile harus digunakan di dalam ProfileProvider.');
  }
  return context;
}
