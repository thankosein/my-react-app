import { createService } from './BaseService';
import { TypeModel, validateType } from '../models/Type';

// 'types' is the unique database key for localStorage
const base = createService('types', []); 

export const TypeService = {
  ...base, // Inherit getAll, save, remove, update, subscribe

  // --- SPECIAL DOMAIN QUERY ---
  // This lives only here because 'name' is specific to Types
  searchByName: (searchTerm) => {
    const allTypes = base.getAll(); // Get the current data array
    
    if (!searchTerm) return allTypes;

    // Perform the "Contains" logic (Case-Insensitive)
    return allTypes.filter(type => 
      type.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  },

  // 2. Sort Alphabetically (Business Rule: Types should always be sorted)
  getSortedTypes: () => {
    return [...base.getAll()].sort((a, b) => a.name.localeCompare(b.name));
  },

  // Add Domain-Specific Logic (Validation)
  addType: (rawData) => {
    // 1. Map raw input to our specific Model structure
    const newType = TypeModel(rawData);    
    // 2. Perform business rule validation
    const validation = validateType(newType);
    
    if (validation.isValid) {
      // 3. Use the inherited 'save' which now handles the disk sync automatically
      base.save(newType);      
      return { success: true };
    }
    
    // 4. Return structured error for the UI to display in a toast/alert
    return { success: false, error: validation.error };
  }
};