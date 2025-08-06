/**
 * Parse meals from TSV format
 * @param {string} tsvData - TSV formatted string
 * @returns {Array} Array of meal objects
 */
export const parseMealsFromTSV = (tsvData) => {
  if (!tsvData || typeof tsvData !== 'string') {
    return [];
  }

  const lines = tsvData.trim().split('\n');
  if (lines.length === 0) {
    return [];
  }

  // First line should be headers
  const headers = lines[0].split('\t').map(header => header.trim());
  const meals = [];

  // Parse each data row
  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split('\t').map(value => value.trim());
    
    if (values.length === headers.length) {
      const meal = {};
      headers.forEach((header, index) => {
        // Convert numeric values
        const value = values[index];
        if (!isNaN(value) && value !== '') {
          meal[header] = parseFloat(value);
        } else {
          meal[header] = value;
        }
      });
      meals.push(meal);
    }
  }

  return meals;
};

/**
 * Convert meals array back to TSV format
 * @param {Array} meals - Array of meal objects
 * @returns {string} TSV formatted string
 */
export const mealsToTSV = (meals) => {
  if (!Array.isArray(meals) || meals.length === 0) {
    return '';
  }

  const headers = Object.keys(meals[0]);
  const headerLine = headers.join('\t');
  
  const dataLines = meals.map(meal => 
    headers.map(header => meal[header] || '').join('\t')
  );

  return [headerLine, ...dataLines].join('\n');
};

export default {
  parseMealsFromTSV,
  mealsToTSV
};