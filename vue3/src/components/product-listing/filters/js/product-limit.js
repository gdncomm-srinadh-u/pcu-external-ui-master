import {mapState} from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'

import commonConstants from '@vue3/app-constants/common-constants'
import commonActions from '@vue3/utils/common-actions'

import BliIconSiCircleInfo from '@blibli/blue-dls-library-icon/dist/CircleInfo'
import BliIconSiAlert from '@blibli/blue-dls-library-icon/dist/Alert'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'


export default {
  name: 'ProductLimit',
  computed: {
    ...mapState(productListingStore, ['getPrimaryFilterCounts']),
    ...mapState(useCommonStore, ['getFeatureSwitchData', 'getLanguageKey']),
    productLimitCount () {
      return (this.getPrimaryFilterCounts.all + this.getPrimaryFilterCounts.inReview + this.getPrimaryFilterCounts.needCorrection) || 0
    },
    scorePercent () {
      if (this.productLimitCount > this.getFeatureSwitchData.productLimitThreshold) {
        return 100
      } 
      return (this.productLimitCount/this.getFeatureSwitchData.productLimitThreshold) * 100
    },
    scoreColor () {
      if (this.isSellerHavingPenalty) {
        return 'rgba(211, 53, 52, 1)'
      }
      if (this.scorePercent <= 70) {
        return 'rgba(28, 131, 42, 1)'
      } else if (this.scorePercent >= 71 && this.scorePercent < 99) {
        return 'rgba(167, 96, 5, 1)'
      } else {
        return 'rgba(211, 53, 52, 1)'
      }
    },
    isSellerHavingPenalty () {
      return commonActions.isSellerHavingPenalty()
    }
  },
  methods: {
    openOfficialStore () {
      window.open(commonConstants.officialStoreUrl, '_blank')
    },
    navigateToPenaltyPage () {
      commonActions.navigateToPenaltyPage()
    }
  },
  components: {
    BliIconSiCircleInfo,
    BliTooltip,
    BliIconSiAlert
  }
}