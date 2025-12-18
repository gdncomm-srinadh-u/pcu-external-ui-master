import { mapState } from 'pinia'
import { defineAsyncComponent } from 'vue';
import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {flow2Store} from '@vue3/store/module/flow2-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'
import {productOptimisationStore} from '@vue3/store/module/product-optimisation-store'
import {useUploadVideoStore} from '@vue3/store/module/upload-video-store'

import BliOnboardingTooltip from '@blibli/blue.onboarding-tooltip/dist/onboarding-tooltip/blue/OnboardingTooltip'
import BliOnboardingTooltipStepper from '@blibli/blue.onboarding-tooltip/dist/onboarding-tooltip/blue/OnboardingTooltipStepper'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'
import BliToast from '@blibli/blue.toast/dist/toast/blue/toast-index'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'

import validationObj from '@vue3/app-constants/validation-object'
import productConstants from '@vue3/app-constants/ra-product-constants'
import productScoringRules from '@vue3/app-constants/product-scoring-rules.js'
import commonAction from '@vue3/utils/common-actions'
import calculateProductScoring from '@vue3/utils/product-scoring/calculate-product-score-service'
import productDetailsService from '@vue3/utils/RA-Utils/product-details-service'
import requestCreationService from '@vue3/utils/RA-Utils/create-update-product-request'
import commonService from '@vue3/utils/common-service.js'
import uploadImageService from '@vue3/utils/upload-image-service'
import screenLoaderWithText from '@vue3/components/common/ScreenLoaderWithText'
import allStepsValidation from '@vue3/utils/all-steps-validations-service'
import formTrackerData from '@vue3/utils/form-trackers-data.js'
import wholesaleObj from '@vue3/utils/wholesale-validation.js'
import commonConstants from '@vue3/app-constants/common-constants.js'
import { getOriginScreen, refreshDataLayer, pushToDataLayer } from '@vue3/utils/tracker.js'
import { useRoute } from 'vue-router';

const ScoreProgressHeader  = defineAsyncComponent(() => import('@vue3/components/RA-Product/ScoreProgressHeader'))
const ProductInfo  = defineAsyncComponent(() => import('@vue3/components/RA-Product/ProductInfo'))
const StickySidebar  = defineAsyncComponent(() => import('@vue3/components/RA-Product/StickySidebar'))
const PriceStock  = defineAsyncComponent(() => import('@vue3/components/RA-Product/PriceStock'))
const PhotoAndVideo  = defineAsyncComponent(() => import('@vue3/components/RA-Product/PhotoAndVideo'))
const ProductDetails  = defineAsyncComponent(() => import('@vue3/components/RA-Product/ProductDetails'))
const StoreFulfillment  = defineAsyncComponent(() => import('@vue3/components/RA-Product/StoreFulfillment'))
const DlsDialogBox  = defineAsyncComponent(() => import('@vue3/components/common/DLSDialogBox'))
const TableDialog  = defineAsyncComponent(() => import('@vue3/components/common/TableDialog'))
const ProductFooter  = defineAsyncComponent(() => import('@vue3/components/RA-Product/ProductFooter'))
const PhotoGalleryPopup  = defineAsyncComponent(() => import('@vue3/components/RA-Product/PhotoGalleryPopup'))
const ShippingSection  = defineAsyncComponent(() => import('@vue3/components/RA-Product/ShippingSection'))
const DistributionSection  = defineAsyncComponent(() => import('@vue3/components/RA-Product/DistributionSection'))
const DistributionSectionView  = defineAsyncComponent(() => import('@vue3/components/RA-Product/DistributionSectionView'))
const WholesaleConfigPopup  = defineAsyncComponent(() => import('@vue3/components/RA-Product/WholesaleConfigPopup'))
const ProductInfoView  = defineAsyncComponent(() => import('@vue3/components/RA-Product/ProductInfoView'))
const ProductDetailsView  = defineAsyncComponent(() => import('@vue3/components/RA-Product/ProductDetailsView'))
const ProductShippingView  = defineAsyncComponent(() => import('@vue3/components/RA-Product/ProductShippingView'))
const StoreFulfillmentView  = defineAsyncComponent(() => import('@vue3/components/RA-Product/StoreFulFillmentView'))
const CommonImagesView  = defineAsyncComponent(() => import('@vue3/components/RA-Product/CommonImagesView'))
const WatermarkGuidelinePopup  = defineAsyncComponent(() => import('@vue3/components/RA-Product/WatermarkGuidelinePopup'))
const FailedUploadProductPopup  = defineAsyncComponent(() => import('@vue3/components/common/FailedUploadProductPopup'))
const PhotoAndVideoMobileView  = defineAsyncComponent(() => import('@vue3/components/RA-Product/mobile/PhotoAndVideoMobileView'))
const PhotoGalleryPopupMobile  = defineAsyncComponent(() => import('@vue3/components/RA-Product/mobile/PhotoGalleryPopupMobile'))
const ScoreBarCreationMobile  = defineAsyncComponent(() => import('@vue3/components/RA-Product/mobile/ScoreBarCreationMobile'))
const StoreFulfillmentMobile  = defineAsyncComponent(() => import('@vue3/components/RA-Product/mobile/StoreFulfillmentMobile'))
const ProductInfoMobile  = defineAsyncComponent(() => import('@vue3/components/RA-Product/mobile/ProductInfoMobile'))
const PhotoAndVideoMobile  = defineAsyncComponent(() => import('@vue3/components/RA-Product/mobile/PhotoAndVideoMobile'))
const PriceStockMobile  = defineAsyncComponent(() => import('@vue3/components/RA-Product/mobile/PriceStockMobile'))
const PriceAndStockMobileView  = defineAsyncComponent(() => import('@vue3/components/RA-Product/mobile/PriceAndStockMobileView'))
const PriceStockMobileView  = defineAsyncComponent(() => import( '@vue3/components/RA-Product/mobile/PriceStockMobileView'))
const ProductDetailsMobileView  = defineAsyncComponent(() => import('@vue3/components/RA-Product/mobile/ProductDetailsMobileView'))
const StoreFulfillmentMobieView  = defineAsyncComponent(() => import('@vue3/components/RA-Product/mobile/StoreFulfillmentMobileView'))
const PdpMobileViewHeader  = defineAsyncComponent(() => import('@vue3/components/RA-Product/mobile/MwebPdpHeader'))
const CommonImagePreviewSection  = defineAsyncComponent(() => import('@vue3/components/RA-Product/mobile/CommonImagePreviewSection'))
const ProductInfoMobileView  = defineAsyncComponent(() => import('@vue3/components/RA-Product/mobile/ProductInfoMobileView'))
const PriceStockMobilePdpView  = defineAsyncComponent(() => import('@vue3/components/RA-Product/mobile/PriceStockMobilePDPView'))
const ProductDataMobile  = defineAsyncComponent(() => import('@vue3/components/RA-Product/mobile/ProductDataMobile'))
const ProductDimensionMobile  = defineAsyncComponent(() => import('@vue3/components/RA-Product/mobile/ProductDimensionMobile'))
const ProductDataFullView  = defineAsyncComponent(() => import('@vue3/components/RA-Product/mobile/ProductDataFullView'))
const ScoreProgressBarMobile  = defineAsyncComponent(() => import( '@vue3/components/RA-Product/mobile/ScoreProgressBarMobile'))
const ActiveLabelsMobile  = defineAsyncComponent(() => import('@vue3/components/RA-Product/mobile/ActiveLabelsMobile'))
const ProductShippingMobileView  = defineAsyncComponent(() => import( '@vue3/components/RA-Product/mobile/ProductShippingMobileView'))
const ProductShippingMobile  = defineAsyncComponent(() => import('@vue3/components/RA-Product/mobile/ProductShippingMobile'))
const SalesOption  = defineAsyncComponent(() => import('@vue3/components/RA-Product/SalesOption.vue'))
const ProductLimitPopup  = defineAsyncComponent(() => import('@vue3/components/product-listing/components/ProductLimitPopup'))
const SellerPenaltyErrorPopup  = defineAsyncComponent(() => import('@vue3/components/common/SellerPenaltyErrorPopup'))
const SellerPenaltyBanner  = defineAsyncComponent(() => import('@vue3/components/common/SellerPenaltyBanner'))
import SellerSkuExistsErrorPopup  from '@vue3/components/RA-Product/SellerSkuExistsErrorPopup'

let navigationReferrer = null

export default {
  name: 'productCreation',
  props: ['productNeedCorrectionSku'],
  data () {
    return {
      titles: [],
      contents: [],
      skip: '',
      confirmation_text: '',
      activePage: '1',
      totalPages: 3,
      showOnboardingTooltip: false,
      showInstoreOnboardingTooltip: false,
      openOnboardingDialog: false,
      imageArray: productConstants.onBoardingImagesArray,
      imageArrayMobile: productConstants.onBoardingMobileImagesArray,
      deletedCommonImages: [],
      deletedVariantImages: {},
      stickyTabs: JSON.parse(JSON.stringify(commonConstants.flow1.productCreationHeaders)),
      galleryPopup: {
        isCommonGallery: false,
        isOpen: false,
        commonImages: [],
        variantImages: [],
        index: 0
      },
      isDlsDialogBoxOpen: false,
      isOpenTableDialog: false,
      dialogData: {},
      isWholesalePopupOpen: false,
      isPageEdit: true,
      isWatermarkPopupOpen: false,
      pageSize: commonConstants.l5PageSize,
      pageNames: '',
      validator: validationObj.productItems,
      updateGalleryKey: 0,
      productDetails: {},
      uploadedImageMapping: {},
      productPickupPoint: {},
      previousSelectedPickupPoint: [],
      initialDefaultAddress: [],
      initialFbbDefaultAddress: {},
      freeSampleFlag: false,
      selectedPickupPoints: [],
      selectedFbbPickupPoints: [],
      isSaveDefaultPickupSettings: false,
      ignoreOnInitOfEdit: undefined,
      vendorNeedCorrectionData: {
        vendorErrorFields: [],
        merchantModifiedFields: [],
        itemNotes: []
      },
      vendorNeedCorrectionMap: {},
      defaultSelectedPickupPoints: [],
      pickupPointIdsUpdate: 0,
      updatePriceStockSection: 0,
      currentActiveTab: null,
      updateBundleDetailsSectionCount: 0,
      updateMultiPickupAtVariantSection: 0,
      updateMultiPickupPointsAtVariantSection: 0,
      priceStockErrorData: {},
      defaultShippingConfig: {
        regular: {},
        cnc: {},
        fbb: {},
        offlineToOnline: {}
      },
      searchText: '',
      showRecommedationKey: false,
      requestHelperData: {
        brand: {},
        imagesUpdated: false,
        isNeedRevision: false,
        freeSample: false
      },
      uploadImageCount: 0,
      singlePickupPopupDefaultAddress: '',
      isArchived: false,
      l4ItemList: {},
      variantDataWithL5s: {},
      originalMainImage: {},
      noPinPointPickupPoint: false,
      isValidPickupPoints: false,
      skipReviewState: false,
      productSku: '',
      pickupPointDetailsByPPCodes: [],
      fbbPickupPointDetailsByPPCodes: [],
      pickupPointUpdateKey: 0,
      productInfoUpdateKey: 0,
      salesOptionUpdateKey: 0,
      isHistoryOpen: false,
      showPriceModal: false,
      l3version: null,
      photoAndVideoSectionEdit: false,
      showFullProductDetails: false,
      showMobileActivePromos: false,
      allPickupPoints: [],
      openProductShipping: false,
      updatePickupPointObj: 0,
      showRegisteredCampaignOnboardingTooltip: false,
      updateFbbPickupPoint: 0,
      openMultiPickupPointPopup: false,
      itemFbbPickupPointDetails: {},
      updateMoreThan50EditVariantFlag: false,
      fbbPickupPointLength: 0,
      isB2cActivated: false,
      isB2bActivated: false,
      updateShippingSectionKey: 0,
      updateDetailSectionKey: 0,
      familyColourGroupMap: {},
      selectedProduct: '',
      selectedBundleRadio: 0,
      loadStoreFulfilmentSection: false,
      loadShippingSection: false,
      selectedExistingProductData: {},
      showUserPicTickerInfoOnboardingPdp: false,
      updateCncFlag: 0,
      updateShippingSection: 0,
      updateShippingHeading: 0,
      instore: false,
      showMassUploadTooltip: false,
      route: null,
      fieldsUpdatedForOptimisation: [],
      isVideoEdited: false,
      loadDistributionSection: 0,
      viewDetailTabChangeForPoKey: 0,
      isSellerSkuExistsErrorPopupOpen: false,
      sellerSkuInfo: [],
      isMandatoryVariantCreationAttribute: false,
      trackedSections: new Set(),
      navigationSource: null,
      referrerUrl: null
    }
  },
  setup() {
    const useCommonStores = useCommonStore()
    
    return {
      useCommonStores
    }
  },
  created () {
    validationObj.pickupPointIds = []
    validationObj.fbbPickupPointIds = []
    if (commonAction.getDeviceTypeForPdpView() === 'MTA Android' || commonAction.getDeviceTypeForPdpView() === 'MTA iOS') {
      commonAction.callTrackersForAppOnPageStart('Product Detail Page')
    }
    commonAction.generateCreateProductId()
    this.productSku = this.$route.params.productSku
    if (this.$route.query.isEdit) {
      this.editPage()
    }
    this.determineNavigationSource()
    this.titles = [this.$t('ra_product.product_info_title'), this.$t('ra_product.photo_and_video_title'), this.$t('ra_product.price_and_stock_title')]
    this.contents = [this.$t('ra_product.product_info_content'), this.$t('ra_product.photo_and_video_content'), this.$t('ra_product.price_and_stock_content')]
    this.skip = this.$t('ra_product.skip')
    this.confirmation_text = this.$t('ra_product.done')
    productListingStore().getSyncStockAndProductPermission()
    productListingStore().getPrimaryFilterCount({vm: this})
    this.init()
    this.getIsPageEdit()
    this.getPageName()
    this.getUploadVideoConfig()
    if (this.$route.query.productOptimisation) {
      useCommonStore().mutateTextLoader(true)
      Promise.all([
        this.updateProductOptmiseStatus(true),
        this.getProductSuggestionsToOptimise()
      ]).then(() => {
        useCommonStore().mutateTextLoader(false)
      })
    }
    commonAction.resetScoring()
    this.setDefaultSalesOption()
    this.verifyUserPicAccessOnbaording()
  },
  computed: {
    ...mapState(useCommonStore, ['getUserDetails', 'showTextLoader', 'getScoringRules', 'getBusinessPartner', 'getLogisticProducts', 'getFeatureSwitchData',
      'getCreateProductId', 'getFbbPickupPointList', 'getSellerPenaltyData', 'getLanguageKey', 'getTrackerUniqueId']),
    ...mapState(flow1Store, ['getSelectedCatCode', 'getIsDuplicateProduct', 'getSelectedBrandData', 'getProductCode', 'getProductConfigState']),
    ...mapState(flow2Store, ['getOriginalProductData']),
    ...mapState(productDetailStore, ['getItemSkuInfo', 'getL5Variants', 'getItemBasicDetailsByProductSkuItemsMap']),
    ...mapState(productListingStore, ['getPrimaryFilterCounts']),
    isNeedCorrection () {
      return !!this.productNeedCorrectionSku
    },
    getDeviceType () {
      return commonAction.getDeviceType()
    },
    isBfbSeller () {
      return commonAction.isB2bSeller()
    },
    isInstoreSeller () {
      return commonAction.isInstoreSwitchEnabled()
    },
    isMaximumLimitReached () {
      return (commonAction.isMaximumProductLimitReached() && (this.pageNames !== 'edit' && this.pageNames !== 'view'))
    },
    isAnyPickupPointNotAccessible () {
      return commonAction.isAnyPickupPointNotAccessible(productDetailStore().getItemSkuInfo.pickupPointCodes)
    },
    checkB2cForPPAccess () {
      return commonAction.isPPAccessFeatureAndMultiPickupEnabled() && this.pageNames === 'edit'
        && this.getItemSkuInfo.b2cActivated && this.isAnyPickupPointNotAccessible
    },
    isAllRevised () {
      const {vendorErrorFields, merchantModifiedFields, itemNotes} = this.vendorNeedCorrectionData
      const isAllItemModified = itemNotes.every(note => note.merchantModifiedFields.length)
      return isAllItemModified && vendorErrorFields.length === merchantModifiedFields.length
    },
    isSellerHavingPenalty () {
      return commonAction.isSellerHavingPenalty() && (this.pageNames === 'view' || this.pageNames === 'edit')
    },
    showSellerPenaltyErrorPopup () {
      return commonAction.isSellerHavingPenalty() && ['flow1', 'flow2', 'copyProduct'].includes(this.pageNames)
    }
  },
  watch: {
    currentActiveTab (newSection) {
      if (newSection) {
        this.trackSectionView(newSection)
      }
    }
  },
  mounted () {
    window.pdp = {isPriceNeedRevisionOnBoardingCompleted: this.isPriceNeedRevisionOnBoardingCompletedInIos}
    this.setChatIconsPositions(true)
    this.trackSectionView('product-info')
  },
  beforeMount () {
    this.route = useRoute()
  },
  beforeRouteEnter (to, from, next) {
    if (from && from.path && from.path !== '/') {
      navigationReferrer = window.location.origin + from.path
    } else {
      navigationReferrer = null
    }
    next()
  },
  beforeRouteLeave () {
    validationObj.sizeChartCode = null
    validationObj.sizeChartName = null
    validationObj.sizeChartBusinessPartnerCode = null
  },
  methods: {
    determineNavigationSource () {
      this.referrerUrl = navigationReferrer
      if (this.referrerUrl && this.referrerUrl.includes('/product/')) {
        this.navigationSource = 'button'
        return
      }

      const fromAddAnother = sessionStorage.getItem('from_add_another_product')
      if (fromAddAnother) {
        this.navigationSource = 'add_another_product_button'
        sessionStorage.removeItem('from_add_another_product')
        return
      }
      
      const navEntries = performance.getEntriesByType('navigation')
      if (navEntries.length > 0 && navEntries[0].type === 'reload') {
        this.navigationSource = 'reload'
        return
      }
      
      this.navigationSource = 'direct'
    },
    getNavigationCp2 () {
      const currentUrl = window.location.href
      
      switch (this.navigationSource) {
        case 'reload':
          return `reload$${currentUrl}`
        case 'add_another_product_button':
          return `add_another_product_button$${currentUrl}`
        case 'button':
          return `button$${this.referrerUrl}`
        case 'direct':
        default:
          return `direct$${currentUrl}`
      }
    },
    isDistributionPPSelected () {
      return commonAction.isDistributionPPSelected()
    },
    isDistributionPPSelectedForEdit () {
      return commonAction.isRanchMarketEnabled() && this.getItemSkuInfo?.distributionInfoResponse?.productName
    },
    updateProductOptmiseStatus (isViewed) {
      productOptimisationStore().updateProductOptimisationStatus ({
        requestBody: {
          productSku: this.$route.params.productSku,
          viewed: isViewed,
          fieldsEdited: this.fieldsUpdatedForOptimisation
        },
        vm: this
      })
    },
    getUploadVideoConfig () {
      if (this.getFeatureSwitchData?.enableVideoUpload && this.getUserDetails?.customFields?.isProductVideoActivated) {
        useCommonStore().mutateTextLoader(true)
        useUploadVideoStore().getUploadVideoConfigurations({requestBody: {clientId: 'bsc', source: 'video'}, vm: this})
      }
    },
    getProductSuggestionsToOptimise () {
      productOptimisationStore().getProductOptimiseSuggestions ({
        params: {
          productSku: this.$route.params.productSku
        },
        vm: this
      })
    },
    setChatIconsPositions (isAddClass) {
      const chatContainer = document.getElementById('app3MainFooterPlaceholder')
      const fabGroup = chatContainer?.getElementsByClassName('fab__group')[0]
      try {
        fabGroup.style.bottom = isAddClass ? '84px' : 0
      } catch(e) {
        console.error('Failed to set chat container position', e)
      }
    },
    pushProductCreationSuccessTracker(actionType, event='button_click') {
      const originScreen = getOriginScreen(this.route)
      if (!originScreen) {
        return
      }
      refreshDataLayer()
      pushToDataLayer({
        event,
        params: {
          origin_screen: originScreen,
          component: 'success_message_popup',
          cp1: actionType,
          cp5: this.getTrackerUniqueId
        }
      })
    },
    pushRetryPopupTracker(component) {
      const originScreen = getOriginScreen(this.route)
      if (!originScreen) {
        return
      }
      refreshDataLayer()
      pushToDataLayer({
        event: 'section_view',
        params: {
          origin_screen: originScreen,
          component: component,
          cp5: this.getTrackerUniqueId
        }
      })
    },
    pushRetryButtonClickTracker(actionType, component) {
      const originScreen = getOriginScreen(this.route)
      if (!originScreen) {
        return
      }
      refreshDataLayer()
      pushToDataLayer({
        event: 'button_click',
        params: {
          origin_screen: originScreen,
          component: component,
          cp1: actionType,
          cp5: this.getTrackerUniqueId
        }
      })
    },
    selectedBundleRadioValue (data) {
      this.selectedBundleRadio = data
      // 1 means set existing product as bundle option
      if (data === 1) {
        this.pageNames = 'edit'
      } else {
        this.pageNames = 'flow1'
      }
      this.freeSampleFlag = false
      this.galleryPopup.commonImages = []
    },
    selectedProductName (data) {
      this.selectedProduct = data
    },
    productSelected (data) {
      this.selectedExistingProductData = data
    },
    openMwebClosePopup () {
      this.dialogData = {
        type: 'alert',
        title: this.$t('ra_product.close_page'),
        text: this.$t('ra_product.close_page_popup_text'),
        cancelButtonText: this.$t('ra_product.cancel_btn'),
        confirmButtonText: this.$t('ra_product.continue_btn'),
        confirmAction: this.confirmActionOnMwebClosePopup
      }
      this.isDlsDialogBoxOpen = true
    },
    confirmActionOnMwebClosePopup (data) {
      this.isDlsDialogBoxOpen = false
      if (data.type === 'confirm') {
        this.openListingPage()
      }
    },
    openPreviewProduct () {
      let previewSku = ''
      if (this.pageNames === 'view' || this.pageNames === 'copyProduct') {
        if (this.getItemSkuInfo) {
          previewSku = this.getItemSkuInfo.productSku
          window.open(commonConstants.blibliProductRedirectionUrl + previewSku, '_blank')
        }
      } else {
        if (this.getOriginalProductData) {
          previewSku = this.getOriginalProductData.productCode
          window.open(commonConstants.productURL + previewSku, '_blank')
        }
      }
    },
    openListingPage () {
      if (this.isNeedCorrection) {
        this.$router.push({name: 'NeedCorrection'})
      } else if (this.pageNames === 'edit') {
        this.cancelForViewAndEdit()
      } else {
        this.$router.push({name: 'activeDefaultPage'})
      }
    },
    callOnSyncOrUnSync () {
      this.cancelForViewAndEdit()
    },
    toggleTooltip () {
      this.showOnboardingTooltip = !this.showOnboardingTooltip
      if (!this.showOnboardingTooltip) {
        this.showMassUploadTooltip = true
        document.body.style.overflow = 'auto'
      }
    },
    toggleInstoreTooltip () {
      this.showInstoreOnboardingTooltip = !this.showInstoreOnboardingTooltip
      if (!this.showInstoreOnboardingTooltip) {
        this.showMassUploadTooltip = true
        document.body.style.overflow = 'auto'
      }
    },
    goToNextStep () {
      this.activePage++
      if (this.activePage > this.totalPages) {
        this.toggleTooltip()
        return
      }
    },
    goToPreviousStep () {
      if (this.activePage == 1) {
        this.toggleTooltip()
      } else {
        this.activePage--
      }
    },
    isProductArchived () {
      const isPickupPointsPresent = (this.getItemSkuInfo.pickupPointCodes && this.getItemSkuInfo.pickupPointCodes.length) ||
        (this.getItemSkuInfo.fbbPickupPointCodes && this.getItemSkuInfo.fbbPickupPointCodes.length)
      // if no pickup points present means product is archived
      if (this.checkMultiPickupEnabled() && !isPickupPointsPresent) {
        this.isArchived = true
      }
    },
    checkMultiPickupEnabled () {
      return commonAction.checkMultiPickupEnabled()
    },
    updateFreeSampleValue (freeSample) {
      this.freeSampleFlag = freeSample
    },
    disableShipping (isB2cActivated) {
      this.isB2cActivated = isB2cActivated
    },
    updateB2bActivated (isB2bActivated) {
      this.isB2bActivated = isB2bActivated
    },
    disableFreeSample (instore) {
      this.instore = instore
    },
    showProductNameRecommendation (boolVal) {
      this.showRecommedationKey = boolVal
    },
    setRecommendation () {
      if (this.showRecommedationKey) {
        commonService.setValuesInCookie('productNameSuggestionRecommendationKey', (10 * 365 * 24 * 60 * 60), commonAction.getDataFromCookie('Partners-Signature'))
      }
    },
    editPage () {
      this.isPageEdit = true
      this.pageNames = 'edit'
      this.calculateImageScoringOnEdit()
    },
    setDefaultSalesOption () {
      if (commonAction.isOnlyB2bSeller() && this.pageNames !== 'edit') {
        validationObj.salesOption.b2bActivated = true
        this.isB2bActivated = true
      }
      if (this.isInstoreSeller && this.pageNames !== 'edit') {
        validationObj.salesOption.instore = true
      }
    },
    calculateImageScoringOnEdit () {
      // Re-calculate scoring
      if (validationObj.productItems.length > 1) {
        calculateProductScoring.generateProductScore('multiVariantImages', validationObj.productItems)
      } else {
        calculateProductScoring.generateProductScore('singleVariantImages', validationObj.productItems)
      }
      calculateProductScoring.generateProductScore('commonImages', validationObj.commonImages.images)
      if (productScoringRules.productScoringConsideredRules['IMAGE_RULE'] && productScoringRules.productScoringConsideredRules['IMAGE_RULE'].scoreValue) {
        productScoringRules.totalProductScore -= productScoringRules.productScoringConsideredRules['IMAGE_RULE'].scoreValue
        productScoringRules.productScoringConsideredRules['IMAGE_RULE'].scoreValue = 0
      }
    },
    getPageName () {
      if (!this.getTrackerUniqueId) {
        const uniqueId = commonAction.generateRandomUniqueId()
        useCommonStore().mutateTrackerUniqueId(uniqueId)
      }
      if (Object.keys(this.$route.query).length && this.$route.name !== 'needCorrectionDetailPage') {
        if (Object.keys(this.$route.query)[0] === 'productName') {
          this.pageNames = 'flow1'
        } else if (Object.keys(this.$route.query)[0] === 'productCode') {
        // flow2
          flow1Store().mutateIsExistingProduct(true)
          this.pageNames = 'flow2'
          this.getProductDetailsWithProductCode(this.$route.query.productCode)
        } else if (Object.keys(this.$route.query)[0] === 'productSKU') {
          flow1Store().mutateIsDuplicateProduct(true)
          this.pageNames = 'copyProduct'
          this.getProductDetails(this.$route.query.productSKU)
        } else if (this.$route.params.productSku && this.$route.query.isEdit) {
          this.pageNames = 'edit'
        } else if (this.$route.params.productSku) {
          this.pageNames = 'view'
        } else {
          this.pageNames = 'flow1'
        }
      } else if (this.$route.name === 'CreateNewProduct') {
        this.pageNames = 'flow1'
      } else if (this.$route.name === 'needCorrectionDetailPage') {
        this.pageNames = 'edit'
        this.getProductDetails(this.$route.params.productNeedCorrectionSku)
      } else if (this.isPageEdit) {
        this.pageNames = 'edit'
      } else {
        this.pageNames = 'view'
      }
    },
    resetBundlingL4Data () {
      productDetailStore().mutateProductItemL4List({content: [], metadata: {}})
    },
    cancelForViewAndEdit () {
      this.isPageEdit = false
      this.pageNames = 'view'
      this.updateFamilyColorGroup({})
      this.resetBundlingL4Data()
      this.getProductDetails(this.productSku)
    },
    getIsPageEdit () {
      if (this.productSku) {
        if (!this.$route.query.isEdit) {
          this.isPageEdit = false
        }
        this.getProductDetails(this.productSku)
      }
    },
    init () {
      if (useCommonStore().getUserDetails.userId && commonAction.getDeviceTypeForPdpView() === 'Web') {
        const cookieCheck = commonService.checkUserIdInCookieExists('creationTutorialVisitedUser', this.getUserDetails.userId)
        const instoreCookieCheck = commonService.checkUserIdInCookieExists('instoreTutorialVisitedUser', this.getUserDetails.userId)
        if (!cookieCheck.isUserExist) {
          if (this.isInstoreSeller) {
            this.totalPages = 4
            this.imageArray = ['/static/images/external-product/instore-onboarding.svg', ...this.imageArray]
            this.titles = [this.$t('instore.onboarding_title'), ...this.titles]
            this.contents = [this.$t('instore.onboarding_desc'), ...this.contents]
            commonService.setValuesInCookie('instoreTutorialVisitedUser', (10 * 365 * 24 * 60 * 60), cookieCheck.userArr, this.getUserDetails.userId)
          }
          this.toggleTooltip()
          window.scrollTo(0, 0)
          document.body.style.overflow = 'hidden'
          this.openOnboardingDialog = true
          commonService.setValuesInCookie('creationTutorialVisitedUser', (10 * 365 * 24 * 60 * 60), cookieCheck.userArr, this.getUserDetails.userId)
        } else if (cookieCheck.isUserExist && !instoreCookieCheck.isUserExist && this.isInstoreSeller) {
          this.toggleInstoreTooltip()
          window.scrollTo(0, 0)
          document.body.style.overflow = 'hidden'
          commonService.setValuesInCookie('instoreTutorialVisitedUser', (10 * 365 * 24 * 60 * 60), cookieCheck.userArr, this.getUserDetails.userId)
        } else {
          this.showMassUploadTooltip = true
        }
      }
      this.getPickupPoints()
      this.useCommonStores.mutateTextLoader(true)
      Promise.all([
        useCommonStore().getMinimumPrices({ vm: this }),
        useCommonStore().getCatalogData({ vm: this }),
        useCommonStore().getProductScoringRules({
          categoryCode: this.getSelectedCatCode,
          successCB: this.scoringRulesSuccess,
          vm: this
        })
      ]).then(() => {
        this.useCommonStores.mutateTextLoader(false)
        this.callOnBusinessPartnerSuccess()
      })
    },
    callOnBusinessPartnerSuccess () {
      // updating store and fullfillment flags
      this.$nextTick()
      const {cncActivated, offlineToOnlineFlag} = this.getBusinessPartner.company
      productConstants.pickupPoints.cnc.isShown = cncActivated && this.getFeatureSwitchData.multiPickupPointEnabled
      productConstants.pickupPoints.regular.isShown = cncActivated && this.getFeatureSwitchData.multiPickupPointEnabled
      productConstants.pickupPoints.offlineToOnline.isShown = offlineToOnlineFlag
      // need to change flags based on actual response
      productConstants.pickupPoints.fbb.isShown = commonAction.isFbbSeller()
      if (this.pageNames === 'flow1' || this.pageNames === 'flow2') {
        const {regular, cnc, offlineToOnline, fbb} = this.getBusinessPartner.productSettings || {regular: false, cnc: false, offlineToOnline: false, fbb: false}
        productConstants.pickupPoints.cnc.value = cnc
        productConstants.pickupPoints.regular.value = regular
        productConstants.pickupPoints.offlineToOnline.value = offlineToOnline
        productConstants.pickupPoints.fbb.value = fbb
      }

      this.saveDefaultShippingConfig({pickupPointObj: productConstants.pickupPoints})
      this.loadStoreFulfilmentSection = true
      useCommonStore().getLogisticsProducts({
        merchantDeliveryType: useCommonStore().getUserDetails.customFields?.deliveryType || 'PICKUP',
        successCB: this.getLogisticsProductsSuccess,
        errorCB: this.getLogisticsProductsError,
        vm: this
      })
      this.getPickupPoints()
    },
    getPickupPoints () {
      if (commonAction.isFbbSeller() && !this.getFeatureSwitchData.mppForWhEnabled) {
        this.getPickupPointList(true)
        this.getPickupPointList(false)
      } else {
        this.getPickupPointList()
      }
    },
    getPickupPointList (isFbb = null) {
      const requestBody = JSON.parse(JSON.stringify(productConstants.pickupPointRequestBody))
      requestBody['businessPartnerCode'] = this.getUserDetails?.mode?.code
      requestBody['defaultAddress'] = null
      if (this.isCncMerchant()) {
        if (this.getBusinessPartner.productSettings && Object.keys(this.getBusinessPartner.productSettings).length &&
          this.getBusinessPartner.productSettings.cnc && !this.getBusinessPartner.productSettings.regular) {
          requestBody['cncActivated'] = true
        }
      }
      requestBody['fbbActivated'] = isFbb
      useCommonStore().getPickupPointDetails({
        requestBody,
        isFbb,
        params: productConstants.pickupPointParams,
        successCB: (commonAction.checkMultiPickupEnabled() && requestBody.fbbActivated) ? this.getFbbPickupPointDetailSuccess : this.getPickupPointDetailsSuccess,
        vm: this
      })
    },
    getPickupPointDetailsSuccess (response, _, isFbb) {
      const defaultPickupPointsList = []
      if ((response && response.content)) {
        this.allPickupPoints = {
          content: response.content,
          metadata: response.metadata
        }
        for (let i = 0; i < response.content.length; i++) {
          if (response.content[i].defaultAddress) {
            if (this.pageNames !== 'edit' && this.pageNames !== 'view') {
              if (!this.previousSelectedPickupPoint.length || (!this.previousSelectedPickupPoint.find(item => item.code === response.content[i].code))) {
                this.previousSelectedPickupPoint.push(response.content[i])
                this.defaultSelectedPickupPoints.push(response.content[i].code)
                this.isValidPickupPoints = true
              }
            }
            if (response.content[i].geolocation && response.content[i].geolocation.placeId) {
              this.noPinPointPickupPoint = false
            } else {
              this.noPinPointPickupPoint = true
            }
            // geo location and update that nopinpoint flag
            if (this.pageNames !== 'edit' && this.pageNames !== 'view' &&
                (!validationObj.pickupPointIds.length || (!validationObj.pickupPointIds.find(item => item.pickupPointId === response.content[i].code)))) {
              this.isValidPickupPoints = true
              const pickupPoint = {
                pickupPointId: response.content[i].code,
                pickupPointName: response.content[i].name,
                cncActivated: response.content[i].cncActivated,
                delivery: response.content[i].delivery,
                fbbActivated: response.content[i].fbbActivated,
                distribution: response.content[i].distribution
              }
              validationObj.pickupPointIds.push(pickupPoint)
              this.initialDefaultAddress.push(pickupPoint)
            }
            if (this.pageNames === 'edit' || this.pageNames === 'view') {
              defaultPickupPointsList.push(response.content[i])
            }
          }
        }
        if (!defaultPickupPointsList.length && response.content[0]) {
          // no default pickup points present adding first pickup point
          defaultPickupPointsList.push(response.content[0])
        }
        // this we will use for newly added variants if existing variants are having different pickup points
        productDetailStore().mutateDefaultPickupPointsForEditToAddInNewVariant(defaultPickupPointsList)
        if (this.getFeatureSwitchData.mppForWhEnabled && (this.pageNames !== 'edit' && this.pageNames !== 'view')) {
          this.updateMultiPickupAtVariant()
        }
      }
    },
    getFbbPickupPointDetailSuccess (response) {
      if ((response && response.content)) {
        this.initialFbbDefaultAddress = {}
        for (let i = 0; i < response.content.length; i++) {
          this.fbbPickupPointLength = response.metadata.totalItems
          if (response.content[i].defaultAddress || response.content.length === 1) {
            // for now setting fbb flag to true always later will change this
            const pickupPoint = {pickupPointId: response.content[i].code, pickupPointName: response.content[i].name, cncActivated: response.content[i].cncActivated, fbbActivated: true, distribution: response.content[i].distribution}
            if (this.pageNames !== 'edit') {
              validationObj.fbbPickupPointIds = pickupPoint
            }
            this.initialFbbDefaultAddress = pickupPoint
            this.updatePickupPointObj++
            this.updateFbbPickupPoint++
            // ++this.updatePriceStockSection
          }
        }
      }
    },
    isCncMerchant () {
      return (this.getFeatureSwitchData.multiPickupPointEnabled && (this.getBusinessPartner.company.cncActivated ||
        (this.getBusinessPartner.multiDefaultAddressFlag &&
        (this.getBusinessPartner.company.merchantType === 'CM' || this.getBusinessPartner.company.merchantType === 'CC')))) ||
        commonAction.isMppForWHEnabled()
    },
    scoringRulesSuccess () {
      if (this.getScoringRules && this.getScoringRules.productScoreRules && Object.keys(this.getScoringRules.productScoreRules).length) {
        this.updateProductScoreRules()
        if (productScoringRules.productScoringConsideredRules['IMAGE_RULE'] && productScoringRules.productScoringConsideredRules['IMAGE_RULE'].scoreValue) {
          productScoringRules.totalProductScore -= productScoringRules.productScoringConsideredRules['IMAGE_RULE'].scoreValue
          productScoringRules.productScoringConsideredRules['IMAGE_RULE'].scoreValue = 0
        }
      }
    },
    updateProductScoreRules () {
      const scoringRules = JSON.parse(JSON.stringify(productScoringRules.globalProductScoringObj))
      productScoringRules.totalProductScore = 0
      for (const i in this.getScoringRules.productScoreRules) {
        for (const j in scoringRules) {
          if (i === j) {
            productScoringRules.productScoringConsideredRules[i] = scoringRules[j]
          }
        }
      }
      if (this.$route.query.productName) {
        calculateProductScoring.generateProductScore('productName', this.$route.query.productName)
      }
    },
    getLogisticsProductsSuccess (response) {
      // will use this later
      validationObj.nonMandatoryFieldObj.shipping.productItemLogistics = []
      response.forEach(i => {
        validationObj.nonMandatoryFieldObj.shipping.productItemLogistics.push(i)
      })
      this.loadShippingSection = true
    },
    getLogisticsProductsError () {
      this.loadShippingSection = true
    },
    scrollToSection (sectionName) {
      let element = this.$refs[sectionName]
      if (element) {
        window.scrollTo(0, element.offsetTop)
      }
    },
    trackSectionView (sectionName) {
      if (this.pageNames !== 'flow1' || sectionName === 'distribution-section' || this.trackedSections.has(sectionName)) {
        return
      }
      
      const originScreen = getOriginScreen(this.route)
      if (!originScreen) {
        return
      }
      
      const cp1Value = commonConstants.flow1.sectionTrackerNameMap[sectionName] || sectionName
      this.trackedSections.add(sectionName)
      
      refreshDataLayer()
      pushToDataLayer({
        event: 'section_view',
        params: {
          origin_screen: originScreen,
          component: 'view_on_section',
          cp1: cp1Value,
          cp2: this.getNavigationCp2(),
          cp5: this.getTrackerUniqueId
        }
      })
    },
    scrollToPriceStockForPoStock () {
      this.scrollToSection('price-stock')
      this.viewDetailTabChangeForPoKey++
    },
    getOriginalMainImage () {
      const itemSku = validationObj.productItems[this.galleryPopup.index].itemSku
      if (!itemSku) {
        return {}
      }
      const originalMainImg = this.variantDataWithL5s[itemSku][0].images.find(image => image.mainImages)
      return originalMainImg ? originalMainImg : {}
    },
    openGalleryPopup (data) {
      this.galleryPopup.isCommonGallery = data.isCommonGallery
      this.galleryPopup.index = data.index
      this.galleryPopup.variantItemSku = data.variantItemSku
      if (commonAction.getDeviceType() !== 'Web') {
        this.$router.push({
          query: {
            ...this.$router.query,
            subSection: 'photo-gallery'
          }
        })
      }
      this.galleryPopup.isOpen = true
      if (this.pageNames === 'edit' && !this.galleryPopup.isCommonGallery) {
        this.originalMainImage = this.getOriginalMainImage()
      }
    },
    closeGalleryPopup () {
      this.galleryPopup.isOpen = false
    },
    uploadImgFailure (imgErrors) {
      if (imgErrors.length === 1) {
        commonAction.showDLSToaster(this, 'danger', imgErrors[0])
      } else {
        let text = '<div style="padding-left: 6px;">'
        for (let i = 0; i < imgErrors.length; i++) {
          text += `${i + 1}. ${imgErrors[i]}<br>`
        }
        text += `</div><div>${this.$t('ra_product.photo_upload_error_subtext')}</div>`
        this.dialogData = {
          type: 'alert',
          title: this.$t('ra_product.photo_upload_error'),
          cancelButtonText: this.$t('add-new-product.cancel-btn'),
          confirmAction: this.closeDialogBox,
          text
        }
        this.isDlsDialogBoxOpen = true
      }
    },
    closeDialogBox () {
      this.isDlsDialogBoxOpen = false
    },
    updateCommonImages (file) {
      if (commonAction.getDeviceType() === 'Web' && file) {
        this.galleryPopup.commonImages.push(file)
      } else {
        this.galleryPopup.commonImages = file
      }
      validationObj.commonImages.images = this.galleryPopup.commonImages
      if (validationObj.commonImages.images.length) {
        validationObj.commonImages.isValid = true
      }
      calculateProductScoring.generateProductScore('commonImages', validationObj.commonImages.images)
      if (commonAction.getDeviceType() === 'Web') {
        this.updateNewCommonImages(file)
      } else {
        for (let i = 0; i < this.galleryPopup.commonImages.length; i++) {
          this.updateNewCommonImages(this.galleryPopup.commonImages[i])
        }
      }
    },
    saveImages (data) {
      if (this.pageNames === 'edit' || this.isNeedCorrection) {
        this.deletedImages(data)
      }
      this.galleryPopup = commonAction.deepCopyObjOrArray(data.imgArrDetails)
      if (!data.imgArrDetails.isCommonGallery) {
        const imageArray = [...data.imgArrDetails.variantImages[data.imgArrDetails.index].images, ...data.imgArrDetails.variantImages[data.imgArrDetails.index].common]
        validationObj.productItems[data.imgArrDetails.index].Images = commonAction.deepCopyObjOrArray(imageArray)
        if (validationObj.productItems.length > 1) {
          calculateProductScoring.generateProductScore('multiVariantImages', validationObj.productItems)
        } else {
          calculateProductScoring.generateProductScore('singleVariantImages', validationObj.productItems)
        }
      } else {
        validationObj.commonImages.images = data.imgArrDetails.commonImages
        this.updateCommonImagesAtVariant()
        calculateProductScoring.generateProductScore('commonImages', validationObj.commonImages.images)
      }
      if (data.isCommonImagesUpdated) {
        this.madeCorrectionToFields('commonImage')
      }
      if (data.isVariantImageUpdated && data.index !== undefined) {
        this.madeCorrectionToImages(data.index)
        validationObj.productItems[data.index]['itemUpdated'] = true
      }
      if (data.isClosePopup) {
        this.closeGalleryPopup()
      } else {
        this.galleryPopup.index = data.futureIndex
        this.galleryPopup.variantItemSku = this.galleryPopup.variantImages[this.galleryPopup.index].variantItemSku
        this.updateGalleryKey++
      }
    },
    deletedImages (data) {
      if (data.deletedCommonImages && data.deletedCommonImages.length > 0) {
        for (let index = 0; index < data.deletedCommonImages.length; index++) {
          this.deletedCommonImages.push(data.deletedCommonImages[index])
        }
      }
      if (data.deletedVariantImages && data.deletedVariantImages.images && data.deletedVariantImages.images.length) {
        if (!this.deletedVariantImages[data.deletedVariantImages.variantItemSku]) {
          this.deletedVariantImages[data.deletedVariantImages.variantItemSku] = []
        }
        this.deletedVariantImages[data.deletedVariantImages.variantItemSku] =
          [...this.deletedVariantImages[data.deletedVariantImages.variantItemSku], ...data.deletedVariantImages.images]
      }
    },
    setReviewTypeForUpdatedCommonImages (existingImages, newCommonImages) {
      const updatedImages = commonAction.deepCopyObjOrArray(newCommonImages)
      const oldNewMainImages = existingImages.filter(item => item.reviewType && item.reviewType === 'update')
      for (let i = 0; i < updatedImages.length; i++) {
        for (let j = 0; j < oldNewMainImages.length; j++) {
          if (oldNewMainImages[j].locationPath === updatedImages[i].locationPath) {
            updatedImages[i]['reviewType'] = 'update'
          }
        }
      }
      return updatedImages
    },
    updateCommonImagesAtVariant () {
      for (let i = 0; i < validationObj.productItems.length; i++) {
        this.galleryPopup.variantImages[i] = this.galleryPopup.variantImages[i] || {images: [], common: []}
        const commonImagesAtVariant = this.galleryPopup.variantImages[i].common
        if (this.pageNames !== 'edit') {
          this.galleryPopup.variantImages[i].common = commonAction.deepCopyObjOrArray(this.galleryPopup.commonImages)
        } else {
          this.galleryPopup.variantImages[i].common =
            commonAction.deepCopyObjOrArray(this.setReviewTypeForUpdatedCommonImages(commonImagesAtVariant, this.galleryPopup.commonImages))
        }
        const imageArray = [...this.galleryPopup.variantImages[i].images, ...this.galleryPopup.variantImages[i].common]
        if (validationObj.productItems[i].mainImageChanged) {
          const commonMainImage = commonImagesAtVariant.find(img => img.mainImages)
          if (!commonMainImage) {
            // if main image was changed to variant image
            this.updateMainImageFlag(i, false)
          } else {
            // if main image was changed to another common image
            this.checkIfMainImagePresent(i, commonMainImage)
          }
        }
        validationObj.productItems[i].Images = commonAction.deepCopyObjOrArray(imageArray)
      }
    },
    checkIfMainImagePresent (i, commonMainImage) {
      // check if main image at variant level is deleted or not from common images
      const isMainImagePresent = this.galleryPopup.commonImages.find(img => img.locationPath ? img.locationPath === commonMainImage.locationPath
        : img.identifier === commonMainImage.identifier)
      if (isMainImagePresent) {
        this.updateMainImageFlag(i, isMainImagePresent)
      } else {
        validationObj.productItems[i].mainImageChanged = false
      }
    },
    updateMainImageFlag (index, mainImage) {
      for (let i = 0; i < this.galleryPopup.variantImages[index].common.length; i++) {
        let varintCommomImages = this.galleryPopup.variantImages[index].common
        varintCommomImages[i].mainImages =
          mainImage && (mainImage.locationPath ? mainImage.locationPath === varintCommomImages[i].locationPath
            : mainImage.identifier === varintCommomImages[i].identifier)
      }
    },
    removeMainImageFromAllVariants () {
      const allVariantsData = validationObj.productItems
      for (let i = 0; i < allVariantsData.length; i++) {
        for (let j = 0; j < allVariantsData[i].Images.length; j++) {
          allVariantsData[i].Images[j].mainImages = false
          allVariantsData[i].Images[j]['reviewType'] = null
        }
        allVariantsData[i]['mainImageChanged'] = false
      }
    },
    removeMainImageFromVariantCommonImages (variantCommonImages) {
      for (let i = 0; i < variantCommonImages.length; i++) {
        variantCommonImages[i].mainImages = false
        variantCommonImages[i]['reviewType'] = null
      }
      return variantCommonImages
    },
    updateNewCommonImages (img) {
      // called only in case new image is added
      const commonImg = commonAction.deepCopyObjOrArray(img)
      if (commonImg && commonImg.mainImages) {
        this.removeMainImageFromAllVariants()
      }
      for (let i = 0; i < validationObj.productItems.length; i++) {
        this.galleryPopup.variantImages[i] = this.galleryPopup.variantImages[i] || {images: [], common: []}
        if (commonImg && commonImg.mainImages) {
          this.galleryPopup.variantImages[i].common = this.removeMainImageFromVariantCommonImages(this.galleryPopup.variantImages[i].common)
          this.galleryPopup.variantImages[i].images = this.removeMainImageFromVariantCommonImages(this.galleryPopup.variantImages[i].images)
        }
        this.galleryPopup.variantImages[i].common.push(commonAction.deepCopyObjOrArray(commonImg))
        validationObj.productItems[i].Images.push(commonAction.deepCopyObjOrArray(commonImg))
      }
    },
    toggleWholesaleConfigPopup () {
      this.isWholesalePopupOpen = !this.isWholesalePopupOpen
    },
    getProductDetailsWithProductCode (productCode, isApplyInfo) {
      useCommonStore().mutateTextLoader(true)
      this.pageNames = 'flow2'
      flow1Store().getProductData({
        productCode,
        success: this.getProductDetailsWithProductCodeSuccess,
        vm: this,
        callBack: isApplyInfo
      })
    },
    getProductDetailsWithProductCodeSuccess (response, isApplyInfo) {
      useCommonStore().mutateTextLoader(false)
      if (response && response.body && response.body.value) {
        this.galleryPopup.commonImages = commonAction.deepCopyObjOrArray(response.body.value.images.filter(item => item.commonImage))
        flow2Store().mutateOriginalProductData(response.body.value)
        productDetailsService.updateProductDetailsForCreate(response.body.value, this.updatePriceStockDetails, this, this.isNeedCorrection)
      }
      if (isApplyInfo) {
        commonAction.showDLSToaster(this, 'success', this.$t('ra_product.flow2_data_success'))
      }
    },
    getProductDetails (productSku) {
      this.productSku = productSku
      productDetailStore().mutateItemSkuDetail({})
      this.useCommonStores.mutateTextLoader(true)
      productDetailStore().getL3SkuDetails({
        productSku,
        isNeedCorrection: this.isNeedCorrection,
        successCB: this.getL3SkuDetailsSuccess,
        vm: this
      })
    },
    callTrackersForAppsOnceApiSuccess () {
      if (this.pageNames === 'view' && (commonAction.getDeviceTypeForPdpView() === 'MTA Android' || commonAction.getDeviceTypeForPdpView() === 'MTA iOS')) {
        commonAction.callTrackersForAppOnComponentLoad('Product Detail Page')
      }
    },
    async getL3SkuDetailsSuccess (response) {
      this.useCommonStores.mutateTextLoader(false)
      this.callTrackersForAppsOnceApiSuccess()
      if (response && response.body && response.body.value) {
        await this.getItemBasicDetailsByProductSku()
        // detail and need revision -> from list of pickup point need to call pick point details api and check geo location and update no pinpoint flag
        this.isProductArchived()
        this.getNeedCorrectionVendorNotes()
        if (this.pageNames !== 'copyProduct') {
          this.getPickupPointDataByCodes(response.body.value)
        }
        flow1Store().mutateSelectedCatCode(response.body.value.categoryCode)
        if ((this.pageNames === 'view' || this.pageNames === 'edit') && !this.isArchived) {
          this.getProductItemPickupPoint({page: 1})
        } else if ((this.pageNames === 'view' || this.pageNames === 'edit') && this.isArchived) {
          this.getL4ItemList(0)
        } else {
          productDetailsService.updateProductDetailsForCreate(response.body.value, this.updatePriceStockDetails, this, this.isNeedCorrection)
        }
        productDetailsService.updateProductDetails(response.body.value, this.isNeedCorrection)
        this.selectedPickupPoints = response.body.value.pickupPointCodes
        this.selectedFbbPickupPoints = response.body.value.fbbPickupPointCodes
        if (this.selectedPickupPoints.length) {
          this.isValidPickupPoints = true
        }
        this.galleryPopup.commonImages = validationObj.commonImages.images
        this.freeSampleFlag = response.body.value.freeSample
        this.isB2cActivated = response.body.value.b2cActivated
        this.isB2bActivated = response.body.value.b2bActivated
        this.instore = response.body.value.off2OnChannelActive
        this.productDetails = response.body.value

        const {regular, cnc, offlineToOnline, fbb} = {regular: this.getItemSkuInfo.online, cnc: this.getItemSkuInfo.cncActivated, offlineToOnline: this.getItemSkuInfo.off2OnChannelActive, fbb: this.getItemSkuInfo.fbbActivated}
        productConstants.pickupPoints.cnc.value = cnc
        productConstants.pickupPoints.regular.value = regular
        productConstants.pickupPoints.offlineToOnline.value = offlineToOnline
        productConstants.pickupPoints.fbb.value = fbb

        this.saveDefaultShippingConfig({pickupPointObj: productConstants.pickupPoints})

        ++this.productInfoUpdateKey
        ++this.salesOptionUpdateKey
      }
    },
    getItemBasicDetailsByProductSku () {
      return productDetailStore().getItemBasicDetailsByProductSku({
        productSku: this.getItemSkuInfo.productSku,
        vm: this
      })
    },
    getL4ItemList (page = 0) {
      const reqParam = {
        page,
        size: 50
      }
      const requestBody = {
        needRevision: this.isNeedCorrection,
        productSkus: [this.getItemSkuInfo.productSku]
      }
      useCommonStore().mutateTextLoader(true)
      productDetailStore().getL4ItemList({
        params: reqParam,
        reqBody: requestBody,
        successCB: this.callOnL4ItemListSuccess,
        vm: this
      })
    },
    callOnL4ItemListSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      this.l4ItemList = response
      productDetailsService.updateL4Data(this.l4ItemList.content)
      this.updatePriceStockDetails()
    },
    getPickupPointDataByCodes (response) {
      if (response.pickupPointCodes && response.pickupPointCodes.length) {
        flow1Store().getPickupPointDetailsByCodes({
          requestBody: response.pickupPointCodes.concat(response.fbbPickupPointCodes),
          successCB: this.callOnPickupPointsDetailsSuccess,
          vm: this
        })
      }
    },
    callOnPickupPointsDetailsSuccess (response) {
      // form validation object
      // get regular PP from response fbbActivated false and use this for regular pp variables
      // get fbbActivated pp from response and use this for fbbPickupPointDetailsByPPCodes
      const regularPickupPoints = response.filter(item => !item.fbbActivated)
      const fbbPickupPoints = response.filter(item => item.fbbActivated)
      useCommonStore().mutateTextLoader(false)
      if (regularPickupPoints.length) {
        this.pickupPointDetailsByPPCodes = regularPickupPoints
        this.previousSelectedPickupPoint = JSON.parse(JSON.stringify(regularPickupPoints))
        validationObj.pickupPointIds = []
        for (let i = 0; i< regularPickupPoints.length; i++) {
          if (!regularPickupPoints[i].geoLocationWebResponse || !regularPickupPoints[i].geoLocationWebResponse.placeId) {
            this.noPinPointPickupPoint = true
            break
          }
          // waiting to get one key in response, after that will add changes
        }
        //commented for SHEN-26211 and added in the end
        // ++this.pickupPointUpdateKey
      }
      if (fbbPickupPoints.length) {
        this.fbbPickupPointDetailsByPPCodes = fbbPickupPoints
        validationObj.fbbPickupPointIds = {}
      }
      if (this.getFeatureSwitchData.mppForWhEnabled) {
        this.previousSelectedPickupPoint = JSON.parse(JSON.stringify([...regularPickupPoints, ...fbbPickupPoints]))
      }
      ++this.pickupPointUpdateKey 
    },
    madeCorrectionToFields (field) {
      if (this.isNeedCorrection && !this.vendorNeedCorrectionData.merchantModifiedFields.includes(field)) {
        this.vendorNeedCorrectionData.merchantModifiedFields.push(field)
      }
    },
    madeCorrectionToImages (index) {
      if (this.isNeedCorrection) {
        const itemSku = validationObj.productItems[index]['itemSku']
        if (this.vendorNeedCorrectionMap[itemSku] && !this.vendorNeedCorrectionMap[itemSku]['merchantModifiedFields'].length) {
          const { itemNotes } = this.vendorNeedCorrectionData
          for (let i = 0; i < itemNotes.length; i++) {
            if (itemNotes[i]['itemSku'] === itemSku) {
              itemNotes[i]['merchantModifiedFields'] = ['images']
              // emit change event
              this.vendorNeedCorrectionData.itemNotes = itemNotes
              this.vendorNeedCorrectionMap[itemSku] = itemNotes[i]
              break
            }
          }
        }
      }
    },
    getNeedCorrectionVendorNotes () {
      if (this.isNeedCorrection) {
        productDetailStore().getVendorNotes({
          productCode: this.getItemSkuInfo.productCode,
          successCB: this.getVendorNotesSuccess,
          vm: this
        })
      }
    },
    getVendorNotesSuccess (vendorData) {
      this.vendorNeedCorrectionData = vendorData
      this.vendorNeedCorrectionData['vendorErrorFields'] = this.vendorNeedCorrectionData['vendorErrorFields'] || []
      const { itemNotes } = this.vendorNeedCorrectionData
      // Construct array object for view purpose, need to send to item level
      for (let i = 0; i < itemNotes.length; i++) {
        this.vendorNeedCorrectionMap[itemNotes[i]['itemSku']] = itemNotes[i]
      }
    },

    // this method needs to be called from success of L3 update api
    updateNeedCorrectionVendorNotes () {
      if (this.isNeedCorrection) {
        useCommonStore().mutateTextLoader(true)
        productDetailStore().updateVendorNotes({
          productCode: this.getItemSkuInfo.productCode,
          vendorNotes: this.vendorNeedCorrectionData,
          successCB: this.updateVendorNotesSuccess,
          vm: this
        })
      }
    },
    updateVendorNotesSuccess () {
      useCommonStore().mutateTextLoader(false)

      // hit submit to reviewer api here
      this.submitToReview()
    },
    submitToReview () {
      useCommonStore().mutateTextLoader(true)
      productDetailStore().submitToReview({
        data: {
          productSku: this.getItemSkuInfo.productSku,
          productCode: this.getItemSkuInfo.productCode
        },
        vm: this,
        successCB: this.submitToReviewSuccess,
        errorCB: this.submitToReviewFailure
      })
    },
    redirectToInProcessPage (dialogData, isFromCreate) {
      this.isDlsDialogBoxOpen = false
      this.$router.push({ name: 'WaitingForApproval', params: {triggerSFS: true, isFromCreate} })
    },
    redirectToActivePage (dialogData, isFromCreate) {
      this.isDlsDialogBoxOpen = false
      this.$router.push({ name: 'activeDefaultPage', params: {triggerSFS: true, isFromCreate} })
    },
    submitToReviewSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      if (response.body.value.productReview) {
        this.isDlsDialogBoxOpen = true
        if (response.body.value.reviewType === 'Post-live') {
          // form postlive pop up
          this.dialogData = {
            type: 'success',
            title: `${this.$t('product-detail.info-update-title')}`,
            text: `${this.$t('add-new-product.product-live-detail')}`,
            confirmButtonText: this.$t('product-listing.ok'),
            confirmAction: this.redirectToActivePage
          }
        } else {
          // form prelive pop up
          this.dialogData = {
            type: 'success',
            title: `${this.$t('add-new-product.product-in-review')}`,
            text: `${this.$t('add-new-product.product-in-review-detail')}`,
            confirmButtonText: this.$t('product-listing.ok'),
            confirmAction: this.redirectToInProcessPage
          }
        }
      }
    },
    submitToReviewFailure (error) {
      commonAction.showApiFailureToaster(this, error)
    },
    updatePriceStockDetails () {
      if (this.pageNames === 'flow2') {
        this.updateImageData()
      }
      ++this.updatePriceStockSection
    },
    updateMultiPickupAtVariant (isFromMPPPopup) {
      if (this.pageNames === 'flow2') {
        this.updateImageData()
      }
      ++this.updateMultiPickupAtVariantSection
      if (isFromMPPPopup && this.pageNames === 'edit') {
        ++this.updateMultiPickupPointsAtVariantSection
      }
    },
    getProductItemPickupPoint ({page = 1, searchText = ''}) {
      this.searchText = searchText
      const reqParam = {
        page: page - 1,
        size: this.pageSize
      }
      const requestBody = {
        businessPartnerCode: this.getUserDetails?.mode?.code,
        needCorrection: this.isNeedCorrection,
        productCode: this.getItemSkuInfo.productCode,
        productSku: this.getItemSkuInfo.productSku,
        pickupPointCodes: [],
        keyword: searchText
      }
      useCommonStore().mutateTextLoader(true)
      productDetailStore().getProductItemPickupPoint({
        params: reqParam,
        reqBody: requestBody,
        successCB: this.callOnProductItemPickupPointSuccess,
        vm: this
      })
    },
    updateMoreThan50EditVariant () {
      // will be updated only if variant dialog is opened
      this.updateMoreThan50EditVariantFlag = true
    },
    async savePickupPoints (page, failedVariantList) {
      let validationResult = false
      let pickupPointErrorSection
      if (this.isArchived) {
        // validation needs to put here, if it success then procees else will show error section wise
        pickupPointErrorSection = await allStepsValidation.storeFulfillmentValidation(true, this.pageNames, this)
        if (pickupPointErrorSection) {
          allStepsValidation.scrollToErrorSection(pickupPointErrorSection)
        }
        validationResult = allStepsValidation.priceStockSectionValidations(0, validationObj.productItems.length, 'section', undefined, this.pageNames, undefined, this)
      }
      if (!validationResult && !pickupPointErrorSection) {
        const uniqueImagesLength = await this.generateUploadImageDataForEditVariantsOnly()
        if (uniqueImagesLength !== this.uploadImageCount) {
          useCommonStore().mutateTextLoader(false)
          return
        }
        const productItems = []
        for (let i = 0; i < validationObj.productItems.length; i++) {
          if (validationObj.productItems[i]['itemUpdated']) {
            let modifiedItemPickupPoints = this.getPickupPointsObj(validationObj.productItems[i]['pickupPoints'], validationObj.productItems[i].newlyAddedItem)
            if (failedVariantList && failedVariantList.find(failedVariant => failedVariant.itemSku === validationObj.productItems[i].itemSku)) {
              modifiedItemPickupPoints = modifiedItemPickupPoints.filter(mPickupPoints => failedVariantList.find(failedVariant => failedVariant.pickupPointId === mPickupPoints.pickupPointId))
            }
            const upcCode = validationObj.productItems[i].upcCode.value
            const images = validationObj.productItems[i]['Images']
            productItems.push({...validationObj.productItems[i], images, upcCode, modifiedItemPickupPoints, pickupPoints: undefined, Images: undefined})
          }
        }
        const {addPickupPoints, deletePickupPoints} = this.getNewlyAddedAndDeletedPickupPoints()
        if (productItems.length || addPickupPoints.length || deletePickupPoints.length) {
          // if any change on variants
          const {version, freeSample, synchronize, productEditable, productSku, productName, productCode} = this.productDetails
          if (!productItems.length) {
            const {generatedItemName, gdnProductItemSku, merchantSku, merchantCode, itemName, itemSku, skuCode} = validationObj.productItems[0]
            productItems.push({
              productSku,
              productCode,
              merchantCode,
              itemName,
              generatedItemName,
              gdnProductItemSku,
              itemSku,
              skuCode,
              sellerSku: {
                value: merchantSku.value,
                isValid: true,
                existingItemSku: null,
                error: ''
              }
            })
          }
          const reqBody = {
            version: version + 1, // increase version while making API call
            needCorrection: this.isNeedCorrection,
            productItems,
            freeSample,
            synchronize,
            productEditable,
            addPickupPoints,
            deletePickupPoints,
            productSku,
            productName,
            productCode
          }
          if (Object.keys(this.deletedVariantImages).length) {
            for (let i = 0; i < reqBody.productItems.length; i++) {
              const itemSku = reqBody.productItems[i].itemSku
              if (this.deletedVariantImages[itemSku]) {
                reqBody.productItems[i].images = [...reqBody.productItems[i].images, ...this.deletedVariantImages[itemSku]]
              }
            }
          }
          const deletedProductItems = []
          if (this.updateMoreThan50EditVariantFlag) {
            for (let itemSku in this.getItemBasicDetailsByProductSkuItemsMap) {
              if (!validationObj.productItems.find(item => item.itemSku === itemSku) && !this.getItemBasicDetailsByProductSkuItemsMap[itemSku].presentInNextPage) {
                deletedProductItems.push({itemSku, itemCode: this.getItemBasicDetailsByProductSkuItemsMap[itemSku].itemCode})
              }
            }
          }
          reqBody.b2cActivated = !commonAction.isInstoreSwitchEnabled ? ((this.isBfbSeller && validationObj.salesOption) ? validationObj.salesOption.b2cActivated : null) : (validationObj.salesOption?.b2cActivated || false)
          reqBody.b2bActivated = (validationObj.salesOption && validationObj.salesOption.b2bActivated) || false
          reqBody.deletedProductItems = deletedProductItems
          this.generateItemImages(reqBody.productItems)
          useCommonStore().mutateTextLoader(true)
          productDetailStore().updatePriceStockVariantsInfo({reqBody, page, successCB: this.updatePriceStockVariantSuccess, errorCB: this.updatePriceStockVariantError})
        } else {
          this.getProductItemPickupPoint({page})
        }
      } else {
        this.sendVariantErrors(validationResult)
      }
    },
    updatePriceStockVariantSuccess (response, page) {
      useCommonStore().mutateTextLoader(false)
      if (response.success && !(response.value.variantsErrorList && response.value.variantsErrorList.length)) {
        if (this.isArchived) {
          useCommonStore().mutateTextLoader(true)
          productListingStore().archiveProducts({
            requestBody: [this.getItemSkuInfo.productSku],
            params: { doArchive: false },
            successCB: this.callOnReActivateSuccess,
            errorCB: this.reActiveProductFailure
          })
        } else {
          commonAction.showDLSToaster(this, 'success', this.$t('product-detail.save_success_message'))
          this.l3version = response.value.l3Version
          this.updateMoreThan50EditVariantFlag = false // on save success we need to reset this flag to false
          this.resetBundlingL4Data()
          this.getProductItemPickupPoint({page})
        }
      } else if (response.value && response.value.variantsErrorList && response.value.variantsErrorList.length) {
        let variantsErrorList = response.value.variantsErrorList
        variantsErrorList = variantsErrorList.map(error => {
          return {
            itemSku: error.itemSku,
            pickupPointId: error.pickupPointId,
            itemName: error.itemName,
            details: this.$t(`error-messages.${error.code}`)
          }
        })
        this.isOpenTableDialog = true
        const failedSKUList = variantsErrorList.map(failedVariant => { return {itemSku: failedVariant.itemSku, pickupPointId: failedVariant.pickupPointId} })
        this.dialogData = {
          type: 'alert',
          title: 'Some information not updated',
          text: 'Some of the product information not get updated, click back and check.',
          columns: [
            {name: 'itemSku', value: 'Item SKU'},
            {name: 'pickupPointId', value: this.$t('ra_product.pickup_point_heading')},
            {name: 'itemName', value: this.$t('product-detail.variant_name')},
            {name: 'details', value: 'Detail'}
          ],
          data: {failedSKUList, page},
          values: variantsErrorList,
          cancelBtnText: this.$t('product-listing.dialog_property.CANCEL'),
          confirmBtnText: this.$t('add-new-product.retry-btn'),
          tableClass: 'error-table',
          tableStyleClass: 'variant__error',
          confirmAction: this.retryFailedVariant
        }
      } else {
        // nothing to do here
      }
    },
    updatePriceStockVariantError (error) {
      useCommonStore().mutateTextLoader(false)
      const errorCodes = {'ERR-PBP100001': 'suspended', 'ERR-PBP100002': 'rejected', 'ERR-PBP100003': 'archived'}
      if (error && errorCodes[error.body.errorCode]) {
        this.openErrorPopup(errorCodes[error.body.errorCode])
      } else if (error && error.body.errorCode === 'ERR-PBP100013') {
        this.openProductTakenDownPopup()
      } else {
        commonAction.showDLSToaster(this, 'danger', error.body.errorMessage)
      }
    },
    retryFailedVariant ({data, type}) {
      this.isOpenTableDialog = false
      if (type === 'confirm') {
        this.savePickupPoints(data.page, data.failedSKUList) // passing failed variant sku list
      }
    },
    callOnReActivateSuccess () {
      useCommonStore().mutateTextLoader(false)
      commonAction.showDLSToaster(this, 'success', `${this.$t('product-listing.re-activate-success-message')} ${this.getItemSkuInfo.productName}.`)
      this.openListingPage()
    },
    reActiveProductFailure (error) {
      useCommonStore().mutateTextLoader(false)
      commonAction.apiFailureDLSToaster(error, this)
    },
    getNewlyAddedAndDeletedPickupPoints () {
      let addPickupPoints = []
      let deletePickupPoints = []
      for (let i = 0; i < validationObj.productItems.length; i++) {
        for (let j = 0; j < validationObj.productItems[i].pickupPoints.length; j++) {
          if (validationObj.productItems[i].pickupPoints[j].newlyAdded && validationObj.productItems[i].itemSku) {
            const pickupPointReqObj = requestCreationService.getPickupPointReqestObj(validationObj.productItems[i].pickupPoints[j])
            addPickupPoints.push({
              itemSku: validationObj.productItems[i].itemSku,
              productSku: validationObj.productItems[i].productSku,
              sellerSku: validationObj.productItems[i].sellerSku.value,
              ...pickupPointReqObj
            })
          } else if (validationObj.productItems[i].pickupPoints[j].deleted && validationObj.productItems[i].itemSku) {
            deletePickupPoints.push({
              itemSku: validationObj.productItems[i].itemSku,
              pickupPointId: validationObj.productItems[i].pickupPoints[j].pickupPointId
            })
          } else {
            // nothing to do here
          }
        }
      }
      return {addPickupPoints, deletePickupPoints}
    },
    getPickupPointsObj (pickupPoints, isNewlyAddedVariant) {
      let updatedPickupPoints = pickupPoints
      if (!isNewlyAddedVariant) {
        updatedPickupPoints = pickupPoints.filter(pickupPoint => pickupPoint.pickupPointUpdated && !pickupPoint.newlyAdded && !pickupPoint.deleted)
        if (!updatedPickupPoints.length) {
          const firstNonDeletedPickupPoint = pickupPoints.find(pickupPoint => !pickupPoint.newlyAdded && !pickupPoint.deleted)
          updatedPickupPoints = firstNonDeletedPickupPoint ? [{...firstNonDeletedPickupPoint, pickupPointNotUpdated: true}] : []
        }
      }
      updatedPickupPoints = updatedPickupPoints.map(requestCreationService.getPickupPointReqestObj)
      return updatedPickupPoints
    },
    updateCNCActivatedFlagInProductItem () {
      const selectedPickupPointMap = {}
      for (let i = 0; i < this.previousSelectedPickupPoint.length; i++) {
        selectedPickupPointMap[this.previousSelectedPickupPoint[i].code] = {cncActivated: this.previousSelectedPickupPoint[i].cncActivated, delivery: this.previousSelectedPickupPoint[i].delivery}
      }
      for (let j = 0; j < validationObj.productItems.length; j++) {
        for (let k = 0; k < validationObj.productItems[j]['pickupPoints'].length; k++) {
          if (selectedPickupPointMap[validationObj.productItems[j]['pickupPoints'][k].pickupPointId]) {
            validationObj.productItems[j]['pickupPoints'][k]['cncActivated'] = selectedPickupPointMap[validationObj.productItems[j]['pickupPoints'][k].pickupPointId].cncActivated
            validationObj.productItems[j]['pickupPoints'][k]['delivery'] = selectedPickupPointMap[validationObj.productItems[j]['pickupPoints'][k].pickupPointId].delivery
            if (this.isNeedCorrection) {
              if (!validationObj.productItems[j]['pickupPoints'][k]['delivery']) {
                validationObj.productItems[j]['pickupPoints'][k].display = false
                validationObj.productItems[j]['pickupPoints'][k].buyable = false
              }
              if (!validationObj.productItems[j]['pickupPoints'][k]['cncActivated']) {
                validationObj.productItems[j]['pickupPoints'][k].cncDisplay = false
                validationObj.productItems[j]['pickupPoints'][k].cncBuyable = false
              }
            }
          }
        }
      }
    },
    async callOnProductItemPickupPointSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      for (let i = 0; i < this.getL5Variants.content.length; i++) {
        if (this.getL5Variants.content[i].priceNeedRevision && this.getUserDetails.userId) {
          if (commonAction.getDeviceTypeForPdpView() === 'MTA Android' && !window.SellerAndroidProductWebInterface.isPriceNeedRevisionOnBoardingCompleted()) {
            this.registerCampaignOnBoardingTooltip()
            this.scrollToSection('price-stock')
            document.body.style.overflow = 'hidden'
            window.SellerAndroidProductWebInterface.setPriceNeedRevisionOnBoardingCompleted()
          } else if (commonAction.getDeviceTypeForPdpView() === 'Mobileweb' || commonAction.getDeviceTypeForPdpView() === 'Web') {
            const cookieCheck = commonService.checkUserIdInCookieExists('registeredCampaignWarningTutorial', this.getUserDetails.userId)
            if (!cookieCheck.isUserExist) {
              this.registerCampaignOnBoardingTooltip()
              this.scrollToSection('price-stock')
              document.body.style.overflow = 'hidden'
              commonService.setValuesInCookie('registeredCampaignWarningTutorial', (10 * 365 * 24 * 60 * 60), cookieCheck.userArr, this.getUserDetails.userId)
            }
          } else {
            // do nothing
          }
          break
        }
      }
      this.productPickupPoint = response
      await productDetailsService.updatePPData(this.productPickupPoint.content)
      productDetailsService.scoringRulesSuccess()
      this.updateImageData()
      this.updatePriceStockDetails()
      this.updateCNCActivatedFlagInProductItem()
    },
    isPriceNeedRevisionOnBoardingCompletedInIos (isOnboardingCompleted) {
      if (!isOnboardingCompleted) {
        this.registerCampaignOnBoardingTooltip()
        this.scrollToSection('price-stock')
        document.body.style.overflow = 'hidden'
        window.webkit.messageHandlers.setPriceNeedRevisionOnBoardingCompleted.postMessage('')
      }
    },
    registerCampaignOnBoardingTooltip () {
      this.showRegisteredCampaignOnboardingTooltip = !this.showRegisteredCampaignOnboardingTooltip
      if (!this.showRegisteredCampaignOnboardingTooltip) {
        document.body.style.overflow = 'auto'
      }
    },
    getVariantImagesWithMainImageUpdatedFlag () {
      const commonImagesMainImage = this.galleryPopup.commonImages.find(img => img.mainImages)
      for (let i = 0; i < validationObj.productItems.length; i++) {
        // SHEN-25825 - commented below lines as we shouldn't update the common images main image value for that particular variant
        // const variantImages =  validationObj.productItems[i].Images.filter(img => !img.commonImage)
        // validationObj.productItems[i].Images = [...variantImages, ...this.galleryPopup.commonImages]  
        for (let j = 0; j < validationObj.productItems[i].Images.length; j++) {
          if (commonImagesMainImage && validationObj.productItems[i].Images[j].mainImages && (validationObj.productItems[i].Images[j].locationPath !== commonImagesMainImage.locationPath)) {
            validationObj.productItems[i]['mainImageChanged'] = true
          }
        }
      }
    },
    resetVariantImageData () {
      for (let i = 0; i < validationObj.productItems.length; i++) {
        if (this.galleryPopup.variantImages[i]) {
          this.galleryPopup.variantImages[i]['images'] = []
        }
      }
    },
    updateImageData () {
      this.getVariantImagesWithMainImageUpdatedFlag()
      for (let i = 0; i < validationObj.productItems.length; i++) {
        this.galleryPopup.variantImages[i] = {common: [], images: []}
        const variantImages = validationObj.productItems[i].Images.filter(img => !img.commonImage)
        const commonImages = validationObj.productItems[i].Images.filter(img => img.commonImage)
        this.galleryPopup.variantImages[i]['images'] = variantImages
        this.galleryPopup.variantImages[i]['common'] = commonImages
        this.galleryPopup.variantImages[i]['variantItemSku'] = validationObj.productItems[i].itemSku
      }
    },
    toggleWatermarkPopup () {
      this.isWatermarkPopupOpen = !this.isWatermarkPopupOpen
    },
    saveSelectedMultiPickup (selectedPickupPoint, isFromMPPPopup) {
      this.previousSelectedPickupPoint = selectedPickupPoint
      this.updateMultiPickupAtVariant(isFromMPPPopup)
    },
    saveSingleSelectedPickupPoint (selectedPickupPoint) {
      this.previousSelectedPickupPoint = selectedPickupPoint
    },
    getSelectedPickupPoints () {
      // need to check for single pp popup
      if (this.previousSelectedPickupPoint.length) {
        return this.previousSelectedPickupPoint
      }
      return []
    },
    getL4Items (l3version) {
      if (this.isArchived && this.l4ItemList.metadata.totalItems > this.pageSize) {
        const totalPages = Math.ceil(this.l4ItemList.metadata.totalItems / this.pageSize)
        for (let i = 1; i < totalPages; i++) {
          this.getL4ItemList(i)
        }
      }
      this.l3version = l3version
      // refresh the price section on pickup point update from single pickup point popup - SHEN-21477
      this.getProductItemPickupPoint({page: 1})
    },
    saveDefaultSettings (isSaveDefaultSettings) {
      this.isSaveDefaultPickupSettings = isSaveDefaultSettings
    },
    saveDefaultPickupSettings () {
      // Call on save after product creation
      const reqBody = this.formDefaultPickupRequest()
      useCommonStore().mutateTextLoader(true)
      flow1Store().saveDefaultPickupSettings({reqBody, merchantCode: this.getBusinessPartner.businessPartnerCode, vm: this})
    },
    setDefaultSelectedPickupPoints (defaultPickupPoints) {
      this.defaultSelectedPickupPoints = defaultPickupPoints
    },
    saveDefaultShippingConfig (data) {
      if (commonAction.isFbbSeller()) {
        if (data.pickupPointObj.fbb.value && data.isFbbToggleUpdated) {
          if (!this.getFeatureSwitchData.mppForWhEnabled) {
            this.getPickupPointList(true)
          } else {
            this.getPickupPointList()
          }
        } else if (!data.pickupPointObj.fbb.value) {
          validationObj.fbbPickupPointIds = {}
          if (this.getFeatureSwitchData.mppForWhEnabled) {
            if (this.pageNames !== 'edit') {
              validationObj.pickupPointIds = validationObj.pickupPointIds.filter(pp => !pp.fbbActivated)
            } else {
              for (let j = validationObj.pickupPointIds.length - 1; j >= 0; j--) {
                if (validationObj.pickupPointIds[j].fbbActivated && !validationObj.pickupPointIds[j].newlyAdded) {
                  validationObj.pickupPointIds[j].deleted = true
                } else if (validationObj.pickupPointIds[j].fbbActivated && validationObj.pickupPointIds[j].newlyAdded) {
                  validationObj.pickupPointIds.splice(j, 1)
                }
              }
            }
            this.previousSelectedPickupPoint = this.previousSelectedPickupPoint.filter(pp => !(pp.deleted || pp.fbbActivated))
          }
          this.updateFbbPickupPoint++
        }
      }
      if (this.getFeatureSwitchData.bopisCNCRestrictionFeatureSwitch && (this.defaultShippingConfig.cnc.value || this.defaultShippingConfig.cnc.value !== data.pickupPointObj.cnc.value
          || (this.pageNames === 'edit' && this.getItemSkuInfo.cncActivated))) {
        this.refreshShippingSection()
      }
      this.defaultShippingConfig = JSON.parse(JSON.stringify(data.pickupPointObj))
      this.ignoreOnInitOfEdit = data.ignoreOnInitOfEdit
      this.updateSelectedPickupPoints()
    },
    updateSelectedPickupPoints () {
      const {cnc, regular} = this.defaultShippingConfig
      if (this.pageNames !== 'edit' && this.pageNames !== 'view' && cnc.value && !regular.value) {
        const updatedPickupPoints = this.previousSelectedPickupPoint.filter(pickupPoint => pickupPoint.cncActivated)
        if (updatedPickupPoints.length) {
          const updatedPickupPointIds = []
          for (let i = 0; i < updatedPickupPoints.length; i++) {
            updatedPickupPointIds.push(validationObj.pickupPointIds.find(pickupPoint => pickupPoint.pickupPointId === updatedPickupPoints[i].code))
          }
        }
        if (!updatedPickupPoints.length || !validationObj.pickupPointIds.length) {
          // validationObj.pickupPointIds = [{isDifferentLocations: true}]
        }
        this.saveSelectedMultiPickup(updatedPickupPoints)
        this.updatePickupPointObj++
      } else {
        this.updateMultiPickupAtVariant()
      }
    },
    updateSinglePickupDefaultAddress (pickupPointCode) {
      this.singlePickupPopupDefaultAddress = pickupPointCode
      this.formDefaultPickupRequest()
    },
    formDefaultPickupRequest () {
      const reqBody = {
        pickupCodesUpdated: false,
        defaultConfigurationUpdated: false,
        pickupCodes: [],
        productSettings: JSON.parse(JSON.stringify(this.getBusinessPartner?.productSettings)) || {}
      }
      if (this.singlePickupPopupDefaultAddress) {
        reqBody.pickupCodesUpdated = true
        reqBody.pickupCodes = [this.singlePickupPopupDefaultAddress]
      } else {
        reqBody.pickupCodesUpdated = this.checkIfDefaultPickupUpdated()
        if (reqBody.pickupCodesUpdated) {
          if (commonAction.checkMultiPickupEnabled()) {
            reqBody.pickupCodes = this.previousSelectedPickupPoint.map(pickupPoint => pickupPoint.code)
          } else {
            reqBody.pickupCodes = [this.previousSelectedPickupPoint[0].code]
          }
        }
      }
      for (const key in this.defaultShippingConfig) {
        if (this.defaultShippingConfig[key].value !== productConstants.pickupPoints[key].value) {
          reqBody.defaultConfigurationUpdated = true
        }
        reqBody.productSettings[key] = this.defaultShippingConfig[key].value
      }
      if (!validationObj.fbbPickupPointIds.isDifferentLocations && this.itemFbbPickupPointDetails.content &&
          this.itemFbbPickupPointDetails.content.length) {
        const initalDefaultFbb = this.getFbbPickupPointList.content.find(pickupPoint => pickupPoint.defaultAddress)
        const selectedFbbPickupPoint = this.itemFbbPickupPointDetails.content[0].pickupPointCode
        if (!initalDefaultFbb || initalDefaultFbb.pickupPointCode !== selectedFbbPickupPoint) {
          reqBody.pickupCodesUpdated = true
          reqBody.pickupCodes.push(this.itemFbbPickupPointDetails.content[0].pickupPointCode)
        }
      }
      return reqBody
    },
    checkIfDefaultPickupUpdated () {
      if (this.defaultSelectedPickupPoints.length !== this.previousSelectedPickupPoint.length) {
        return true
      } else {
        let isPickupCodesUpdated = false
        for (let i = 0; i < this.defaultSelectedPickupPoints.length; i++) {
          isPickupCodesUpdated = !this.previousSelectedPickupPoint.some(pickupPoint => pickupPoint.code === this.defaultSelectedPickupPoints[i])
          if (isPickupCodesUpdated) {
            break
          }
        }
        return isPickupCodesUpdated
      }
    },
    sendVariantErrors (errData) {
      this.priceStockErrorData = {}
      this.priceStockErrorData = errData
    },
    discountGreaterThan70Popup () {
      // Function needs to be called on save API to check all discounts.
      this.dialogData = {
        type: 'alert',
        title: this.$t('product-listing.dialog_property.bulk_single_save_text'),
        text: this.$t('ra_product.discount_greater_70_text'),
        cancelButtonText: this.$t('add-new-product.cancel-btn'),
        confirmButtonText: this.$t('product-detail.continue'),
        confirmAction: this.performActionOnDiscountPopup
      }
      this.isDlsDialogBoxOpen = true
    },
    performActionOnDiscountPopup (data) {
      this.isDlsDialogBoxOpen = false
      if (data.type === 'confirm') {
        this.callUpdateOrCreate(this.pageNames)
        // Perform save or other action as needed
      }
    },
    async generateProductCodeSuccees (productCode) {
      if (this.isSaveDefaultPickupSettings) {
        this.saveDefaultPickupSettings()
      }
      await this.$nextTick()
      this.createProduct(undefined, productCode)
    },
    generateProductCode () {
      flow1Store().getProductCodes({
        success: this.generateProductCodeSuccees
      })
    },
    resetBrandData () {
      validationObj.productInfo.brand.value = ''
      validationObj.productInfo.brand.isValid = false
      this.isDlsDialogBoxOpen = false
    },
    getBrandDetailsForBrandIdFailure (error) {
      if (error.body?.errorMessage === 'Brand is Rejected') {
        useCommonStore().mutateTextLoader(false)
        this.dialogData = {
          type: 'danger',
          title: this.$t('add-new-product.failed-to-add-product'),
          text: this.$t('add-new-product.brand-rejected'),
          confirmButtonText: this.$t('add-new-product.back'),
          confirmAction: this.resetBrandData
        }
        this.isDlsDialogBoxOpen = true
      } else {
        commonAction.apiFailureDLSToaster(error, this)
      }
    },
    getBrandDetailsForBrandIdSuccess (response) {
      const res = response.body.content
      for (let i = 0; i < res.length; i++) {
        if (this.getSelectedBrandData.brandApprovalStatus === 'DRAFT') {
          if (res[i].brandRequestCode === this.getSelectedBrandData.predefinedAllowedAttributeCode) {
            this.requestHelperData.brand['brandId'] = res[i].id
            this.requestHelperData.brand['brandApprovalStatus'] = res[i].brandApprovalStatus
            this.requestHelperData.brand['predefinedAllowedAttributeCode'] = res[i].predefinedAllowedAttributeCode
            break
          }
        }
      }
      if (this.getFeatureSwitchData.brandAndCategoryEditFromExternalEnabled && this.pageNames === 'edit') {
        useCommonStore().mutateTextLoader(false)
        this.updateProduct()
      } else {
        this.generateProductCode()  
      }
    },
    getBrandDetailsForBrandId () {
      useCommonStore().mutateTextLoader(true)
      const data = {
        brandCode: this.getSelectedBrandData.predefinedAllowedAttributeCode,
        value: this.getSelectedBrandData.value,
        brandStatus: this.getSelectedBrandData.brandApprovalStatus
      }
      flow1Store().getBrandDetails({
        data,
        successCB: this.getBrandDetailsForBrandIdSuccess,
        failure: this.getBrandDetailsForBrandIdFailure
      })
    },
    setCommonImagesIfPrdItemImagesEmpty () {
      const variantData = validationObj.productItems
      for (let i = 0; i < validationObj.productItems.length; i++) {
        if (!variantData[i].Images.length) {
          variantData[i].Images = validationObj.commonImages.images
        }
      }
    },
    async generateUploadImageData (productCode) {
      this.setCommonImagesIfPrdItemImagesEmpty()
      const uniqueImages = uploadImageService.generateUniqueImageArr(productCode)
      await this.uploadImage(uniqueImages)
    },
    async generateUploadImageDataForEdit (uploadFlow) {
      const uniqueImages = uploadImageService.generateUniqueImageArrForEdit(uploadFlow)
      const uniqueImagesLength = await this.uploadImage(uniqueImages)
      return uniqueImagesLength
    },
    async generateUploadImageDataForEditVariantsOnly (uploadFlow) {
      const uniqueImages = uploadImageService.generateUniqueImageArrForEditVariant(uploadFlow)
      const uniqueImagesLength = await this.uploadImage(uniqueImages)
      return uniqueImagesLength
    },
    async callImageUploadApi (image, uniqueImagesLength) {
      await flow1Store().uploadProductImages({
        imageData: {
          filename: image.locationPath,
          image: image.file,
          productCode: this.getProductCode,
          active: this.pageNames === 'edit' ? !this.isNeedCorrection : false
        },
        success: this.uploadImageSuccess,
        failure: this.uploadImageFailure,
        uniqueImagesLength
      })
    },
    async uploadImage (arr) {
      let uniqueImagesLength = 0
      this.uploadImageCount = 0
      this.requestHelperData.imagesUpdated = false
      let result = arr.filter((item) => {
        return (item.file)
      })
      if (result.length) {
        uniqueImagesLength = result.length
        for (let i = 0; i < arr.length; i++) {
          if (arr[i].file) {
            this.requestHelperData.imagesUpdated = true
            if (this.pageNames === 'edit') {
              this.uploadedImageMapping[arr[i].name] = JSON.parse(JSON.stringify(arr[i].locationPath))
            }
            await this.callImageUploadApi(arr[i], uniqueImagesLength)
          }
        }
      }
      return uniqueImagesLength
    },
    redirectToProductReviewPage () {
      productListingStore().mutateNeedCorrectionReason('')
      const isPostLive = this.skipReviewState || this.getProductConfigState === 'Post-live'
      if (isPostLive) {
        this.redirectToActivePage(undefined, true)
      } else {
        this.redirectToInProcessPage(undefined, true)
      }
    },
    redirectToAddSearchPage () {
      commonAction.generateNavigationTracker('add-another-product-from-product-submit-success-popup', 'add-another-product-from-product-submit')
      sessionStorage.setItem('from_add_another_product', 'true')
      location.reload()
    },
    performActionOnSuccess (data) {
      this.callTrackerOnbuttonClick(data)
      if (data.type === 'confirm') {
        this.redirectToProductReviewPage()
      } else {
        this.redirectToAddSearchPage()
      }
    },
    callTrackerOnbuttonClick (data) {
      const isPostLiveProd = (this.getProductConfigState === 'Post-live')
      let actionType = ''
      if (data.type === 'confirm') {
        if (isPostLiveProd) {
          actionType = 'view_product'
        } else {
          actionType = 'view_product_in_process_menu'
        }
      } else {
        actionType = 'add_another_product'
      }
      this.pushProductCreationSuccessTracker(actionType)
    },
    callOnAddProductSuccess (response) {
      // this.setRecommendation()
      useCommonStore().mutateTextLoader(false)
      formTrackerData.flow1('f1-submit-success', 'submit', 'submit-success', null, [{id: '', 'cd_4': this.getCreateProductId}])
      const isPostLiveProd = (this.getProductConfigState === 'Post-live')
      let successText = ''
      let title = isPostLiveProd ? this.$t('add-new-product.product-live') : this.$t('add-new-product.product-in-review')
      let confirmBtnText = isPostLiveProd ? this.$t('add-new-product.product-live-btn') : this.$t('add-new-product.product-review-btn')
      if (response.body.value) {
        if (!response.body.value.logisticsSaveSuccess && this.getFeatureSwitchData.skuExclusionFeatureSwitch) {
          successText = isPostLiveProd
            ? this.$t('add-new-product.product-live-detail-logistic-failed')
            : `${validationObj.productInfo.productName.value} ${this.$t('add-new-product.product-in-review-detail-logistic-failed')}`
        } else {
          successText = isPostLiveProd ? `${this.$t('add-new-product.product-live-detail')}` : `${validationObj.productInfo.productName.value} ${this.$t('add-new-product.product-in-review-detail')}`
        }
      }
      if (this.skipReviewState) {
        title = this.$t('add-existing-product.product-data.sweetalert-success-title')
        successText = `"${validationObj.productInfo.productName.value}" ${this.$t('add-existing-product.product-data.sweetalert-success-text')}`
        confirmBtnText = this.$t('add-existing-product.product-data.sweetalert-success-button')
      }
      this.dialogData = {
        type: 'success',
        title: title,
        text: successText,
        confirmButtonText: confirmBtnText,
        cancelButtonText: this.$t('add-new-product.add-another-product'),
        confirmAction: this.performActionOnSuccess
      }
      this.isDlsDialogBoxOpen = true
      this.pushProductCreationSuccessTracker(isPostLiveProd ? 'Post_live' : 'Pre_live', 'section_view')
      this.pushProductCreationSuccessTracker('add_another_product', 'button_impression')
      this.pushProductCreationSuccessTracker(isPostLiveProd ? 'view_product' : 'view_product_in_process_menu', 'button_impression')
      flow1Store().mutateProductCode(null)
    },
    retryProductCreation (data) {
      const isLimitExceeded = this.dialogData.confirmButtonText === this.$t('product_limits.try_again')
      const actionType = data.type === 'confirm' ? (isLimitExceeded ? 'tryagain' : 'retry') : 'back'
      const component = isLimitExceeded ? 'add_product_limit_exceeded' : 'add_product_retry'
      this.pushRetryButtonClickTracker(actionType, component)
      this.isDlsDialogBoxOpen = false
      if (data.type === 'confirm') {
        this.createProduct('retry')
      }
    },
    toggleSellerSkuExistsErrorPopup () {
      this.isSellerSkuExistsErrorPopupOpen = !this.isSellerSkuExistsErrorPopupOpen
    },
    callOnAddProductFailure (error) {
      formTrackerData.flow1('f1-submit-fail', 'submit', 'submit-fail', null, [{id: '', 'cd_4': this.getCreateProductId}])
      useCommonStore().mutateTextLoader(false)
      if (error?.body?.errorCode === 'ERR-PBP100104') {
        this.dialogData = {
          type: 'danger',
          title: this.$t('product_limits.product_limit_exceeded'),
          text: this.$t('product_limits.product_limit_exceeded_helptext'),
          confirmButtonText: this.$t('product_limits.try_again'),
          cancelButtonText: this.$t('product_limits.back'),
          confirmAction: this.retryProductCreation
        }
        this.isDlsDialogBoxOpen = true
        this.pushRetryPopupTracker('add_product_limit_exceeded')
      } else if(error?.body?.errorCode === 'ERR-PBP100127') {
        // show popup for seller sku already exists
        const errorMap = JSON.parse(error.body?.errorMessage) || {}
        this.sellerSkuInfo = Object.entries(errorMap['existingSellerSkusAndProductDetailsMap']).map(([sellerSku, { requestedItemName } = {}]) => ({
          variantName: requestedItemName,
          sellerSku
        }))
        this.toggleSellerSkuExistsErrorPopup()
      } else {
        let text = this.errorMessageBasedOnErrorCode(error, error.body.errorMessage)
        this.dialogData = {
          text,
          type: 'danger',
          title: this.$t('add-new-product.fail'),
          confirmButtonText: this.$t('add-new-product.retry-btn'),
          cancelButtonText: this.$t('add-new-product.back'),
          confirmAction: this.retryProductCreation
        }
        this.isDlsDialogBoxOpen = true
        this.pushRetryPopupTracker('add_product_retry')
      }
    },
    generateLocationPathImagesMap (images) {
      const locationPathImageObjMap = {}
      for (let k = 0; k < images.length; k++) {
        if (!locationPathImageObjMap[images[k].locationPath]) {
          locationPathImageObjMap[images[k].locationPath] = images[k]
        } else {
          if (images[k].commonImage) {
            locationPathImageObjMap[images[k].locationPath].commonImage = true
            if (locationPathImageObjMap[images[k].locationPath]['reviewType']) {
              locationPathImageObjMap[images[k].locationPath].reviewType = null
            }
          }
          if (images[k].mainImages) {
            locationPathImageObjMap[images[k].locationPath].mainImages = true
          }
        }
      }
      return Object.values(locationPathImageObjMap)
    },
    checkDuplicateCommonVsVariantImages (variants) {
      for (let i = 0; i < variants.length; i++) {
        if (variants[i].images && variants[i].images.length) {
          variants[i].images = this.generateLocationPathImagesMap(variants[i].images)
        }
      }
      return variants
    },
    async createProduct (callType, productCode) {
      if (callType !== 'retry') {
        await this.generateUploadImageData(productCode)
      }
      this.requestHelperData['defaultShippingConfig'] = this.defaultShippingConfig
      this.requestHelperData.freeSample = this.freeSampleFlag
      const reqObj = requestCreationService.init(this.pageNames, this.requestHelperData)
      this.skipReviewState = reqObj.skipReviewState
      reqObj.requestBody.productItemRequests = this.checkDuplicateCommonVsVariantImages(reqObj.requestBody.productItemRequests)
      let params = {
        flowType: this.pageNames === 'flow2' ? 'flow2' : 'flow1'
      }
      flow1Store().addProduct({
        params,
        reqBody: reqObj.requestBody,
        successCB: this.callOnAddProductSuccess,
        errorCB: this.callOnAddProductFailure,
        vm: this
      })
    },
    checkDiscountGreaterThan70 () {
      const data = validationObj.productItems
      let discountFound = false
      if (data) {
        for (let i = 0; i<data.length; i++) {
          for (let j = 0; j<data[i].pickupPoints.length; j++) {
            if (data[i].pickupPoints[j].discount > 70) {
              discountFound = true
              this.discountGreaterThan70Popup()
              break
            }
          }
          if (discountFound) {
            break
          }
        }
        if (!discountFound) {
          this.callUpdateOrCreate(this.pageNames)
        }
      }
    },

    callOnUpdateProductSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      this.resetBundlingL4Data()
      const productSku = this.getItemSkuInfo.productSku
      this.deletedCommonImages = []
      this.deletedVariantImages = {}
      if (response.body.success && response.body.value) {
        if (this.$route.query.productOptimisation) {
          this.updateProductOptmiseStatus(false)
        }
        this.l3version = null
        this.updateMoreThan50EditVariantFlag = false // on save success we need to reset this flag to false
        if (this.isNeedCorrection) {
          this.updateNeedCorrectionVendorNotes()
        } else {
          if (response.body.value.productReview) {
            this.isDlsDialogBoxOpen = true
            if (response.body.value.reviewType === 'Post-live') {
              // form postlive pop up
              this.dialogData = {
                type: 'success',
                title: `${this.$t('product-detail.info-update-title')}`,
                text: `${this.$t('add-new-product.product-live-detail')}`,
                confirmButtonText: this.$t('product-listing.ok'),
                data: productSku,
                confirmAction: this.closeDialogBoxOfPostLiveProduct
              }
            } else {
              // form prelive pop up
              this.dialogData = {
                type: 'success',
                title: `${this.$t('add-new-product.product-in-review')}`,
                text: `${this.$t('add-new-product.product-in-review-detail')}`,
                confirmButtonText: this.$t('product-listing.ok'),
                data: productSku,
                confirmAction: this.redirectToInProcessPage
              }
            }
          } else {
            const message = this.$t(!this.$route.query.productOptimisation ? 'product-detail.save_success_message': 'product_optimise.optimise_success')
            commonAction.showDLSToaster(this, 'success', message)
            // emit SFS event
            commonAction.emitSFSEvent(this, 'PRODUCT_EDIT')
          }
          useCommonStore().mutateTextLoader(true)
          setTimeout(() => {
            useCommonStore().mutateTextLoader(false)
            if (!this.$route.query.productOptimisation) {
              this.cancelForViewAndEdit()
            } else {
              this.$router.push({name: 'ProductOptimisation'})
            }
          }, 500)
        }
      } else if (!response.body.success && response.body.value.variantsErrorList && response.body.value.variantsErrorList.length) {
        this.setVariantListError(response.body)
      }
    },

    closeDialogBoxOfPostLiveProduct () {
      this.isDlsDialogBoxOpen = false
      // emit SFS event
      commonAction.emitSFSEvent(this, 'PRODUCT_EDIT')
    },

    setVariantListError (response) {
      let variantsErrorList = response.value.variantsErrorList
      variantsErrorList = variantsErrorList.map(error => {
        return {
          itemSku: error.itemSku,
          pickupPointId: error.pickupPointId,
          itemName: error.itemName,
          details: this.$t(`error-messages.${error.code}`)
        }
      })
      this.isOpenTableDialog = true
      this.dialogData = {
        type: 'alert',
        title: 'Some information not updated',
        text: 'Some of the product information not get updated, click back and check.',
        columns: [
          {name: 'itemSku', value: 'Item SKU'},
          {name: 'pickupPointId', value: this.$t('ra_product.pickup_point_heading')},
          {name: 'itemName', value: this.$t('product-detail.variant_name')},
          {name: 'details', value: 'Detail'}
        ],
        values: variantsErrorList,
        cancelBtnText: this.$t('product-listing.dialog_property.CANCEL'),
        confirmBtnText: this.$t('add-new-product.retry-btn'),
        tableClass: 'error-table',
        tableStyleClass: 'variant__error',
        confirmAction: this.clickOnRetryProductEditVariantFail
      }
    },

    routeToList (response) {
      this.isDlsDialogBoxOpen = false
      this.$router.push(`/external/product/in-active/${response.data}`)
    },

    openErrorPopup (action) {
      this.isDlsDialogBoxOpen = true
      this.dialogData = {
        type: 'alert',
        title: this.$t('product-detail.error-popup-title'),
        text: this.$t(`product-detail.${action}-error-text`),
        confirmButtonText: this.$t((action === 'archived') ? 'product-detail.view-archived' : 'product-detail.view-reason'),
        confirmAction: this.routeToList,
        data: action
      }
    },

    goToInProcessPage (data) {
      this.isDlsDialogBoxOpen = false
      if (data.type === 'cancel') {
        this.$router.push({name: 'inprocessDefaultPage'})
      }
    },

    openProductTakenDownPopup () {
      this.dialogData = {
        type: 'alert',
        title: this.$t('product-detail.taken-down-error-title'),
        text: this.$t('product-detail.taken-down-error-text'),
        cancelButtonText: this.$t('product-detail.go-to-inprocess-list'),
        confirmButtonText: this.$t('product-detail.okay'),
        confirmAction: this.goToInProcessPage
      }
      this.isDlsDialogBoxOpen = true
    },

    refreshPage (response) {
      this.isDlsDialogBoxOpen = false
      if (response.type !== 'cancel') {
        this.$router.go()
      }
    },

    openRefreshProductPopUp () {
      this.isDlsDialogBoxOpen = true
      this.dialogData = {
        type: 'alert',
        title: this.$t('product-detail.session-expired'),
        text: this.$t('product-detail.session-expired-msg'),
        confirmButtonText: this.$t('product-listing.refresh'),
        confirmAction: this.refreshPage
      }
    },

    callOnUpdateProductFailure (error) {
      useCommonStore().mutateTextLoader(false)
      if (!error.body.success) {
        switch (error.body.errorCode) {
          case 'ERR-PBP100001':
            this.openErrorPopup('suspended')
            break
          case 'ERR-PBP100002':
            this.openErrorPopup('rejected')
            break
          case 'ERR-PBP100003':
            this.openErrorPopup('archived')
            break
          case 'ERR-PBP100009':
            this.openRefreshProductPopUp()
            break
          case 'ERR-PBP100013':
            this.openProductTakenDownPopup()
            break
          default:
            this.openSpecificActionErrorPopup(error.body.errorCode, error.body.errorMessage)
            break
        }
      }
    },
    openSpecificActionErrorPopup (errorCode, errorMessage) {
      let text = `${this.$t('product-detail.generic-error-msg')}`
      if (errorCode && errorCode !== 'UNSPECIFIED') {
        text = this.$te(`error-messages.${errorCode}`) ? this.$t(`error-messages.${errorCode}`) : errorMessage
      } else if (errorCode === 'UNSPECIFIED' && errorMessage) {
        text = errorMessage
      } else {
        // do nothing
      }
      this.dialogData = {
        text,
        type: 'alert',
        title: `${this.$t('product-detail.error-popup-title')}`,
        cancelButtonText: this.$t('product-detail.back'),
        confirmButtonText: this.$t('add-new-product.retry-btn'),
        confirmAction: this.clickOnRetryProductInfoEdit
      }
      this.isDlsDialogBoxOpen = true
    },
    clickOnRetryProductInfoEdit (data) {
      this.isDlsDialogBoxOpen = false
      if (data.type === 'confirm') {
        this.updateProduct()
      }
    },

    async updateProduct () {
      // L3 update api call
      useCommonStore().mutateTextLoader(true)
      const uniqueImagesLength = await this.generateUploadImageDataForEdit()
      if (uniqueImagesLength !== this.uploadImageCount) {
        useCommonStore().mutateTextLoader(false)
        return
      }
      this.requestHelperData.l3version = this.l3version
      this.requestHelperData.isNeedRevision = this.isNeedCorrection
      this.requestHelperData['defaultShippingConfig'] = this.defaultShippingConfig
      this.requestHelperData.freeSample = this.freeSampleFlag
      const deletedProductItems = []
      if (this.updateMoreThan50EditVariantFlag) {
        for (let itemSku in this.getItemBasicDetailsByProductSkuItemsMap) {
          if (!validationObj.productItems.find(item => item.itemSku === itemSku) && !this.getItemBasicDetailsByProductSkuItemsMap[itemSku].presentInNextPage) {
            deletedProductItems.push({itemSku, itemCode: this.getItemBasicDetailsByProductSkuItemsMap[itemSku].itemCode})
          }
        }
      }
      const reqBody = requestCreationService.init(this.pageNames, this.requestHelperData)
      reqBody.deletedProductItems = deletedProductItems
      if (this.deletedCommonImages.length) {
        reqBody.commonImages = [...reqBody.commonImages, ...this.deletedCommonImages]
      }
      if (Object.keys(this.deletedVariantImages).length) {
        for (let i = 0; i < reqBody.productItems.length; i++) {
          const itemSku = reqBody.productItems[i].itemSku
          if (this.deletedVariantImages[itemSku]) {
            reqBody.productItems[i].images = [...reqBody.productItems[i].images, ...this.deletedVariantImages[itemSku]]
          }
        }
      }
      this.generateItemImages(reqBody.productItems)
      this.generateCommonImages(reqBody.commonImages)
      if (this.isSaveDefaultPickupSettings) {
        this.saveDefaultPickupSettings()
      }
      reqBody.productItems = this.checkDuplicateCommonVsVariantImages(reqBody.productItems)
      reqBody['videoUpdated'] = this.isVideoEdited
      productDetailStore().updateProductDetails({
        reqBody,
        successCB: this.callOnUpdateProductSuccess,
        errorCB: this.callOnUpdateProductFailure
      })
    },
    clickOnRetryProductEditVariantFail ({type}) {
      this.isOpenTableDialog = false
      if (type === 'confirm') {
        this.updateProduct()
      }
    },

    getMaxSequenceNumber (i, imageType) {
      if (imageType === 'variant') {
        return Math.max.apply(Math, validationObj.productItems[i].Images.map(img => img.sequence))
      } else if (imageType === 'common') {
        return Math.max.apply(Math, validationObj.commonImages.images.map(img => img.sequence))
      }
    },

    updateNewImageRequest (image, i, imageType) {
      if (!image['locationPath']) {
        image['locationPath'] = this.uploadedImageMapping[image.name]
        image['sequence'] = this.getMaxSequenceNumber(i, imageType) + 1
      }
      delete image.file
      delete image.src
      delete image.height
      delete image.width
      delete image.isValid
      delete image.generatedItemName
      delete image.identifier
      delete image.originalImage
      delete image.updateCount
      delete image.id
      delete image.name
      if (image.type && image.type === 'new') {
        image['reviewType'] = 'new'
      }
      delete image.type
      return image
    },

    generateItemImages (productItems) {
      for (let i = 0; i < productItems.length; i++) {
        if (productItems[i].images) {
          for (let j = 0; j < productItems[i].images.length; j++) {
            productItems[i].images[j] = this.updateNewImageRequest(productItems[i].images[j], i, 'variant')
            if (productItems[i].images[j].commonImage &&
              productItems[i].images[j].reviewType &&
              productItems[i].images[j].reviewType !== 'update') {
              productItems[i].images[j].reviewType = null
            }
          }
        }
      }
    },

    generateCommonImages (commonImages) {
      for (let i = 0; i < commonImages.length; i++) {
        commonImages[i] = this.updateNewImageRequest(commonImages[i], i, 'common')
      }
    },

    uploadImageSuccess () {
      ++this.uploadImageCount
    },
    errorMessageBasedOnErrorCode (error, defaultText) {
      let text = defaultText
      if (error.body.errorCode && error.body.errorCode !== 'UNSPECIFIED') {
        text = this.$te(`error-messages.${error.body.errorCode}`) ? this.$t(`error-messages.${error.body.errorCode}`) : error.body.errorMessage
      } else if (error.body.errorCode === 'UNSPECIFIED' && error.body.errorMessage) {
        text = error.body.errorMessage
      } else {
        // do nothing
      }
      return text
    },
    uploadImageFailure (error) {
      let text = this.errorMessageBasedOnErrorCode(error, this.$t('add-new-product.IMAGE_UPLOAD_FAILED.TEXT'))
      this.dialogData = {
        text,
        type: 'danger',
        title: this.$t('add-new-product.IMAGE_UPLOAD_FAILED.TITLE'),
        confirmButtonText: this.$t('add-new-product.IMAGE_UPLOAD_FAILED.BUTTON_TEXT'),
        confirmAction: this.closeDialogBox
      }
      this.isDlsDialogBoxOpen = true
      useCommonStore().mutateTextLoader(false)
    },
    resetRequestHelper () {
      this.requestHelperData.imagesUpdated = false
    },
    errorPresentProductRequest (pageName, errorSection) {
      if (errorSection === 'bundle-recipe-section') {
        this.updateBundleDetailsSectionCount++
      }
      this.showPickupPointPopupOrArchiveProduct(pageName)
      if (errorSection === 'shipping') {
        this.updateShippingSectionKey++
      }
      if (errorSection === 'product-details') {
        this.updateDetailSectionKey++
      }
      if (errorSection === 'distribution-section') {
        this.loadDistributionSection++
      }
    },
    checkOnlyfbbPickupPointOrNot () {
      let allPPDeletedCounter = 0
      if (validationObj.productItems) {
        for (let i = 0; i < validationObj.productItems.length; i++) {
          if (validationObj.productItems[i].pickupPoints.every(pp => pp.deleted)) {
            allPPDeletedCounter++
          }
        }
      } else {
        return false
      }
      return allPPDeletedCounter === validationObj.productItems.length
    },
    showPickupPointPopupOrArchiveProduct (pageName) {
      const showPickupPointPopupOrArchiveProduct = commonAction.isFbbSeller() && this.checkOnlyfbbPickupPointOrNot()
      if (pageName === 'edit' && !this.isNeedCorrection && !this.defaultShippingConfig.fbb.value && showPickupPointPopupOrArchiveProduct) {
        this.dialogData = {
          type: 'alert',
          title: `${this.$t('product-listing.archive_product.delete')} (${this.getItemSkuInfo.productName})`,
          text: this.$t('ra_product.fbb_warning_popup_text'),
          cancelButtonText: this.$t('ra_product.select_pickup_point'),
          confirmButtonText: this.$t('product-listing.archive'),
          confirmAction: this.openPickupPointPopupOrArchiveProduct
        }
        this.isDlsDialogBoxOpen = true
      }
    },
    initCreateUpdateProductRequest () {
      this.checkDiscountGreaterThan70()
    },
    openPickupPointPopupOrArchiveProduct (data) {
      this.openMultiPickupPointPopup = false
      this.isDlsDialogBoxOpen = false
      if (data.type === 'confirm') {
        useCommonStore().mutateTextLoader(true)
        productListingStore().archiveProducts({
          requestBody: [this.getItemSkuInfo.productSku],
          params: { doArchive: true },
          successCB: this.callOnArchiveSuccess,
          errorCB: this.callOnArchiveFailure
        })
      } else {
        setTimeout(() => {
          this.openMultiPickupPointPopup = true
        }, 100)
      }
    },
    callOnArchiveSuccess () {
      useCommonStore().mutateTextLoader(false)
      commonAction.showDLSToaster(this, 'success', `${this.getItemSkuInfo.productName}  ${this.$t('ra_product.archive_success_toaster')}`)
      this.$router.push(`/external/product/in-active/archived`)
    },
    callOnArchiveFailure (error) {
      useCommonStore().mutateTextLoader(false)
      commonAction.apiFailureDLSToaster(error, this)
    },
    openConfirmationPopup () {
      let showTicker = false
      const registeredCampaignData = this.getL5Variants.content.filter((data) => {
        return data.itemCampaignMapped
      })
      if (registeredCampaignData.length) {
        for (let i = 0; i < validationObj.productItems.length; i++) {
          for (let j = 0; j < validationObj.productItems[i].pickupPoints.length; j++) {
            const sellingPrice = wholesaleObj.getNumericValue(validationObj.productItems[i].pickupPoints[j].sellingPrice.value)
            const sellingPriceCheck = sellingPrice > validationObj.productItems[i].pickupPoints[j].campaignMaxPrice ||
            sellingPrice < validationObj.productItems[i].pickupPoints[j].campaignMinPrice
            if (sellingPriceCheck && validationObj.productItems[i].pickupPoints[j].itemCampaignMapped && validationObj.productItems[i].pickupPoints[j].priceUpdateCriteria &&
              validationObj.productItems[i].pickupPoints[j].priceUpdateCriteria.includes('ALLOWED')) {
              showTicker = true
              break
            }
          }
        }
      }
      this.dialogData = {
        type: 'alert',
        title: this.$t('product-listing.dialog_property.save_changes'),
        text: commonAction.isPPAccessFeatureAndMultiPickupEnabled() ? this.$t('product-listing.dialog_property.save_changes_all_pp_text') :
        `${this.$t('product-listing.dialog_property.save_changes_text', {productName: this.getItemSkuInfo.productName})}`,
        ticker: showTicker ? {
          type: 'info',
          text: this.$t('ra_product.revise_the_price_info_ticker')
        } : {},
        confirmButtonText: this.$t('product-detail.save'),
        cancelButtonText: this.$t('add-new-product.cancel-btn'),
        confirmAction: this.updateAction
      }
      if (this.isNeedCorrection) {
        this.dialogData.type = 'alert'
        this.dialogData.title = this.$t('need_correction.submit_to_reviewer')
        this.dialogData.text = this.$t('need_correction.submit_popup_text')
        this.dialogData.confirmButtonText = this.$t('need_correction.submit')
      }
      this.isDlsDialogBoxOpen = true
    },
    updateAction (data) {
      this.isDlsDialogBoxOpen = false
      if (data.type === 'confirm') {
        if (this.getFeatureSwitchData.brandAndCategoryEditFromExternalEnabled) {
          this.getBrandDetailsForBrandId()
        } else {
          this.updateProduct()
        }
      }
    },
    callUpdateOrCreate (pageName) {
      if (pageName === 'edit') {
        this.$nextTick(() => {
          this.openConfirmationPopup()
        })
      } else {
        this.getBrandDetailsForBrandId()
      }
    },
    getVariantListWithL5s (variantData) {
      this.variantDataWithL5s = variantData
    },
    noPinPointPickupSelected (isPinPoint) {
      this.noPinPointPickupPoint = isPinPoint
    },
    validPickupPoints (isValidPickupPoints) {
      this.pickupPointIdsUpdate++
      this.isValidPickupPoints = isValidPickupPoints
    },
    setHistoryOpenState (isHistoryOpen) {
      this.isHistoryOpen = isHistoryOpen
    },
    showFailedUploadProductPopUp () {
      return commonAction.showCannotUploadProductPopUp()
    },
    openPhotoVideoEdit () {
      this.$router.push({
        query: {
          ...this.$route.query,
          section: 'photo-and-video'
        }
      })
      this.photoAndVideoSectionEdit = true
    },
    closePhotoGalleryPopup () {
      this.$router.go(-1)
      this.galleryPopup.isOpen = false
    },
    openPriceStockModal () {
      this.showPriceModal = true
      this.$router.push({
        query: {
          ...this.$router.query,
          section: 'price-and-stock'
        }
      })
    },
    closePriceStockModal () {
      this.$router.go(-1)
      this.showPriceModal = false
    },
    closeCurrentPopup (flag) {
      this.$router.go(-1)
      this[flag] = false
    },
    toggleProductDetailsPopup () {
      if (!this.showFullProductDetails) {
        this.$router.push({query: {...this.$route.query, subSection: 'product-data-full-view'}})
      } else {
        this.$router.go(-1)
      }
      this.showFullProductDetails = !this.showFullProductDetails
    },
    toggleActivePromosPopup () {
      if (!this.showMobileActivePromos) {
       this.$router.push({query: {...this.$route.query, subSection: 'active-labels'}})
      } else {
        this.$router.go(-1)
      }
      this.showMobileActivePromos = !this.showMobileActivePromos
    },
    openProductShippingSection () {
      this.$router.push({
        query: {
          ...this.$router.query,
          section: 'product-shipping'
        }
      })
      this.openProductShipping = true
    },
    closeProductShipppingSection () {
      this.$router.go(-1)
      this.openProductShipping = false
    },
    saveSelectedFbbPickupPoint (fbbPickupPoints) {
      this.itemFbbPickupPointDetails = fbbPickupPoints
      this.updateFbbPickupPoint++
    },
    getL4ListToUpdateFbb (l3version) {
      this.l3version = l3version
      this.updateFbbPickupPoint++
    },
    updateFamilyColorGroup (familyColourGroupMap) {
      this.familyColourGroupMap = familyColourGroupMap
    },
    verifyUserPicAccessOnbaording () {
      const userPicTickerInfoPdpOnboardingCheck = commonService.checkUserIdInCookieExists('userPicTickerVisitedUserPdp', useCommonStore().getUserDetails.userId)
      if (!userPicTickerInfoPdpOnboardingCheck.isUserExist) {
        this.toggleOnboardingPPAccess()
        commonService.setValuesInCookie('userPicTickerVisitedUserPdp', (10 * 365 * 24 * 60 * 60), userPicTickerInfoPdpOnboardingCheck.userArr, this.getUserDetails.userId)
      }
    },
    toggleOnboardingPPAccess () {
      this.showUserPicTickerInfoOnboardingPdp = !this.showUserPicTickerInfoOnboardingPdp
    },
    updateCncToggle () {
      ++this.updateCncFlag
    },
    refreshShippingSection () {
      ++this.updateShippingSection
    },
    updateDependentComponents () {
      this.updatePriceStockDetails()
      ++this.updateShippingHeading
      ++this.updateDetailSectionKey
    },
    updatedFieldsForOptimisation (value) {
      if (!this.fieldsUpdatedForOptimisation.includes(value)) {
        this.fieldsUpdatedForOptimisation.push(value)
      }
    },
    isVideoUpdated (value) {
      this.isVideoEdited = value
    },
    checkMandatoryAttributes (isMandatoryAttribute) {
      this.isMandatoryVariantCreationAttribute = isMandatoryAttribute
    }
  },
  unmounted() {
    this.setChatIconsPositions(false)
    useCommonStore().mutateTrackerUniqueId(null)
  },
  components: {
    ProductInfo,
    StickySidebar,
    PhotoAndVideo,
    screenLoaderWithText,
    ProductFooter,
    PhotoGalleryPopup,
    StoreFulfillment,
    PriceStock,
    ShippingSection,
    DistributionSection,
    DistributionSectionView,
    WholesaleConfigPopup,
    WatermarkGuidelinePopup,
    DlsDialogBox,
    TableDialog,
    ScoreProgressHeader,
    ProductInfoView,
    BliOnboardingTooltip,
    BliOnboardingTooltipStepper,
    BliBadge,
    ProductDetails,
    BliToast,
    BliBanner,
    ProductDetailsView,
    ProductShippingView,
    StoreFulfillmentView,
    CommonImagesView,
    FailedUploadProductPopup,
    BliButton,
    PhotoAndVideoMobileView,
    PhotoGalleryPopupMobile,
    StoreFulfillmentMobile,
    ScoreBarCreationMobile,
    ProductInfoMobile,
    PhotoAndVideoMobile,
    PriceStockMobile,
    PriceStockMobileView,
    PriceAndStockMobileView,
    ProductDetailsMobileView,
    StoreFulfillmentMobieView,
    PdpMobileViewHeader,
    CommonImagePreviewSection,
    ProductInfoMobileView,
    ScoreProgressBarMobile,
    PriceStockMobilePdpView,
    ProductDataMobile,
    ProductDimensionMobile,
    ProductDataFullView,
    ActiveLabelsMobile,
    ProductShippingMobileView,
    ProductShippingMobile,
    SalesOption,
    ProductLimitPopup,
    SellerPenaltyBanner,
    SellerPenaltyErrorPopup,
    SellerSkuExistsErrorPopup
  }
}
