import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("adip_user")) || null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    localStorage.setItem("adip_user", JSON.stringify(user));
  }, [user]);

  function loginAsStudent(data) {
    setUser({ role: "student", ...data });
  }
  function loginAsCoach(data) {
    setUser({ role: "coach", ...data });
  }
  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loginAsStudent, loginAsCoach, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
