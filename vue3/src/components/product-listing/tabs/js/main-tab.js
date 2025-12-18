import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'
import {productOptimisationStore} from '@vue3/store/module/product-optimisation-store'

import subTab from '@vue3/components/product-listing/tabs/SubTab'
import productListingConstants from '@vue3/app-constants/product-listing-tabs'
import commonActions from '@vue3/utils/common-actions'
import commonService from '@vue3/utils/common-service.js'
import onboardingActions from '@vue3/utils/onboarding-actions'
import mainTabObserver from '@vue3/utils/main-tab-observer.js'
import ProductLimit from '@vue3/components/product-listing/filters/ProductLimit.vue'

import BliTabs from '@blibli/blue.tabs/dist/tabs/blue/Tabs'
import BliTab from '@blibli/blue.tabs/dist/tabs/blue/Tab'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'
import BliIconSiAlert from '@blibli/blue-dls-library-icon/dist/Alert'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliOnboardingTooltip from '@blibli/blue.onboarding-tooltip/dist/onboarding-tooltip/blue/OnboardingTooltip'
import BliOnboardingTooltipStepper from '@blibli/blue.onboarding-tooltip/dist/onboarding-tooltip/blue/OnboardingTooltipStepper'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import SellerPenaltyBanner from '@vue3/components/common/SellerPenaltyBanner'

export default {
  name: 'mainTabComponent',
  props: ['isMailSent'],
  data () {
    return {
      currentTab: '',
      mainTabs: productListingConstants.productListingMainTabs,
      subTabItems: productListingConstants.productListingTabs,
      sentMailStatus: false,
      openDialog: false,
      dialogData: {},
      selectedTab: productListingStore().getSelectedListingTab,
      tickerOffSet: 0,
      stepNo: 1,
      penaltyBannerOffSer: 0
    }
  },
  computed: {
    ...mapState(productListingStore, ['getPrimaryFilterCounts', 'getSecondaryFilterCounts', 
      'getSelectedListingTab', 'getTotalOnboardingStep', 'getActiveOnboardingStep',
      'getListingPageOnboardingStep', 'getOnboardingPriorityList']),
    ...mapState(useCommonStore, ['getFeatureSwitchData', 'getBusinessPartner', 'getUserDetails', 'getInternalFeatureSwitchData', 'getSellerPenaltyData', 'getLanguageKey']),
    ...mapState(productOptimisationStore, ['getProductOptimiseCounts']),
    cssVars () {
      return {
        '--tickerOffSet': `${this.tickerOffSet}px`
      }
    },
    isAccessToasterVisible () {
      return this.getUserDetails?.pickupPoints?.length
    },
    isPPAccessFeatureAndMultiPickupEnabled () {
      return commonActions.isPPAccessFeatureAndMultiPickupEnabled()
    },
    isPickupPointThresholdReached () {
      return commonActions.isPickupPointThresholdReached()
    },
    showOnboarding() {
      if (this.stepNo !== this.getListingPageOnboardingStep) {
        return false
      }
      if (this.getOnboardingPriorityList[this.stepNo - 1].showOnboarding) {
        return true
      } else {
        productListingStore().mutateOnboardingSteps('increment', 'listingPageOnboardingStep', this.getOnboardingPriorityList.length + 1)
      }
      return false
    },
    isSellerHavingPenalty () {
      return commonActions.isSellerHavingPenalty()
    }
  },
  watch: {
    isMailSent (newVal) {
      if (newVal) {
        this.sentMailStatus = false
      }
    }
  },
  mounted () {
    this.setProperties()
    if (commonActions.isSellerHavingPenalty()) {
      this.setSellerPenaltyBanner()
    } else {
      this.penaltyBannerOffSet = 0
    }
    mainTabObserver.createObserverForMainTab()
    productOptimisationStore().getOptimiseProductCount(this)
    this.hideOptimiseTab()
    setTimeout(() => {
      this.changeCurrentTab(this.$router.currentRoute.path)
      mainTabObserver.addCallbackToMainTabObserver(this.setProperties)
    }, 1000)
  },
  created(){
    onboardingActions.checkActiveOnboarding(this.getSelectedListingTab === 0 && this.isPPAccessFeatureAndMultiPickupEnabled && this.isAccessToasterVisible, this.stepNo)
  },
  methods: {
    hideOptimiseTab () {
      if (this.getInternalFeatureSwitchData.showProductOptimisations === "false") {
        const indexOfOptimiseTab = this.mainTabs.findIndex(item => item.name === 'ProductOptimisation')
        if (indexOfOptimiseTab !== -1) {
          this.mainTabs.splice(indexOfOptimiseTab, 1)
        }
      }
    },
    setProperties () {
      if(document.getElementById('access-ticker')) {
        this.tickerOffSet = 60
      } else if (this.selectedTab === 4) {
        this.tickerOffSet = -30
      } else {
        this.tickerOffSet = 0
      }
    },
    setSellerPenaltyBanner () {
      if (this.selectedTab === 0 || this.selectedTab === 3) {
        this.penaltyBannerOffSet = 62
      }
    },
    closeUserPicOnboarding () {
      const userPicTickerInfoListingOnboardingCheck = commonService.checkUserIdInCookieExists('userPicTickerVisitedUser', useCommonStore().getUserDetails.userId)
      commonService.setValuesInCookie('userPicTickerVisitedUser', (10 * 365 * 24 * 60 * 60), userPicTickerInfoListingOnboardingCheck.userArr, this.getUserDetails.userId)
      productListingStore().mutateOnboardingSteps('increment','activeOnboardingStep',this.getTotalOnboardingStep)
      productListingStore().mutateOnboardingSteps('increment','listingPageOnboardingStep', this.getOnboardingPriorityList.length + 1)
    },
    skipOnboarding () {
      onboardingActions.skipOnboardingSetCookie((10 * 365 * 24 * 60 * 60))
    },
    notifyMerchantCare () {
      this.$emit('notifyMerchantCare', this.sentMailStatus)
    },
    checkNotificationStatus () {
      useCommonStore().mutateTextLoader(true)
      productListingStore().getMailVisibilityStatus({
        successCB: this.getMailVisibilityStatusSuccess
      })
    },
    getMailVisibilityStatusSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      this.sentMailStatus = response.body.value
    },
    convertCurrency (counts) {
      return commonActions.convertCurrency(counts)
    },
    tabClick (selectedTabIndex) {
      productListingStore().mutateSelectedListingTab(selectedTabIndex)
      this.$router.push({name: this.mainTabs[selectedTabIndex].name})
      if (productListingStore().getSelectedListingTab === 1) {
        this.checkNotificationStatus()
      }
      this.getPrimaryFilterCountsAPI()
    },
    getPrimaryFilterCountsAPI () {
      if (!productListingStore().getPrimaryFilterCounts.callTimestamp || (new Date().getTime() - productListingStore().getPrimaryFilterCounts.callTimestamp) > 5000) {
        productListingStore().getPrimaryFilterCount({vm: this})
      }
      if (productListingStore().getSelectedListingTab === 0 || productListingStore().getSelectedListingTab === 3) {
        this.getSecondaryFilterCountsAPI()
      }
    },
    getSecondaryFilterCountsAPI () {
      let type = ''
      if (productListingStore().getSelectedListingTab === 0) {
        type = 'active'
      } else if (productListingStore().getSelectedListingTab === 3) {
        type = 'inactive'
      } else {
        // do nothing
      }
      if (!productListingStore().getSecondaryFilterCounts.callTimestamp || (new Date().getTime() - productListingStore().getSecondaryFilterCounts.callTimestamp) > 2000) {
        productListingStore().getSecondaryFilterCount({type, vm: this})
      }
    },
    changeCurrentTab () {
      const pathList = window.location.href.split('/')
      const activePagePaths = ['all', 'in-stock', 'out-of-stock',  'suspicious-product-list']
      const inActivePagePaths = ['archived', 'suspended', 'rejected']
      if (activePagePaths.includes(pathList[pathList.length - 1])) {
        productListingStore().mutateSelectedListingTab(0)
        this.selectedTab = 0
      } else if (inActivePagePaths.includes(pathList[pathList.length - 1])) {
        this.selectedTab = 3
        productListingStore().mutateSelectedListingTab(3)
      } else if (pathList[pathList.length - 1] === 'waiting-for-approval'){
        this.selectedTab = 1
        productListingStore().mutateSelectedListingTab(1)
      } else if (pathList[pathList.length - 1] === 'product-optimisation'){
        this.selectedTab = 4
        productListingStore().mutateSelectedListingTab(4)
      } else {
        // for need revision page
        this.selectedTab = 2
        productListingStore().mutateSelectedListingTab(2)
      }
      if (productListingStore().getSelectedListingTab === 1) {
        this.checkNotificationStatus()
      }
      this.getPrimaryFilterCountsAPI()
    }
  },
  components: {
    BliTab,
    BliTabs,
    BliBadge,
    BliIconSiAlert,
    BliBanner,
    BliButton,
    BliOnboardingTooltip,
    BliOnboardingTooltipStepper,
    subTab,
    ProductLimit,
    SellerPenaltyBanner
  }
}
