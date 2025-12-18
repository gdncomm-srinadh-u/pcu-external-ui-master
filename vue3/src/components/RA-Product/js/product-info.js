import {mapState} from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {searchStore} from '@vue3/store/module/search-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {qrCodeStore} from '@vue3/store/module/qrcode-store.js'

import BliLists from '@blibli/blue.lists/dist/lists/blue/Lists'
import BliList from '@blibli/blue.lists/dist/lists/blue/List'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import BliCheckbox from '@blibli/blue.checkbox/dist/checkbox/blue/Checkbox'
import BliIconSiCircleInfo from '@blibli/blue-dls-library-icon/dist/CircleInfo'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliRadio from '@blibli/blue.radio/dist/radio/blue/Radio'
import BliField from '@blibli/blue.field/dist/field/blue/Field'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliIconSiOrder from '@blibli/blue-dls-library-icon/dist/Order'
import BliIconSiSearch from '@blibli/blue-dls-library-icon/dist/Search'
import BliSwitch from '@blibli/blue.switch/dist/switch/blue/Switch'
import BliOnboardingTooltip from '@blibli/blue-pattern.onboarding-tooltip/dist/onboarding-tooltip/blue-pattern/OnboardingTooltip'
import BliIconSiAi from '@blibli/blue-dls-library-icon/dist/Ai'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'

import commonService from '@vue3/utils/common-service.js'
import validationObj from '@vue3/app-constants/validation-object'
import commonActions from '@vue3/utils/common-actions.js'
import calculateProductScoring from '@vue3/utils/product-scoring/calculate-product-score-service'
import commonConstants from '@vue3/app-constants/common-constants.js'
import validationService from '@vue3/utils/validation-service'
import CategoryTree from '@vue3/components/RA-Product/CategoryTree'
import formTrackerData from '@vue3/utils/form-trackers-data.js'
import productFieldTracker from '@vue3/utils/product-field-tracker.js'
import accessibility from '@vue3/directives/accessibility'
import allStepsValidation from '@vue3/utils/all-steps-validations-service'
import productConstants from '@vue3/app-constants/ra-product-constants'
import ClickOutside from '@vue3/directives/click-outside'
import DlsDialogBox from '@vue3/components/common/DLSDialogBox'
import brand from '@vue3/components/RA-Product/Brand'
import BrandMobile from '@vue3/components/RA-Product/mobile/BrandMobile'
import MobileTooltip from '@vue3/components/RA-Product/mobile/MobileTooltip'
import RestrictedKeywordWarningPopup from '@vue3/components/RA-Product/RestrictedKeywordWarningPopup'

export default {
  name: 'productInfo',
  props: ['pageName', 'isNeedCorrection', 'vendorNeedCorrectionData', 'defaultShippingConfig', 'selectedProductName', 'selectedBundleRadio', 'updateFreeSampleOnInstoreChange'],
  data () {
    return {
      isDlsDialogBoxOpen: false,
      dialogData: {
        type: 'alert',
        title: '',
        text: '',
        cancelBtnText: '',
        confirmBtnText: '',
        confirmAction: this.syncOrUnSycProduct,
        data: ''
      },
      hideSyncOrUnSync: false,
      disableSyncOrUnSync: false,
      syncAndUnsync: false,
      validator: {},
      productCopyNameValidator: validationObj.copyProductInfo.productName,
      orderStatus: false,
      disableField: false,
      callOnDebounce: '',
      productNameSuggestions: [],
      showNameSuggestions: false,
      freeSampleFlag: false,
      itemSkuDetails: {},
      dontShowRecommendation: false,
      showRecommedationFromCookie: true,
      showBrandListMobile: false,
      selectedBrandFromMobile: '',
      showFreeSampleInfo: false,
      commonConstants,
      openRestrictedPopup: false,
      restrictedKeywordsFound: [],
      sellerCareHotline: commonConstants.sellerCareHotlineUrl,
      bundleCreationRadioButton: 0,
      isBundleProduct: false,
      showProductNamesList: false,
      productNamesList: [],
      selectedProduct: '',
      callOnDebounceBundleSearch: '',
      showMultiPPTooltip: false,
      updateChildComponents: 0,
      validatorSalesOption: {},
      brandChanged: false,
      categoryChanged: false
    }
  },
  computed: {
      ...mapState(useCommonStore, ['isMultiMode', 'getFeatureSwitchData', 'getBusinessPartner']),
      ...mapState(flow1Store, ['getDocumentType', 'getIsDuplicateProduct', 'getSelectedCatCode', 'getInvalidBrandStatus']),
      ...mapState(searchStore, ['searchedProductList']),
      ...mapState(productDetailStore, ['getIsProductSync', 'getItemSkuInfo', 'getProductsVariants', 'getL5Variants']),

      checkBundlingEligible () {
        return commonActions.checkBundlingEligible()
      },
    isAllRevised () {
      const {vendorErrorFields, merchantModifiedFields, itemNotes} = this.vendorNeedCorrectionData
      const isAllItemModified = itemNotes.every(note => note.merchantModifiedFields.length)
      return isAllItemModified && vendorErrorFields.length === merchantModifiedFields.length
    },
    productPageMetaData () {
      return this.searchedProductList.pageMetaData
    },
    getProductNameErrorMessage () {
      if (!this.validator.productName.value && !this.validator.productName.isValid) {
        return 'error-messages.must-be-filled'
      } else if (!this.productCopyNameValidator.isValid && this.getIsDuplicateProduct) {
        return 'error-messages.copy-prod-error'
      } else if (!this.validator.productName.isValid) {
        return 'error-messages.restricted-keyword-error'
      } else if (this.isBundleProduct) {
        return 'bundle_product.format'
      } else {
        return 'ra_product.format'
      }
    },
    isUseExistingProductNameSelected () {
      return !!Object.keys(this.itemSkuDetails).length || !(this.bundleCreationRadioButton === 1 && !Object.keys(this.itemSkuDetails).length)
    },
    isScheduleTabEnabled () {
      return this.getFeatureSwitchData?.enableSchedulesAtL5 && !this.isNeedCorrection && (this.pageName === 'view' || this.pageName === 'edit')
    },
    isAnyPickupPointNotAccessible () {
      return commonActions.isAnyPickupPointNotAccessible(productDetailStore().getItemSkuInfo.pickupPointCodes)
    },
    checkFreeSampleForPPAccess () {
      return commonActions.isPPAccessFeatureAndMultiPickupEnabled() && this.pageName === 'edit' && !this.getItemSkuInfo.freeSample && this.isAnyPickupPointNotAccessible
    },
    isInstoreSwitchEnabled () {
      return commonActions.isInstoreSwitchEnabled()
    },
    instoreValue () {
      return this.isInstoreSwitchEnabled ? this.validatorSalesOption.instore : this.defaultShippingConfig.offlineToOnline.value
    }
  },
  created () {
    this.selectedProduct = this.selectedProductName
    this.bundleCreationRadioButton = this.selectedBundleRadio
    if (this.$route.query.productName) {
      validationObj.productInfo.productName.value = this.$route.query.productName
    }
    if (this.checkBundlingEligible && this.$route.query.bundleProduct) {
      this.isBundleProduct = true
      validationObj.bundleProduct = true
    }
    if (this.pageName === 'edit') {
      this.syncAndUnsync = this.getItemSkuInfo.synchronize
    }
    if (commonActions.getDataFromCookie('productNameSuggestionRecommendationKey') &&
      (commonActions.getDataFromCookie('productNameSuggestionRecommendationKey') === commonActions.getDataFromCookie('Partners-Signature'))) {
      this.showRecommedationFromCookie = false
    }
    this.generateValidator()
    this.callOnDebounce = commonActions.debounce(this.getPrdSuggestionsOnInput, 600)
    this.callOnDebounceBundleSearch = commonActions.debounce(this.getProductNamesList, 600)
    this.init()
  },
  watch: {
    updateFreeSampleOnInstoreChange (newVal) {
      if (newVal) {
        this.freeSampleFlag = false
        this.toggleFreeSample()
      }
    }
  },
  methods: {
    beforePageLoad () {
      this.calculateProductScore('productName', this.validator.productName.value)
    },
    checkDontShowRecommendations () {
      this.$emit('dontShowRecommendation', this.dontShowRecommendation)
    },
    isKeyWordPresentInRoutePath (keyWord) {
      const path = window.location.href
      const pathArray = path.split('/')
      return pathArray.includes(keyWord)
    },
    toggleFreeSample () {
      if (this.freeSampleFlag) {
        this.$nextTick(() => {
          this.freeSampleFlag = false
        })
        this.isDlsDialogBoxOpen = true
        const promoValidations = this.itemSkuDetails.promoLabels && this.itemSkuDetails.promoLabels.length && this.itemSkuDetails.promoLabels.includes('PROMO')
        if (this.instoreValue || this.defaultShippingConfig.cnc.value || promoValidations || validationObj.preOrderSection.isPreOrder) {
          this.toggleFreeSampleWarningPopup()
        } else {
          this.dialogData = {
            type: 'info',
            title: this.$t('product-detail.free_sample_title'),
            text: this.isScheduleTabEnabled ? this.$t('product-detail.free_sample_schedule_text') : this.$t('product-detail.free_sample_text'),
            cancelButtonText: this.$t('add-new-product.cancel-btn'),
            confirmButtonText: this.$t('add-new-product.free-sample-continue'),
            confirmAction: this.closeDialogBox
          }
        }
      } else {
        this.$emit('freeSample', this.freeSampleFlag)
      }
    },
    toggleFreeSampleWarningPopup () {
      const promolabels = []
      if (this.defaultShippingConfig.cnc.value) {
        promolabels.push('click & collect')
      }
      if (this.instoreValue) {
        promolabels.push('instore')
      }
      if (validationObj.preOrderSection.isPreOrder) {
        promolabels.push('preorder')
      }
      if (this.pageName === 'edit' && this.itemSkuDetails.promoLabels && this.itemSkuDetails.promoLabels.length && this.itemSkuDetails.promoLabels.includes('PROMO')) {
        promolabels.push('promo')
      }
      this.dialogData = {
        type: 'alert',
        title: this.$t('product-detail.free_sample_warning_title'),
        text: this.$t('product-detail.free_sample_warning_text', {label: promolabels.toString()}),
        confirmButtonText: this.$t('product-detail.close'),
        confirmAction: this.closeWarningDialogBox
      }
    },
    closeDialogBox (data) {
      this.isDlsDialogBoxOpen = false
      this.freeSampleFlag = data.type === 'confirm'
      if (this.freeSampleFlag) {
        this.$emit('freeSample', this.freeSampleFlag)
      }
    },
    closeWarningDialogBox () {
      this.isDlsDialogBoxOpen = false
      this.freeSampleFlag = false
      this.$emit('freeSample', this.freeSampleFlag)
    },
    syncSwitch (event) {
      if (event) {
        this.$nextTick(() => {
          this.syncAndUnsync = false
        })
        this.dialogData = {
          type: 'alert',
          title: this.$t('product-detail.sync_with_master_product'),
          text: this.$t('product-detail.your_data_will_be_sync'),
          cancelButtonText: this.$t('product-listing.cancel'),
          confirmButtonText: this.$t('product-detail.sync'),
          confirmAction: this.closeSyncDialogBox,
          data: 'sync'
        }
        this.isDlsDialogBoxOpen = true
      }
    },
    unsyncSwitch (event) {
      if (!event) {
        this.$nextTick(() => {
          this.syncAndUnsync = true
        })
        this.dialogData = {
          type: 'alert',
          title: this.$t('product-detail.unsync_from_master'),
          text: this.$t('product-detail.un_sync_text'),
          cancelButtonText: this.$t('product-listing.cancel'),
          confirmButtonText: this.$t('product-detail.un_sync'),
          confirmAction: this.closeSyncDialogBox,
          data: 'unSync'
        }
        this.isDlsDialogBoxOpen = true
      }
    },
    closeSyncDialogBox (data) {
      if (!this.syncAndUnsync) {
        this.syncAndUnsync = data.type === 'confirm'
      } else {
        this.syncAndUnsync = data.type === 'cancel'
      }
      this.syncOrUnSycProduct(data)
      this.isDlsDialogBoxOpen = false
    },
    syncOrUnSycProduct (option) {
      if (option.type !== 'cancel') {
        let keyWord = ''
        if (option.data === 'sync') {
          keyWord = 'syncProduct'
        } else {
          keyWord = 'unSyncProduct'
        }
        this.disableSyncOrUnSync = true
        useCommonStore().mutateTextLoader(true)
        productDetailStore()[keyWord]({
          params: {productSku: this.getItemSkuInfo.productSku, itemSku: this.getL5Variants.content[0].itemSku},
          successCB: this.callOnSyncOrUnSyncSuccess,
          errorCB: this.callOnSyncOrUnSyncFail
        })
      }
    },
    callOnSyncOrUnSyncSuccess () {
      useCommonStore().mutateTextLoader(false)
      if (this.getIsProductSync) {
        const message = this.$t('product-detail.success_sync_message')
        commonActions.showDLSToaster(this, 'success', message)
      } else {
        const message = this.$t('product-detail.success_unsync_message')
        commonActions.showDLSToaster(this, 'success', message)
      }
      this.disableSyncOrUnSync = false
      this.$emit('callOnSyncOrUnSync')
    },
    callOnSyncOrUnSyncFail (error) {
      if (error && error.body && !error.body.success) {
        if (error.body.errorCode === 'ERR-PBP100001') {
          this.openErrorPopup('suspended')
        } else if (error.body.errorCode === 'ERR-PBP100002') {
          this.openErrorPopup('rejected')
        } else if (error.body.errorCode === 'ERR-PBP100003') {
          this.openErrorPopup('archived')
        } else {
          useCommonStore().mutateTextLoader(false)
          commonActions.showDLSToaster(this, 'danger', error.body.errorMessage)
        }
      }
      this.disableSyncOrUnSync = false
    },
    openErrorPopup (action) {
      useCommonStore().mutateTextLoader(false)
      let confirmText = ''
      if (action === 'archived') {
        confirmText = this.$t('product-detail.view-archived')
      } else {
        confirmText = this.$t('product-detail.view-reason')
      }
      this.dialogData = {
        type: 'alert',
        title: this.$t('product-detail.error-popup-title'),
        text: this.$t(`product-detail.${action}-error-text`),
        confirmBtnText: confirmText,
        confirmAction: this.routeToList,
        data: action
      }
      this.isDlsDialogBoxOpen = true
    },
    routeToList (response) {
      this.isDlsDialogBoxOpen = false
      this.$router.push(`/external/product/in-active/${response.data}`)
    },
    generateValidator () {
      this.validator = validationObj.productInfo
      validationObj.productInfo = this.validator
      this.validatorSalesOption = validationObj.salesOption
    },
    isNeedRevision (fieldName) {
      return this.isNeedCorrection && this.vendorNeedCorrectionData.vendorErrorFields.includes(fieldName)
    },
    isRevised (fieldName) {
      return this.isNeedCorrection && this.vendorNeedCorrectionData.merchantModifiedFields.includes(fieldName)
    },
    madeCorrectionToFields (field) {
      if (this.isNeedCorrection && this.vendorNeedCorrectionData.vendorErrorFields.includes(field)) {
        this.$emit('made-correction-to-fields', field)
      }
    },
    validateData (fieldName) {
      if (fieldName === 'productName') {
        validationObj.productInfo[fieldName].value = validationObj.productInfo[fieldName].value
        .replace(productConstants.emoticonsRegex, '')
      }
      const validationData =
      validationService.validateFieldData(this.validator[fieldName].name, this.validator[fieldName].value, 'isEmpty')
      this.validator[fieldName].isValid = validationData['isValid']
      validationObj.productInfo[fieldName].value = this.validator[fieldName].value
      validationObj.productInfo[fieldName].isValid = validationData['isValid']
      if (this.getIsDuplicateProduct && fieldName === 'productName') {
        this.validateCopyProduct()
      }
      this.madeCorrectionToFields(fieldName)
    },
    validateCopyProduct () {
      validationObj.copyProductInfo.productName.value = this.validator.productName.value
      this.productCopyNameValidator = validationObj.copyProductInfo.productName
      validationObj.copyProductInfo.productName = this.productCopyNameValidator
      const validationData = validationService.validateFieldData(validationObj.copyProductInfo.productName,
        this.productCopyNameValidator.value, this.productCopyNameValidator.validationFun)
      validationObj.copyProductInfo.productName.isValid = validationData['isValid']
      this.productCopyNameValidator.isValid = validationData['isValid']
    },
    init () {
      this.itemSkuDetails = JSON.parse(JSON.stringify(this.getItemSkuInfo))
      if (this.pageName === 'edit' || this.isKeyWordPresentInRoutePath('need-correction')) {
        this.checkOrderStatus()
        if (!this.getItemSkuInfo.productEditable) {
          this.disableField = !(!this.getIsProductSync && (!this.getItemSkuInfo.disableUnSync || this.isMultiMode))
        }
        if (this.getItemSkuInfo.productEditable || this.isKeyWordPresentInRoutePath('archived') ||
          this.isKeyWordPresentInRoutePath('suspended') || this.isKeyWordPresentInRoutePath('need-correction')) {
          this.hideSyncOrUnSync = true
        }
      }
      this.setFreeSampleData()
    },
    checkOrderStatus () {
      if (!this.isKeyWordPresentInRoutePath('need-correction')) {
        this.checkOrderPlacedOrNot()
      }
    },
    setFreeSampleData () {
      if (this.pageName !== 'flow1') {
        this.freeSampleFlag = this.itemSkuDetails.freeSample
      }
    },
    checkOrderPlacedOrNot () {
      useCommonStore().mutateTextLoader(true)
      productDetailStore().isProductNameEditable({
        productSku: this.getItemSkuInfo.productSku,
        successCB: this.checkOrderPlacedOrNotSuccess,
        errorCB: this.checkOrderPlacedOrNotFailure
      })
    },
    checkOrderPlacedOrNotSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      this.orderStatus = response.successfulOrderPlaced
    },
    checkOrderPlacedOrNotFailure () {
      this.orderStatus = true
    },
    blur () {
      this.validator.productName.value = this.validator.productName.value.replace(/<\/?\s*a\s*[^>]*>/gi, '')
      this.validator.productName.value = this.validator.productName.value.replace(productConstants.emoticonsRegex, '')
      if (this.validator.productName.isValid) {
        this.validator.productName.isValid = !allStepsValidation.validateRestrictedKeywords(validationObj.productInfo.productName.value)
      }
      flow1Store().mutateProductName(this.validator.productName.value)
      productFieldTracker.trackFieldBlur('product_name', this.validator.productName.value)
    },
    onEnter () {
      this.getNameSuggestions()
    },
    onEnterBundleSearch () {
      this.getProductNamesList()
    },
    hideNameSuggestions () {
      this.showNameSuggestions = false
    },
    applyInfo (productCode) {
      this.$emit('getExistingProductDetails', productCode, true)
      flow1Store().mutateIsExistingProduct(true)
      this.hideNameSuggestions()
    },
    getPrdSuggestionsOnInput () {
      searchStore().mutateSearchedProductList([])
      this.getNameSuggestions()
    },
    getNameSuggestions (pageNumber, isLoading) {
      if ((this.validator.productName.value.length >= 1) && this.showRecommedationFromCookie && this.pageName !== 'edit') {
        const params = {
          page: pageNumber,
          size: 5,
          productName: this.validator.productName.value
        }
        const reqBody = {categoryCodes: []}
        if (!isLoading) {
          useCommonStore().mutateTextLoader(true)
        }
        searchStore().getProductByNameAndCategoryCodes({
          params,
          reqBody,
          success: this.callOnNameSuggestionsSuccess,
          failure: this.callOnNameSuggestionsFailure
        })
      } else {
        this.showNameSuggestions = false
      }
    },
    scrollMore () {
      const recommendationList = document.getElementById('recommendation-list-wpr')
      if (recommendationList) {
        recommendationList.addEventListener('scroll', this.scrollToBottom(recommendationList))
      }
    },
    scrollToBottom (element) {
      if (element.offsetHeight + element.scrollTop >= element.scrollHeight) {
        this.loadMore()
      }
    },
    loadMore () {
      const totalPages = Math.ceil(this.productPageMetaData.totalItems / this.productPageMetaData.size)
      if (this.productPageMetaData.page < totalPages - 1) {
        searchStore().mutateProductPageMetaData({
          page: this.productPageMetaData.page + 1,
          size: this.productPageMetaData.totalItems,
          totalItems: this.productPageMetaData.totalItems
        })
        this.getNameSuggestions(this.productPageMetaData.page, true)
      }
    },
    callOnNameSuggestionsSuccess () {
      useCommonStore().mutateTextLoader(false)
      if (!this.searchedProductList.content.length) {
        this.showNameSuggestions = false
      } else {
        this.showNameSuggestions = true
        this.productNameSuggestions = this.searchedProductList.content
      }
    },
    callOnNameSuggestionsFailure (error) {
      useCommonStore().mutateTextLoader(false)
      commonActions.showDLSToaster(this, 'danger', error.body.errorMessage)
    },
    calculateProductScore (fieldName) {
      calculateProductScoring.generateProductScore(fieldName, this.validator.productName.value)
    },
    refreshCopyPage () {
      this.$router.go()
    },
    toggleBrandListMobile () {
      this.showBrandListMobile = !this.showBrandListMobile
    },
    selectedBrandMobile (selectedBrand) {
      this.selectedBrandFromMobile = selectedBrand.value
    },
    toggleRestrictedKeywordPopup () {
      this.openRestrictedPopup = !this.openRestrictedPopup
      if (this.openRestrictedPopup) {
        this.restrictedKeywordsFound = commonActions.checkIfRestrcitedKeywordsPresent()
      }
    },
    hideProductNamesList () {
      this.showProductNamesList = false
    },
    getProductNamesList () {
      if (this.selectedProduct.length >= 3) {
        const params = {
          page: 0,
          size: 25
        }
        const payload = {
          searchKey: this.selectedProduct,
          categoryCodes: [],
          pickupPointCodes: [],
          cncActivated: null,
          tradingProduct: null,
          bundlingProduct: false
        }
        useCommonStore().mutateTextLoader(true)
        qrCodeStore().getProductQrL3Listing({
          params,
          payload,
          successCB: this.callOnProductNameSuggestionsSuccess,
          vm: this
        })
      } else {
        this.showProductNamesList = false
      }
    },
    callOnProductNameSuggestionsSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      if (!response.body.content.length) {
        this.showProductNamesList = false
      } else {
        this.showProductNamesList = true
        this.productNamesList = response.body.content
      }
    },
    emitBundleRadioValue (selectRadioValue) {
      commonActions.resetProductData()
      ++this.updateChildComponents
      this.freeSampleFlag = false
      this.generateValidator()
      this.selectedProduct = ''
      this.$emit('selectedBundleRadioValue', selectRadioValue)
    },
    applySelectedProductInfo (item) {
      this.selectedProduct = item.productName
      this.$emit('selectedProductName', this.selectedProduct)
      this.$emit('productSelected', item)
      this.$emit('getExistingProductDetailsWithProductSku', item.productSku)
      this.hideProductNamesList()
    }
  },
  components: {
    DlsDialogBox,
    BliTooltip,
    CategoryTree,
    brand,
    BliButton,
    BliIconSiCircleInfo,
    BliCheckbox,
    BliBanner,
    BliLists,
    BliList,
    BliRadio,
    BliIconSiOrder,
    BliIconSiSearch,
    BliField,
    BliTextField,
    BliSwitch,
    BliIconSiAi,
    BliBadge,
    BrandMobile,
    MobileTooltip,
    RestrictedKeywordWarningPopup,
    BliOnboardingTooltip
  },
  directives: {
    accessibility,
    ClickOutside
  }
}
