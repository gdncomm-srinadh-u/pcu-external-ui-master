import {mapState} from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'
import i18n from '@vue3/i18n'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliOnboardingTooltip from '@blibli/blue-pattern.onboarding-tooltip/dist/onboarding-tooltip/blue-pattern/OnboardingTooltip'
import BliOnboardingTooltipStepper from '@blibli/blue-pattern.onboarding-tooltip/dist/onboarding-tooltip/blue-pattern/OnboardingTooltipStepper'

import gtm from '@vue3/utils/GTMTrackerService'

export default {
  name: 'AssistantComponent',
  data () {
    return {
      showImage: false,
      pageNamevalidator: '',
      pageNumberValidator: 0,
      activeStep: 1,
      totalStep: 0
    }
  },
  computed: {
    ...mapState(useCommonStore, ['pagesName', 'getPageNumber', 'getUserDetails']),
    limiter () {
      if ((this.pageNumberValidator !== this.getPageNumber) || (this.pageNamevalidator !== this.pagesName)) {
        this.pageNumberValidator = this.getPageNumber
        this.pageNamevalidator = this.pagesName
      }
      if (!this.pagesName || !this.getPageNumber) {
        return 0
      }
      return Object.keys(i18n.global.messages.value[i18n.global.locale.value]['assistance'][this.pagesName][`page${this.getPageNumber}`]).length
    },
    assistantMessage () {
      const messageWithoutMerchantName = `assistance.${this.pagesName}.page${this.getPageNumber}.msg${this.activeStep}`
      if (messageWithoutMerchantName === 'assistance.search-prd.page1.msg1') {
        const localeMessage = i18n.global.messages.value[i18n.global.locale.value]
        const msg1 = `Hello ${this.getUserDetails.mode.name}!`
        const msg2 = localeMessage['assistance'][this.pagesName][`page${this.getPageNumber}`][`msg${this.activeStep}`]
        return `${msg1} ${msg2}`
      }
      return i18n.global.messages.value[i18n.global.locale.value]['assistance'][this.pagesName][`page${this.getPageNumber}`][`msg${this.activeStep}`]
    }
  },
  created () {
    this.totalStep = this.limiter
  },
  methods: {
    imageDisplay () {
      this.showImage = true
      gtm.triggerGtmEvent('marcia-product-search-toggle', true)
    },
    goToBackStep () {
      this.activeStep--
      gtm.triggerGtmEvent('marcia-product-search-next-back', this.pagesName, -1)
    },
    closeTooltip () {
      if (this.activeStep === 1 || this.activeStep !== this.totalStep) {
        this.activeStep++
        gtm.triggerGtmEvent('marcia-product-search-next-back', this.pagesName, 1)
      } else {
        this.showImage = false
        this.activeStep = 1
        gtm.triggerGtmEvent('marcia-product-search-toggle', false)
      }
    }
  },
  components: {
    BliButton,
    BliOnboardingTooltip,
    BliOnboardingTooltipStepper
  }
}
