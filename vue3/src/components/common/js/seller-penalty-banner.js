import commonActions from '@vue3/utils/common-actions'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import {mapState} from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'

export default {
  name: 'SellerPenaltyBanner',
  computed: {
    ...mapState(useCommonStore, ['getSellerPenaltyData', 'getLanguageKey']),
  },
  methods: {
    navigateToPenaltyPage () {
      commonActions.navigateToPenaltyPage()
    }
  },
  components: {
    BliBanner
  }
}