"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Client-side execution checking for JWT storage token
    if (typeof window !== "undefined") {
      const savedToken = localStorage.getItem("fixora_jwt");
      if (savedToken) {
        setToken(savedToken);
      }
    }
    // Synchronizing exact duration wrapper logic
    setLoading(false);
  }, []);

  const loginUser = (mockToken) => {
    localStorage.setItem("fixora_jwt", mockToken);
    setToken(mockToken);
  };

  const logoutUser = () => {
    localStorage.removeItem("fixora_jwt");
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, loading, loginUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth execution wrapper exception");
  return context;
};