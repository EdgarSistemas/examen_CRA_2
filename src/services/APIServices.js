// CONEXIÓN A LA API

const API_URL = 'https://localhost:7294/api';

// Funcion Auxiliar para mejorar la lectura de las respuestas
const handleResponse = async (response) => {
    console.log('Response Status:', response.status, response.statusText);

    if (!response.ok) {
        // intentamos obtener el mensaje de error del cuerpo de la respuesta
        let errorMessage = `HTTP error! status: ${response.status}`;
        try {
            const errorData = await response.json();
            errorMessage = errorData.message || errorMessage;
        } catch (error) {
            console.error('Error parsing JSON:', error);
        }
        throw new Error(errorMessage);
    }
    if (response.status === 204) {
        return null; // No contiene cuerpo
    }
    return response.json();
};

export const empleadoService = {

    // GET: Obtener todos los empleados
        async getEmpleados() {
            try {
                const response = await fetch(`${API_URL}/empleados`, {
                    method: 'GET',
                    headers: {
                        'Accept': 'application/json',
                    },
                });
                const empleados = await handleResponse(response);
                // Validación: Asegurarse que la respuesta es un array
                return Array.isArray(empleados) ? empleados : [];
            } catch (error) {
                console.error('Error fetching empleados:', error);
                throw error;
            }
        },
    // GET: Obtener un empleado por ID
        async getEmpleadoById(id) {
            try {
                const response = await fetch(`${API_URL}/empleados/${id}`, {
                    method: 'GET',
                    headers: {
                        'Accept': 'application/json',
                    },
                });
                const empleado = await handleResponse(response);
                // Validación: Asegurarse que la respuesta es un objeto
                return empleado;
            } catch (error) {
                console.error('Error fetching empleado:', error);
                throw error;
            }
        },

    // POST: Crear un nuevo empleado
        async createEmpleado(empleadoData) {
            try {
                const response = await fetch(`${API_URL}/empleados`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                    },
                    body: JSON.stringify(empleadoData),
                });
                const nuevoEmpleado = await handleResponse(response);
                return nuevoEmpleado;
            } catch (error) {
                console.error('Error creando empleado:', error);
                throw error;
            }
        },

    // PUT: Actualizar un empleado existente
        async updateEmpleado(id, empleadoData) {
            try {
                const response = await fetch(`${API_URL}/empleados/${id}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(empleadoData),
                });
                const empleadoActualizado = await handleResponse(response);
                return empleadoActualizado;
            } catch (error) {
                console.error('Error actualizando empleado:', error);
                throw error;
            }
        },

    // DELETE: Eliminar un empleado
        async deleteEmpleado(id) {
            try {
                const response = await fetch(`${API_URL}/empleados/${id}`, {
                    method: 'DELETE',
                    headers: {
                        'Accept': 'application/json',
                    },
                });
                await handleResponse(response);
            } catch (error) {
                console.error('Error eliminando empleado:', error);
                throw error;
            }
        },
};

// ASPIRANTES SERVICES 

export const aspirantesService = {
    // GET: Obtener todos los aspirantes
    async getAspirantes() {
        try {
            const response = await fetch(`${API_URL}/aspirantes`, {
                method: 'GET',
                headers: {
                    'Accept': 'application/json',
                },
            });
            const aspirantes = await handleResponse(response);
            // Validación: Asegurarse que la respuesta es un array
            return Array.isArray(aspirantes) ? aspirantes : [];
        } catch (error) {
            console.error('Error fetching aspirantes:', error);
            throw error;
        }
    },

    // POST: Crear un nuevo aspirante
    async createAspirante(aspiranteData) {
        try {
            const response = await fetch(`${API_URL}/aspirantes`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify(aspiranteData),
            });
            const nuevoAspirante = await handleResponse(response);
            return nuevoAspirante;
        } catch (error) {
            console.error('Error creando aspirante:', error);
            throw error;
        }
    },
    // PUT: Actualizar un aspirante existente
    async updateAspirante(id, aspiranteData) {
        try {

            const response = await fetch(`${API_URL}/aspirantes/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify(aspiranteData),
            });
            const aspiranteActualizado = await handleResponse(response);
            return aspiranteActualizado;
        } catch (error) {
            console.error('Error actualizando aspirante:', error);
            throw error;
        }
    },
    // DELETE: Eliminar un aspirante
    async deleteAspirante(id) {
        try {
            const response = await fetch(`${API_URL}/aspirantes/${id}`, {
                method: 'DELETE',
                headers: {
                    'Accept': 'application/json',
                },
            });
            await handleResponse(response);
        } catch (error) {
            console.error('Error eliminando aspirante:', error);
            throw error;
        }
    },
};

// SERVICIO PARA EXÁMENES
/* 
{
    "id": 0,
    "aspiranteId": 0,
    "tipoExamen": "string",
    "fechaRealizacion": "2025-11-07T05:37:06.005Z",
    "resultado": "string"
  }
*/
 
export const examenesService = {
    // GET: Obtener todos los exámenes
    async getExamenes() {
        try {
            const response = await fetch(`${API_URL}/examen`, {
                method: 'GET',
                headers: {
                    'Accept': 'application/json',
                },
            });
            const examenes = await handleResponse(response);
            return Array.isArray(examenes) ? examenes : [];
        } catch (error) {
            console.error('Error fetching examenes:', error);
            throw error;
        }
    },

    // GET: Obtener exámenes por aspiranteId
    async getExamenesByAspiranteId(aspiranteId) {
        try {
            const response = await fetch(`${API_URL}/examen/${aspiranteId}`, {
                method: 'GET',
                headers: {
                    'Accept': 'application/json',
                },
            });
            const examenes = await handleResponse(response);
            return Array.isArray(examenes) ? examenes : [];
        } catch (error) {
            console.error('Error fetching examenes by aspiranteId:', error);
            throw error;
        }
    },

    // POST: Crear un nuevo examen por aspirante
    async createExamen(aspiranteId, examenData) {
        try {
            const response = await fetch(`${API_URL}/examen/${aspiranteId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify(examenData),
            });
            const nuevoExamen = await handleResponse(response);
            return nuevoExamen;
        } catch (error) {
            console.error('Error creando examen:', error);
            throw error;
        }
    },
    // EL cabecero debe incluir el aspiranteId para identificar a quién pertenece el examen 
    // Para obtener el aspiranteId, se puede extraer del login o del contexto de la aplicación
};

//  FUNCIÓN PARA VERIFICAR CONEXIÓN CON LA API
export const testAPIConnection = async () => {
  try {
    console.log(' Probando conexión con la API...');
    const response = await fetch(API_URL);
    
    if (response.ok) {
      console.log(' Conexión con API exitosa');
      return true;
    } else {
      console.log(' Conexión con API fallida:', response.status);
      return false;
    }
  } catch (error) {
    console.error(' Error de conexión con API:', error);
    return false;
  }
};