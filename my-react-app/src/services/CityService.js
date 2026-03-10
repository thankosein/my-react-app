// import { createService } from './BaseService';
// import { CityModel, validateCity } from '../models/City';

// const base = createService([]); // Initialize generic logic

// export const CityService = {
//   ...base, // Inherit getAll, save, remove, update
  
//   // Add Domain-Specific Logic (Validation)
//   addCity: (rawData) => {
//     const newCity = CityModel(rawData);
//     const validation = validateCity(newCity);
    
//     if (validation.isValid) {
//       base.save(newCity);
//       return { success: true };
//     }
//     return { success: false, error: validation.error };
//   }
// };

import { createService } from './BaseService';
import { CityModel, validateCity } from '../models/City';

// 'cities' is the unique database key for localStorage
const base = createService('cities', []); 

export const CityService = {
  ...base, // Inherit getAll, save, remove, update, subscribe

  // --- SPECIAL DOMAIN QUERY ---
  // This lives only here because 'name' is specific to Cities
  searchByName: (searchTerm) => {
    const allCities = base.getAll(); // Get the current data array
    
    if (!searchTerm) return allCities;

    // Perform the "Contains" logic (Case-Insensitive)
    return allCities.filter(city => 
      city.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  },

  // 2. Sort Alphabetically (Business Rule: Cities should always be sorted)
  getSortedCities: () => {
    return [...base.getAll()].sort((a, b) => a.name.localeCompare(b.name));
  },

  // Add Domain-Specific Logic (Validation)
  addCity: (rawData) => {
    // 1. Map raw input to our specific Model structure
    const newCity = CityModel(rawData);    
    // 2. Perform business rule validation
    const validation = validateCity(newCity);
    
    if (validation.isValid) {
      // 3. Use the inherited 'save' which now handles the disk sync automatically
      base.save(newCity);      
      return { success: true };
    }
    
    // 4. Return structured error for the UI to display in a toast/alert
    return { success: false, error: validation.error };
  }
};