import React, { createContext, useContext, useMemo, useState } from 'react';

type Profile = { name: string; email: string; about: string; interests: string[] };
type AppContextValue = {
  profile: Profile;
  updateProfile: (next: Partial<Profile>) => void;
  savedIds: string[];
  toggleSaved: (id: string) => void;
  acceptedIds: string[];
  dismissedIds: string[];
  acceptNotification: (id: string) => void;
  dismissNotification: (id: string) => void;
};

const defaultProfile: Profile = {
  name: 'Ashfak Sayem',
  email: 'ashfak@example.com',
  about: 'Enjoy your favorite dishe and a lovely your friends and family and have a great time. Food from local food trucks will be available for purchase.',
  interests: ['Games Online', 'Concert', 'Music', 'Art', 'Movie', 'Others'],
};
const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: React.PropsWithChildren) {
  const [profile, setProfile] = useState(defaultProfile);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [acceptedIds, setAcceptedIds] = useState<string[]>([]);
  const [dismissedIds, setDismissedIds] = useState<string[]>([]);

  const value = useMemo<AppContextValue>(() => ({
    profile,
    updateProfile: (next) => setProfile((current) => ({ ...current, ...next })),
    savedIds,
    toggleSaved: (id) => setSavedIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]),
    acceptedIds,
    dismissedIds,
    acceptNotification: (id) => setAcceptedIds((current) => current.includes(id) ? current : [...current, id]),
    dismissNotification: (id) => setDismissedIds((current) => current.includes(id) ? current : [...current, id]),
  }), [profile, savedIds, acceptedIds, dismissedIds]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used inside AppProvider');
  return context;
}
