import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'

import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import BliIconSiCircleInfo from '@blibli/blue-dls-library-icon/dist/CircleInfo'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'

import commonActions from '@vue3/utils/common-actions.js'

export default {
  name: 'PriceStockOtherInfoView',
  props: ['variantListItems'],
  data () {
    return {
      showCogsPopUp: false,
      cogsValue: ''
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getFeatureSwitchData', 'getBusinessPartner']),
    ...mapState(productDetailStore, ['getItemSkuInfo']),

    isFbbSeller () {
      return commonActions.isFbbSeller()
    },
    isRanchMarketEnabled () {
      return commonActions.isRanchMarketEnabled()
    },
    eanUpcAllowedCharactersLimit () {
      return commonActions.getEanUpcAllowedCharactersLimitInfoMsg()
    }
  },
  methods: {
    isL5Disabled (pickupPointCode) {
      return commonActions.isL5Disabled(pickupPointCode)
    },
    checkMultiPickupEnabled () {
      return commonActions.checkMultiPickupEnabled()
    },
    seeMoreDetails (variant) {
      this.getCogsValue(variant)
    },
    getCogsValue (variant) {
      if (this.getItemSkuInfo && this.getItemSkuInfo.cogsViewable) {
        useCommonStore().mutateTextLoader(true)
        productDetailStore().getCogsValue({
          skuCode: variant[0].skuCode,
          successCB: this.getCogsValueSuccess,
          vm: this
        })
      } else {
        this.showCogsPopUp = true
      }
    },
    getCogsValueSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      this.showCogsPopUp = true
      this.cogsValue = response.cogsValue || ''
    }
  },
  components: {
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliTooltip,
    BliIconSiCircleInfo,
    BliBadge
  }
}
