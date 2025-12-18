import {mapState} from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'
import {bulkProductStore} from '@vue3/store/module/bulk-product.store.js'
import { useRoute } from 'vue-router'
import { refreshDataLayer, pushToDataLayer, getOriginScreen, getComponentName } from '@vue3/utils/tracker'
import { TRACKER_IDS } from '@vue3/app-constants/tracker-ids'

import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliTable from '@blibli/blue.table/dist/table/blue/Table'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'
import BliOnboardingTooltip from '@blibli/blue.onboarding-tooltip/dist/onboarding-tooltip/blue/OnboardingTooltip'
import BliOnboardingTooltipStepper from '@blibli/blue.onboarding-tooltip/dist/onboarding-tooltip/blue/OnboardingTooltipStepper'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'

import {bulkEstimationIntervalThreshold} from '@vue3/app-constants/bulk-product.constants'
import {otherMarketPlaceDefaultParams} from '@vue3/app-constants/bulk-other-market-place.constants'
import commonActions from '@vue3/utils/common-actions'

export default {
  name: 'OtherMarketPlaceStep2',
  props: {
    onboardingConfig: {
      type: Object,
      required: true,
      default: () => ({
        isActive: false,
        currentStep: 1,
        totalSteps: 4
      })
    }
  },
  emits: ['close-onboarding', 'next-step', 'back-step'],
  data() {
    return {
      titles: ['file_name', 'created_product', 'status', 'action'],
      params: {...otherMarketPlaceDefaultParams},
      fetchInterval: null,
      estimationInterval: null,
      fetchEstimationsInterval: null,
      route: null
    }
  },
  mounted() {
    this.route = useRoute()
    this.getOtherMarketPlaceUploadedFiles()
  },
  computed: {
    ...mapState(useCommonStore, ['getFeatureSwitchData', 'getTrackerUniqueId']),
    ...mapState(bulkProductStore, ['getUploadedFiles', 'getUploadedFileList']),
  },
  methods: {
    trackAction(actionName) {
      const originScreen = getOriginScreen(this.route)
      const componentName = getComponentName(this.route)

      refreshDataLayer()
      pushToDataLayer({
        event: 'button_click',
        params: {
          origin_screen: originScreen,
          component: `${componentName}$track_upload_status`,
          cp1: actionName,
          cp5: this.getTrackerUniqueId,
          trms_id: TRACKER_IDS.STEP2_DOWNLOAD_TEMPLATE
        }
      })
    },
    viewHistory () {
      this.trackAction('view_history')
      const routeData = this.$router.resolve({name: 'uploadUploadedFiles'})
      window.open(routeData.href, '_blank')
    },
    getOtherMarketPlaceUploadedFiles () {
      this.clearAllIntervals()
      this.params.estimationsNeeded = true
      useCommonStore().mutateTextLoader(true)
      bulkProductStore().fetchUploadedFiles({
        params: this.params,
        bulkProcessType: 'ExternalProductCreationUpload',
        vm: this,
        successCB: this.fetchUploadedFilesSuccess
      })
    },
    fetchUploadedFilesSuccess () {
      useCommonStore().mutateTextLoader(false)
      if (!useCommonStore().getFeatureSwitchData.bulkEstimationIntervalLimit || this.getFeatureSwitchData.bulkEstimationIntervalLimit > bulkEstimationIntervalThreshold) {
        this.getEstimatedRemainingMinutes()
      }
      if (useCommonStore().getFeatureSwitchData.bulkEstimationIntervalLimit) {
        this.fetchInProgressFileMinutes()
      }
      this.fetchInterval = setInterval(() => {
        const inProgressFiles = this.getUploadedFiles.content.filter(file => !file.isProcessCompleted && file.status === 'IN_PROGRESS')
        if (inProgressFiles.length) {
          const bulkProcessCodes = inProgressFiles.map(file => file.bulkProcessCode).toString()
          this.params.page = 0
          this.fetchInProgressFileStatus(bulkProcessCodes, inProgressFiles.length)
        } else {
          clearInterval(this.fetchInterval)
        }
      }, this.getFeatureSwitchData.bulkListingIntervalLimit || 6000)
    },
    getEstimatedRemainingMinutes () {
      this.estimationInterval = setInterval(() => {
        const uploadedFiles = bulkProductStore().getUploadedFiles.content
        let isAnyFileInprogress = false
        for (let i = 0; i < uploadedFiles.length; i++) {
          if (uploadedFiles[i].estimatedRemainingMinutes && uploadedFiles[i].estimatedRemainingMinutes > 1) {
            isAnyFileInprogress = true
            bulkProductStore().mutateRemainingMinutes({fileIndex: i, estimatedRemainingMinutes: uploadedFiles[i].estimatedRemainingMinutes - 1})
          } else if (uploadedFiles[i].estimatedRemainingMinutes === 1) {
            isAnyFileInprogress = true
            this.fetchInProgressFileStatus(uploadedFiles[i].bulkProcessCode, undefined, true)
          }
        }
        if (!isAnyFileInprogress) {
          clearInterval(this.estimationInterval)
        }
      }, 1000 * 60)
    },
    fetchInProgressFileMinutes () {
      this.fetchEstimationsInterval = setInterval(() => {
        const uploadedFiles = bulkProductStore().getUploadedFiles.content
        let isAnyFileInprogress = false
        for (let i = 0; i < uploadedFiles.length; i++) {
          if (uploadedFiles[i].estimatedRemainingMinutes && uploadedFiles[i].estimatedRemainingMinutes > 1) {
            isAnyFileInprogress = true
            this.fetchInProgressFileStatus(uploadedFiles[i].bulkProcessCode, undefined, true)
          }
        }
        if (!isAnyFileInprogress) {
          clearInterval(this.fetchEstimationsInterval)
        }
      }, this.getFeatureSwitchData.bulkEstimationIntervalLimit || (60 * 1000))
    },
    fetchInProgressFileStatus (bulkProcessCodes, inProgressFilesCount, estimationsNeeded = false) {
      bulkProductStore().fetchInProgressFileStatus({
        params: {...this.params, bulkProcessCodes, estimationsNeeded},
        bulkProcessType: 'ExternalProductCreationUpload',
        fetchInterval: this.fetchInterval,
        inProgressFilesCount
      })
    },
    getFormattedDate (longValue) {
      return commonActions.getFormattedDate(longValue)
    },
    getFormattedTime (longValue) {
      return commonActions.getFormattedTime(longValue)
    },
    clearAllIntervals () {
      this.fetchInterval && clearInterval(this.fetchInterval)
      this.estimationInterval && clearInterval(this.estimationInterval)
      this.fetchEstimationsInterval && clearInterval(this.fetchEstimationsInterval)
    }
  },
  unmounted() {
    this.clearAllIntervals()
  },
  components: {
    BliButton,
    BliTable,
    BliBadge,
    BliOnboardingTooltip,
    BliOnboardingTooltipStepper
  }
}
