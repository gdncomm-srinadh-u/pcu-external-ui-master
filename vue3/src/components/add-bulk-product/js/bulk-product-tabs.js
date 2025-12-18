import { mapState } from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'

import BliTabs from '@blibli/blue.tabs/dist/tabs/blue/Tabs'
import BliTab from '@blibli/blue.tabs/dist/tabs/blue/Tab'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'

import {productListingStore} from '@vue3/store/module/product-listing-store'
import {bulkProductMainTabs} from '@vue3/app-constants/bulk-product.constants'
import BulkProductSubTabs from '@vue3/components/add-bulk-product/BulkProductSubTabs'
import commonActions from '@vue3/utils/common-actions'
import commonConstants from '@vue3/app-constants/common-constants'

export default {
  name: 'BulkProductTabs',
  data () {
    return {
      bulkProductMainTabs: JSON.parse(JSON.stringify(bulkProductMainTabs)),
      selectedTab: 1,
      tab: null
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getFeatureSwitchData', 'getUserAccessibilities']),

    isOtherMarketPlaceUploadEnabled () {
      return commonActions.isOtherMarketPlaceUploadEnabled()
    }
  },
  created () {
    productListingStore().getPrimaryFilterCount({vm: this})
    this.updateBulkProductMainTabsBasedOnSwitch()
    this.changeCurrentTab()
  },
  methods: {
    updateBulkProductMainTabsBasedOnSwitch () {
      const accessibility = this.getUserAccessibilities
      if (!this.getFeatureSwitchData.externalBulkOtherMarketPlaceUploadEnabled || (accessibility && !(accessibility.get('STORE_PRODUCT_MASS-UPLOAD') === 'WRITE'))) {
        this.bulkProductMainTabs = this.bulkProductMainTabs.filter(tab => tab.tabId !== 'upload_from_marketplace')
      }
    },
    tabClick (index) {
      this.selectedTab = index+1
      this.$router.push({name: this.bulkProductMainTabs[index].routeName})
    },
    changeCurrentTab () {
      const currentPathList = this.$router.currentRoute._value.path.split('/')
      if (currentPathList.includes('upload')) {
        this.tab = 'upload_product'
        this.selectedTab = 1
      } else if (this.getFeatureSwitchData.externalBulkOtherMarketPlaceUploadEnabled &&currentPathList.includes('upload-from-marketplace')) {
        this.tab = 'upload_from_marketplace'
        this.selectedTab = 2
      } else {
        if (this.getFeatureSwitchData.externalBulkOtherMarketPlaceUploadEnabled && currentPathList.includes('update')) {
          this.tab = 'update_product'
          this.selectedTab = 3
        } else {
          this.tab = 'update_product'
          this.selectedTab = 2
        }
      }
    },
    isPPAccessFeatureAndMultiPickupEnabled () {
      return commonActions.isPPAccessFeatureAndMultiPickupEnabled()
    },
    redirectToLearnMore () {
      window.open(commonConstants.otherMarketPlaceLearnMoreUrl, '_blank')
    }
  },
  components: {
    BliTabs,
    BliTab,
    BliBanner,
    BulkProductSubTabs,
    BliBadge
  }
}
