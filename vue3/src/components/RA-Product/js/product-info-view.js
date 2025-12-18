import {mapState} from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'

import accessibility from '@vue3/directives/accessibility'
import commonActions from '@vue3/utils/common-actions.js'

import BliIconSiOrder from '@blibli/blue-dls-library-icon/dist/Order'
import BliIconSiAi from '@blibli/blue-dls-library-icon/dist/Ai'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'

export default {
  name: 'productInfoView',
  data () {
    return {
      hideSyncUnSync: false,
      isBundleProduct: false
    }
  },
  computed: {
    ...mapState(useCommonStore, ['isMultiMode', 'getBusinessPartner', 'getLanguageKey']),
    ...mapState(productDetailStore, ['getItemSkuInfo']),
    isB2bSeller () {
      return commonActions.isOnlyB2bSeller()
    },
    getSalesOptionValue () {
      if (commonActions.getB2bOptionValue(productDetailStore().getItemSkuInfo)) {
        return this.$t(commonActions.getB2bOptionValue(productDetailStore().getItemSkuInfo))
      }
      return null
    },
    checkBundlingEligible () {
      return commonActions.checkBundlingEligible()
    }
  },
  created () {
    this.hideSyncFromMaster()
    if (this.checkBundlingEligible && this.$route.query.bundleProduct) {
      this.isBundleProduct = true
    }
  },
  methods: {
    hideSyncFromMaster () {
      if (this.getItemSkuInfo.productEditable || this.isKeyWordPresentInRoutePath('archived') || this.isKeyWordPresentInRoutePath('suspended') ||
        this.isKeyWordPresentInRoutePath('need-correction')) {
        this.hideSyncUnSync = true
      }
    },
    isKeyWordPresentInRoutePath (keyWord) {
      const path = window.location.href
      const pathArray = path.split('/')
      return pathArray.includes(keyWord)
    }
  },
  directives: {
    accessibility
  },
  components: {
    BliIconSiOrder,
    BliIconSiAi,
    BliBadge
  }
}
