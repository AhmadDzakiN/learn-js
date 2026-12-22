// @ts-check

/**
 * Calculates the sum of the two input arrays.
 *
 * @param {number[]} array1
 * @param {number[]} array2
 * @returns {number} sum of the two arrays
 */
export function twoSum(array1, array2) {
  let num1 = Number(String(array1.join("")));
  let num2 = Number(String(array2.join("")));
  return num1 + num2;
}

/**
 * Checks whether a number is a palindrome.
 *
 * @param {number} value
 * @returns {boolean} whether the number is a palindrome or not
 */
export function luckyNumber(value) {
  let valStr = String(value);
  let pointer1 = 0;
  let pointer2 = valStr.length-1;

  while (pointer1 < pointer2) {
    if (valStr[pointer1] != valStr[pointer2]) {
      return false;
    }
    pointer1++;
    pointer2--;
  }

  return true;
}

/**
 * Determines the error message that should be shown to the user
 * for the given input value.
 *
 * @param {string|null|undefined} input
 * @returns {string} error message
 */
export function errorMessage(input) {
  if (!input) {
    return 'Required field';
  }

  if (!Number(input)) {
    return 'Must be a number besides 0';
  }

  return '';
}
