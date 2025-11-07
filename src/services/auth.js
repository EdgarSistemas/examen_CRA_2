// Servicio de autenticación
import { aspirantesService, empleadoService } from './APIServices';

const DEFAULT_API = process.env.REACT_APP_API_URL || 'https://localhost:7294/api';
const PRACTICE_MODE = process.env.REACT_APP_AUTH_PRACTICE === 'true';

const getBaseUrl = () => DEFAULT_API.replace(/\/$/, '');

const handleResponse = async (response) => {
  if (!response.ok) {
    let err = `HTTP error! status: ${response.status}`;
    try {
      const json = await response.json();
      err = json.message || JSON.stringify(json) || err;
    } catch (e) {
      // ignore JSON parse errors
    }
    throw new Error(err);
  }
  if (response.status === 204) return null;
  return response.json();
};


export const authService = {
  
  async login(email, password) {
    
    if (PRACTICE_MODE) {
      console.info('authService.login: PRACTICE_MODE enabled, skipping auth endpoint and using local lookup');
    } else {
     
      try {
        const res = await fetch(`${getBaseUrl()}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({ email, password }),
          
        });
       
        return await handleResponse(res);
      } catch (error) {
       
        console.warn('authService.login: auth endpoint failed, falling back to local lookup. Error:', error.message || error);
      }
    }
    try {
        const aspirantes = await aspirantesService.getAspirantes();
        const empleados = await empleadoService.getEmpleados();
        const all = [...(aspirantes || []), ...(empleados || [])];
        const found = all.find((u) => u.email?.toLowerCase() === String(email).toLowerCase() && u.password === password);
        if (found) {
          
          return { user: found };
        }
        throw new Error('Credenciales incorrectas');
      } catch (err) {
        console.error('authService.login fallback error:', err);
        throw err;
      }
  },
 
  async logout() {
    
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
};

export default authService;
