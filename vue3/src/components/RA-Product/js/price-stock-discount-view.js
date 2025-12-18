import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'

import commonActions from '@vue3/utils/common-actions.js'
import PromoLabels from '@vue3/components/RA-Product/PromoLabels'
import PromoPopup from '@vue3/components/RA-Product/PromoPopup'

import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import BliIconSiCircleInfo from '@blibli/blue-dls-library-icon/dist/CircleInfo'
import BliIconSiCircleCheck from '@blibli/blue-dls-library-icon/dist/CircleCheck'
import BliIconSiChevronUp from '@blibli/blue-dls-library-icon/dist/ChevronUp'
import BliIconSiChevronDown from '@blibli/blue-dls-library-icon/dist/ChevronDown'
import BliIconSiAlert from '@blibli/blue-dls-library-icon/dist/Alert'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'

export default {
  name: 'PriceStockDiscountAndWholesaleView',
  props: ['variantListItems'],
  data () {
    return {
      showWholesaleSection: {},
      isPromoPoupOpen: false,
      promoPopupData: null
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getLanguageKey', 'getFeatureSwitchData']),

    isFbbSeller () {
      return commonActions.isFbbSeller()
    },
    isRanchMarketEnabled () {
      return commonActions.isRanchMarketEnabled()
    }
  },
  methods: {
    isL5Disabled (pickupPointCode) {
      return commonActions.isL5Disabled(pickupPointCode)
    },
    checkMultiPickupEnabled () {
      return commonActions.checkMultiPickupEnabled()
    },
    toggleWholesaleSection (itemSKU, variantIndex = '') {
      this.showWholesaleSection[variantIndex + itemSKU] = !this.showWholesaleSection[variantIndex + itemSKU]
      this.showWholesaleSection = JSON.parse(JSON.stringify(this.showWholesaleSection))
    },
    convertCurrency (number) {
      if (this.getLanguageKey === 'en') {
        return new Intl.NumberFormat('EN').format(number)
      } else {
        return new Intl.NumberFormat('IN').format(number)
      }
    },
    getWholesalePrice (sellingPrice, discount) {
      return Math.round(sellingPrice - ((discount / 100) * sellingPrice))
    },
    togglePromoPopup (promoPopupData) {
      this.isPromoPoupOpen = !this.isPromoPoupOpen
      if (this.isPromoPoupOpen) {
        this.promoPopupData = promoPopupData
      }
    },
    getFormattedPrice (price) {
      return commonActions.getConvertedPrice(price)
    }
  },
  components: {
    PromoLabels,
    PromoPopup,
    BliTooltip,
    BliIconSiCircleInfo,
    BliIconSiCircleCheck,
    BliIconSiChevronUp,
    BliIconSiChevronDown,
    BliIconSiAlert,
    BliBadge
  }
}
