
// Method to add an element to the end of the array
export const addElement = (array, element) => {
  return [...array, element];
};

// Method to add all elements from another array to the end of the original array
export const addAllElements = (array, elements) => {
  return [...array, ...elements];
};

// Method to add an element at a specific index in the array
export const addElementAtIndex = (array, index, element) => {
  const validIndex = Math.max(0, Math.min(index, array.length));
  return [...array.slice(0, validIndex), element, ...array.slice(validIndex)];
};

// Method to add an element at a specific position (1-based index) in the array
export const addElementAtPosition = (array, position, element) => {
  const validPosition = Math.max(1, Math.min(position, array.length + 1));
  return [...array.slice(0, validPosition - 1), element, ...array.slice(validPosition - 1)];
};

// Method to remove an element from the array
export const removeElement = (array, element) => {
  return array.filter((item) => item !== element);
};

// Method to remove elements from the array based on a custom filter function
export const removeElementsByFilter = (array, filterFn) => {
  return array.filter((item) => !filterFn(item));
};

// Method to remove the element at the specified index from the array
export const removeElementAtIndex = (array, index) => {
  if (index < 0 || index >= array.length) return array;
  return [...array.slice(0, index), ...array.slice(index + 1)];
};

// Method to get the element at the specified index from the array
export const getElementAtIndex = (array, index) => {
  if (index < 0 || index >= array.length) return null;
  return array[index];
};

// Method to get the number of elements in the array
export const arraySize = (array) => {
  return array.length;
};

// Method to check if the array is empty
export const isArrayEmpty = (array) => {
  return array.length === 0;
};

// Method to check if the array contains a specific element
export const containsElement = (array, element) => {
  return array.includes(element);
};

// Method to check if the array contains an element based on a custom check function
export const containsElementByFilter = (array, checkFn) => {
  return array.some(checkFn);
};  

// Method to get the index of the first occurrence of a specific element in the array
export const indexOfElement = (array, element) => {
  return array.indexOf(element);
};

// Method to get the index of the first occurrence of an element based on a custom check function
export const indexOfElementByFilter = (array, checkFn) => {
  return array.findIndex(checkFn);
};            

// Method to clear all elements from the array
export const clearArray = () => {
  return [];
};


// Advance objects related method

// Method to find an object from an array based on a particular key and its value
export const findObjectByValue = (array, key, value) => {
    return array.find((obj) => obj[key] === value);
  };

// Method to fetch the first element from an array or return a default value if the array is empty
export const getFirstElement = (array, defaultValue = null) => {
    return array.length > 0 ? array[0] : defaultValue;
  };
  
  // Method to find objects from an array based on a particular key and its value
export const findObjectsByValue = (array, key, value) => {
    return array.filter((obj) => obj[key] === value);
  };

  // Method to filter objects from an array based on a custom filter function
export const filterObjectsByValue = (array, filterFn) => {
    return array.filter(filterFn);
  };

  // Method to check if the passed parameter is an array or not
export const isArray = (param) => {
  return Array.isArray(param);
};

// Method to check if the array contains objects or not
export const containsObjects = (arr) => {
  return arr.some((item) => typeof item === 'object' && item !== null && !Array.isArray(item));
};

