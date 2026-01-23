import { User, StampEvent } from '../types';

const STORAGE_KEY = 'stamplink_users_v2';

// Initial Mock Data with a Demo User
const INITIAL_USERS: User[] = [
  {
    id: 'user-001',
    username: 'alex',
    password: 'password', // Demo password
    name: 'Alex Johnson',
    email: 'alex@example.com',
    phone: '555-0101',
    stamps: 2,
    maxStamps: 10,
    history: [
      { id: 'evt_1', timestamp: Date.now() - 86400000, type: 'add', amount: 1 },
      { id: 'evt_2', timestamp: Date.now() - 43200000, type: 'add', amount: 1 },
    ]
  }
];

// Helper to get all users
const getAllUsers = (): User[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_USERS));
    return INITIAL_USERS;
  }
  return JSON.parse(data);
};

// Helper to save all users
const saveAllUsers = (users: User[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  window.dispatchEvent(new Event('storage'));
};

export const loginUser = (username: string, password: string): { user: User | null; isAdmin: boolean } => {
  // 1. Check Admin Hardcoded Credentials
  if (username === 'admin' && password === 'admin123') {
    return { user: null, isAdmin: true };
  }

  // 2. Check Member Database
  const users = getAllUsers();
  const found = users.find(u => u.username.toLowerCase() === username.toLowerCase() && u.password === password);
  
  if (found) {
    return { user: found, isAdmin: false };
  }

  return { user: null, isAdmin: false };
};

export const registerUser = (details: { username: string; email: string; phone: string; password: string }): User | null => {
  const users = getAllUsers();
  
  // Simple duplicate check
  if (users.some(u => u.username.toLowerCase() === details.username.toLowerCase())) {
    return null; // User exists
  }

  const newUser: User = {
    id: `user-${Date.now()}`,
    username: details.username,
    password: details.password,
    name: details.username, // Default name to username
    email: details.email,
    phone: details.phone,
    stamps: 0,
    maxStamps: 10,
    history: []
  };

  users.push(newUser);
  saveAllUsers(users);
  return newUser;
};

export const getUserById = (userId: string): User | null => {
  const users = getAllUsers();
  return users.find(u => u.id === userId) || null;
};

export const addStamp = (userId: string): User | null => {
  const users = getAllUsers();
  const userIndex = users.findIndex(u => u.id === userId);

  if (userIndex === -1) return null;

  const currentUser = users[userIndex];
  if (currentUser.stamps >= currentUser.maxStamps) {
    return currentUser; 
  }

  const updatedUser: User = {
    ...currentUser,
    stamps: currentUser.stamps + 1,
    history: [
      { id: `evt_${Date.now()}`, timestamp: Date.now(), type: 'add', amount: 1 },
      ...currentUser.history
    ]
  };

  users[userIndex] = updatedUser;
  saveAllUsers(users);
  return updatedUser;
};

export const redeemReward = (userId: string): User | null => {
  const users = getAllUsers();
  const userIndex = users.findIndex(u => u.id === userId);
  
  if (userIndex === -1) return null;

  const currentUser = users[userIndex];
  if (currentUser.stamps < currentUser.maxStamps) return currentUser;

  const updatedUser: User = {
    ...currentUser,
    stamps: 0,
    history: [
      { id: `evt_${Date.now()}`, timestamp: Date.now(), type: 'redeem', amount: currentUser.maxStamps },
      ...currentUser.history
    ]
  };

  users[userIndex] = updatedUser;
  saveAllUsers(users);
  return updatedUser;
};
