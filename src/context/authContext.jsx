// context/authContext.jsx
import React, { createContext, useState, useEffect, useContext } from "react";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe estar dentro de un AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Mantener sesión activa
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  // ✅ Login contra API
  const login = async (email, password) => {
    try {
      // busca en ambas APIs
      const [empleadosRes, aspirantesRes] = await Promise.all([
        fetch("https://localhost:7294/api/Empleados"),
        fetch("https://localhost:7294/api/Aspirantes"),
      ]);

      const empleados = await empleadosRes.json();
      const aspirantes = await aspirantesRes.json();

      // buscar coincidencia por email/contraseña
      const foundUser =
        empleados.find(
          (u) => u.email === email && u.password === password
        ) ||
        aspirantes.find(
          (u) => u.email === email && u.password === password
        );

      if (!foundUser) {
        throw new Error("Credenciales incorrectas");
      }

      // guardar usuario en localStorage
      localStorage.setItem("user", JSON.stringify(foundUser));
      setUser(foundUser);
      setIsAuthenticated(true);
      return foundUser;
    } catch (error) {
      console.error("Error al iniciar sesión:", error);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, user, loading, login, logout }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
};
