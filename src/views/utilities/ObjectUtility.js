// Method to check if an object is empty
export const isEmpty = (obj) => {
    return Object.keys(obj).length === 0 && obj.constructor === Object;
  };

// Method to merge multiple objects into one
export const mergeObjects = (...objects) => {
    return objects.reduce((result, obj) => {
      if (obj) {
        Object.keys(obj).forEach((key) => {
          result[key] = obj[key];
        });
      }
      return result;
    }, {});
  };
  
  // Method to deep clone an object
  export const deepCloneObject = (obj) => {
    return JSON.parse(JSON.stringify(obj));
  };
  
  // Method to filter object properties based on a predicate function
  export const filterObject = (obj, predicate) => {
    return Object.keys(obj).reduce((result, key) => {
      if (predicate(obj[key], key)) {
        result[key] = obj[key];
      }
      return result;
    }, {});
  };
  
  // Method to check if a particular key is present in an object
export const hasKey = (obj, key) => {
    return Object.prototype.hasOwnProperty.call(obj, key);
};

export const setKeyValue = (obj, key, value) => {
    return { ...obj, [key]: value };
};

// Method to set value for a particular key if present in the object
export const setValueForKey = (obj, key, value) => {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      return { ...obj, [key]: value };
    }
    return obj;
  };


  // Method to get the value for a particular key from the object
export const getValueForKey = (obj, key) => {
    return Object.prototype.hasOwnProperty.call(obj, key) ? obj[key] : undefined;
  };


// Method to check if the passed parameter is a non-array object or not
export const isObject = (param) => {
  return typeof param === 'object' && param !== null && !Array.isArray(param);
};


  