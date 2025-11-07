// CREAMOS EL CONTEXTO DE LA APLICACIÓN
import React, { createContext } from 'react';
import { empleadoReducer, empleadoInitialState } from '../reducers/empleadoReducer';
import { aspiranteReducer, aspiranteInitialState } from '../reducers/aspiranteReducer';
import { examenReducer, examenInitialState } from '../reducers/examenReducer';
import { useReducer } from 'react';

const AppContext = createContext();

const AppProvider = ({ children }) => {
    const [empleadoState, empleadoDispatch] = useReducer(empleadoReducer, empleadoInitialState);
    const [aspiranteState, aspiranteDispatch] = useReducer(aspiranteReducer, aspiranteInitialState);
    const [examenState, examenDispatch] = useReducer(examenReducer, examenInitialState);

    return (
        <AppContext.Provider value={{
            empleadoState,
            empleadoDispatch,
            aspiranteState,
            aspiranteDispatch,
            examenState,
            examenDispatch
        }}>
            {children}
        </AppContext.Provider>
    );
};

// Hook para usar el contexto en los componentes
export const useAppContext = () => React.useContext(AppContext);

export { AppContext, AppProvider };