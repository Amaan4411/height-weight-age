import sampleFoods from './sample-foods.json';

/**
 * Load sample foods data
 * @returns {Array} Array of sample food objects
 */
export const loadSampleFoods = () => {
  return sampleFoods;
};

/**
 * Get food by ID
 * @param {number} id - Food ID
 * @returns {Object|null} Food object or null if not found
 */
export const getFoodById = (id) => {
  return sampleFoods.find(food => food.id === id) || null;
};

/**
 * Search foods by name
 * @param {string} searchTerm - Search term
 * @returns {Array} Array of matching food objects
 */
export const searchFoods = (searchTerm) => {
  if (!searchTerm) return sampleFoods;
  
  const term = searchTerm.toLowerCase();
  return sampleFoods.filter(food => 
    food.name.toLowerCase().includes(term) ||
    food.category.toLowerCase().includes(term)
  );
};

/**
 * Get foods by category
 * @param {string} category - Food category
 * @returns {Array} Array of food objects in the category
 */
export const getFoodsByCategory = (category) => {
  return sampleFoods.filter(food => 
    food.category.toLowerCase() === category.toLowerCase()
  );
};

export default {
  loadSampleFoods,
  getFoodById,
  searchFoods,
  getFoodsByCategory
};