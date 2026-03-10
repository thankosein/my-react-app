import { createService } from './BaseService';
import { CategoryModel, validateCategory } from '../models/Category';

// 'categories' is the unique database key for localStorage
const base = createService('categories', []); 

export const CategoryService = {
  ...base, // Inherit getAll, save, remove, update, subscribe

  // --- SPECIAL DOMAIN QUERY ---
  // This lives only here because 'name' is specific to Categories
  searchByName: (searchTerm) => {
    const allCategories = base.getAll(); // Get the current data array
    
    if (!searchTerm) return allCategories;

    // Perform the "Contains" logic (Case-Insensitive)
    return allCategories.filter(category => 
      category.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  },

  // 2. Sort Alphabetically (Business Rule: Categories should always be sorted)
  getSortedCategories: () => {
    return [...base.getAll()].sort((a, b) => a.name.localeCompare(b.name));
  },

  // Add Domain-Specific Logic (Validation)
  addCategory: (rawData) => {
    // 1. Map raw input to our specific Model structure
    const newCategory = CategoryModel(rawData);
    // 2. Perform business rule validation
    const validation = validateCategory(newCategory);

    if (validation.isValid) {
      // 3. Use the inherited 'save' which now handles the disk sync automatically
      base.save(newCategory);      
      return { success: true };
    }
    
    // 4. Return structured error for the UI to display in a toast/alert
    return { success: false, error: validation.error };
  }
};