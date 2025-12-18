import BliAccordions from '@blibli/blue.accordions/dist/accordions/blue/Accordions'
import BliAccordion from '@blibli/blue.accordions/dist/accordions/blue/Accordion'
import BliAccordionHeader from '@blibli/blue.accordions/dist/accordions/blue/AccordionHeader'
import BliAccordionContent from '@blibli/blue.accordions/dist/accordions/blue/AccordionContent'
import BliCheckbox from '@blibli/blue.checkbox/dist/checkbox/blue/Checkbox'

import {qrCodeStore} from '@vue3/store/module/qrcode-store.js'

import {maxAllowedProductAssembly} from '@vue3/app-constants/bundling-constant'
import commonAction from '@vue3/utils/common-actions'

export default {
  name: 'L5ProductListing',
  props: ['l3ProductData', 'previouslySelectedItemSkuMap'],
  data () {
    return {
      l5ListingResponse: [],
      selectedItemMap: JSON.parse(JSON.stringify(this.previouslySelectedItemSkuMap)),
      updateCheckboxKey: 0,
      openAccordion: []
    }
  },
  watch: {
    previouslySelectedItemSkuMap (selectedItemSkuMap) {
      this.selectedItemMap = JSON.parse(JSON.stringify(selectedItemSkuMap))  
    }
  },
  methods: {
    getL5List () {
      // Don't call API again if L5 data is there to be implemented.
      if (this.openAccordion.length) {
        qrCodeStore().getProductQrL5Listing({
          params: {productSku: this.l3ProductData.productSku, fetchOnlyBundleVariants: true},
          successCB: this.getProductQrL5ListingSuccess,
          vm: this
        })
      }
    },
    getProductQrL5ListingSuccess (response) {
      this.l5ListingResponse = JSON.parse(JSON.stringify(response.body.content))
    },
    getImage (path) {
      return commonAction.getImgPath(path, true)
    },
    selectItem (isSelected, item) {
      if (isSelected) {
        if (this.getSelectedItemCount() < maxAllowedProductAssembly) {
          if (!this.selectedItemMap[item.productSku]) {
            // If product sku is not in map, add product sku and item sku
            this.selectedItemMap[item.productSku] = {
              [`${item.itemSku}_${item.ppCode}`]: {...item, isSelected}
            }
          } else {
            // If product sku is already present, add only item sku
            this.selectedItemMap[item.productSku][`${item.itemSku}_${item.ppCode}`] = {...item, isSelected}
          }
        } else {
          delete this.selectedItemMap[this.l3ProductData.productSku][`${item.itemSku}_${item.ppCode}`]
          ++this.updateCheckboxKey
          this.selectedItemMap = JSON.parse(JSON.stringify(this.selectedItemMap))
          commonAction.showDLSToaster(this, 'danger', this.$t('product_assembly.max_products', {numberOfSku: maxAllowedProductAssembly}))
        }
      } else {
        if (Object.keys(this.selectedItemMap[item.productSku]).length > 1) {
          // Remove particular item when unselected from prodcut sku
          delete this.selectedItemMap[item.productSku][`${item.itemSku}_${item.ppCode}`]
        } else {
          // Remove product sku from map if all L5 are unselected
          delete this.selectedItemMap[item.productSku]
        }
      }
      this.$emit('update-selected-item', this.selectedItemMap, this.l3ProductData)
    },
    getSelectedItemCount () {
      let selectedL5Count = 0
      for (let productSku in this.selectedItemMap) {
        selectedL5Count = selectedL5Count + Object.keys(this.selectedItemMap[productSku]).length
      }
      return selectedL5Count
    }
  },
  components: {
    BliAccordions,
    BliAccordion,
    BliAccordionHeader,
    BliAccordionContent,
    BliCheckbox
  }
}