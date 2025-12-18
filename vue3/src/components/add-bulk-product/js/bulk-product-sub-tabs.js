import {mapState} from 'pinia'
import {productListingStore} from '@vue3/store/module/product-listing-store'
import {useCommonStore} from '@vue3/store/module/common-store'

import {getBulkProductSubTabs} from '@vue3/app-constants/bulk-product.constants'
import ProductLimit from '@vue3/components/product-listing/filters/ProductLimit.vue'

import BliChips from '@blibli/blue.chips/dist/chips/blue/Chips'
import BliChip from '@blibli/blue.chips/dist/chips/blue/Chip'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'
import commonActions from '@vue3/utils/common-actions'


export default {
  name: 'BulkProductSubTabs',
  props: ['mainTabId'],
  data () {
    return {
      bulkProductSubTabs: getBulkProductSubTabs(this.mainTabId),
      selectedTab: []
    }
  },
  mounted () {
    this.selectedTab = [this.$route.name.toString()]
  },
  computed: {
    ...mapState(productListingStore, ['getPrimaryFilterCounts']),
    ...mapState(useCommonStore, ['getFeatureSwitchData', 'getBusinessPartner'])
  },
  methods: {
    pageSelected (routeName) {
      this.$router.push({ name: routeName })
    },
    checkMultiPickupEnabled () {
      return commonActions.checkMultiPickupEnabled()
    }
  },
  components: {
    BliChips,
    BliChip,
    BliBadge,
    ProductLimit
  }
}
