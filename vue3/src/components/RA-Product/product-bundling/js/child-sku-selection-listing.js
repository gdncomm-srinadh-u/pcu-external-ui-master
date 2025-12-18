import BliCheckbox from '@blibli/blue.checkbox/dist/checkbox/blue/Checkbox'
import BliEmptyState from '@blibli/blue.empty-state/dist/empty-state/blue/EmptyState'

import commonAction from '@vue3/utils/common-actions'
import {maxAllowedChildSku} from '@vue3/app-constants/bundling-constant'
import ChildSkuVariantListing from '@vue3/components/RA-Product/product-bundling/ChildSkuVariantListing'

import {qrCodeStore} from '@vue3/store/module/qrcode-store'

export default {
  name: 'ChildSkuSelectionListing',
  props: ['l3ListingData', 'preiviouslySelectedItemMap', 'totalSelectedL4Count', 'isFiltersSelected'],
  data () {
    return {
      l3ProductData: JSON.parse(JSON.stringify(this.l3ListingData)),
      L4ItemsByProductSkuMap: {},
      selectedItemMap: this.preiviouslySelectedItemMap,
      updateCheckboxKey: 0
    }
  },
  created () {
    this.init()
  },
  methods: {
    init () {
      const items = this.l3ProductData.content || []
      for (let i = 0; i < items.length; i++) {
        if (items[i].variantCount === 1 && items[i].item && this.selectedItemMap[items[i].item.itemSku] && this.selectedItemMap[items[i].item.itemSku].isSelected) {
          items[i].isL3Selected = true
        }
      }
    },
    getImage (path) {
      return commonAction.getImgPath(path, true)
    },
    showErrorToaster () {
      commonAction.showDLSToaster(this, 'danger', this.$t('bundle_product.max_variants', {variantCount: maxAllowedChildSku}))
    },
    getL4ItemsByProductSku (isCheckboxChecked, {productSku, variantCount, item}, index) {
      if (this.totalSelectedL4Count >= maxAllowedChildSku) {
        this.l3ProductData.content[index]['isL3Selected'] = false
        this.updateCheckboxKey++
        if (isCheckboxChecked) {
          this.showErrorToaster()
        }
      }
      if (isCheckboxChecked && this.totalSelectedL4Count < maxAllowedChildSku && !this.L4ItemsByProductSkuMap[productSku] && variantCount > 1) { // if checkbox is checked and L4 not present, make api call and get it and update
        const params = {
          productSku,
          fetchAllDetails: false
        }
        qrCodeStore().getProductQrL4Listing({
          params,
          vm: this,
          successCB: this.getProductQrL4ListingSuccess,
          productSku
        })
      } else if (isCheckboxChecked && this.totalSelectedL4Count < maxAllowedChildSku && this.L4ItemsByProductSkuMap[productSku]) { // if checkbox is checked and L4 is present
        const allowedSelectionCount = maxAllowedChildSku - this.totalSelectedL4Count
        let tempSelectedCount = 0
        for (let itemSku in this.selectedItemMap) {
          if (this.selectedItemMap[itemSku]['productSku'] === productSku && tempSelectedCount < allowedSelectionCount) {
            this.selectedItemMap[itemSku].isSelected = true
            tempSelectedCount++
          } else if (this.selectedItemMap[itemSku]['productSku'] === productSku && tempSelectedCount === allowedSelectionCount) {
            this.showErrorToaster()
          }
        }
        this.updateSelectedItemMap(this.selectedItemMap)
      } else if (isCheckboxChecked && this.totalSelectedL4Count < maxAllowedChildSku && variantCount === 1) { // if checkbox is checked and variant count is 1 then need to get item sku from item of L3 object
        this.selectedItemMap[item.itemSku] = {isSelected: true, ...item}
        this.updateSelectedItemMap(this.selectedItemMap)
      } else if (!isCheckboxChecked && variantCount === 1) { // if checkbox is un-checked and variant count is 1 then need to get item sku from item of L3 object
        this.selectedItemMap[item.itemSku] = {isSelected: false, ...item}
        this.updateSelectedItemMap(this.selectedItemMap)
      } else if (!isCheckboxChecked && variantCount > 1) { // if checkbox is un-checked and variant count is more 1 then need to make all selected item to false
        for (let itemSku in this.selectedItemMap) {
          if (this.selectedItemMap[itemSku]['productSku'] === productSku) {
            this.selectedItemMap[itemSku].isSelected = false
          }
        }
        this.updateSelectedItemMap(this.selectedItemMap)
      }
    },
    getProductQrL4ListingSuccess (response, _, productSku) {
      const listResponse = response.body.content
      this.L4ItemsByProductSkuMap[productSku] = JSON.parse(JSON.stringify(listResponse))
      let allowedSelectionCount = maxAllowedChildSku - this.totalSelectedL4Count
      // If response length is greater than maxAllowedChildSku, then we will allow items to be added only till maxAllowedChildSku.
      allowedSelectionCount = allowedSelectionCount < listResponse.length ? allowedSelectionCount : listResponse.length
      if (this.totalSelectedL4Count < maxAllowedChildSku) {
        for (let i = 0; i < allowedSelectionCount; i++) {
          this.selectedItemMap[listResponse[i].itemSku] = {isSelected: true, ...listResponse[i]}
        }
        if (allowedSelectionCount < listResponse.length) {
          for (let j = allowedSelectionCount; j < listResponse.length; j++) {
            this.selectedItemMap[listResponse[j].itemSku] = {isSelected: false, ...listResponse[j]}
          }
          this.showErrorToaster()
        }
        this.updateSelectedItemMap(this.selectedItemMap)
      } else {
        this.showErrorToaster()
      }
    },
    updateSelectedItemMap (selectedItemMap) {
      this.selectedItemMap = JSON.parse(JSON.stringify(selectedItemMap))
      this.$emit('updateSelectedItemMap', this.selectedItemMap)
    },
    isPartiallySelected (l3Product) {
      let selectedItemCount = 0
      for(let itemSku in this.selectedItemMap) {
        if (this.selectedItemMap[itemSku]['productSku'] === l3Product.productSku && this.selectedItemMap[itemSku]['isSelected']) {
          selectedItemCount++
        }
      }
      if (l3Product.variantCount > 1) {
        l3Product.isL3Selected = selectedItemCount !== 0 && l3Product.variantCount > 1
      }
      return selectedItemCount !== 0 && selectedItemCount !== l3Product.variantCount
    }
  },
  components: {
    BliCheckbox,
    BliEmptyState,
    ChildSkuVariantListing
  }
}
