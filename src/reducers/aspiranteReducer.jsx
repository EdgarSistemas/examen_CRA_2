// Definimos tipos de acciones de los aspirantes
 export const ASPIRANTE_ACTIONS = {
    SET_ASPIRANTES: 'SET_ASPIRANTES',
    ADD_ASPIRANTE: 'ADD_ASPIRANTE',
    UPDATE_ASPIRANTE: 'UPDATE_ASPIRANTE',
    DELETE_ASPIRANTE: 'DELETE_ASPIRANTE',
    EXAMEN_ASPIRANTE: 'EXAMEN_ASPIRANTE',
};

    // Definimos el estado inicial de los aspirantes
    export const aspiranteInitialState = {
    aspirantes: [],
    loading: false,
    error: null,
};

    // Definimos el reductor de aspirantes
export const aspiranteReducer = (state, action) => {
    switch (action.type) {
        case ASPIRANTE_ACTIONS.SET_ASPIRANTES:
            return {
                ...state,
                aspirantes: action.payload,
            };
        case ASPIRANTE_ACTIONS.ADD_ASPIRANTE:
            return {
                ...state,
                aspirantes: [...state.aspirantes, action.payload],
            };
        case ASPIRANTE_ACTIONS.UPDATE_ASPIRANTE:
            return {
                ...state,
                aspirantes: state.aspirantes.map((aspirante) =>
                    aspirante.id === action.payload.id ? action.payload : aspirante
                ),
            };
        case ASPIRANTE_ACTIONS.DELETE_ASPIRANTE:
            return {
                ...state,
                aspirantes: state.aspirantes.filter((aspirante) => aspirante.id !== action.payload),
            };
        case ASPIRANTE_ACTIONS.EXAMEN_ASPIRANTE:
            return {
                ...state,
                aspirantes: state.aspirantes.map((aspirante) =>
                    aspirante.id === action.payload.id ? { ...aspirante, examen: action.payload.examen } : aspirante
                ),
            };
        default:
            return state;
    }
};
// Exportamos el reductor como valor por defecto
export default aspiranteReducer;