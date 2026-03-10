import { useCategories } from '../context/CategoryContext';
import { useTypes } from '../context/TypeContext';
import CategoryManagement from '../features/categories/CategoryManager';

export default function CategoryPage() {
  const { categories, saveCategory, deleteCategory } = useCategories();
  const { types } = useTypes();

  return (
    <div className="p-2">
      <CategoryManagement 
        categories={categories} 
        types={types} 
        onSave={saveCategory} 
        onDelete={deleteCategory} 
      />
    </div>
  );
}