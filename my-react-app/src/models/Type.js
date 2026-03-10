/**
 * THE TYPE MODEL BLUEPRINT
 * Simple structure: id and name.
 */
export const TypeModel = (data = {}) => ({
  id: data.id || null,
  name: (data.name || "").trim()
});

/**
 * THE VALIDATOR
 */
export const validateType = (type) => {
  if (!type.name || type.name.trim().length < 1) {
    return { isValid: false, error: "Type name cannot be empty." };
  }
  return { isValid: true };
};