import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliTable from '@blibli/blue.table/dist/table/blue/Table'
// import {BliChipChoice} from '@blibli/blue-internal/dist/components/chip'

import {useCommonStore} from '@vue3/store/module/common-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'

export default {
  name: 'ReservedStockPopUp',
  props: ['reservedStockObj', 'isMobile'],
  data () {
    return {
      type: 'info',
      visibleModal: false,
      titles: [],
      contents: [],
      stockTab: 'webstock',
      refreshModal: 0
    }
  },
  created () {
    this.stockTab = 'webstock'
    if (this.reservedStockObj.isWareHouse) {
      this.stockTab = 'warehouse'
    }
    this.showReservedStockInfo(this.reservedStockObj.isWareHouse)
  },
  methods: {
    showReservedStockInfo (isWareHouse) {
      useCommonStore().mutateTextLoader(true)
      productDetailStore().getReservedStockData({
        itemSku: this.reservedStockObj.itemSku,
        pickupPointCode: this.reservedStockObj.pickUpPointCode,
        params: {isWareHouse},
        successCB: this.getReservedStockDataSuccess,
        vm: this
      })
    },
    getReservedStockDataSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      this.contents = [{
        title1: this.$t('product-detail.dialog_property.reserved_stock_column1_value1'),
        title2: response.waitingForPayment
      }, {
        title1: this.$t('product-detail.dialog_property.reserved_stock_column1_value2'),
        title2: response.orderInProgress
      }]
      this.titles = [this.$t('product-detail.dialog_property.reserved_stock_column1_heading'), this.$t('product-detail.dialog_property.reserved_stock_column2_heading')]
      this.visibleModal = true
      this.refreshModal++
    },
    closeDialogBox () {
      this.visibleModal = false
      this.$emit('closeReservedPopUp')
    }
  },

  components: {
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliButton,
    BliTable
    // BliChipChoice
  }
}
