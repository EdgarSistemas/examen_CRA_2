import { empleadoService } from "../services/APIServices";
import { EMPLEADO_ACTIONS } from "../reducers/empleadoReducer";

// Acción para obtener todos los empleados
export const fetchEmpleados = async (dispatch) => {
    try {
        const response = await empleadoService.getAllEmpleados();
        dispatch({ type: EMPLEADO_ACTIONS.SET_EMPLEADOS, payload: response.data });
    } catch (error) {
        dispatch({ type: EMPLEADO_ACTIONS.SET_ERROR, payload: error.message });
    }
};
// Acción para agregar un nuevo empleado
export const addEmpleado = async (dispatch, empleadoData) => {
    try {
        const response = await empleadoService.createEmpleado(empleadoData);
        dispatch({ type: EMPLEADO_ACTIONS.ADD_EMPLEADO, payload: response.data });
    } catch (error) {
        dispatch({ type: EMPLEADO_ACTIONS.SET_ERROR, payload: error.message });
    }
};
// Acción para actualizar un empleado existente
export const updateEmpleado = async (dispatch, id, empleadoData) => {
    try {
        const response = await empleadoService.updateEmpleado(id, empleadoData);
        dispatch({ type: EMPLEADO_ACTIONS.UPDATE_EMPLEADO, payload: response.data });
    } catch (error) {
        dispatch({ type: EMPLEADO_ACTIONS.SET_ERROR, payload: error.message });
    }
};
// Acción para eliminar un empleado
export const deleteEmpleado = async (dispatch, id) => {
    try {
        await empleadoService.deleteEmpleado(id);
        dispatch({ type: EMPLEADO_ACTIONS.DELETE_EMPLEADO, payload: id });
    } catch (error) {
        dispatch({ type: EMPLEADO_ACTIONS.SET_ERROR, payload: error.message });
    }
};