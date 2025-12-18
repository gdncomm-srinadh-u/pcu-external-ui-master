import { mapState } from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'
import {bulkProductStore} from '@vue3/store/module/bulk-product.store.js'

import BliRadio from '@blibli/blue.radio/dist/radio/blue/Radio'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliUploader from '@blibli/blue.uploader/dist/uploader/blue/Uploader'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'

import raProductConstants from '@vue3/app-constants/ra-product-constants'
import commonAction from '@vue3/utils/common-actions'
import productListingConstants from '@vue3/app-constants/product-listing-constants'
import commonService from '@vue3/utils/common-service.js'

import RightPanelSectionTicker from '@vue3/components/add-bulk-product/RightPanelSectionTicker'
import OtherMarketPlaceOnboardingPopup from '@vue3/components/add-bulk-product/OtherMarketPlaceOnboardingPopup'

export default {
  name: 'BulkUpdateSection',
  data () {
    return {
      bulkUpdateOptions: JSON.parse(JSON.stringify(raProductConstants.bulkUpdateOptions)),
      selectedValue: 'regular',
      file: {
        name: '',
        data: null
      },
      isFileInProgress: false,
      isSubmitBtnClick: false,
      priceEditableInfoList: productListingConstants.priceEditableInfoList,
      deleteEditableInfoList: productListingConstants.deleteEditableInfoList,
      basicInfoEditableInfoList: productListingConstants.basicInfoEditableInfoList,
      showExcelFileError: false,
      isFileSizeValid: false,
      states: [{error: false, removable: true}],
      signedUrlRes: {},
      callBaiscInfoUpload: false,
      openOtherMarketplaceOnboardingPopup: false
    }
  },
  created () {
    this.init()
  },
  setup() {
    const useCommonStores = useCommonStore()
    
    return {
      useCommonStores
    }
  },
  mounted () {
    if (this.isOtherMarketPlaceUploadEnabled) {
      this.showOtherMarketPlaceOnboardingPopup()
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getUserDetails', 'getBusinessPartner', 'getFeatureSwitchData', 'getUserAccessibilities', 'isMode', 'isMultiMode']),

    isOtherMarketPlaceUploadEnabled () {
      return commonAction.isOtherMarketPlaceUploadEnabled()
    }
  },
  methods: {
    showOtherMarketPlaceOnboardingPopup () {
      const cookieCheck = commonService.checkOtherMarketPlaceOnboardingExistsInCookie()
      if (!cookieCheck.isUserExist) {
        this.openOtherMarketplaceOnboardingPopup = true
        commonService.setValuesInCookie('otherMarketplaceOnboardingVisitedUser', (10 * 365 * 24 * 60 * 60), cookieCheck.userArr, this.getUserDetails.userId)
      }
    },
    toggleOtherMarketplaceOnboardingPopup () {
      this.openOtherMarketplaceOnboardingPopup = !this.openOtherMarketplaceOnboardingPopup
    },
    init () {
      this.bulkUpdateOptions.instore.isShown = useCommonStore().getBusinessPartner.company.offlineToOnlineFlag &&
        useCommonStore().getUserAccessibilities.get('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE_CHANGE-DATA') && !commonAction.isBasicInfoBulkUpdateEligible()
      const isValidSellerForVat = (useCommonStore().getUserDetails.customFields?.commissionType === 'TD' || useCommonStore().getUserDetails.customFields?.commissionType === 'TC')
      this.bulkUpdateOptions.vat.isShown = useCommonStore().getUserDetails && useCommonStore().getUserDetails.customFields && isValidSellerForVat && this.isMultiMode
      this.bulkUpdateOptions.basicInfo.isShown = commonAction.isBasicInfoBulkUpdateEligible()
      this.bulkUpdateOptions.logistic.isDisabled = !this.getFeatureSwitchData.logisticBulkUpdateSwitch
      this.bulkUpdateOptions.delete.isShown = commonAction.checkMultiPickupEnabled()
      this.checkBulkUpdateStatus()
    },
    getUpdatedOptions (options) {
      const bulkOptions = []
      Object.keys(options).forEach(item => {
        if (options[item].isShown) {
          bulkOptions.push(options[item])
        }
      })
      return bulkOptions
    },
    changeBulkOption () {
      this.showExcelFileError = false
      this.isFileSizeValid = false
      this.$refs.uploader.removeFile()
      this.checkBulkUpdateStatus()
      this.isSubmitBtnClick = false
      this.deleteFile()
    },
    checkBulkUpdateStatus () {
      if (this.selectedValue === 'logistic') {
        this.checkLogisticBulkProcessInQueue()
      } else {
        this.checkBulkProcessInQueue()
      }
    },
    checkLogisticBulkProcessInQueue () {
      productListingStore().checkLogisticBulkProcessInQueue({
        successCB: this.checkLogisticBulkFileInQueueSuccess,
        vm: this
      })
    },
    checkLogisticBulkFileInQueueSuccess (response) {
      if (response && response.value) {
        if (!response.value.inProgress) {
          if (this.isSubmitBtnClick) {
            this.templateLogisticBulkUpload()
          }
          this.isFileInProgress = false
        } else {
          this.isFileInProgress = true
        }
      }
    },
    templateLogisticBulkUpload () {
    this.useCommonStores.mutateTextLoader(true)
    productListingStore().templateLogisticBulkUpdate({
        reqBody: this.file,
        params: {
          merchantCode: this.getBusinessPartner.businessPartnerCode,
          merchantDeliveryType: this.getBusinessPartner.company.merchantDeliveryType
        },
        successCB: this.bulkUpdateSuccess,
        vm: this
      })
    },
    bulkUpdateSuccess () {
      this.useCommonStores.mutateTextLoader(false)
      if (this.selectedValue === 'regular') {
        commonAction.emitSFSEvent(this, 'PRODUCT_EDIT')
      }
      commonAction.showDLSToaster(this, 'success', this.$t('product-listing.bulk-update-success-toaster', {fileName: this.file.name}))
      this.$router.push({ name: 'updateUploadedFiles' })
    },
    checkBulkProcessInQueue () {
      let bulkProcessType
      switch (this.selectedValue) {
        case 'regular': {
          bulkProcessType = 'ProductLevel3'
          break
        }
        case 'instore': {
          bulkProcessType = 'InStore'
          break
        }
        case 'basicInfo': {
          bulkProcessType = 'ProductBasicInfo'
          break
        }
        case 'vat': {
          bulkProcessType = 'SubjectToVat'
          break
        }
        case 'delete': {
          bulkProcessType = 'InstantPickupProduct'
          break
        }
        default: {
          break
        }
      }
      productListingStore().checkBulkProcessInQueue({
        params: {bulkProcessType},
        successCB: this.checkBulkProcessInQueueSuccess,
        vm: this
      })
    },
    checkBulkProcessInQueueSuccess (response) {
      if (response && response.value) {
        if (response.value.bulkUpdateStatusFlag) {
          this.isFileInProgress = false
          if (this.isSubmitBtnClick) {
            this.bulkUpdate()
          }
        } else {
          this.isFileInProgress = true
        }
      }
    },
    bulkUpdate () {
      switch (this.selectedValue) {
        case 'regular': {
          this.uploadRegularFile()
          break
        }
        case 'vat': {
          this.uploadVatFile()
          break
        }
        case 'instore': {
          this.uploadInstoreFile()
          break
        }
        case 'basicInfo': {
          this.uploadBasicInfoFile()
          break
        }
        case 'delete': {
          this.uploadDeteleFile()
          break
        }
        default: {
          break
        }
      }
    },
    uploadRegularFile () {
      this.file['params'] = {
        isPrivilegedToEditPickupPoint: false,
        isPrivilegedToEditPrice: false,
        isPrivilegedToEditAvailableStock: false,
        isPrivilegedToEditDisplayBuyable: false,
        isPrivilegedToEditO2O: false
      }
      this.getUserDetails.accessibilities.forEach(accessibility => {
        switch (accessibility.code) {
          case 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PICKUP-POINT': {
            this.file['params']['isPrivilegedToEditPickupPoint'] = (accessibility.privilege === 'WRITE')
            break
          }
          case 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE': {
            this.file['params']['isPrivilegedToEditPrice'] = (accessibility.privilege === 'WRITE')
            break
          }
          case 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-AVAILABLE-STOCK': {
            this.file['params']['isPrivilegedToEditAvailableStock'] = (accessibility.privilege === 'WRITE')
            break
          }
          case 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE': {
            this.file['params']['isPrivilegedToEditDisplayBuyable'] = (accessibility.privilege === 'WRITE')
            break
          }
          case 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE': {
            this.file['params']['isPrivilegedToEditO2O'] = (accessibility.privilege === 'WRITE')
            break
          }
          default:
            break
        }
      })
      this.useCommonStores.mutateTextLoader(true)
      productListingStore().templateBulkUpdate({
        reqBody: this.file,
        params: {isOnlyExternalUser: (this.isMode('STORE') && !this.isMultiMode)},
        successCB: this.bulkUpdateSuccess,
        vm: this
      })
    },
    uploadVatFile () {
      this.useCommonStores.mutateTextLoader(true)
      productListingStore().templateBulkUpdateVat({
        reqBody: this.file,
        successCB: this.bulkUpdateSuccess,
        vm: this
      })
    },
    uploadInstoreFile () {
      this.useCommonStores.mutateTextLoader(true)
      productListingStore().templateBulkUpdateInstore({
        reqBody: this.file,
        successCB: this.bulkUpdateSuccess,
        vm: this
      })
    },
    async uploadBasicInfoFile () {
      this.callBaiscInfoUpload = false
      this.useCommonStores.mutateTextLoader(true)
      try {
        if (this.signedUrlRes?.signedUrl && (new Date() < new Date(this.signedUrlRes?.expiresAt))) {
          await this.processBasicInfoUpload()
        } else {
          this.callBaiscInfoUpload = true
          this.useCommonStores.mutateTextLoader(false)
          this.getSignedUrl()
          return
        }
      } catch (error) {
        this.useCommonStores.mutateTextLoader(false)
        this.callBaiscInfoUpload = false
        console.error('Error in uploadBasicInfoTemplate:', error)
      }
    },
    async processBasicInfoUpload () {
      try {
        await this.uploadExcelToSignedUrl()
        const requestBody = {
          fileName: this.file.name,
          filePath: this.signedUrlRes?.uploadedPath,
          bulkProcessCode: this.signedUrlRes?.bulkProcessCode
        }
        productListingStore().templateBulkMasterInfoUpdate({
          requestBody,
          successCB: this.templateBulkMasterInfoUpdateSuccess,
          vm: this
        })
      } catch (error) {
        this.useCommonStores.mutateTextLoader(false)
        this.callBaiscInfoUpload = false
        console.error('Error in processBasicInfoUpload:', error)
      }
    },
    templateBulkMasterInfoUpdateSuccess () {
      this.useCommonStores.mutateTextLoader(false)
      commonAction.showDLSToaster(this, 'success', this.$t('product-listing.bulk-update-success-toaster', {fileName: this.file.name}))
      this.$router.push({ name: 'updateUploadedFiles' })
    },
    uploadDeteleFile () {
      this.useCommonStores.mutateTextLoader(true)
      productListingStore().templateBulkUpdateDelete({
        reqBody: this.file,
        successCB: this.bulkUpdateSuccess,
        vm: this
      })
    },
    deleteFile () {
      this.file = {
        name: '',
        data: null
      }
      this.$refs.uploader.files = []
    },
    uploadFile (files) {
      if (Object.values(files).length) {
        const allowedExtensions = this.selectedValue === 'basicInfo' ? /(\.xlsx)$/i : /(\.xls|\.xlsx)$/i
        this.isFileSizeValid = this.checkFileSize(files.file)
        if (allowedExtensions.exec(Object.values(files)[0].name) && this.isFileSizeValid) {
          this.showExcelFileError = false
          this.states[0].error = false
          this.file.name = Object.values(files)[0].name
          this.file.data = Object.values(files)[0]
          if (this.selectedValue === 'basicInfo') {
            this.getSignedUrl()
          }
        } else {
          this.showExcelFileError = true
          this.states[0].error = true
          this.deleteFile()
        }
      }
    },
    getSignedUrl () {
      this.signedUrlRes = {}
      this.useCommonStores.mutateTextLoader(true)
      bulkProductStore().getSignedUrl({
        reqBody: {
          fileName: this.file.name,
          processType: 'PRODUCT_BASIC_INFO'
        },
        successCB: this.getSignedUrlSuccess,
        vm: this
      })
    },
    getSignedUrlSuccess (response) {
      this.useCommonStores.mutateTextLoader(false)
      this.signedUrlRes = response
      if (this.callBaiscInfoUpload) {
        this.callBaiscInfoUpload = false
        this.useCommonStores.mutateTextLoader(true)
        this.processBasicInfoUpload()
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
          this.useCommonStores.mutateTextLoader(false)
          throw new Error(`Upload failed: ${response.status} ${response.statusText}`);
        }
        return response
      } catch (error) {
        this.useCommonStores.mutateTextLoader(false)
        console.error('Error uploading excel:', error)
        commonAction.showDLSToaster(this, 'danger', error)
        throw error
      }
    },
    checkFileSize (fileData) {
      return Math.round(fileData.size / 1000000) <= 25
    }
  },
  components: {
    BliRadio,
    BliBanner,
    BliTooltip,
    BliButton,
    BliUploader,
    BliBadge,
    RightPanelSectionTicker,
    OtherMarketPlaceOnboardingPopup
  }
}
