/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} name
 * @property {string} email
 */

/**
 * @typedef {Object} Recipe
 * @property {string} id
 * @property {string} title
 * @property {string} description
 * @property {string[]} ingredients
 * @property {string} instructions
 * @property {number} prepTime
 * @property {string} imageUrl
 * @property {string} authorId
 * @property {User} author
 */

/**
 * @typedef {Object} Favorite
 * @property {string} id
 * @property {string} userId
 * @property {string} recipeId
 * @property {string} favoritedAt
 */
