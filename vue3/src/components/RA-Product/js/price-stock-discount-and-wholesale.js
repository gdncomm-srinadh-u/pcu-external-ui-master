import i18n from '@vue3/i18n'
import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'

import commonService from '@vue3/utils/common-service.js'
import commonActions from '@vue3/utils/common-actions'
import digitsonly from '@vue3/directives/digits-only'
import KeyupHandler from '@vue3/directives/keyup-handler'
import sanitize from '@vue3/directives/sanitize.js'
import accessibility from '@vue3/directives/accessibility'
import validationObject from '@vue3/app-constants/validation-object.js'
import productDetailsService from '@vue3/utils/RA-Utils/product-details-service'
import commonConstant from '@vue3/app-constants/common-constants.js'
import raProductConstants from '@vue3/app-constants/ra-product-constants'
import productListingUtils from '@vue3/utils/product-listing-utils'
import WholesaleSection from '@vue3/components/flow1/WholesaleSection'
import WholesaleConfigPopup from '@vue3/components/RA-Product/WholesaleConfigPopup'
// const WholesaleSection = () => (/* webpackChunkName: "price-stock_wholesale-section" */ '@/components/flow1/WholesaleSection')
// const WholesaleConfigPopup = () => (/* webpackChunkName: "price-stock_wholesale-config-popup" */ '@/components/RA-Product/WholesaleConfigPopup')
import WholesaleSectionMobile from '@vue3/components/RA-Product/mobile/WholesaleSectionMobile'
import WholesaleConfigPopupMobile from '@vue3/components/RA-Product/mobile/WholesaleConfigPopupMobile'
import PromoLabels from '@vue3/components/RA-Product/PromoLabels'
import PromoPopup from '@vue3/components/RA-Product/PromoPopup'

import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import BliIconSiCircleInfo from '@blibli/blue-dls-library-icon/dist/CircleInfo'
import BliField from '@blibli/blue.field/dist/field/blue/Field'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliSwitch from '@blibli/blue.switch/dist/switch/blue/Switch'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliEmptyState from '@blibli/blue.empty-state/dist/empty-state/blue/EmptyState'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'

export default {
  name: 'PriceStockDiscountAndWholesale',
  props: ['variantList', 'freeSampleValue', 'searchText', 'wholesaleUpdate', 'pageName', 'startVariantIndex', 'previousPageRemainingPP'],
  data () {
    return {
      currentLanguage: null,
      focusInput: '',
      validator: [],
      variantListData: [],
      isWholesaleConfigPopup: false,
      wholesaleDiscountWarning: [],
      wholesaleTutorialUrl: commonConstant.wholesaleTutorialUrl,
      isWholesaleConfigPopupMobile: false,
      isWholesaleSectionOpen: false,
      discountGreaterThan60Ticker: 0,
      priceLockUrl: commonConstant.priceLockTutorialUrl,
      isPromoPoupOpen: false,
      promoPopupData: null,
      campaignWarningTickerUrl: commonConstant.campaignWarningTickerUrl,
      priceSimulationArticle: commonConstant.priceSimulationArticle
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getFeatureSwitchData', 'getMinimumPrice', ]),
    ...mapState(flow1Store, ['getPasteHereFlagForCalculator', 'getIsOpenWholesaleSection', 'getWholesaleErrorArr',
      'getIsWholesaleConfigEnabled', 'getCategoryConfig', 'getSellingPriceFromCalculator']),

    disableStatus () {
      if (this.freeSampleValue) {
        this.updateProductStatusFlags()
      }
      return this.freeSampleValue
    },
    isMultiPickupPoint () {
      return commonActions.isContainsMultiPickupPoint(this.validator)
    },
    getDeviceType () {
      return commonActions.getDeviceType()
    },
    isAllNewlyAddedItems () {
      return this.variantListData.every(item => item.newlyAddedItem)
    },
    isFbbSeller () {
      return commonActions.isFbbSeller()
    },
    isRanchMarketEnabled () {
      return commonActions.isRanchMarketEnabled()
    }
  },
  created () {
    this.currentLanguage = i18n
    this.variantListData = this.variantList
    if (commonActions.getDeviceType() === 'Web') {
      this.validator = validationObject.productItems
    } else {
      this.validator = validationObject.mobileProductItems
    }
    if (this.pageName !== 'edit') {
      // apply search filter
      this.validator = this.validator.filter(commonService.filterVariantsByText, this)
    } else {
      this.changePricesToCurrency()
    }
  },
  methods: {
    changePricesToCurrency () {
      for (let i = 0; i < this.variantListData.length; i++) {
        for (let j = 0; j < this.variantListData[i].pickupPoints.length; j++) {
          this.convertToLangPrice(i, j, 'sellingPrice')
          this.convertToLangPrice(i, j, 'normalPrice')
        }
      }
    },
    getValidatorIndex (variantListDataIndex) {
      return variantListDataIndex + this.startVariantIndex
    },
    getValidatorPickupPointIndex (variantListDataIndex, variantListDataPickupPointIndex) {
      if (variantListDataIndex === 0) {
        return variantListDataPickupPointIndex + this.previousPageRemainingPP
      } else {
        return variantListDataPickupPointIndex
      }
    },
    isPromoActive (itemSku, l5Data) {
      const pickUpPoint = raProductConstants.itemPickuppointObj[`${itemSku}_${l5Data.pickupPointId}`]
      if (!pickUpPoint) {
        return false
      }
      return productListingUtils.getIsOngoingPromo(pickUpPoint) || productListingUtils.getIsRegisteredPromo(pickUpPoint)
    },
    togglePromoPopup (promoPopupData) {
      this.isPromoPoupOpen = !this.isPromoPoupOpen
      if (this.isPromoPoupOpen) {
        this.promoPopupData = promoPopupData
      }
    },
    showPriceDisableMessage (itemSku, l5Data) {
      const pickUpPoint = raProductConstants.itemPickuppointObj[`${itemSku}_${l5Data.pickupPointId}`]
      return pickUpPoint.merchantPromoDiscount && !pickUpPoint.merchantPromoDiscountActivated
    },
    changeToNormalPrice (variantListDataIndex, variantListDataPickupPointIndex, key) {
      const index = this.getValidatorIndex(variantListDataIndex)
      const pickupPointIndex = this.getValidatorPickupPointIndex(variantListDataIndex, variantListDataPickupPointIndex)
      let value = this.validator[index]['pickupPoints'][pickupPointIndex][key].value.toString()
      if (value.includes(',') || value.includes('.')) {
        value = value.replace(/[,/.]/g, '')
        this.validator[index]['pickupPoints'][pickupPointIndex][key].value = value
      }
    },
    convertToLangPrice (variantListDataIndex, variantListDataPickupPointIndex, key) {
      const index = this.getValidatorIndex(variantListDataIndex)
      const pickupPointIndex = this.getValidatorPickupPointIndex(variantListDataIndex, variantListDataPickupPointIndex)
      let value = this.validator[index]['pickupPoints'][pickupPointIndex][key].value.toString().replace(raProductConstants.emoticonsRegex, '')
      value = commonService.getNumericPrice(value)
      this.validator[index]['pickupPoints'][pickupPointIndex][key].value = commonService.getPrice(value)
    },
    checkPriceValidation (variantListDataIndex, variantListDataPickupPointIndex) {
      const index = this.getValidatorIndex(variantListDataIndex)
      const pickupPointIndex = this.getValidatorPickupPointIndex(variantListDataIndex, variantListDataPickupPointIndex)
      const ppData = this.validator[index]['pickupPoints'][pickupPointIndex]
      ppData['normalPrice'].error = ''
      ppData['sellingPrice'].error = ''
      const normalPrice = commonService.getNumericPrice(ppData['normalPrice'].value)
      const sellingPrice = commonService.getNumericPrice(ppData['sellingPrice'].value)
      if (normalPrice < sellingPrice) {
        ppData['normalPrice'].error = 'add-new-product.normal-price-error'
        ppData['sellingPrice'].error = 'add-new-product.selling-price-error'
      } else {
        if (normalPrice < this.getMinimumPrice) {
          ppData['normalPrice'].error = 'wholesale-section.min-price-error'
        }
        if (sellingPrice < this.getMinimumPrice) {
          ppData['sellingPrice'].error = 'wholesale-section.min-price-error'
        }
      }
      if (ppData.itemCampaignMapped && this.isPriceEditAllowed(ppData) && !ppData['sellingPrice'].error && productDetailsService.checkCampaignOrFlashsaleProduct(ppData)) {
        productDetailsService.checkBliBliPriceValidation(this, this.validator, index, pickupPointIndex, sellingPrice,
          this.variantList[variantListDataIndex].pickupPoints[variantListDataPickupPointIndex].sellingPrice.value)
      }
    },
    getFormattedPrice (price) {
      return commonActions.getConvertedPrice(price)
    },
    showPriceCalculationMsg (item) {
      return item && productListingUtils.showPriceCalculationMsg(item)
    },
    normalPriceAndSellingPriceUpdation (variantListDataIndex, variantListDataPickupPointIndex) {
      const index = this.getValidatorIndex(variantListDataIndex)
      const pickupPointIndex = this.getValidatorPickupPointIndex(variantListDataIndex, variantListDataPickupPointIndex)
      this.validator[index]['pickupPoints'][pickupPointIndex]['normalPrice'].value = this.validator[index]['pickupPoints'][pickupPointIndex]['normalPrice'].value.toString().
      replace(raProductConstants.emoticonsRegex, '')
      if (!this.validator[index]['pickupPoints'][pickupPointIndex]['normalPrice'].value) {
        this.validator[index]['pickupPoints'][pickupPointIndex]['normalPrice'].value = '0'
      }
      const normalPrice = commonService.getNumericPrice(this.validator[index]['pickupPoints'][pickupPointIndex]['normalPrice'].value)
      this.validator[index]['pickupPoints'][pickupPointIndex]['sellingPrice'].value = commonService.getPrice(normalPrice)
      this.checkPriceValidation(variantListDataIndex, variantListDataPickupPointIndex)
      this.validator[index]['pickupPoints'][pickupPointIndex]['discount'] = 0
    },
    pastePriceToIndividualVariants (variantListDataIndex, variantListDataPickupPointIndex) {
      const index = this.getValidatorIndex(variantListDataIndex)
      const pickupPointIndex = this.getValidatorPickupPointIndex(variantListDataIndex, variantListDataPickupPointIndex)
      this.validator[index]['pickupPoints'][pickupPointIndex]['normalPrice'].value = commonService.getPrice(this.getSellingPriceFromCalculator)
      this.validator[index]['pickupPoints'][pickupPointIndex]['discount'] = 0
      this.validator[index]['pickupPoints'][pickupPointIndex]['sellingPrice'].value = commonService.getPrice(this.getSellingPriceFromCalculator)
      this.checkPriceValidation(variantListDataIndex, variantListDataPickupPointIndex)
    },
    calculateDiscountedPrice (variantListDataIndex, variantListDataPickupPointIndex) {
      const index = this.getValidatorIndex(variantListDataIndex)
      const pickupPointIndex = this.getValidatorPickupPointIndex(variantListDataIndex, variantListDataPickupPointIndex)
      this.validator[index]['pickupPoints'][pickupPointIndex]['discount'] = this.validator[index]['pickupPoints'][pickupPointIndex]['discount'].toString()
      .replace(raProductConstants.emoticonsRegex, '')
      if (this.validator[index]['pickupPoints'][pickupPointIndex]['discount'] > 100) {
        this.validator[index]['pickupPoints'][pickupPointIndex]['discount'] = 100
      }
      let normalPrice = commonService.getNumericPrice(this.validator[index]['pickupPoints'][pickupPointIndex]['normalPrice'].value)
      normalPrice = Math.round(normalPrice - ((this.validator[index]['pickupPoints'][pickupPointIndex]['discount'] / 100) * normalPrice))
      this.validator[index]['pickupPoints'][pickupPointIndex]['sellingPrice'].value = commonService.getPrice(normalPrice)
      this.checkPriceValidation(variantListDataIndex, variantListDataPickupPointIndex)
    },
    modifyDiscountedValueBySellingPrice (variantListDataIndex, variantListDataPickupPointIndex) {
      this.checkPriceValidation(variantListDataIndex, variantListDataPickupPointIndex)
      const index = this.getValidatorIndex(variantListDataIndex)
      const pickupPointIndex = this.getValidatorPickupPointIndex(variantListDataIndex, variantListDataPickupPointIndex)
      this.validator[index]['pickupPoints'][pickupPointIndex]['sellingPrice'].value = this.validator[index]['pickupPoints'][pickupPointIndex]['sellingPrice'].value.toString().
      replace(raProductConstants.emoticonsRegex, '')
      const normalPrice = commonService.getNumericPrice(this.validator[index]['pickupPoints'][pickupPointIndex]['normalPrice'].value.toString())
      const sellingPrice = commonService.getNumericPrice(this.validator[index]['pickupPoints'][pickupPointIndex]['sellingPrice'].value.toString())
      if (isNaN(Math.ceil(100 * ((normalPrice - sellingPrice) / normalPrice)))) {
        this.validator[index]['pickupPoints'][pickupPointIndex]['discount'] = 0
      } else {
        this.validator[index]['pickupPoints'][pickupPointIndex]['discount'] = Math.round(100 * ((normalPrice - sellingPrice) / normalPrice))
      }
      if (this.validator[index]['pickupPoints'][pickupPointIndex]['discount'] <= 0) {
        this.validator[index]['pickupPoints'][pickupPointIndex]['discount'] = 0
      }
    },
    updateProductStatusFlags () {
      // need to modify based on pickupPointIndex to support multi pickup points
      for (let value of this.validator) {
        for (let pickupPoint of value.pickupPoints) {
          pickupPoint['display'] = false
          pickupPoint['buyable'] = false
        }
      }
    },
    getPromoTypeForPriceDisableMessage (itemSku, l5Data) {
      const pickUpPoint = raProductConstants.itemPickuppointObj[`${itemSku}_${l5Data.pickupPointId}`]
      return pickUpPoint.merchantPromoDiscount && !pickUpPoint.merchantPromoDiscountActivated
    },
    updateProductItems (variantListDataIndex, variantListDataPickupPointIndex) {
      const index = this.getValidatorIndex(variantListDataIndex)
      let pickupPointIndex
      if (variantListDataPickupPointIndex !== undefined) {
        pickupPointIndex = this.getValidatorPickupPointIndex(variantListDataIndex, variantListDataPickupPointIndex)
      }
      productDetailsService.mutateValidatorItem(this.validator, index, pickupPointIndex)
    },
    copyPrice (type, variantIndex, pickupPointIndex) {
      this.$emit('copy-price', {type, isWholesale: true, variantIndex, pickupPointIndex})
    },
    copyToAll (type, variantIndex, pickupPointIndex) {
      this.$emit('copy-to-all', {type, isWholesale: true, variantIndex, pickupPointIndex})
    },
    toggleConfigPopup () {
      if (this.getDeviceType === 'Web') {
        this.isWholesaleConfigPopup = !this.isWholesaleConfigPopup
      } else {
        this.isWholesaleConfigPopupMobile = !this.isWholesaleConfigPopupMobile
      }
    },
    checkWholesaleDiscountWarning (data) {
      this.variantListData[data.variantIndex].pickupPoints[data.pickupPointIndex].showWholesaleDiscountError = data.discountWarning
      this.discountGreaterThan60Ticker++
    },
    closeDiscountTicker (index, pickupPointIndex) {
      this.variantListData[index].pickupPoints[pickupPointIndex].showWholesaleDiscountError.closed = true
    },
    toggleWholesaleSection () {
      this.isWholesaleSectionOpen = !this.isWholesaleSectionOpen
    },
    isPriceEditNotAllowed (item) {
      return productListingUtils.isPriceEditNotAllowed(item)
    },
    isPriceEditAllowed (item) {
      return productListingUtils.isPriceEditAllowed(item)
    },
    isL5Disabled (pickupPointCode) {
      return commonActions.isL5Disabled(pickupPointCode)
    },
    checkAccessiblityBasedOnPageName (accessCode='STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA') {
      return !commonActions.checkAccessiblityBasedOnPageName(this.pageName, accessCode)
    },
    isDistributionL5 (index, startVariantIndex, ppIndex) {
      // only when switch is on, distribution can be true
      return commonActions.isDistributionL5(this.pageName, this.validator[index+startVariantIndex]?.pickupPoints[ppIndex]?.distribution)
    }
  },
  components: {
    WholesaleSection,
    WholesaleConfigPopup,
    WholesaleSectionMobile,
    WholesaleConfigPopupMobile,
    PromoLabels,
    PromoPopup,
    BliBanner,
    BliTooltip,
    BliIconSiCircleInfo,
    BliField,
    BliTextField,
    BliSwitch,
    BliButton,
    BliEmptyState,
    BliBadge
  },
  directives: {
    'digits-only': digitsonly,
    sanitize,
    accessibility,
    KeyupHandler
  }
}
