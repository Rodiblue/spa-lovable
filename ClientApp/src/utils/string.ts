/**
 * Truncate string after length, use optional suffix to indicate truncation.
 *
 * @param {string} target The string to be truncated
 * @param {number} length Truncate after length of this value
 * @param {string} suffix Add suffix after truncating, default ....
 * @returns {string} The truncated string, if original string was longer that "length" param.
 */
function truncate(target: string, length: number, suffix: string = '...'): string {
    if (target.length <= length + suffix.length) {
        return target;
    } else {
        return target.slice(0, length) + suffix;
    }
}

function getAbbreviation(target: string, length: number): string {
    return target.slice(0, length).toUpperCase();
}

/**
 * Remove concluding NULL byte from string.
 * @param {string} target The string to be cleaned from final NULL byte.
 * @returns {string} The input string without final NULL Byte
 */
function removeNullByte(target: string): string {
    const lastChar = target.charAt(target.length - 1);
    if (lastChar === '\0') {
        return target.substring(0, target.length - 1).toString();
    }
    return target;

}

export { truncate, removeNullByte, getAbbreviation };