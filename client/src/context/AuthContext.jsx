import { createContext, useContext, useEffect, useState } from "react";
import {
  getCurrentUser,
  login as loginUser,
  register as registerUser,
  logout as logoutUser,
} from "../services/authService";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkAuth = async () => {
    try {
      const response = await getCurrentUser();

      setUser(response.data);
    } catch (error) {
      console.error(error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (credentials) => {
    try {
      const response = await loginUser(credentials);

      setUser(response.data);

      return response;
    } catch (error) {
      console.error(error);
    }
  };

  const register = async (userData) => {
    try {
      const response = await registerUser(userData);

      return response;
    } catch (error) {
      console.error(error);
    }
  };

  const logout = async () => {
    try {
      await logoutUser();

      setUser(null);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        checkAuth,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
