import { mapState } from 'pinia'
import { useCommonStore } from '@vue3/store/module/common-store'
import ProductQrTableVariant from '@vue3/components/qr-code/ProductQrTableVariant'
import commonAction from '@vue3/utils/common-actions'
import qrService from '@vue3/utils/qrCode/QR-service'

import BliCheckbox from '@blibli/blue.checkbox/dist/checkbox/blue/Checkbox'
import BliIconSiChevronDown from '@blibli/blue-dls-library-icon/dist/ChevronDown'
import BliIconSiChevronUp from '@blibli/blue-dls-library-icon/dist/ChevronUp'
import BliEmptyState from '@blibli/blue.empty-state/dist/empty-state/blue/EmptyState'

export default {
  name: 'ProductQrTableComponent',
  props: ['productTableData', 'selectedProductQrType', 'selectedProducts'],
  data () {
    return {
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getFeatureSwitchData']),
    getSelectedProductLength () {
      if (this.selectedProducts) {
        return Object.keys(this.selectedProducts).length
      } else {
        return 0
      }
    },
    getTotalProductAndVariantSelectedCounts () {
      return qrService.getTotalProductAndVariantSelectedCounts(this.selectedProducts)
    },
    getMaxSelectionStatus () {
      return this.getTotalProductAndVariantSelectedCounts >= parseInt(this.getFeatureSwitchData.qrSelectionThreshold, 10)
    },
    getSelectAll () {
      return this.getSelectedItemPerPage?.length > 0
    },
    getSelectedItemPerPage () {
      return this.productTableData?.content?.filter((item) => this.selectedProducts[item.productSku]).map((item) => item.productSku)
    }
  },
  methods: {
    clickExpand (productSku, index) {
      this.$emit('getVariantData', {productSku, index})
    },
    getImage (path) {
      return commonAction.getImgPath(path, true)
    },
    getProductSelectedStatus (productItem) {
      return !!this.selectedProducts[productItem.productSku]
    },
    getVariantSelectedStatusByTotalItems (maxCount, selectedItemData, l3Data) {
      const selectedItemsCount = Object.keys(selectedItemData).length
      if (!selectedItemsCount && (!l3Data.itemData || !Object.keys(l3Data.itemData).length)) {
        return false
      } else if (maxCount > 50) {
        return selectedItemsCount < 50
      } else {
        return selectedItemsCount < maxCount
      }
    },
    getPartialSelectionStatus (productItem) {
      const maxCount = this.selectedProductQrType === 'VARIANT' ? productItem.variantCount : productItem.l5Count
      return this.selectedProducts[productItem.productSku]?.itemData &&
        this.getVariantSelectedStatusByTotalItems(maxCount, this.selectedProducts[productItem.productSku].itemData, productItem)
    },
    getSelectedVariantItemsLength (variantData) {
      if (this.selectedProducts[variantData.productSku] && this.selectedProducts[variantData.productSku].itemData) {
        return Object.keys(this.selectedProducts[variantData.productSku].itemData).length
      }
    },
    selectItem (variantData, totalItems) {
      this.$emit('selectItem', variantData, totalItems)
    },
    selectProduct (product) {
      this.$emit('selectProduct', product)
    },
    selectAllProducts () {
      this.$emit('selectAllProducts')
    },
    getSelectAllStatus () {
      return !!this.getSelectedProductLength
    }
  },
  components: {
    BliCheckbox,
    BliIconSiChevronDown,
    BliIconSiChevronUp,
    BliEmptyState,
    ProductQrTableVariant
  }
}
