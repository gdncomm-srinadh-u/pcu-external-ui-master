const getErrorSectionById = function (validationFailedFields, attributes) {
  const keys = Object.keys(validationFailedFields)
  for (let i = 0; i < attributes.length; i++) {
    if (keys.includes(attributes[i].id)) {
      return attributes[i].id
    }
  }
}

const getErrorSectionByName = function (validationFailedFields, staticAttributes, dynamicAttributes) {
  const keys = Object.keys(validationFailedFields)
  for (let i = 0; i < keys.length; i++) {
    if (staticAttributes.includes(`${keys[i]}Field`)) {
      return staticAttributes[staticAttributes.indexOf(`${keys[i]}Field`)]
    }
  }
  if (dynamicAttributes && dynamicAttributes.length) {
    return getErrorSectionById(validationFailedFields, dynamicAttributes)
  }
}

export default {
  getErrorSectionByName,
  getErrorSectionById
}
