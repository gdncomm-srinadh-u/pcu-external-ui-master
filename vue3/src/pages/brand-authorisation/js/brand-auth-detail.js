import {mapState} from 'pinia'
import {flow1Store} from '@vue3/store/module/flow1-store'
import { brandAuthorisationStore } from '@vue3/store/module/brand-authorisation-store'
import {useCommonStore} from '@vue3/store/module/common-store'

import commonActions from '@vue3/utils/common-actions'

import BreadcrumbsComponent from '@vue3/components/common/BreadcrumbsComponent.vue'
import DlsDialogBox from '@vue3/components/common/DLSDialogBox'
import BrandAuthView from '@vue3/components/brand-authorisation/BrandAuthView'
import screenLoaderWithText from '@vue3/components/common/ScreenLoaderWithText'

import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliDropdown from '@blibli/blue.dropdown/dist/dropdown/blue/Dropdown'
import BliDropdownTrigger from '@blibli/blue.dropdown/dist/dropdown/blue/DropdownTrigger'
import BliLists from '@blibli/blue.lists/dist/lists/blue/Lists'
import BliList from '@blibli/blue.lists/dist/lists/blue/List'
import BliSearchBar from '@blibli/blue.search-bar/dist/search-bar/blue/SearchBar'
import BliField from '@blibli/blue.field/dist/field/blue/Field'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliDatePicker from '@blibli/blue.date-picker/dist/date-picker/blue/DatePicker'
import BliUploader from '@blibli/blue.uploader/dist/uploader/blue/Uploader'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliIconSiCalendar from '@blibli/blue-dls-library-icon/dist/Calendar'
import BliIconSiCross from '@blibli/blue-dls-library-icon/dist/Cross'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import BliIconSiCircleInfo from '@blibli/blue-dls-library-icon/dist/CircleInfo'

import {
  breadcrumbsRoutePath,
  maxNumberOfFiles,
  maxFileSize,
  fileUploadQueryParams,
  brandListSize
} from '@vue3/app-constants/brand-authorisation-constants'

export default {
  name: 'BrandAuthDetail',
  data () {
    return {
      searchBrandText: '',
      selectedBrand: {
        code: [],
        name: ''
      },
      brandList: {
        content: [],
        metadata: {}
      },
      callOnDebounce: '',
      isDlsDialogBoxOpen: false,
      dialogData: {},
      iprRegistrationNumber: '',
      startDateActive: false,
      endDateActive: false,
      selectedStartDate: '',
      selectedEndDate: '',
      file: [],
      maxFilesLength: maxNumberOfFiles,
      uploadFileCount: 0,
      fileUploadParams: fileUploadQueryParams,
      submittedDocumentLinks: [],
      brandData: {},
      isEditBrandAuth: null,
      brandCode: '',
      startDateArray: [],
      pageNumber: 0
    }
  },
  computed : {
    ...mapState(useCommonStore, [
      'getLanguageKey',
      'getBusinessPartner',
      'showTextLoader'
    ]),
    getBreadcrumbsPath () {
      if (this.isEditBrandAuth === false && this.$route.query.id) {
        breadcrumbsRoutePath.view[0].routeTo = this.$route.query.pageName
        return breadcrumbsRoutePath.view
      } else if (this.isEditBrandAuth && this.$route.query.id) {
        breadcrumbsRoutePath.edit[0].routeTo = this.$route.query.pageName
        return breadcrumbsRoutePath.edit
      } else {
        return breadcrumbsRoutePath.create
      }
    },
    disableSaveBtn () {
      return !(this.selectedBrand.name &&
        this.file.length &&
        this.iprRegistrationNumber?.trim()?.length &&
        this.selectedEndDate &&
        this.selectedStartDate && new Date(this.selectedStartDate) < new Date(this.selectedEndDate))
    }
  },
  created () {
    this.callOnDebounce = commonActions.debounce(this.getBrandList, 500)
    this.init()
  },
  methods: {
    init() {
      if (this.$route.query.id) {
        this.isEditBrandAuth = this.$route.query.isEdit === 'true'
        const authorisedBrandStatus = ['ACTIVE', 'INACTIVE', 'EXPIRED', 'NEAR_EXPIRY']
        const brandQuery = {
          id: this.$route.query.id,
          status: authorisedBrandStatus.includes(this.$route.query.status) ? 'ACTIVE': this.$route.query.status
        }
        useCommonStore().mutateTextLoader(true)
        brandAuthorisationStore().getBrandAuthDetail({
          params: brandQuery,
          successCB: this.callOnGetBrandDetailsSuccess,
          vm: this
        })
      } else {
        this.getBrandList()
      }
    },
    getBrandListOnScroll () {
      const total = Math.ceil(this.brandList.metadata.totalItems/this.brandList.metadata.size)
      if (total-1 !== this.pageNumber) {
        ++this.pageNumber
        this.getBrandList(true)
      }
    },
    callOnGetBrandDetailsSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      if (response.body.success) {
        this.brandData = response.body.value
        if (this.$route.query.isEdit === 'true') {
          this.file = []
          if (this.isEditBrandAuth) {
            this.brandData.documentList?.forEach (item => {
              this.file.push(new File(['dummy content'], item, {type: 'text/plain'}))
            })
            this.formEditBrandData()
          } else {
            this.$router.push({name: 'BrandAuthDetail',query: {id: this.$route.query.id, isEdit: false, pageName: this.$route.query.pageName, status: this.brandData.status}})
          }
        }
      } else {
        commonActions.showToaster('danger', response.body?.errorMessage)
      }
    },
    getBrandList (isScrollCall) {
      if (!isScrollCall) {
        this.pageNumber = 0
      }
      useCommonStore().mutateTextLoader(true)
      flow1Store().getBrandSuggestions({
        params: {
          page: this.pageNumber,
          size: brandListSize,
          isSearch: false,
          value: this.searchBrandText
        },
        success: this.callOnAvailableBrandListSuccess
      })
    },
    callOnAvailableBrandListSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      this.brandList.metadata = response.metadata
      if (this.brandList.metadata.page > 0) {
        this.brandList.content = this.brandList.content.concat(response.content)
      } else {
        this.brandList.content = response.content
      }
    },
    selectBrand (brandData) {
      if (brandData.protectedBrand) {
        brandAuthorisationStore().checkIfBrandAuthAlreadyRequested({
          brandCode: brandData.predefinedAllowedAttributeCode,
          sellerCode: this.getBusinessPartner.businessPartnerCode,
          edited: false,
          successCB: this.callOnIsValidRequestSuccess,
          vm: this,
          brandName: brandData.value
        })
      } else {
        this.isDlsDialogBoxOpen = true
        this.dialogData = {
          type: 'alert',
          width: 'small',
          title: this.$t('brand_authorisation.no_auth_required'),
          text: this.$t('brand_authorisation.sold_without_auth', {brandName: brandData.value}),
          confirmButtonText: this.$t('add-new-product.close'),
          confirmAction: this.closeDialog
        }
      }
    },
    closeDialog () {
      this.isDlsDialogBoxOpen = false
      this.resetBrand()
    },
    resetBrand () {
      this.selectedBrand = {
        code: [],
        name: ''
      }
    },
    callOnIsValidRequestSuccess (isValid, brandName) {
      if (isValid) {
        this.selectedBrand.name = brandName
      } else {
        this.isDlsDialogBoxOpen = true
        this.dialogData = {
          type: 'danger',
          width: 'small',
          title: this.$t('brand_authorisation.brand_auth_requested'),
          text: this.$t('brand_authorisation.brand_auth_request_msg'),
          confirmButtonText: this.$t('add-new-product.close'),
          confirmAction: this.closeDialog
        }
        this.selectedBrand.code = []
      }
    },
    resetSearchText () {
      this.searchBrandText = ''
      this.getBrandList()
    },
    updateDateValue (date, key) {
      if (key === 'startDate') {
        const startDate = new Date(date.start)
        this.startDateArray = [startDate.getDate(), startDate.getMonth(), startDate.getFullYear()]
      }
      this[`${key}Active`] = false,
      this[`selected${key === 'startDate' ? 'StartDate': 'EndDate'}`] = date.start.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      })
    },
    clearDateValue (key) {
      this[`selected${key === 'startDate' ? 'StartDate': 'EndDate'}`] = ''
    },
    uploadFile (files) {
      this.removeDuplicateFile()
      if (Object.values(files).length) {
        if (this.file.length === maxNumberOfFiles) {
          commonActions.showToaster('danger', this.$t('brand_authorisation.max_file_error'))
        } else if (Object.values(files)[0].size > maxFileSize) {
          commonActions.showToaster('danger', this.$t('brand_authorisation.invalid_format'))
        } else {
          // do nothing
        }
        const allowedExtensions = /(\.pdf|\.png|\.jpeg|\.jpg)$/i
        if (!(allowedExtensions.exec(Object.values(files)[0].name) &&
          this.file.length <= maxNumberOfFiles &&
          Object.values(files)[0].size <= maxFileSize)) {
          this.file.splice(this.file.length - 1, 1)
        }
      }
    },
    removeDuplicateFile () {
      const uniqueNames = []
      const uniqueArray = []
      for (let item of this.file) {
        if (!uniqueNames.includes(item.name)) {
          uniqueNames.push(item.name)
          uniqueArray.push(item)
        }
      }
      this.file = uniqueArray
    },
    createOrSaveBrand () {
      this.uploadFileCount = 0
      if (this.isEditBrandAuth === null) {
        this.submittedDocumentLinks = []
      } else {
        const existingFiles = this.file.filter(item => item.type === 'text/plain')
        this.submittedDocumentLinks = existingFiles.map(item => item.name)
      }
      this.isDlsDialogBoxOpen = true
      let dialogInfo = {
        title: this.$t('brand_authorisation.submit_brand_auth'),
        text: this.$t('brand_authorisation.submit_msg'),
        cancelButtonText: this.$t('add-existing-product.product-data.cancel'),
        confirmButtonText: this.$t('add-existing-product.product-data.submit')
      }
      if (this.isEditBrandAuth) {
        dialogInfo = {
          title: this.$t('brand_authorisation.save_changes'),
          text: this.$t('brand_authorisation.save_confirmation_msg'),
          cancelButtonText: this.$t('add-bulk-product.back'),
          confirmButtonText: this.$t('add-new-product.save')
        }
      }
      this.dialogData = {
        type: 'alert',
        width: 'small',
        title: dialogInfo.title,
        text: dialogInfo.text,
        cancelButtonText: dialogInfo.cancelButtonText,
        confirmButtonText: dialogInfo.confirmButtonText,
        confirmAction: this.fileUpload
      }
    },
    fileUpload (details) {
      this.isDlsDialogBoxOpen = false
      if (details.type !== 'cancel') {
        this.fileUploadParams.sellerCode = this.getBusinessPartner.businessPartnerCode
        this.fileUploadParams.brandCode = this.selectedBrand.code[0]
        useCommonStore().mutateTextLoader(true)
        const newFiles = this.file.filter(item => item.type !== 'text/plain')
        if (newFiles.length) {
          newFiles.forEach (item => {
            this.fileUploadParams.documentFileName = item.name
            this.submittedDocumentLinks.push(item.name)
            brandAuthorisationStore().uploadBrandAuthFile({
              file: item,
              params: this.fileUploadParams,
              successCB: this.callOnFileUploadSuccess,
              vm: this,
              newFileCount: newFiles.length
            })
          })
        } else {
          this.submitBrandAuth()
        }
      }
    },
    callOnFileUploadSuccess (newFileCount) {
      ++this.uploadFileCount
      if (this.uploadFileCount === newFileCount) {
        this.submitBrandAuth()
      }
    },
    submitBrandAuth () {
      this.isDlsDialogBoxOpen = false
      const brandAuthSubmitRequestBody = {
        documentLinks: this.submittedDocumentLinks,
        brandCode: this.selectedBrand.code[0],
        brandName: this.selectedBrand.name,
        iprRegistrationNumber: this.iprRegistrationNumber,
        authStartDate: new Date(this.selectedStartDate).getTime(),
        authExpireDate: new Date(this.selectedEndDate).getTime()
      }
      if (this.isEditBrandAuth) {
        const showExactStatus = ['IN_REVIEW','NEED_REVISION', 'REJECTED', 'UPCOMING'].includes(this.brandData.status)
        brandAuthSubmitRequestBody['authorisationStatus'] = showExactStatus ? this.brandData.status : 'ACTIVE'
        brandAuthSubmitRequestBody['sellerCode'] = this.getBusinessPartner.businessPartnerCode
        brandAuthorisationStore().editBrandAuthDetail({
          requestBody: brandAuthSubmitRequestBody,
          successCB: this.callOnBrandAuthEditSuccess,
          vm: this
        })
      } else {
        brandAuthorisationStore().submitBrandAuth({
          requestBody: brandAuthSubmitRequestBody,
          successCB: this.callOnSubmitAuthSuccess,
          vm: this
        })
      }
    },
    callOnBrandAuthEditSuccess () {
      useCommonStore().mutateTextLoader(false)
      this.$router.push({name: 'BrandAuthorisation'})
      commonActions.showToaster('success', this.$t('brand_authorisation.edit_success', {brandName: this.brandData.brandName}))
    },
    callOnSubmitAuthSuccess () {
      useCommonStore().mutateTextLoader(false)
      this.isDlsDialogBoxOpen = true
      this.dialogData = {
        type: 'success',
        width: 'small',
        title: this.$t('brand_authorisation.brand_req_submitted'),
        text: this.$t('brand_authorisation.submitted_msg'),
        confirmButtonText: this.$t('add-new-product.close'),
        confirmAction: this.goToListingPage
      }
    },
    goToListingPage () {
      this.isDlsDialogBoxOpen = false
      this.$router.push({ name: 'BrandAuthorisation'})
    },
    toggleEditMode () {
      if (this.isEditBrandAuth !== null) {
        this.isEditBrandAuth = !this.isEditBrandAuth
        this.file = []
        if (this.isEditBrandAuth) {
          this.brandData.documentList.forEach (item => {
            this.file.push(new File(['dummy content'], item, {type: 'text/plain'}))
          })
          this.formEditBrandData()
        } else {
          this.$router.push({name: 'BrandAuthDetail',query: {id: this.$route.query.id, isEdit: false, pageName: this.$route.query.pageName, status: this.brandData.status}})
        }
      } else {
        this.goToListingPage()
      }
    },
    formEditBrandData () {
      this.selectedBrand = {
        code: [this.brandData.brandCode || ''],
        name: this.brandData.brandName
      }
      this.iprRegistrationNumber = this.brandData.iprRegistrationNumber
      this.selectedStartDate = commonActions.getFormattedDate(this.brandData.authStartDate)
      this.selectedEndDate = commonActions.getFormattedDate(this.brandData.authExpireDate)
      const startDate = new Date(this.brandData.authStartDate)
      this.startDateArray = [startDate.getDate(), startDate.getMonth(), startDate.getFullYear()]
      this.submittedDocumentLinks = commonActions.deepCopyObjOrArray(this.brandData.documentList)
    }
  },
  components: {
    BreadcrumbsComponent,
    DlsDialogBox,
    BliBanner,
    BliDropdown,
    BliDropdownTrigger,
    BliList,
    BliLists,
    BliSearchBar,
    BliField,
    BliTextField,
    BliDatePicker,
    BliIconSiCalendar,
    BliUploader,
    BliButton,
    BrandAuthView,
    BliIconSiCross,
    screenLoaderWithText,
    BliTooltip,
    BliIconSiCircleInfo
  }
}