import { mapState } from 'pinia'
import { useCommonStore } from '@vue3/store/module/common-store'
import BliCheckbox from '@blibli/blue.checkbox/dist/checkbox/blue/Checkbox'
import commonAction from '@vue3/utils/common-actions'
import qrService from '@vue3/utils/qrCode/QR-service'

export default {
  name: 'ProductQrTableVariant',
  props: ['variantData', 'selectedPickUp', 'selectedProductData'],
  computed: {
    ...mapState(useCommonStore, ['getFeatureSwitchData']),
    getTotalProductAndVariantSelectedCounts () {
      return qrService.getTotalProductAndVariantSelectedCounts(this.selectedProductData)
    },
    getMaxSelectionStatus () {
      return this.getTotalProductAndVariantSelectedCounts >= parseInt(this.getFeatureSwitchData.qrSelectionThreshold, 10)
    }
  },
  methods: {
    getImage (path) {
      return commonAction.getImgPath(path, true)
    },
    getItemSelectedStatus (productItem) {
      let accessKey = productItem.itemSku
      if (this.selectedPickUp) {
        accessKey = `${accessKey}_${productItem.ppCode}`
      }
      return !!(this.selectedProductData[productItem.productSku]?.itemData &&
        this.selectedProductData[productItem.productSku]['itemData'][accessKey])
    },
    selectItemData (itemData) {
      this.$emit('selectItem', itemData, this.variantData.length)
    }
  },
  components: {
    BliCheckbox
  }
}
