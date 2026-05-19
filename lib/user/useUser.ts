"use client";

import { useState, useEffect } from "react";
import { getCurrentUser, logout as logoutUser, type User } from "./userStorage";

export function useUser() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
    setLoading(false);
    
    // Optional: Set up listener for storage changes
    const handleStorageChange = () => {
      const updatedUser = getCurrentUser();
      setUser(updatedUser);
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const logout = () => {
    logoutUser();
    setUser(null);
  };

  const refresh = () => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
  };

  return { user, loading, logout, refresh };
}
