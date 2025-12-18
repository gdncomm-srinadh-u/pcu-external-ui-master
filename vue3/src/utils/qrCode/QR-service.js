const getTotalProductAndVariantSelectedCounts = function (selectedProductData) {
  let selectedCountForThreshold = 0
  for (const i in selectedProductData) {
    const { itemData = {}, totalItemsCount = 0 } = selectedProductData[i]
    if (Object.keys(itemData).length && totalItemsCount > Object.keys(itemData).length) {
      selectedCountForThreshold += Object.keys(itemData).length
    } else {
      selectedCountForThreshold += 1
    }
  }
  return selectedCountForThreshold
}

export default {
  getTotalProductAndVariantSelectedCounts
}
