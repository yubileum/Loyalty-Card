import React, { useState } from 'react';
import { Coffee, UserPlus, LogIn, ArrowRight, Lock, Mail, Phone, User as UserIcon } from 'lucide-react';
import { loginUser, registerUser } from '../services/storage';
import { User } from '../types';

interface AuthViewProps {
  onLogin: (user: User | null, isAdmin: boolean) => void;
}

// Moved outside to prevent re-rendering/focus loss on every keystroke
const InputField = ({ 
  label, 
  type, 
  value, 
  onChange, 
  placeholder, 
  icon: Icon 
}: { 
  label: string, 
  type: string, 
  value: string, 
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, 
  placeholder: string,
  icon: React.ElementType
}) => (
  <div className="space-y-1.5">
    <label className="block text-sm font-bold text-gray-900 tracking-tight">{label}</label>
    <div className="relative">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
        <Icon size={18} />
      </div>
      <input
        type={type}
        value={value}
        onChange={onChange}
        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 bg-gray-50 text-gray-900 placeholder:text-gray-400 focus:bg-white focus:border-brand-600 focus:ring-2 focus:ring-brand-100 outline-none transition-all font-medium"
        placeholder={placeholder}
      />
    </div>
  </div>
);

export const AuthView: React.FC<AuthViewProps> = ({ onLogin }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState('');
  
  // Form State
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isRegistering) {
      if (!username || !password || !email || !phone) {
        setError('All fields are required');
        return;
      }
      const newUser = registerUser({ username, password, email, phone });
      if (newUser) {
        onLogin(newUser, false);
      } else {
        setError('Username already taken');
      }
    } else {
      if (!username || !password) {
        setError('Please enter username and password');
        return;
      }
      const { user, isAdmin } = loginUser(username, password);
      if (user || isAdmin) {
        onLogin(user, isAdmin);
      } else {
        setError('Invalid credentials');
      }
    }
  };

  return (
    <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300 ring-1 ring-black/5">
      
      {/* Header - Dark Theme for Contrast */}
      <div className="bg-coffee-900 p-8 text-center relative overflow-hidden">
        {/* Decorative circle */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        
        <div className="relative z-10">
          <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl ring-1 ring-white/20">
            <Coffee size={40} className="text-white drop-shadow-md" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">StampLink</h1>
          <p className="text-coffee-100 font-medium opacity-90">
            {isRegistering ? 'Start your journey' : 'Welcome back, coffee lover'}
          </p>
        </div>
      </div>

      <div className="p-8 bg-white">
        <form onSubmit={handleSubmit} className="space-y-5">
          
          {error && (
            <div className="p-4 bg-red-50 text-red-700 text-sm font-semibold rounded-xl border border-red-100 flex items-center justify-center gap-2">
               <span>•</span> {error}
            </div>
          )}

          <InputField 
            label="Username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter your username"
            icon={UserIcon}
          />

          {isRegistering && (
            <>
              <InputField 
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                icon={Mail}
              />
              <InputField 
                label="Phone Number"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(555) 000-0000"
                icon={Phone}
              />
            </>
          )}

          <InputField 
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            icon={Lock}
          />

          <button
            type="submit"
            className="w-full bg-coffee-900 hover:bg-black text-white font-bold text-lg py-4 px-6 rounded-xl shadow-lg shadow-coffee-900/20 flex items-center justify-center gap-2 transition-all active:scale-95 mt-8 border border-transparent hover:border-coffee-700"
          >
            {isRegistering ? (
              <>
                <span>Create Account</span>
                <UserPlus size={22} />
              </>
            ) : (
              <>
                <span>Sign In</span>
                <LogIn size={22} />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
          <button
            onClick={() => {
              setIsRegistering(!isRegistering);
              setError('');
              setUsername('');
              setPassword('');
              setEmail('');
              setPhone('');
            }}
            className="text-sm font-bold text-brand-600 hover:text-brand-800 flex items-center justify-center gap-1 mx-auto py-2 px-4 rounded-lg hover:bg-brand-50 transition-colors"
          >
            {isRegistering ? 'Already have an account? Sign In' : 'No account? Create one now'}
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};