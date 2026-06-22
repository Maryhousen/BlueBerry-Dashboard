import { createContext, useContext, useState, useEffect } from "react";
import axiosInstance from "../shared/services/AxiosIntance";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) setUser({ token });
    setLoading(false);
  }, []);

  const login = async (identifier, password) => {
    const res   = await axiosInstance.post("/auth/login", { identifier, password });
    const token = res.data?.Data?.token;
    const user  = res.data?.Data?.user;

    if (!token) throw new Error("لم يتم استلام التوكن");

    localStorage.setItem("token", token);
    setUser({ token, ...user });
    return res.data;
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);