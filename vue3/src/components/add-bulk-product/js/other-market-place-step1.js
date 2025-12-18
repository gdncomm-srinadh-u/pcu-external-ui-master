import BliUploader from '@blibli/blue.uploader/dist/uploader/blue/Uploader'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliRadio from '@blibli/blue.radio/dist/radio/blue/Radio'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliIconSiCircleCheck from '@blibli/blue-dls-library-icon/dist/CircleCheck'
import BliIconSiChevronUp from '@blibli/blue-dls-library-icon/dist/ChevronUp'
import BliIconSiChevronDown from '@blibli/blue-dls-library-icon/dist/ChevronDown'
import BliIconSiAlert from '@blibli/blue-dls-library-icon/dist/Alert'
import BliOnboardingTooltip from '@blibli/blue.onboarding-tooltip/dist/onboarding-tooltip/blue/OnboardingTooltip'
import BliOnboardingTooltipStepper from '@blibli/blue.onboarding-tooltip/dist/onboarding-tooltip/blue/OnboardingTooltipStepper'

import { useCommonStore } from '@vue3/store/module/common-store'
import { bulkProductStore } from '@vue3/store/module/bulk-product.store.js'
import { productListingStore } from '@vue3/store/module/product-listing-store'
import { computed } from 'vue'
import commonAction from '@vue3/utils/common-actions'
import PickupPointDropdown from '@vue3/components/RA-Product/PickupPointDropdown'
import DlsDialogBox from '@vue3/components/common/DLSDialogBox'
import { useRoute } from 'vue-router'
import { mapState } from 'pinia'
import { refreshDataLayer, pushToDataLayer, getOriginScreen, getComponentName } from '@vue3/utils/tracker'
import { TRACKER_IDS } from '@vue3/app-constants/tracker-ids'

import raProductConstants from '@vue3/app-constants/ra-product-constants'
import { otherMarketPlaceSections, otherMarketPlaceFileNames, otherMarketPlaceTrackerCp1 } from '@vue3/app-constants/bulk-other-market-place.constants'

export default {
  name: "OtherMarketPlaceStep1",
  components: {
    BliButton,
    BliUploader,
    BliRadio,
    BliBanner,
    BliIconSiCircleCheck,
    BliIconSiChevronUp,
    BliIconSiChevronDown,
    BliIconSiAlert,
    PickupPointDropdown,
    DlsDialogBox,
    BliOnboardingTooltip,
    BliOnboardingTooltipStepper,
  },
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
      sections: JSON.parse(JSON.stringify(otherMarketPlaceSections)),
      selectedPickupOption: 'singlePickupPoint',
      selectedPickupPoint: null,
      pickupPointsList: {
        content: [],
        metadata: {}
      },
      selectedPickupPointCode: {},
      singlePickupPopupDetails: {
        content: [],
        metadata: {}
      },
      signedUrlRes: {},
      callUploadFile: false,
      isFileInProgress: false,
      zippedFile: null,
      openSubmitPopup: false,
      dialogData: {},
      hasMultiplePickupPoints: false,
      pickupDropdownKey: false,
      shouldShowToaster: true,
      route: null
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getTrackerUniqueId']),
    isMultiPickupEnabled() {
      return commonAction.checkMultiPickupEnabled()
    },
    isSubmitEnabled() {
      const allSectionsCompleted = this.sections.every(section => section.isCompleted)
      const noErrors = this.sections.every(section => !section.currentState.error)
      const noPendingFile = !this.isFileInProgress

      const baseCondition = allSectionsCompleted && noErrors && noPendingFile

      if (this.hasMultiplePickupPoints && this.selectedPickupOption === 'singlePickupPoint') {
        return baseCondition && this.selectedPickupPoint
      }
      return baseCondition && !this.isMaxProductLimitReached
    },
    fileSizeLimit() {
      return useCommonStore().getFeatureSwitchData?.externalBulkUploadFileSizeLimit || 5
    },
    getHelpText() {
      return (section) => section?.currentState?.error ? this.$t('other_marketplace.file_size_error', { size: this.fileSizeLimit }) : ""
    }
  },
  created() {
    this.sections.forEach(section => {
      section.currentState.helpText = computed(() => this.getHelpText(section))
    })
    this.checkBulkProcessInQueue(false)
    this.fetchPickupPoints()
  },
  mounted() {
    this.route = useRoute()
  },
  methods: {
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
    trackFileSelection(sectionId) {
      const cp1 = otherMarketPlaceTrackerCp1[sectionId]
      this.trackEvent(cp1, '$upload_template', TRACKER_IDS.STEP1_SELECT_FILE)
    },
    trackSubmit() {
      this.trackEvent('upload_template_submit', '$upload_template', TRACKER_IDS.STEP1_SUBMIT)
    },
    trackConfirmationPopup(actionType) {
      const cp1 = actionType === 'confirm' ? 'upload_template_submit' : 'upload_template_back'
      this.trackEvent(cp1, '$upload_template_confirmation', TRACKER_IDS.STEP1_CONFIRMATION)
    },
    trackPickupPointSelection() {
      const cp1 = this.selectedPickupOption === 'singlePickupPoint' ? 'single_pickup_point' : 'multiple_pickup_point'
      this.trackEvent(cp1, '$pickup_point_selected', TRACKER_IDS.STEP1_PICKUP_POINT)
    },
    handlePickupOptionChange() {
      this.trackPickupPointSelection()
      this.selectedPickupPoint = null
      this.selectedPickupPointCode = {}
      this.pickupDropdownKey = !this.pickupDropdownKey
    },

    toggleSection(sectionIndex) {
      const section = this.sections[sectionIndex]
      if (!section.isEnabled) return
      section.isExpanded = !section.isExpanded
    },

    resetSectionState(section) {
      section.file = { name: "", data: null }
      section.isCompleted = false
      section.isFileSizeValid = true
      section.currentState.error = false
      section.currentState.loading = false
    },

    clearUploaderFiles(sectionId) {
      const uploaderRef = this.$refs[`uploader_${sectionId}`]
      if (uploaderRef && uploaderRef[0]) {
        uploaderRef[0].files = []
      }
    },

    deleteFile(sectionIndex) {
      const section = this.sections[sectionIndex]
      this.resetSectionState(section)
      this.clearUploaderFiles(section.id)
      this.updateSectionStates()
    },

    handleSuccessfulUpload(section, file, sectionIndex) {
      section.currentState.error = false
      section.file.name = file.name
      section.file.data = file
      section.currentState.loading = true

      setTimeout(() => {
        section.currentState.loading = false
        section.isCompleted = true
        section.isExpanded = false
        this.enableAndExpandNextSection(sectionIndex)
        this.checkAndGetSignedUrls()
      }, 2000)
    },

    handleFailedUpload(section) {
      section.currentState.error = true
      section.currentState.loading = false
      section.file = { name: "", data: null }
      section.isCompleted = false
      this.clearUploaderFiles(section.id)
    },

    uploadFile(files, sectionIndex) {
      if (!Object.values(files).length) return

      const section = this.sections[sectionIndex]
      const allowedExtensions = /(\.csv|\.xlsx)$/i
      const file = Object.values(files)[0]

      section.currentState.error = !this.checkFileSize(files.file)
      section.isFileSizeValid = this.checkFileSize(files.file)

      if (allowedExtensions.exec(file.name) && !section.currentState.error) {
        this.trackFileSelection(section.id)
        this.handleSuccessfulUpload(section, file, sectionIndex)
      } else {
        this.handleFailedUpload(section)
      }
    },

    enableAndExpandNextSection(currentIndex) {
      const nextIndex = currentIndex + 1
      if (nextIndex < this.sections.length) {
        this.sections[nextIndex].isEnabled = true
        this.sections[nextIndex].isExpanded = true
      }
    },

    updateSectionStates() {
      this.sections[0].isEnabled = true

      for (let i = 1; i < this.sections.length; i++) {
        const previousSection = this.sections[i - 1]
        const currentSection = this.sections[i]

        currentSection.isEnabled = currentSection.isCompleted || previousSection.isCompleted
        if (!currentSection.isEnabled && currentSection.isExpanded) {
          currentSection.isExpanded = false
        }
      }
    },

    checkFileSize(fileData) {
      return Math.round(fileData.size / 1000000) <= this.fileSizeLimit
    },

    fetchPickupPoints() {
      const requestBody = JSON.parse(JSON.stringify(raProductConstants.pickupPointRequestBody))
      const params = JSON.parse(JSON.stringify(raProductConstants.pickupPointParams))
      this.getPickupPointInfo({
        reqBody: requestBody,
        params: params,
        callType: null
      })
    },

    updatePickupPoint(data) {
      this.selectedPickupPoint = data.pickupPoint
      this.selectedPickupPointCode = {
        pickupPointId: data.pickupPoint.code,
        pickupPointName: data.pickupPoint.name
      }
    },

    getPickupPointInfo (requestData) {
      useCommonStore().mutateTextLoader(true)
      useCommonStore().getPickupPointDetails({
        requestBody: requestData.reqBody,
        params: requestData.params,
        successCB: this.getPickupPointInfoSuccess,
        vm: this,
        apiCallType: requestData.callType
      })
    },

    getPickupPointInfoSuccess(response, apiCallType) {
      useCommonStore().mutateTextLoader(false)
      if (!response.metadata.page) {
        this.pickupPointsList = {
          content: [],
          metadata: {}
        }
      }
      if (apiCallType !== 'dropDownCall') {
        this.pickupPointsList = {
          content: response.content,
          metadata: response.metadata
        }
        this.hasMultiplePickupPoints = response.content?.length > 1
      } else {
        this.pickupPointsList.content = [...this.pickupPointsList.content, ...response.content]
        this.pickupPointsList.metadata = response.metadata
      }
    },

    async checkAndGetSignedUrls() {
      const allFilesUploaded = this.sections.every(section => section.isCompleted)

      if (!allFilesUploaded) return

      await this.zipAllFiles()
      if (!this.signedUrlRes?.signedUrl) {
        this.getSignedUrl()
      }
    },

    async zipAllFiles() {
      try {
        const JSZip = (await import('jszip')).default
        const zip = new JSZip()

        this.sections.forEach((section) => {
          if (section.file?.data) {
            const fileName = otherMarketPlaceFileNames[section.id]
            zip.file(fileName, section.file.data)
          }
        })

        const zipBlob = await zip.generateAsync({ type: 'blob' })
        this.zippedFile = new File([zipBlob], 'bulkProcessCode.zip', { type: 'application/zip' })
      } catch (error) {
        throw error
      }
    },

    getSignedUrl() {
      this.signedUrlRes = {}
      useCommonStore().mutateTextLoader(true)
      bulkProductStore().getSignedUrl({
        reqBody: {
          fileName: 'bulkProcessCode.zip',
          processType: 'EXTERNAL_UPLOAD'
        },
        successCB: this.getSignedUrlSuccess,
        vm: this
      })
    },

    getSignedUrlSuccess(response) {
      useCommonStore().mutateTextLoader(false)
      this.signedUrlRes = response
      if (this.callUploadFile) {
        this.callUploadFile = false
        useCommonStore().mutateTextLoader(true)
        this.processUploadFile()
      }
    },

    checkBulkProcessInQueue(showToaster = true) {
      this.shouldShowToaster = showToaster
      useCommonStore().mutateTextLoader(true)
      productListingStore().checkBulkProcessInQueue({
        params: { bulkProcessType: 'ExternalProductCreationUpload' },
        successCB: this.checkBulkProcessInQueueSuccess,
        vm: this
      })
    },

    checkBulkProcessInQueueSuccess(response) {
      useCommonStore().mutateTextLoader(false)
      if (!response?.value) {
        return
      }
      const canProcessFile = response.value.bulkUpdateStatusFlag
      if (canProcessFile) {
        this.setFileProgressStatus(false)
        if (this.callUploadFile) {
          this.processAndUploadZip()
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
    setFileProgressStatus(inProgress) {
      this.isFileInProgress = inProgress
      this.$emit('file-progress-status', inProgress)
    },

    async uploadZipToSignedUrl() {
      try {
        const file = this.zippedFile
        const arrayBuffer = await file.arrayBuffer()
        const response = await fetch(this.signedUrlRes.signedUrl, {
          method: 'PUT',
          body: arrayBuffer
        })
        useCommonStore().mutateTextLoader(false)
        if (!response.ok) {
          throw new Error(`Upload failed: ${response.status} ${response.statusText}`)
        }
        return response
      } catch (error) {
        useCommonStore().mutateTextLoader(false)
        commonAction.showDLSToaster(this, 'danger', error)
        throw error
      }
    },

    async processAndUploadZip() {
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
      }
    },

    async processUploadFile() {
      try {
        await this.uploadZipToSignedUrl()

        let pickupPointCode = ''
        if (!this.hasMultiplePickupPoints) {
          pickupPointCode = this.pickupPointsList.content[0]?.code || ''
        } else if (this.selectedPickupOption === 'singlePickupPoint') {
          pickupPointCode = this.selectedPickupPoint?.code || ''
        }

        productListingStore().externalTemplateBulkUploadOtherMarketPlace({
          reqBody: otherMarketPlaceFileNames,
          param: {
            zipFileName: 'bulkProcessCode.zip',
            pickupPointCode,
            bulkProcessCode: this.signedUrlRes.bulkProcessCode || ''
          },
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
      }
    },

    submitExternalBulkUpload() {
      this.trackSubmit()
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

    closeSubmitDialogBox(data) {
      this.trackConfirmationPopup(data.type)
      this.openSubmitPopup = false
      if (data.type === 'confirm') {
        this.callUploadFile = true
        this.checkBulkProcessInQueue()
      }
    }
  },
}
