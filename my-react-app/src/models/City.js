/**
 * THE CITY MODEL BLUEPRINT
 * Simple structure: id and name.
 */
export const CityModel = (data = {}) => ({
  id: data.id || null,
  name: (data.name || "").trim()
});

/**
 * THE VALIDATOR
 * Ensuring data integrity before it hits the state or API.
 */
export const validateCity = (city) => {
  if (!city.name || city.name.trim().length < 1) {
    return { isValid: false, error: "City name cannot be empty." };
  }
  // You could add a length check here, e.g., city.name.length > 50
  return { isValid: true };
};