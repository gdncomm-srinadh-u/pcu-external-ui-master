import {productDetailStore} from '@vue3/store/module/product-detail-store'

const getVariantList = function (variantItemMap) {
  const variantItemMapCopy = JSON.parse(JSON.stringify(variantItemMap))
  if (productDetailStore().getL5Variants.content) {
    for (let i = 0; i < productDetailStore().getL5Variants.content.length; i++) {
      if (!variantItemMapCopy[productDetailStore().getL5Variants.content[i].itemSku]) {
        variantItemMapCopy[productDetailStore().getL5Variants.content[i].itemSku] = []
      }
      variantItemMapCopy[productDetailStore().getL5Variants.content[i].itemSku].push(productDetailStore().getL5Variants.content[i])
    }
  }
  return variantItemMapCopy
}

export default {
  getVariantList
}
