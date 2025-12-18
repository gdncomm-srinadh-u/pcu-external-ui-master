import BliCheckbox from '@blibli/blue.checkbox/dist/checkbox/blue/Checkbox'

import {maxAllowedProductAssembly} from '@vue3/app-constants/bundling-constant'
import commonAction from '@vue3/utils/common-actions'
import L5ProductListing from '@vue3/components/product-assembly/L5ProductListing'

import {qrCodeStore} from '@vue3/store/module/qrcode-store.js'

export default {
  name: 'L3ProductListing',
  props: ['l3ListingData', 'previousSelectedProductsListMap'],
  data () {
    return {
      l3ProductData: [],
      selectedItemSkuMap: {},
      updateCheckboxKey: 0
    }
  },
  created () {
    this.init()
  },
  methods: {
    getSelectedItemCount () {
      let selectedL5Count = 0
      for (let productSku in this.selectedItemSkuMap) {
        selectedL5Count += Object.keys(this.selectedItemSkuMap[productSku]).length
      }
      return selectedL5Count
    },
    init () {
      this.l3ProductData = JSON.parse(JSON.stringify(this.l3ListingData))
      this.selectedItemSkuMap = JSON.parse(JSON.stringify(this.previousSelectedProductsListMap))
    },
    getImage (path) {
      return commonAction.getImgPath(path, true)
    },
    selectProduct (isSelected, selectedProduct, index) {
      if (isSelected) {
        if (this.getSelectedItemCount() < maxAllowedProductAssembly) {
          this.l3ProductData.content[index] = {...this.l3ProductData.content[index], isSelected: true}
          if (selectedProduct.l5Count > 1) {
            // If l3 is selected and l5 count is more than 1, get L5 details
            qrCodeStore().getProductQrL5Listing({
              params: {productSku: selectedProduct.productSku, fetchOnlyBundleVariants: true},
              successCB: this.getProductQrL5ListingSuccess,
              vm: this,
              productSku: selectedProduct.productSku
            })
          } else {
            // If l3 has only one variant, mark L3 selection as true
            this.selectedItemSkuMap[selectedProduct.productSku] = {
              [`${selectedProduct.item.itemSku}_${selectedProduct.item.pickupPointCode}`]: {
                ... selectedProduct.item, 
                isSelected
              }
            }
          }
        } else {
          this.l3ProductData.content[index].isSelected = false
          ++this.updateCheckboxKey
          this.l3ProductData = JSON.parse(JSON.stringify(this.l3ProductData))
          this.showErrorToaster()
        }
      } else {
        // If selected item is unselected, delete L3 key from object
        this.l3ProductData.content[index].isSelected = false
        ++this.updateCheckboxKey
        this.l3ProductData = JSON.parse(JSON.stringify(this.l3ProductData))
        delete this.selectedItemSkuMap[selectedProduct.productSku]
        this.selectedItemSkuMap = JSON.parse(JSON.stringify(this.selectedItemSkuMap))
      }
      this.$emit('update-selected-products', this.selectedItemSkuMap)
    },
    showErrorToaster () {
      commonAction.showDLSToaster(this, 'danger', this.$t('product_assembly.max_products', {numberOfSku: maxAllowedProductAssembly}))
    },
    getProductQrL5ListingSuccess (response, _, productSku) {
      const res = JSON.parse(JSON.stringify(response.body.content))
      const selectedItemCount = this.getSelectedItemCount()
      let allowedSelectionCount = maxAllowedProductAssembly - selectedItemCount
      // If response length is more then we will allow items to be added only till max limit.
      allowedSelectionCount = allowedSelectionCount < res.length ? allowedSelectionCount : res.length
      if (selectedItemCount < maxAllowedProductAssembly) {
        for (let i = 0; i < allowedSelectionCount; i++) {
          if (!this.selectedItemSkuMap[productSku]) {
            this.selectedItemSkuMap[productSku] = {
              [`${res[i].itemSku}_${res[i].ppCode}`]: {...res[i], isSelected: true}
            }
          } else {
            this.selectedItemSkuMap[productSku][`${res[i].itemSku}_${res[i].ppCode}`] = {...res[i], isSelected: true}
          }
        }
        this.selectedItemSkuMap = JSON.parse(JSON.stringify(this.selectedItemSkuMap))
        this.$emit('update-selected-products', this.selectedItemSkuMap)
        if (allowedSelectionCount < res.length) {
          this.showErrorToaster()
        }
      } else {
        this.showErrorToaster()
      }
    },
    updateSelectedItem (selectedItemMap, l3ProductData) {
      this.selectedItemSkuMap = JSON.parse(JSON.stringify(selectedItemMap))
      const l3ProductIndex = this.l3ProductData.content.findIndex(l3Prod => l3Prod.productSku === l3ProductData.productSku)
      if (this.selectedItemSkuMap[l3ProductData.productSku]) {
        this.l3ProductData.content[l3ProductIndex].isSelected = true
      } else {
        this.l3ProductData.content[l3ProductIndex].isSelected = false
      }
      this.$emit('update-selected-products', this.selectedItemSkuMap)
    },
    checkIfPartialL5Selected (l3Product) {
      return this.selectedItemSkuMap[l3Product.productSku] && Object.keys(this.selectedItemSkuMap[l3Product.productSku]).length !== l3Product.l5Count
    }
  },
  components: {
    BliCheckbox,
    L5ProductListing
  }
}