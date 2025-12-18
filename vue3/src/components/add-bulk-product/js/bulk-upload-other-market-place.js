import BliIconSiChevronUp from '@blibli/blue-dls-library-icon/dist/ChevronUp'
import BliIconSiChevronDown from '@blibli/blue-dls-library-icon/dist/ChevronDown'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliDropdown from '@blibli/blue.dropdown/dist/dropdown/blue/Dropdown'
import BliDropdownTrigger from '@blibli/blue.dropdown/dist/dropdown/blue/DropdownTrigger'
import BliLists from '@blibli/blue.lists/dist/lists/blue/Lists'
import BliList from '@blibli/blue.lists/dist/lists/blue/List'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'
import BliOnboardingTooltip from '@blibli/blue.onboarding-tooltip/dist/onboarding-tooltip/blue/OnboardingTooltip'
import BliOnboardingTooltipStepper from '@blibli/blue.onboarding-tooltip/dist/onboarding-tooltip/blue/OnboardingTooltipStepper'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'

import OtherMarketPlaceStep1 from '../OtherMarketPlaceStep1.vue'
import OtherMarketPlaceStep2 from '../OtherMarketPlaceStep2.vue'
import OtherMarketPlaceStep3 from '../OtherMarketPlaceStep3.vue'
import commonActions from '@vue3/utils/common-actions'
import commonService from '@vue3/utils/common-service'
import { useCommonStore } from '@vue3/store/module/common-store'
import { mapState } from 'pinia'
import { useRoute } from 'vue-router'
import { refreshDataLayer, pushToDataLayer, getOriginScreen, getComponentName } from '@vue3/utils/tracker'

import { uploadBannerContent, marketList } from '@vue3/app-constants/bulk-other-market-place.constants'
import { TRACKER_IDS } from '@vue3/app-constants/tracker-ids'

let navigationReferrer = null

export default {
  name: 'BulkUploadOtherMarketPlace',
  data() {
    return {
      isBannerExpanded: true,
      selectedMarket: [this.$t('other_marketplace.shopee')],
      isMaxProductLimitReached: false,
      step1FileInProgress: false,
      step3FileInProgress: false,
      marketList,
      uploadBannerContent,
      onboardingConfig: {
        isActive: false,
        currentStep: 1,
        totalSteps: 4
      },
      referrerUrl: null,
      navigationSource: 'direct',
      route: null
    }
  },
  beforeRouteEnter (to, from, next) {
    if (from && from.path && from.path !== '/') {
      navigationReferrer = window.location.origin + from.path
    } else {
      navigationReferrer = null
    }
    next()
  },
  created() {
    this.initializeTrackerUniqueId()
    this.determineNavigationSource()
  },
  mounted() {
    this.route = useRoute()
    if (this.isOtherMarketPlaceUploadEnabled) {
      this.$router.push({ name: 'uploadFromMarketplace' })
    } else {
      this.$router.push({ name: 'unauthorized' })
    }
    this.checkToShowMarketPlaceOnboarding()
    this.trackSectionView()
  },
  computed: {
    ...mapState(useCommonStore, ['getTrackerUniqueId']),
    isMaximumProductLimitReached () {
      this.isMaxProductLimitReached = commonActions.isMaximumProductLimitReached()
      return commonActions.isMaximumProductLimitReached()
    },
    isOtherMarketPlaceUploadEnabled () {
      return commonActions.isOtherMarketPlaceUploadEnabled()
    }
  },
  methods: {
    initializeTrackerUniqueId() {
      if (!this.getTrackerUniqueId) {
        const uniqueId = commonActions.generateRandomUniqueId()
        useCommonStore().mutateTrackerUniqueId(uniqueId)
      }
    },
    determineNavigationSource() {
      this.referrerUrl = navigationReferrer

      if (this.referrerUrl && this.referrerUrl.includes('/product/')) {
        this.navigationSource = 'button'
        return
      }

      const navEntries = performance.getEntriesByType('navigation')
      if (navEntries.length > 0 && navEntries[0].type === 'reload') {
        this.navigationSource = 'reload'
        return
      }

      this.navigationSource = 'direct'
    },
    getCp1Value() {
      const currentUrl = window.location.href
      return `${this.navigationSource}$${currentUrl}`
    },
    trackSectionView() {
      const originScreen = getOriginScreen(this.route)
      const componentName = getComponentName(this.route)
      const cp1 = this.getCp1Value()

      refreshDataLayer()
      pushToDataLayer({
        event: 'section_view',
        params: {
          origin_screen: originScreen,
          component: componentName,
          cp1: cp1,
          cp5: this.getTrackerUniqueId,
          trms_id: TRACKER_IDS.BULK_UPLOAD_MARKETPLACE_DROPDOWN
        }
      })
    },
    trackDropdownClick() {
      const originScreen = getOriginScreen(this.route)
      const componentName = getComponentName(this.route)

      refreshDataLayer()
      pushToDataLayer({
        event: 'button_click',
        params: {
          origin_screen: originScreen,
          component: `${componentName}$upload_from`,
          cp1: 'upload_from',
          cp5: this.getTrackerUniqueId,
          trms_id: TRACKER_IDS.BULK_UPLOAD_MARKETPLACE_ONBOARDING
        }
      })
    },
    toggleBanner() {
      this.isBannerExpanded = !this.isBannerExpanded
    },
    redirectToListing () {
      this.$router.push({ name: 'activeDefaultPage' })
    },
    handleStep1Progress(status) {
      this.step1FileInProgress = status
    },
    handleStep3Progress(status) {
      this.step3FileInProgress = status
    },
    checkToShowMarketPlaceOnboarding() {
      const showOnboardingCheck = commonService.checkUserIdInCookieExists('bulkUploadMarketplaceVisitedUser', useCommonStore().getUserDetails.userId)
      if (!showOnboardingCheck.isUserExist) {
        this.onboardingConfig.isActive = true
        this.onboardingConfig.currentStep = 1
      }
    },
    closeMarketPlaceOnboarding() {
      this.onboardingConfig.isActive = false
      const showOnboardingCheck = commonService.checkUserIdInCookieExists('bulkUploadMarketplaceVisitedUser', useCommonStore().getUserDetails.userId)
      commonService.setValuesInCookie('bulkUploadMarketplaceVisitedUser', (10 * 365 * 24 * 60 * 60), showOnboardingCheck.userArr, useCommonStore().getUserDetails.userId)
    },
    handleNextStep() {
      if (this.onboardingConfig.currentStep < this.onboardingConfig.totalSteps) {
        this.onboardingConfig.currentStep++
        this.$nextTick(() => {
          this.scrollToOnboardingStep()
        })
      } else {
        this.closeMarketPlaceOnboarding()
      }
    },
    handlePreviousStep() {
      if (this.onboardingConfig.currentStep > 1) {
        this.onboardingConfig.currentStep--
        this.$nextTick(() => {
          this.scrollToOnboardingStep()
        })
      }
    },
    scrollToOnboardingStep() {
      if (this.onboardingConfig.currentStep === 1) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else if (this.onboardingConfig.currentStep === 2) {
        const uploadSection = document.querySelector('.marketplace__upload_content_left')
        if (uploadSection) {
          uploadSection.scrollIntoView({ behavior: 'smooth', block: 'center' })
        }
      } else if (this.onboardingConfig.currentStep >= 3) {
        const rightSection = document.querySelector('.marketplace__upload_content_right')
        if (rightSection) {
          rightSection.scrollIntoView({ behavior: 'smooth', block: 'center' })
        }
      }
    }
  },
  components: {
    BliIconSiChevronUp,
    BliIconSiChevronDown,
    BliBanner,
    BliDropdown,
    BliDropdownTrigger,
    BliLists,
    BliList,
    BliBadge,
    BliOnboardingTooltip,
    BliOnboardingTooltipStepper,
    BliButton,
    OtherMarketPlaceStep1,
    OtherMarketPlaceStep2,
    OtherMarketPlaceStep3
  },
}
