import React from 'react';
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem('user')); // o 'token' según tu caso
  return user ? children : <Navigate to="/" />;
};

export default PrivateRoute;
