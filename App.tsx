import React, { useState } from 'react';
import { MemberView } from './components/MemberView';
import { AdminView } from './components/AdminView';
import { AuthView } from './components/AuthView';
import { User } from './types';

const App: React.FC = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const handleLogin = (user: User | null, admin: boolean) => {
    setCurrentUser(user);
    setIsAdmin(admin);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsAdmin(false);
  };

  // 1. Admin View
  if (isAdmin) {
    return <AdminView onLogout={handleLogout} />;
  }

  // 2. Member View
  if (currentUser) {
    return <MemberView currentUser={currentUser} onLogout={handleLogout} />;
  }

  // 3. Auth View (Default)
  return (
    <div className="min-h-screen bg-gradient-to-br from-coffee-900 to-gray-900 flex items-center justify-center p-4">
      <AuthView onLogin={handleLogin} />
    </div>
  );
};

export default App;
