
/**
 * Checks if a value of type any is not empty
 *
 * @param {any} value  value to be checked
 * @returns {boolean} true = not empty, false = empty
 */
function isNotEmpty(value: any): boolean {
    return value !== undefined && value !== null && value !== '';
}

/**
 * Checks if a value of type any is empty
 *
 * @param {any} value  value to be checked
 * @returns {boolean} true = not empty, false = empty
 */
function isEmpty(value: any): boolean {
    return !isNotEmpty(value);
}

export {isNotEmpty, isEmpty};