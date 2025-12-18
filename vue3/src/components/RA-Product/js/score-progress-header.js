import {mapState} from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'
import { refreshDataLayer, pushToDataLayer, getOriginScreen} from "@vue3/utils/tracker.js"
import { useRoute } from "vue-router"

import ScoreProgressBar from '@vue3/components/RA-Product/ScoreProgressBar'
import BliIconSiOpenNew from '@blibli/blue-dls-library-icon/dist/OpenNew'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliOnboardingTooltip from '@blibli/blue-pattern.onboarding-tooltip/dist/onboarding-tooltip/blue-pattern/OnboardingTooltip'

import commonActions from '@vue3/utils/common-actions.js'
import commonService from '@vue3/utils/common-service.js'
import formTrackerData from '@vue3/utils/form-trackers-data.js'

export default {
  name: 'ScoreProgressHeader',
  props: ['pageName', 'productDetailPageLink', 'isNeedCorrection', 'showMassUploadTooltip'],
  data () {
    return {
      showMultiPPTooltip: false,
      route: null
    }
  },
  created () {
    if (commonActions.checkMultiPickupEnabled()) {
      this.checkToshowMultiPPTooltip()
    }
  },
  mounted () {
    this.route = useRoute()
  },
  watch: {
    showMassUploadTooltip (newVal) {
      if (newVal) {
        this.checkToshowMultiPPTooltip()
      }
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getAddProductId', 'getFeatureSwitchData', 'getUserDetails', 'getTrackerUniqueId']),

    getIsPDP () {
      return this.pageName === 'edit' || this.isNeedCorrection || this.pageName === 'view'
    }
  },
  methods: {
    trackUserAction(actionType) {
      const originScreen = getOriginScreen(this.route)
      if (!originScreen) {
        return
      }
      refreshDataLayer()
      pushToDataLayer({
        event: 'button_click',
        params: {
          origin_screen: originScreen,
          component: 'products-adding-option',
          cp1: actionType,
          cp5: this.getTrackerUniqueId
        },
      })
    },
    goToSearch () {
      this.trackUserAction('from_blibli_catalog')
      this.$router.push({name: 'AddProductSearch'})
    },
    checkToshowMultiPPTooltip () {
      const creationOnBoardingCheck = commonService.checkUserIdInCookieExists('creationTutorialVisitedUser', useCommonStore().getUserDetails.userId)
      const creationMultippOnBoardingCheck = commonService.checkUserIdInCookieExists('multipPpTutorialVisitedUser', useCommonStore().getUserDetails.userId)
      if (creationOnBoardingCheck.isUserExist && !creationMultippOnBoardingCheck.isUserExist && this.showMassUploadTooltip) {
        this.showMultiPPTooltip = true
        commonService.setValuesInCookie('multipPpTutorialVisitedUser', (10 * 365 * 24 * 60 * 60), creationMultippOnBoardingCheck.userArr, this.getUserDetails.userId)
      }
    },
    closeMultiPPOnBoarding () {
      this.showMultiPPTooltip = !this.showMultiPPTooltip
    },
    goToMassUpload () {
      formTrackerData.addBulkProduct('bulk-upload-using-excel', 'bulk-upload', 'search', 'add-bulk-product-from-upload-excel', [{'id': '', 'cd_3': this.getAddProductId}])
      this.trackUserAction('mass_upload')
      if (!this.getFeatureSwitchData.unifiedBulkUploadSwitch) {
        this.$router.push({ name: 'All', query: {'add-bulk-product': true} })
        location.reload()
      } else {
        this.$router.push({name: 'uploadTemplate'})
      }
    }
  },
  components: {
    ScoreProgressBar,
    BliIconSiOpenNew,
    BliButton,
    BliOnboardingTooltip
  }
}
