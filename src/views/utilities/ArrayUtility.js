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
