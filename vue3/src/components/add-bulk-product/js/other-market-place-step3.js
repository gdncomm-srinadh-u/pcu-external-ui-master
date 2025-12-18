import BliUploader from '@blibli/blue.uploader/dist/uploader/blue/Uploader'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliOnboardingTooltip from '@blibli/blue.onboarding-tooltip/dist/onboarding-tooltip/blue/OnboardingTooltip'
import BliOnboardingTooltipStepper from '@blibli/blue.onboarding-tooltip/dist/onboarding-tooltip/blue/OnboardingTooltipStepper'

import {useCommonStore} from '@vue3/store/module/common-store'
import {bulkProductStore} from '@vue3/store/module/bulk-product.store.js'
import {productListingStore} from '@vue3/store/module/product-listing-store'
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { mapState } from 'pinia'
import { refreshDataLayer, pushToDataLayer, getOriginScreen, getComponentName } from '@vue3/utils/tracker'
import commonAction from '@vue3/utils/common-actions'
import DlsDialogBox from '@vue3/components/common/DLSDialogBox'
import { TRACKER_IDS } from '@vue3/app-constants/tracker-ids'

export default {
  name: 'OtherMarketPlaceStep3',
  props: {
    isMaxProductLimitReached: Boolean,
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
  emits: ['file-progress-status', 'close-onboarding', 'next-step', 'back-step'],
  data() {
    return {
      file: {
        name: '',
        data: null
      },
      signedUrlRes: {},
      callUploadFile: false,
      currentState: {
        error: false,
        reload: false,
        loading: false,
        removable: true,
        helpText: computed(() => this.getHelpText)
      },
      isFileInProgress: false,
      openSubmitPopup: false,
      dialogData: {},
      shouldShowToaster: true,
      route: null
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getTrackerUniqueId']),
    getHelpText() {
      return this.currentState?.error ? this.$t('product-listing.bulk_update.file_size_error') : ''
    },
    isSubmitDisabled () {
      return !this.file.name || this.isFileInProgress || this.isMaxProductLimitReached
    }
  },
  created() {
    this.checkBulkProcessInQueue(false)
  },
  mounted() {
    this.route = useRoute()
  },
  methods: {
    handleLastStep() {
      this.$emit('close-onboarding')
    },
    trackEvent(cp1, componentSuffix = '', trmsId = '') {
      const originScreen = getOriginScreen(this.route)
      const componentName = getComponentName(this.route)
      const component = componentSuffix ? `${componentName}${componentSuffix}` : componentName

      refreshDataLayer()
      pushToDataLayer({
        event: 'button_click',
        params: {
          origin_screen: originScreen,
          component: component,
          cp1: cp1,
          cp5: this.getTrackerUniqueId,
          trms_id: trmsId
        }
      })
    },
    uploadConvertedFile (files) {
      if (Object.values(files).length) {
        const allowedExtensions = /(\.xlsm|\.xlsx|\.xls)$/i
        this.currentState.error = !this.checkFileSize(files.file)
        if (allowedExtensions.exec(Object.values(files)[0].name) && !this.currentState.error) {
          this.trackEvent('select_file', '$upload_converted_file', TRACKER_IDS.STEP3_SELECT_FILE)
          this.currentState.error = false
          this.file.name = Object.values(files)[0].name
          this.file.data = Object.values(files)[0]
          this.getSignedUrl()
        } else {
          this.deleteConvertedFile()
        }
      }
    },
    checkFileSize (fileData) {
      return Math.round(fileData.size / 1000000) <= 25
    },
    getSignedUrl () {
      this.signedUrlRes = {}
      useCommonStore().mutateTextLoader(true)
      bulkProductStore().getSignedUrl({
        reqBody: {
          fileName: this.file.name,
          processType: 'CONVERTED_UPLOAD'
        },
        successCB: this.getSignedUrlSuccess,
        vm: this
      })
    },
    getSignedUrlSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      this.signedUrlRes = response
      if (this.callUploadFile) {
        this.callUploadFile = false
        useCommonStore().mutateTextLoader(true)
        this.processUploadFile()
      }
    },
    async uploadExcelToSignedUrl() {
      try {
        const file = this.file?.data
        const arrayBuffer = await file.arrayBuffer()
        const response = await fetch(this.signedUrlRes.signedUrl, {
          method: 'PUT',
          body: arrayBuffer
        })
        if (!response.ok) {
          useCommonStore().mutateTextLoader(false)
          throw new Error(`Upload failed: ${response.status} ${response.statusText}`);
        }
        return response
      } catch (error) {
        useCommonStore().mutateTextLoader(false)
        console.error('Error uploading excel:', error)
        commonAction.showDLSToaster(this, 'danger', error)
        throw error
      }
    },
    deleteConvertedFile () {
      this.file = {
        name: '',
        data: null
      }
      this.$refs.uploader.files = []
    },
    submitConvertedFile () {
      this.trackEvent('upload_converted_file_submit', '$upload_converted_file', TRACKER_IDS.STEP3_SUBMIT)
      this.openSubmitPopup = true
      this.dialogData = {
        type: 'alert',
        width: 'small',
        title: this.$t('other_marketplace.submit_file'),
        text: this.$t('other_marketplace.submit_popup_text'),
        cancelButtonText: this.$t('add-bulk-product.back'),
        confirmButtonText: this.$t('other_marketplace.submit'),
        confirmAction: this.closeSubmitDialogBox
      }
    },
    trackConfirmationPopup(actionType) {
      const cp1 = actionType === 'confirm' ? 'upload_converted_file_submit' : 'upload_converted_file_submit_back'
      this.trackEvent(cp1, '$upload_converted_file_confirmation', TRACKER_IDS.STEP3_CONFIRMATION)
    },
    closeSubmitDialogBox (data) {
      this.trackConfirmationPopup(data.type)
      this.openSubmitPopup = false
      if (data.type === 'confirm') {
        this.callUploadFile = true
        this.checkBulkProcessInQueue()
      }
    },
    checkBulkProcessInQueue (showToaster = true) {
      this.shouldShowToaster = showToaster
      useCommonStore().mutateTextLoader(true)
      productListingStore().checkBulkProcessInQueue({
        params: {bulkProcessType: 'ConvertedProductCreationUpload'},
        successCB: this.checkBulkProcessInQueueSuccess,
        vm: this
      })
    },
    checkBulkProcessInQueueSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      if (!response?.value) {
        return
      }
      const canProcessFile = response.value.bulkUpdateStatusFlag
      if (canProcessFile) {
        this.setFileProgressStatus(false)
        if (this.callUploadFile) {
          this.uploadFile()
        }
        return
      }
      if (!this.callUploadFile) {
        this.setFileProgressStatus(true)
      }
      if (this.shouldShowToaster) {
        commonAction.showDLSToaster(this, 'danger', this.$t('product-listing.bulk_update.previous_file_inprogress'))
      }
    },
    setFileProgressStatus (inProgress) {
      this.isFileInProgress = inProgress
      this.$emit('file-progress-status', inProgress)
    },
    async uploadFile () {
      this.callUploadFile = false
      useCommonStore().mutateTextLoader(true)
      try {
        if (this.signedUrlRes?.signedUrl && (new Date() < new Date(this.signedUrlRes?.expiresAt))) {
          await this.processUploadFile()
        } else {
          this.callUploadFile = true
          useCommonStore().mutateTextLoader(false)
          this.getSignedUrl()
          return
        }
      } catch (error) {
        useCommonStore().mutateTextLoader(false)
        this.callUploadFile = false
        console.error('Error in uploadBasicInfoTemplate:', error)
      }
    },
    async processUploadFile () {
      try {
        await this.uploadExcelToSignedUrl()
        productListingStore().templateBulkUploadAll({
          reqBody: [this.file.name],
          param: {processType: 'ConvertedProductCreationUpload'},
          successCB: () => {
            useCommonStore().mutateTextLoader(false)
            location.reload()
          },
          errorCB: () => {
          },
          vm: this
        })
      } catch (error) {
        useCommonStore().mutateTextLoader(false)
        this.callUploadFile = false
        console.error('Error in processUploadFile:', error)
      }
    }
  },
  components: {
    BliUploader,
    BliButton,
    DlsDialogBox,
    BliOnboardingTooltip,
    BliOnboardingTooltipStepper
  }
}
