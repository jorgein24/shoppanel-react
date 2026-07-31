import { createContext, useContext, useEffect, useState } from 'react';
import { loginService } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    const storedUser = localStorage.getItem('shop_user');
    const storedToken = localStorage.getItem('shop_token');

    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      setToken(storedToken);
    }
    setLoading(false);
  }, []);

  
  const login = async (username, password) => {
    const data = await loginService(username, password);
    
    
    setUser(data);
    setToken(data.token);


    localStorage.setItem('shop_user', JSON.stringify(data));
    localStorage.setItem('shop_token', data.token);

    return data;
  };

 
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('shop_user');
    localStorage.removeItem('shop_token');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};


export const useAuth = () => useContext(AuthContext);