/**
 * Convert text to camel case
 * @param {string} text - The text to convert
 * @returns {string} - The text converted to camelCase
 */
function toCamelCase(text) {
  return text
    .split(/[\s_-]+/) // split by spaces, underscores, and hyphens
    .map((word, index) => {
      // first word should be lowercase, rest should be capitalized
      if (index === 0) {
        return word.toLowerCase();
      }
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join('');
}

module.exports = {
  toCamelCase,
};
