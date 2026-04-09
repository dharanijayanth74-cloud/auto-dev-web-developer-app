import { createContext, useContext, useState, useEffect } from 'react';
import { getSession, loginUser, createUser, logout as dbLogout } from '../utils/db';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const session = getSession();
    if (session) setUser(session);
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const result = loginUser(email, password);
    if (result.success) setUser(result.user);
    return result;
  };

  const signup = (username, email, password) => {
    const result = createUser(username, email, password);
    if (result.success) {
      const loginResult = loginUser(email, password);
      if (loginResult.success) setUser(loginResult.user);
      return loginResult;
    }
    return result;
  };

  const logout = () => {
    dbLogout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
