import { createContext, useContext, useState } from 'react';
import { crudOperations } from './BaseLogic';

const CategoryContext = createContext();

export function CategoryProvider({ children }) {
  const [categories, setCategories] = useState([]);
  const { save: saveCategory, remove: deleteCategory } = crudOperations(categories, setCategories);

  return (
    <CategoryContext.Provider value={{ categories, saveCategory, deleteCategory }}>
      {children}
    </CategoryContext.Provider>
  );
}
export const useCategories = () => useContext(CategoryContext);