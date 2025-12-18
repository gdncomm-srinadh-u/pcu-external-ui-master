import { read } from "xlsx/xlsx.mjs";
import {mapState} from 'pinia'
import axios from 'axios'

import {useCommonStore} from '@vue3/store/module/common-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'
import {bulkProductStore} from '@vue3/store/module/bulk-product.store'

import excelValidationUtils from '@vue3/utils/bulk-excel-validation/excel-validation-utils'
import commonConstants from '@vue3/app-constants/common-constants'
import formTrackerData from '@vue3/utils/form-trackers-data.js'
import commonAction from '@vue3/utils/common-actions'
import commonService from '@vue3/utils/common-service.js'

import DialogBox from '@vue3/components/common/DialogBox'
import SellerPenaltyBanner from '@vue3/components/common/SellerPenaltyBanner'
import OtherMarketPlaceOnboardingPopup from '@vue3/components/add-bulk-product/OtherMarketPlaceOnboardingPopup'
import BulkErrorPopup from '@vue3/components/add-bulk-product/BulkErrorPopup'

import BliUploader from '@blibli/blue.uploader/dist/uploader/blue/Uploader'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'

export default {
  name: 'BulkUploadSection',
  data () {
    return {
      file: {
        name: null,
        data: null,
        progressPercentage: 0
      },
      zipFile: [],
      uploader: [],
      excelUploader: [],
      dialogData: {},
      showFileInvalidPopup: false,
      isUploadInProgress: false,
      showZipFileError: false,
      uploadEvnt: null,
      isBulkUploadInProgress: false,
      showExcelFileError: false,
      maxAllowedUploadedFiles: commonConstants.maxAllowedUploadedFiles,
      states: [{error: false, removable: true}],
      imageUploaderStates: [{error: false, removable: true}],
      uploadedSheetName: null,
      signedUrlResponse: {},
      invalidExcelFileErrorMessage: '',
      showErrorPopup: false,
      invalidErrorRowColumnsMap: [],
      openOtherMarketplaceOnboardingPopup: false
    }
  },
  setup() {
    const useCommonStores = useCommonStore()
    
    return {
      useCommonStores
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getAddProductId', 'getFeatureSwitchData', 'getUserDetails', 'getUserAccessibilities']),
    
    isSellerHavingPenalty () {
      return commonAction.isSellerHavingPenalty()
    },
    isOtherMarketPlaceUploadEnabled () {
      return commonAction.isOtherMarketPlaceUploadEnabled()
    }
  },
  mounted () {
    this.checkBulkProcessInQueue()
    if (this.isOtherMarketPlaceUploadEnabled) {
      this.showOtherMarketPlaceOnboardingPopup()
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
    async chooseFile (file) {
      formTrackerData.addBulkProduct('bulk-upload-excel-file', 'bulk', 'step1', 'upload-excel-file', [{'id': '', 'cd_3': this.getAddProductId}])
      this.invalidExcelFileErrorMessage = ''
      this.invalidErrorRowColumnsMap = []
      if (file) {
        if (this.file.name) {
          const data = {
            index: null,
            file: this.file,
            type: 'excel',
            event: file
          }
          this.deleteFile(data)
        } else {
          if (this.getFeatureSwitchData?.validateBulkUploadExcelFromUI) {
            this.validateExcelFile(file.file)
          } else {
            const {sheetNumberToRead, sheetUploadType} = await this.getSheetUploadTypeAndSheetNumberToRead(file.file)
            this.uploadedSheetName = sheetUploadType
            this.uploadExcelFile(file.file)
          }
        }
      }
    },
    async validateExcelFile (file) {
      this.useCommonStores.mutateTextLoader(true)
      try {
        const {sheetNumberToRead, sheetUploadType} = await this.getSheetUploadTypeAndSheetNumberToRead(file)
        this.uploadedSheetName = sheetUploadType
        const {invalidExcelFileErrorMessage, invalidErrorRowColumnsMap} = await excelValidationUtils.genericXlsValidation(file, sheetUploadType, sheetNumberToRead)
        if (invalidErrorRowColumnsMap?.length) {
          this.invalidErrorRowColumnsMap = invalidErrorRowColumnsMap
        }
        this.invalidExcelFileErrorMessage = invalidExcelFileErrorMessage
      } catch (error) {
        /* istanbul ignore next */
        console.error(error)
      }
      this.useCommonStores.mutateTextLoader(false)
      if (!this.invalidExcelFileErrorMessage) {
        this.invalidExcelFileErrorMessage = ''
        this.uploadExcelFile(file)
      } else {
        this.states[0].error = true
      }
    },
    async getSheetUploadTypeAndSheetNumberToRead (file) {
      let sheetNumberToRead
      let sheetUploadType
      const checkExcelType = file?.name?.split('.')?.pop()?.toLowerCase()
      if (checkExcelType === 'xlsm') {
        sheetNumberToRead = 2
        sheetUploadType = 'GENERIC_UPLOAD'
      } else if (checkExcelType === 'xlsx') {
        if (await excelValidationUtils.checkHiddenSheetIsPresent(file)) {
          sheetNumberToRead = 0
          sheetUploadType = 'BULK_UPSERT'
        } else {
          sheetNumberToRead = 3
          sheetUploadType = 'CATEGORY_UPLOAD'
        }
      }
      return {sheetNumberToRead, sheetUploadType}
    },
    async checkHiddenSheetIsPresent (file) {
      const data = await file.arrayBuffer();
      const workBook = read(data, { type: "array" });
      const sheetName = 'bulkUpsert'
      const sheetIndex = workBook.SheetNames.indexOf(sheetName)
      if (sheetIndex === -1) {
        return false
      }
      const visibility = workBook.Workbook?.Sheets?.[sheetIndex]?.Hidden
      return visibility === 1 || visibility === 2
    },
    checkBulkProcessInQueue () {
      this.useCommonStores.mutateTextLoader(true)
      productListingStore().checkBulkProcessInQueue({
        params: {bulkProcessType: 'ProductCreationUpload'},
        successCB: this.checkBulkProcessInQueueSuccess,
        vm: this
      })
    },
    checkBulkProcessInQueueSuccess (response) {
      this.useCommonStores.mutateTextLoader(false)
      this.isBulkUploadInProgress = !response.value.bulkUpdateStatusFlag
    },
    uploadExcelFile (file) {
      const checkExcelType = file.name.split('.')
      if (checkExcelType.includes('xlsx') || checkExcelType.includes('xlsm')) {
        this.showExcelFileError = false
        this.states[0].error = false
        this.file['name'] = file.name
        this.file['data'] = file
        this.uploadFile(this.file, 'excel', 0)
      } else {
        this.showExcelFileError = true
        this.states[0].error = true
        this.removeUnmatchFiles('excel')
      }
    },
    getSignedUrl (fileName) {
      this.useCommonStores.mutateTextLoader(true)
      bulkProductStore().getSignedUrl({
        reqBody: {
          fileName,
          processType: this.uploadedSheetName
        },
        successCB: this.getSignedUrlSuccess,
        vm: this
      })
    },
    getSignedUrlSuccess (response) {
      this.useCommonStores.mutateTextLoader(false)
      this.signedUrlResponse = response
    },
    async uploadFile (formdata, type) {
      if (type === 'excel' && this.uploadedSheetName && !this.checkSignedUrlExpiry()) {
        this.isUploadInProgress = true
        await this.getSignedUrl(formdata.name)
      }
      if (type === 'zip') {
        this.useCommonStores.mutateTextLoader(true)
        const headerObject = {
          'Content-Type': 'multipart/form-data'
        }
        const formData = new FormData()
        formData.append('request', formdata.data)
        const self = this
        axios.post(commonConstants.bulkUploadUrl, formData, {
          headers: headerObject,
          progress (e) {
            if (e.lengthComputable) {
              try {
                if (type === 'excel') {
                  self.file.progressPercentage = parseInt(Math.round((e.loaded / e.total) * 100), 10)
                  self.file.progressPercentage = self.file.progressPercentage === 100 ? self.file.progressPercentage + 1 : self.file.progressPercentage + 0
                }
              } catch (e) {
                console.error(e)
                return {}
              }
            }
          }
        }).then(res => {
          this.callOnTemplateUploadSuccess(res, type)
        }, error => {
          this.callOnTemplateUploadFailure(error, type)
        })
      }
    },
    callOnTemplateUploadSuccess (response, type) {
      this.isUploadInProgress = false
      this.useCommonStores.mutateTextLoader(false)
      if (type === 'excel') {
        formTrackerData.addBulkProduct('bulk-upload-excel-file-success', 'bulk', 'step1', 'excel-file-uploaded', [{'id': '', 'cd_3': this.getAddProductId}])
      } else if (type === 'zip') {
        formTrackerData.addBulkProduct('bulk-upload-image-here-success', 'bulk', 'step1', 'image-uploaded', [{'id': '', 'cd_3': this.getAddProductId}])
      } else {
        // no action
      }
    },
    callOnTemplateUploadFailure (error, type) {
      this.useCommonStores.mutateTextLoader(false)
      this.isUploadInProgress = false
      if (error.body?.errorMessage === 'Can not process invalid input data :The excel template uploaded is an old template. Please download new template.') {
        this.showFileInvalidPopup = true
        this.dialogData = {
          type: 'danger',
          title: this.$t('add-bulk-product.file-not-valid'),
          text: this.$t('add-bulk-product.file-not-valid-desc'),
          cancelBtnText: '',
          confirmBtnText: this.$t('add-bulk-product.back'),
          confirmAction: this.bulkProductError
        }
      } else {
        commonAction.toasterOnApiFail(error)
        if (type === 'zip') {
          formTrackerData.addBulkProduct('bulk-upload-image-here-fail', 'bulk', 'step1', 'image-upload-failed', [{'id': '', 'cd_3': this.getAddProductId}])
          this.zipFile.pop()
        } else {
          this.bulkProductError()
        }
      }
    },
    removeDuplicateZipfile () {
      let uniqueNames = []
      let uniqueArray = []
      for (let item of this.uploader) {
        if (!uniqueNames.includes(item.name)) {
          uniqueNames.push(item.name)
          uniqueArray.push(item)
        }
      }
      this.uploader = uniqueArray
    },
    async chooseZipFile (files, index) {
      this.removeDuplicateZipfile()
      if (this.uploader.length > this.maxAllowedUploadedFiles) {
        this.uploader.splice(this.maxAllowedUploadedFiles)
        commonAction.showDLSToaster(this, 'danger', this.$t('add-bulk-product.zip_file_max_error'))
      }
      formTrackerData.addBulkProduct('bulk-upload-image-here', 'bulk', 'step1', 'upload-image-here', [{'id': '', 'cd_3': this.getAddProductId}])
      for (let i = 0; i < this.uploader.length; i++) {
        if (this.uploader[i].type === 'application/zip' || this.uploader[i].type === 'application/x-zip-compressed') {
          if (this.checkZipFileSize(this.uploader[i])) {
            this.showZipFileError = false
            this.imageUploaderStates[0].error = false
            const zipFile = {
              name: this.uploader[i].name,
              data: this.uploader[i]
            }
            let isZipFileExisting = false
            for (let j = 0; j < this.zipFile.length; j++) {
              if (this.zipFile[j].name === zipFile.name) {
                isZipFileExisting = true
                break
              }
            }
            if (!isZipFileExisting) {
              this.zipFile.push(zipFile)
              this.uploadFile(this.zipFile[this.zipFile.length - 1], 'zip', index)
            }
          } else {
            await this.removeUnmatchFiles('zip', i)
            i--
            this.showZipFileError = true
            this.imageUploaderStates[0].error = true
          }
        } else {
          await this.removeUnmatchFiles('zip', i)
          i--
        }
      }
    },
    async removeUnmatchFiles (fileType, index) {
      if (fileType === 'zip') {
        this.uploader.splice(index, 1)
      } else {
        this.excelUploader.splice(0, 1)
      }
    },
    checkZipFileSize (fileData) {
      return Math.round(fileData.size / 1000000) <= 20
    },
    deleteZipFile (index) {
      this.useCommonStores.mutateTextLoader(true)
      const data = {
        zipIndex: index,
        file: this.zipFile[index],
        type: 'zip'
      }
      this.deleteFile(data)
    },
    deleteFile (data) {
      productListingStore().templateBulkDelete({
        reqBody: data,
        success: this.callOnTemplateDeleteSuccess
      })
    },
    callOnTemplateDeleteSuccess (data) {
      this.useCommonStores.mutateTextLoader(false)
      if (data.type === 'zip') {
        this.zipFile.splice(data.index, 1)
      } else if (data.type === 'excel') {
        this.removeExcelFile()
        this.uploadEvnt ? this.uploadExcelFile(this.uploadEvnt) : this.uploadExcelFile(data.event.file)
      } else {
        // no action
      }
    },
    checkSignedUrlExpiry () {
      return this.signedUrlResponse?.signedUrl && (new Date() < new Date(this.signedUrlResponse?.expiresAt))
    },
    async uploadExcelToSignedUrl() {
      this.useCommonStores.mutateTextLoader(true)
      try {
        const file = this.file.data
        const arrayBuffer = await file.arrayBuffer()
        const response = await fetch(this.signedUrlResponse.signedUrl, {
          method: 'PUT',
          body: arrayBuffer
        })
        this.useCommonStores.mutateTextLoader(false)
        if (!response.ok) {
          throw new Error(`Upload failed: ${response.status} ${response.statusText}`);
        }
        return response
      } catch (error) {
        this.useCommonStores.mutateTextLoader(false)
        console.error('Error uploading video:', error)
        throw error
      }
    },
    async uploadBulkUnifiedTemplate () {
      this.$emit('track-user-action', 'button_click', 'bulk_submit')
      if (this.checkSignedUrlExpiry()) {
        await this.uploadExcelToSignedUrl()
      } else {
        await this.getSignedUrl(this.file.name)
      }
      const fileNameArray = [this.file.name]
      this.zipFile.forEach(item => {
        if (item.name) {
          fileNameArray.push(item.name)
        }
      })
      this.useCommonStores.mutateTextLoader(true)
      productListingStore().templateBulkUploadAll({
        'reqBody': fileNameArray,
        'param': {processType: this.uploadedSheetName},
        'successCB': this.templateBulkUploadAllSuccess,
        'errorCB': this.templateBulkUploadAllFailure,
        vm: this
      })
    },
    templateBulkUploadAllSuccess () {
      this.removeExcelFile()
      commonAction.emitSFSEvent(this, 'PRODUCT_CREATE')
      formTrackerData.addBulkProduct('bulk-submit-success', 'bulk', 'step1', 'submit-success', [{'id': '', 'cd_3': this.getAddProductId}])
      this.zipFile = []
      this.$router.push({ name: 'uploadUploadedFiles' })
    },
    bulkProductError () {
      this.removeExcelFile()
      formTrackerData.addBulkProduct('bulk-upload-excel-file-fail', 'bulk', 'step1', 'excel-file-upload-failed', [{'id': '', 'cd_3': this.getAddProductId}])
      this.showFileInvalidPopup = false
    },
    templateBulkUploadAllFailure () {
      this.removeExcelFile()
      formTrackerData.addBulkProduct('bulk-submit-fail', 'bulk', 'step1', 'submit-fail', [{'id': '', 'cd_3': this.getAddProductId}])
      this.showFileInvalidPopup = false
    },
    removeExcelFile () {
      this.useCommonStores.mutateTextLoader(false)
      this.file = {
        name: null,
        data: null,
        progressPercentage: 0
      }
    },
    redirectToDownloadTemplateTab () {
      this.$router.push({name: 'uploadDownloadTemplate'})
    },
    toggleErrorModal () {
      this.showErrorPopup = !this.showErrorPopup
    }
  },
  components: {
    DialogBox,
    BliUploader,
    BliBanner,
    BliButton,
    SellerPenaltyBanner,
    BulkErrorPopup,
    OtherMarketPlaceOnboardingPopup
  }
}
