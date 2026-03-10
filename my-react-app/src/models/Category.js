export const CategoryModel = (data = {}) => ({
  id: data.id || null,
  name: (data.name || "").trim(),
  typeId: data.typeId || null // Foreign Key
});

export const validateCategory = (cat) => {
  if (!cat.name?.trim()) return { isValid: false, error: "Category name is required." };
  if (!cat.typeId) return { isValid: false, error: "Please select a Type (Income/Outcome)." };
  return { isValid: true };
};