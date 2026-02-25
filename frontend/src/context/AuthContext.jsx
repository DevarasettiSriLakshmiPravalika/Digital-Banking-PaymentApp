import { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const navigate = useNavigate();

  useEffect(() => {
    if (token) {
      const role = localStorage.getItem('role');
      const name = localStorage.getItem('name');
      const paymentId = localStorage.getItem('paymentId');
      setUser({ role, name, paymentId });
    }
  }, [token]);

  const login = (authData) => {
    localStorage.setItem('token', authData.token);
    localStorage.setItem('role', authData.role);
    localStorage.setItem('name', authData.name);
    if (authData.paymentId) {
      localStorage.setItem('paymentId', authData.paymentId);
    }
    setToken(authData.token);
    setUser({ role: authData.role, name: authData.name, paymentId: authData.paymentId });
    
    if (authData.role === 'ADMIN') {
      navigate('/admin');
    } else {
      navigate('/dashboard');
    }
  };

  const logout = () => {
    localStorage.clear();
    setToken(null);
    setUser(null);
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
