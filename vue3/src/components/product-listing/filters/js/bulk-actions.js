import {productListingStore} from '@vue3/store/module/product-listing-store'
import {useCommonStore} from '@vue3/store/module/common-store'
import { mapState } from 'pinia'
import {refreshDataLayer, pushToDataLayer, getOriginScreen, getComponentName} from '@vue3/utils/tracker.js'
import { useRoute } from 'vue-router'
import { TRACKER_IDS } from '@vue3/app-constants/tracker-ids'

import ClickOutside from '@vue3/directives/click-outside'

import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliIconSiChevronUp from '@blibli/blue-dls-library-icon/dist/ChevronUp'
import BliIconSiChevronDown from '@blibli/blue-dls-library-icon/dist/ChevronDown'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'
import BliOnboardingTooltip from '@blibli/blue.onboarding-tooltip/dist/onboarding-tooltip/blue/OnboardingTooltip'
import BliOnboardingTooltipStepper from '@blibli/blue.onboarding-tooltip/dist/onboarding-tooltip/blue/OnboardingTooltipStepper'
import commonActions from '@vue3/utils/common-actions'
import commonService from '@vue3/utils/common-service.js'
import onboardingActions from '@vue3/utils/onboarding-actions'

export default {
  name: 'BulkActions',
  props: ['bulkActionOptions'],
  data () {
    return {
      showBulkOptions: false,
      showSuboptions: [],
      stepNo: 2,
      route: null
    }
  },
  computed:{
    ...mapState(useCommonStore,['getUserDetails']),
    ...mapState(productListingStore,['getTotalOnboardingStep','getListingPageOnboardingStep',
      'getActiveOnboardingStep', 'getOnboardingPriorityList']),
    showOnboarding () {
      if (this.stepNo !== this.getListingPageOnboardingStep) {
        return false
      }
      if (this.getOnboardingPriorityList[this.stepNo - 1].showOnboarding) {
        this.$emit('qrOnboardingMasking', true)
        return true
      } else {
        productListingStore().mutateOnboardingSteps('increment', 'listingPageOnboardingStep',this.getOnboardingPriorityList.length + 1)
      }
      return false
    }
  },
  created() {
    onboardingActions.checkActiveOnboarding(true, this.stepNo)
  },
  mounted () {
    this.route = useRoute()
  },
  methods: {
    pushTrackerEvent(action, trmsId = '') {
      const originScreen =  getOriginScreen(this.route)
      if (!originScreen) {
        return
      }
      const params = {
        origin_screen: originScreen,
        component: getComponentName(this.route),
        cp1: 'click_mass_action',
        cp2: action
      }
      if (trmsId) {
        params.trms_id = trmsId
      }
      refreshDataLayer()
      pushToDataLayer({
        event: "button_click",
        params: params
      })
    },
    showSelect () {
      this.showBulkOptions = !this.showBulkOptions
      if (!this.showBulkOptions) {
        this.showSuboptions = []
      }
    },
    hideSelect () {
      this.showBulkOptions = false
      this.showSuboptions = []
    },
    hideQrOnboarding() {
      this.$emit('qrOnboardingMasking', false)
      const cookieCheck = commonService.checkUserIdInCookieExists('QrCodeGenerationTutuorial', this.getUserDetails.userId)
      commonService.setValuesInCookie('QrCodeGenerationTutuorial', (10 * 365 * 24 * 60 * 60), cookieCheck.userArr, this.getUserDetails.userId)
      productListingStore().mutateOnboardingSteps('increment','activeOnboardingStep',this.getTotalOnboardingStep)
      productListingStore().mutateOnboardingSteps('increment','listingPageOnboardingStep', this.getOnboardingPriorityList.length + 1)
    },
    backToPreviousOnboarding() {
      this.$emit('qrOnboardingMasking', false)
      onboardingActions.getPreviousOnboarding()
    },
    selectedOption (option) {
      if (option.childNodes) {
        this.pushTrackerEvent(this.getActionNameForTracker(option.value), this.getTrmsIdForAction(option.value))

        if (this.showSuboptions.includes(option.name)) {
          const index = this.showSuboptions.indexOf(option.name)
          this.showSuboptions.splice(index, 1)
        } else {
          this.showSuboptions.push(option.name)
        }
      } else {
        if (option.value === 'downloadAll') {
          useCommonStore().mutateTextLoader(true)
          this.pushTrackerEvent(this.getActionNameForTracker('downloadAll'), this.getTrmsIdForAction('downloadAll'))
          productListingStore().checkBulkProcessInQueue({
            params: {bulkProcessType: 'PRODUCT', type: 'DOWNLOAD'},
            successCB: this.checkBulkProcessInQueueSuccess,
            vm: this
          })
        } else {
          this.pushTrackerEvent(this.getActionNameForTracker(option.value), this.getTrmsIdForAction(option.value))
          this.$emit('bulkAction', option.value)
        }
        this.hideSelect()
      }
    },
    getActionNameForTracker (selectedOptionName) {
      let performedActionName = ''
      switch (selectedOptionName) {
        case 'downloadAll':
          performedActionName = 'download$all'
          break
        case 'downloadSelected':
          performedActionName = 'download$selected'
          break
        case 'deleteSelected':
          performedActionName = 'archive$selected'
          break
        case 'archiveUsingExcel':
          performedActionName = 'archive$using_excel'
          break
        case 'updateUsingExcel':
          performedActionName = 'update_using_excel'
          break
        case 'massUpload':
          performedActionName = 'mass_upload'
          break
        case 'usingBlibliTemplate':
          performedActionName = 'mass_upload$update_using_excel'
          break
        case 'usingOtherMarketplaceTemplate':
          performedActionName = 'mass_upload$update_using_other_market_place'
          break
        case 'createQr':
          performedActionName = 'qr_code'
          break
        default:
          break
      }
      return performedActionName
    },
    getTrmsIdForAction (selectedOptionName) {
      return ['massUpload', 'usingBlibliTemplate', 'usingOtherMarketplaceTemplate'].includes(selectedOptionName)
        ? TRACKER_IDS.MASS_UPLOAD
        : ''
    },
    checkBulkProcessInQueueSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      if (response && response.value && !response.value.pendingRequestsCount) {
        this.$emit('bulkAction', 'downloadAll')
      } else {
        commonActions.showDLSToaster(this, 'danger', this.$t('product-listing.bulk-download-error'))
      }
    }
  },
  directives: {
    ClickOutside
  },
  components: {
    BliButton,
    BliIconSiChevronUp,
    BliIconSiChevronDown,
    BliOnboardingTooltip,
    BliOnboardingTooltipStepper,
    BliBadge
  }
}
