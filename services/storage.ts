import { User, StampEvent } from '../types';

const STORAGE_KEY = 'stamplink_user_data';

// Initial Mock Data
const INITIAL_USER: User = {
  id: 'user-001',
  name: 'Alex Johnson',
  stamps: 2,
  maxStamps: 10,
  history: [
    { id: 'evt_1', timestamp: Date.now() - 86400000, type: 'add', amount: 1 },
    { id: 'evt_2', timestamp: Date.now() - 43200000, type: 'add', amount: 1 },
  ]
};

export const getStoredUser = (): User => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_USER));
    return INITIAL_USER;
  }
  return JSON.parse(data);
};

export const addStamp = (userId: string): User | null => {
  const currentUser = getStoredUser();
  if (currentUser.id !== userId) return null; // Simple validation

  if (currentUser.stamps >= currentUser.maxStamps) {
    return currentUser; // Already full
  }

  const updatedUser: User = {
    ...currentUser,
    stamps: currentUser.stamps + 1,
    history: [
      { id: `evt_${Date.now()}`, timestamp: Date.now(), type: 'add', amount: 1 },
      ...currentUser.history
    ]
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUser));
  // Dispatch event for same-window updates if using separate components
  window.dispatchEvent(new Event('storage'));
  return updatedUser;
};

export const redeemReward = (userId: string): User | null => {
  const currentUser = getStoredUser();
  if (currentUser.id !== userId) return null;

  if (currentUser.stamps < currentUser.maxStamps) return currentUser;

  const updatedUser: User = {
    ...currentUser,
    stamps: 0,
    history: [
      { id: `evt_${Date.now()}`, timestamp: Date.now(), type: 'redeem', amount: currentUser.maxStamps },
      ...currentUser.history
    ]
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUser));
  window.dispatchEvent(new Event('storage'));
  return updatedUser;
};
