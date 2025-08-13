import type { ReactNode } from 'react';
import { useState } from 'react';
import AuthContext from './AuthContext';

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<{ id: string; name: string } | null>(null);

  const login = (name: string) => {
    setUser({ id: Date.now().toString(), name });
  };

  const logout = () => {
    setUser(null);
  };

  return (
   <AuthContext.Provider  value={{user,login,logout}}>
       {children}
   </AuthContext.Provider>
  );
};