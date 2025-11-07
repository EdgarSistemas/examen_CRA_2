// Definimos tipos de acciones 

 export const EMPLEADO_ACTIONS = {
     SET_EMPLEADOS: 'SET_EMPLEADOS',
     ADD_EMPLEADO: 'ADD_EMPLEADO',
     UPDATE_EMPLEADO: 'UPDATE_EMPLEADO',
     DELETE_EMPLEADO: 'DELETE_EMPLEADO',
 };

 // Definimos el estado inicial
 export const empleadoInitialState = {
     empleados: [],
     loading: false,
     error: null,
 };

    // Definimos el reductor de empleados
export const empleadoReducer = (state, action) => {
    switch (action.type) {
        case EMPLEADO_ACTIONS.SET_EMPLEADOS:
            return {
                ...state,
                empleados: action.payload,
            };
        case EMPLEADO_ACTIONS.ADD_EMPLEADO:
            return {
                ...state,
                empleados: [...state.empleados, action.payload],
            };
        case EMPLEADO_ACTIONS.UPDATE_EMPLEADO:
            return {
                ...state,
                empleados: state.empleados.map((empleado) =>
                    empleado.id === action.payload.id ? action.payload : empleado
                ),
            };
        case EMPLEADO_ACTIONS.DELETE_EMPLEADO:
            return {
                ...state,
                empleados: state.empleados.filter((empleado) => empleado.id !== action.payload),
            };
        default:
            return state;
    }
};


// Exportamos el reductor como valor por defecto
export default empleadoReducer;