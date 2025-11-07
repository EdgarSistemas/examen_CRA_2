import { aspirantesService } from "../services/APIServices";
import { ASPIRANTE_ACTIONS } from "../reducers/aspiranteReducer";

// Acción para obtener todos los aspirantes
export const fetchAspirantes = async (dispatch) => {
    try {
        const response = await aspirantesService.getAspirantes();
        dispatch({ type: ASPIRANTE_ACTIONS.SET_ASPIRANTES, payload: response.data });
    } catch (error) {
        dispatch({ type: ASPIRANTE_ACTIONS.SET_ERROR, payload: error.message });
    }
};
// Acción para agregar un nuevo aspirante
export const addAspirante = async (dispatch, aspiranteData) => {
    try {
        const response = await aspirantesService.createAspirante(aspiranteData);
        dispatch({ type: ASPIRANTE_ACTIONS.ADD_ASPIRANTE, payload: response.data });
    }
    catch (error) {
        dispatch({ type: ASPIRANTE_ACTIONS.SET_ERROR, payload: error.message });
    }
};

// Accion para actualizar un aspirante existente
export const updateAspirante = async (dispatch, id, aspiranteData) => {
    try {
        const response = await aspirantesService.updateAspirante(id, aspiranteData);
        dispatch({ type: ASPIRANTE_ACTIONS.UPDATE_ASPIRANTE, payload: response.data });
    } catch (error) {
        dispatch({ type: ASPIRANTE_ACTIONS.SET_ERROR, payload: error.message });
    }
};
// Acción para eliminar un aspirante
export const deleteAspirante = async (dispatch, id) => {
    try {
        await aspirantesService.deleteAspirante(id);
        dispatch({ type: ASPIRANTE_ACTIONS.DELETE_ASPIRANTE, payload: id });
    } catch (error) {
        dispatch({ type: ASPIRANTE_ACTIONS.SET_ERROR, payload: error.message });
    }
};

// Acción para registrar el examen de un aspirante
export const registerExamenAspirante = async (dispatch, id, examenData) => {
    try {
        const response = await aspirantesService.registerExamenAspirante(id, examenData);
        dispatch({ type: ASPIRANTE_ACTIONS.EXAMEN_ASPIRANTE, payload: { id, examen: response.data } });
    } catch (error) {
        dispatch({ type: ASPIRANTE_ACTIONS.SET_ERROR, payload: error.message });
    }
};