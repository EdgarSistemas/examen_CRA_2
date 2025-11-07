// Creamos el reductor para manejar el estado del examen
    export const EXAMEN_ACTIONS = {
    SET_EXAMENES: 'SET_EXAMENES',
    ADD_EXAMEN: 'ADD_EXAMEN',
    UPDATE_EXAMEN: 'UPDATE_EXAMEN',
    DELETE_EXAMEN: 'DELETE_EXAMEN',
};

    // Definimos el estado inicial del examen
    export const examenInitialState = {
    examenes: [],
    loading: false,
    error: null,
};
    // Definimos el reductor de examenes
export const examenReducer = (state, action) => {
    switch (action.type) {
        case EXAMEN_ACTIONS.SET_EXAMENES:
            return {
                ...state,
                examenes: action.payload,
            };
        case EXAMEN_ACTIONS.ADD_EXAMEN:
            return {
                ...state,
                examenes: [...state.examenes, action.payload],
            };  
        case EXAMEN_ACTIONS.UPDATE_EXAMEN:
            return {
                ...state,
                examenes: state.examenes.map((examen) =>
                    examen.id === action.payload.id ? action.payload : examen
                ),
            };
        case EXAMEN_ACTIONS.DELETE_EXAMEN:
            return {
                ...state,
                examenes: state.examenes.filter((examen) => examen.id !== action.payload),
            };
        default:
            return state;
    }
};

// Exportamos el reductor como valor por defecto
export default examenReducer;