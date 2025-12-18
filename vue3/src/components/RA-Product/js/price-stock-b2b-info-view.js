import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'

import commonActions from '@vue3/utils/common-actions.js'

import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import BliIconSiCircleInfo from '@blibli/blue-dls-library-icon/dist/CircleInfo'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'

export default {
  name: 'PriceStockB2bInfoView',
  props: ['variantListItems'],
  data () {
    return {
      variantListMap: this.variantListItems
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getBusinessPartner', 'isMultiMode', 'isMode', 'getFeatureSwitchData']),
    isFbbSeller () {
      return commonActions.isFbbSeller()
    },
    checkMultiPickupEnabled () {
      return commonActions.checkMultiPickupEnabled()
    }
  },
  methods: {
    isL5Disabled (pickupPointCode) {
      return commonActions.isL5Disabled(pickupPointCode)
    },
    getFormattedPrice (price) {
      return commonActions.getConvertedPrice(price)
    },
    getStatusValue (viewConfigs) {
      if (viewConfigs.length) {
        const b2bConfig = viewConfigs.find(item => item.channelId === 'B2B')
        if (b2bConfig) {
          if (b2bConfig.buyable && b2bConfig.display) {
            return 'Online'
          } else if (b2bConfig.buyable && !b2bConfig.display) {
            return 'Buyable link'
          } else if (!b2bConfig.buyable && b2bConfig.display) {
            return 'Upcoming'
          } else {
            return 'Offline'
          }
        }
      }
    }
  },
  components: {
    BliTooltip,
    BliIconSiCircleInfo,
    BliBadge
  }
}
