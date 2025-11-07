import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from '../pages/Login';
import Home from '../pages/Home';
import Aspirantes from '../pages/Aspirantes';
import Empleados from '../pages/Empleados';
import Perfil from '../pages/Perfil';
import Registro from '../pages/Registro';
import NotFound from '../pages/NotFound';
import PrivateRoute from '../components/PrivateRoute';
import { AuthProvider } from '../context/authContext';

function AppRoutes() {
  return (
    <AuthProvider>
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        
        {/* Rutas protegidas */}
        <Route path="/home" element={<PrivateRoute><Home /></PrivateRoute>} />
        <Route path="/aspirantes" element={<PrivateRoute><Aspirantes /></PrivateRoute>} />
        <Route path="/empleados" element={<PrivateRoute><Empleados /></PrivateRoute>} />
        <Route path="/perfil" element={<PrivateRoute><Perfil /></PrivateRoute>} />
        <Route path="/registro" element={<PrivateRoute><Registro /></PrivateRoute>} />
        
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
    </AuthProvider>
  );
}

export default AppRoutes;
