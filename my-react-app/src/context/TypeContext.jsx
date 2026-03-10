import { createContext, useContext, useState } from 'react';
import { crudOperations } from './BaseLogic';

const TypeContext = createContext();

export function TypeProvider({ children }) {
  const [types, setTypes] = useState([
    { id: 1, name: 'Income' },
    { id: 2, name: 'Outcome' }
  ]);

  const { save: saveType, remove: deleteType } = crudOperations(types, setTypes);

  return (
    <TypeContext.Provider value={{ types, saveType, deleteType }}>
      {children}
    </TypeContext.Provider>
  );
}

export const useTypes = () => useContext(TypeContext);