import {mapState} from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'
import commonActions from '@vue3/utils/common-actions.js'

export default {
  name: 'PriceStockSchedulerView',
  props: ['variantListItems'],
  data () {
    return {
      variantListMap: this.variantListItems
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getBusinessPartner', 'isMultiMode', 'isMode', 'getFeatureSwitchData']),
    checkMultiPickupEnabled () {
      return commonActions.checkMultiPickupEnabled()
    }
  },
  methods: {
    isL5Disabled (pickupPointCode) {
      return commonActions.isL5Disabled(pickupPointCode)
    },
    formateDate (longValue) {
      return commonActions.formateDate(longValue)
    },
    getScheduleInfo (viewConfigs, scheduleType, datetime) {
      const defaultConfig = viewConfigs.find(item => item.channelId === 'DEFAULT')
      return defaultConfig[scheduleType]?.[datetime] ? this.formateDate(defaultConfig[scheduleType][datetime]) : "-"
    }
  }
}
