import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'

import i18n from '@vue3/i18n'
import accessibility from '@vue3/directives/accessibility'
import sanitize from '@vue3/directives/sanitize'
import commonService from '@vue3/utils/common-service.js'
import digitsonly from '@vue3/directives/digits-only'
import KeyupHandler from '@vue3/directives/keyup-handler'
import commonActions from '@vue3/utils/common-actions'
import productFieldTracker from '@vue3/utils/product-field-tracker.js'
import validationObject from '@vue3/app-constants/validation-object.js'
import variantListObj from '@vue3/app-constants/variant-list-obj.js'
import productListingUtils from '@vue3/utils/product-listing-utils'
import raProductConstants from '@vue3/app-constants/ra-product-constants'
import commonConstants from '@vue3/app-constants/common-constants.js'
import productDetailsService from '@vue3/utils/RA-Utils/product-details-service'
import ProductStatus from '@vue3/components/common/ProductStatus'
import MultiStatusToggle from '@vue3/components/common/MultiStatusToggle'
import ProductStatusMobile from '@vue3/components/RA-Product/mobile/ProductStatusMobile'
import PromoLabels from '@vue3/components/RA-Product/PromoLabels'
import PromoPopup from '@vue3/components/RA-Product/PromoPopup'
import DlsDialogBox from '@vue3/components/common/DLSDialogBox'
import MultiPickupPopup from '@vue3/components/RA-Product/MultiPickupPopup'

import BliIconSiUpload from '@blibli/blue-dls-library-icon/dist/Upload'
import BliIconSiImage from '@blibli/blue-dls-library-icon/dist/Image'
import BliIconSiAlert from '@blibli/blue-dls-library-icon/dist/Alert'
import BliIconSiCircleCheck from '@blibli/blue-dls-library-icon/dist/CircleCheck'
import BliIconSiLocation from '@blibli/blue-dls-library-icon/dist/Location'
import BliIconSiCircleInfo from '@blibli/blue-dls-library-icon/dist/CircleInfo'
import BliField from '@blibli/blue.field/dist/field/blue/Field'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliCheckbox from '@blibli/blue.checkbox/dist/checkbox/blue/Checkbox'
import BliSwitch from '@blibli/blue.switch/dist/switch/blue/Switch'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import BliEmptyState from '@blibli/blue.empty-state/dist/empty-state/blue/EmptyState'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'

export default {
  name: 'PriceStockBasicInfo',
  props: ['variantList', 'freeSampleValue', 'searchText', 'pageName', 'defaultShippingConfig', 'isNeedCorrection',
    'vendorNeedCorrectionMap', 'isArchived', 'startVariantIndex', 'previousPageRemainingPP', 'variantListItems',
    'previousSelectedPickupPoint', 'pickupPointDetailsByPPCodes', 'fbbPickupPointDetailsByPPCodes', 'localSelectedPickupPoints', 'isB2cActivated'],
  data () {
    return {
      currentLanguage: null,
      focusInput: '',
      validator: [],
      variantListData: [],
      isPromoPoupOpen: false,
      promoPopupData: null,
      priceLockUrl: commonConstants.priceLockTutorialUrl,
      campaignWarningTickerUrl: commonConstants.campaignWarningTickerUrl,
      priceSimulationArticle: commonConstants.priceSimulationArticle,
      isMultiPickupPointPopupOpen: false,
      fbbPickupDetails: {},
      pickupPointDetailsByPPCodesData: [...JSON.parse(JSON.stringify(this.pickupPointDetailsByPPCodes)), ...JSON.parse(JSON.stringify(this.fbbPickupPointDetailsByPPCodes))],
      variantIndex: 0,
      openScheduleConfirmationDialog: false,
      dialogData: {},
      loadProductStatus: 0,
      callOnDebounce: ''
    }
  },
  computed: {
      ...mapState(useCommonStore, ['getFeatureSwitchData', 'isMultiMode', 'getBusinessPartner', 'getMinimumPrice', 'isMode', 'getFbbPickupPointList', 'getShowPreorderQuota']),
      ...mapState(productDetailStore, ['getItemSkuInfo', 'getPickupPointMapping', 'getL5Variants']),
      ...mapState(productListingStore, ['getIsSyncStockAndProductPermission']),
    isMultiPickupPoint () {
      return commonActions.isContainsMultiPickupPoint(this.validator)
    },
    checkMultiPickupEnabled () {
      return commonActions.checkMultiPickupEnabled()
    },
    isWarehouseMerchant () {
      return (this.getBusinessPartner.company && this.getBusinessPartner.company.inventoryFulfillment === 'BL')
    },
    isFbbSeller () {
      return commonActions.isFbbSeller()
    },
    isAllNewlyAddedItems () {
      return this.variantListData.every(item => item.newlyAddedItem)
    },
    getB2BMerchantAndShipping () {
      return commonActions.isOnlyB2bSeller() && !this.isB2cActivated
    },
    isPureB2bSeller () {
      return commonActions.isPureB2bSeller()
    },
    isAmphiUser () {
      return commonActions.isAmphiUser()
    },
    showPreOrderColumn () {
      return commonActions.showPreOrderInfo() && this.getShowPreorderQuota
    },
    isRanchMarketEnabled () {
      return commonActions.isRanchMarketEnabled()
    }
  },
  created () {
    this.callOnDebounce = commonActions.debounce(this.checkSellerSkuExists, 600)
    this.currentLanguage = i18n
    this.variantListData = this.variantList
    if (commonActions.getDeviceType() === 'Web') {
      this.validator = validationObject.productItems
      validationObject.productItems = this.validator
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
  watch: {
    showPreOrderColumn (newVal) {
      if (newVal) {
        this.setDefaultStockValue('stock')
      } else {
        this.setDefaultStockValue('preOrderQuota')
      }
    }
  },
  methods: {
    getL5DataFromL4 (rowIndex, pickupPointIndex) {
      const validatorItemSku = this.validator[rowIndex].gdnProductItemSku
      const validatorPickupPointId = this.validator[rowIndex].pickupPoints[pickupPointIndex].pickupPointId
      return this.getL5Variants?.content?.find(
        item => item.itemSku === validatorItemSku && item.pickupPointCode === validatorPickupPointId
      ) || null
    },
    validatePenaltySellerIncreasingStock (rowIndex, pickupPointIndex) {
      if (this.pageName === 'edit' && commonActions.isSellerHavingPenaltyPhase2()) {
        const l5Data = this.getL5DataFromL4(rowIndex, pickupPointIndex)
        if (l5Data) {
          const isSellerIncreasingStock = commonActions.isPenaltySellerIncreasingStock(this.validator[rowIndex]['pickupPoints'][pickupPointIndex], l5Data, this.pageName === 'edit')
          this.validator[rowIndex]['pickupPoints'][pickupPointIndex].stock.isValid = !isSellerIncreasingStock
        } else {
          // new pp
          this.validator[rowIndex]['pickupPoints'][pickupPointIndex].stock.isValid = !(this.validator[rowIndex]['pickupPoints'][pickupPointIndex].stock.value > 0)
        }
        return !this.validator[rowIndex]['pickupPoints'][pickupPointIndex].stock.isValid
      }
      return false
    },
    resetStock (rowIndex, pickupPointIndex) {
      const l5Data = this.getL5DataFromL4(rowIndex, pickupPointIndex)
      if (l5Data) {
        if (this.validator[rowIndex]['pickupPoints'][pickupPointIndex].webSyncStock) {
          this.validator[rowIndex]['pickupPoints'][pickupPointIndex].warehouseStock = l5Data.availableStockLevel1
        } else {
          this.validator[rowIndex]['pickupPoints'][pickupPointIndex].stock.value = l5Data.availableStockLevel2
        }
        this.validator[rowIndex]['pickupPoints'][pickupPointIndex].stock.isValid = true
      } else {
        this.validator[rowIndex]['pickupPoints'][pickupPointIndex].stock.value = 0
      }
      this.updateProductItems(rowIndex, pickupPointIndex)
    },
    setDefaultStockValue(type = 'stock') {
      const current = commonConstants.stockTypeKeyMap[type]
      const old = commonConstants.stockTypeKeyMap[`old${type.charAt(0).toUpperCase()}${type.slice(1)}`]

      for (let index = 0; index < this.validator.length; index++) {
        for (let pickupPointIndex = 0; pickupPointIndex < this.validator[index].pickupPoints.length; pickupPointIndex++) {
          let defaultStock = 0
          if (this.pageName === 'edit') {
            defaultStock = this.validator[index]['pickupPoints'][pickupPointIndex][type][old]
          }
          this.validator[index]['pickupPoints'][pickupPointIndex][type][current] = defaultStock || 0
        }
      }
    },
    getNewInitialStock(validatorPP) {
      return validatorPP.preOrderQuota?.initial + (validatorPP.preOrderQuota?.pending - validatorPP.preOrderQuota?.oldPending)
    },
    getTableClass (prefix) {
      const amphiUserClass = this.isAmphiUser ? 'amphi' : 'pure_external'
      const preOrderQuotaClass = this.showPreOrderColumn ? 'with_preorder' : 'without_preorder'
      return `${prefix}_${amphiUserClass}_${preOrderQuotaClass}`
    },
    changePricesToCurrency () {
      for (let i = 0; i < this.variantListData.length; i++) {
        for (let j = 0; j < this.variantListData[i].pickupPoints.length; j++) {
          this.convertToLangPrice(i, j, 'sellingPrice')
        }
      }
    },
    getScheduleInfo (buyableSchedule, discoverableSchedule) {
      if ((buyableSchedule?.startDateTime || discoverableSchedule?.startDateTime) && !this.freeSampleValue && this.defaultShippingConfig.regular.value) {
        return commonActions.formScheduleInfo(buyableSchedule, discoverableSchedule)
      }
    },
    isStockDisabled (rowData, variantIndex) {
      const isFbbOrNot = !this.getBusinessPartner.faasActivated && this.isFbbSeller && rowData.fbbActivated && (this.pageName !== 'edit' ||
        ((rowData.newlyAdded || this.validator[variantIndex + this.startVariantIndex].newlyAddedItem) && this.pageName === 'edit'))
      return (this.pageName === 'edit' && commonActions.showPreOrderInfo() && this.getItemSkuInfo?.preOrder?.isPreOrder) || rowData.webSyncStock || isFbbOrNot
    },
    getValidatorIndex (index) {
      if (index !== undefined) {
        return index + this.startVariantIndex
      } else {
        return index
      }
    },
    getValidatorPickupPointIndex (variantListDataIndex, variantListDataPickupPointIndex) {
      if (variantListDataIndex === 0) {
        return variantListDataPickupPointIndex + this.previousPageRemainingPP
      } else {
        return variantListDataPickupPointIndex
      }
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
    convertToLangPrice (variantListDataIndex, variantListDataPickupPointIndex, key, eventName) {
      const index = this.getValidatorIndex(variantListDataIndex)
      const pickupPointIndex = this.getValidatorPickupPointIndex(variantListDataIndex, variantListDataPickupPointIndex)
      let value = eventName === 'onKeyUp' ? this.validator[index]['pickupPoints'][pickupPointIndex][key].value : 
        this.validator[index]['pickupPoints'][pickupPointIndex][key].value.toString().replace(raProductConstants.emoticonsRegex, '')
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
      if (ppData.itemCampaignMapped && ppData.priceUpdateCriteria && this.isPriceEditAllowed(ppData) && !ppData['sellingPrice'].error && productDetailsService.checkCampaignOrFlashsaleProduct(ppData)) {
        productDetailsService.checkBliBliPriceValidation(this, this.validator, index, pickupPointIndex, sellingPrice,
          this.variantList[variantListDataIndex].pickupPoints[variantListDataPickupPointIndex].sellingPrice.value)
      }
    },
    getFormattedPrice (price) {
      return commonActions.getConvertedPrice(price)
    },
    modifyDiscountedValueBySellingPrice (variantListDataIndex, variantListDataPickupPointIndex) {
      const index = this.getValidatorIndex(variantListDataIndex)
      const pickupPointIndex = this.getValidatorPickupPointIndex(variantListDataIndex, variantListDataPickupPointIndex)
      this.validator[index]['pickupPoints'][pickupPointIndex]['sellingPrice'].value = this.validator[index]['pickupPoints'][pickupPointIndex]['sellingPrice'].
        value.toString().replace(raProductConstants.emoticonsRegex, '')
      const sellingPrice = commonService.getNumericPrice(this.validator[index]['pickupPoints'][pickupPointIndex]['sellingPrice'].value.toString())
      this.validator[index]['pickupPoints'][pickupPointIndex]['normalPrice'].value = sellingPrice
      this.validator[index]['pickupPoints'][pickupPointIndex]['discount'] = 0
      this.checkPriceValidation(variantListDataIndex, variantListDataPickupPointIndex)
      this.convertToLangPrice(variantListDataIndex, variantListDataPickupPointIndex, 'normalPrice', 'onKeyUp')
    },
    maxStockValueValidation (variantListDataIndex, variantListDataPickupPointIndex, type = 'stock') {
      const index = this.getValidatorIndex(variantListDataIndex)
      const pickupPointIndex = this.getValidatorPickupPointIndex(variantListDataIndex, variantListDataPickupPointIndex)
      this.validator[index]['pickupPoints'][pickupPointIndex][type].isValid = !(this.getFeatureSwitchData &&
        (this.validator[index]['pickupPoints'][pickupPointIndex][type][commonConstants.stockTypeKeyMap[type]] > this.getFeatureSwitchData.maxStockLimit))
    },
    openUploadImagePopup (variantListDataIndex, variantItemSku) {
      const index = this.getValidatorIndex(variantListDataIndex)
      this.$emit('open-upload-image-popup', {isCommonGallery: false, index, variantItemSku})
    },
    showUploadImgIcon (variantListDataIndex) {
      const index = this.getValidatorIndex(variantListDataIndex)
      return !(this.validator && this.validator[index] && this.validator[index].Images && this.validator[index].Images.length)
    },
    getMainImage (variantListDataIndex) {
      const index = this.getValidatorIndex(variantListDataIndex)
      const mainImg = this.validator[index].Images.find(img => img.mainImages)
      if (mainImg) {
        return mainImg.src ? mainImg.src : commonActions.getImgPath(mainImg.locationPath, mainImg.activeLocation || mainImg.active)
      }
      return this.validator[index].Images[0].src
    },
    updateProductItems (variantListDataIndex, variantListDataPickupPointIndex, fieldType = null) {
      const index = this.getValidatorIndex(variantListDataIndex)
      let pickupPointIndex
      if (variantListDataPickupPointIndex !== undefined) {
        pickupPointIndex = this.getValidatorPickupPointIndex(variantListDataIndex, variantListDataPickupPointIndex)
      }
      productDetailsService.mutateValidatorItem(this.validator, index, pickupPointIndex)
      if (fieldType === 'price') {
        const priceValue = this.validator[index]?.pickupPoints?.[pickupPointIndex]?.sellingPrice?.value || ''
        productFieldTracker.trackFieldBlur('price', priceValue)
      }
    },
    copyPrice (type, variantIndex, pickupPointIndex) {
      this.$emit('copy-price', {type, variantIndex, pickupPointIndex})
    },
    copyToAll (type, variantIndex, pickupPointIndex) {
      this.$emit('copy-to-all', {type, variantIndex, pickupPointIndex})
    },
    isNeedRevision (itemSku) {
      return this.isNeedCorrection && this.vendorNeedCorrectionMap[itemSku]
    },
    isRevised (itemSku) {
      return this.vendorNeedCorrectionMap[itemSku].merchantModifiedFields.length
    },
    updateProductStatusFlags (data, variantListDataIndex, variantListDataPickupPointIndex, displayChannelName = 'display', buyableChannelName = 'buyable', allChannelData) {
      const index = this.getValidatorIndex(variantListDataIndex)
      const pickupPointIndex = this.getValidatorPickupPointIndex(variantListDataIndex, variantListDataPickupPointIndex)
      if (this.getFeatureSwitchData.enableSchedulesAtL5 && ((this.validator[index]['pickupPoints'][pickupPointIndex][displayChannelName] !== data?.display ||
        this.validator[index]['pickupPoints'][pickupPointIndex][buyableChannelName] !== data?.buyable) &&
        (this.validator[index]['pickupPoints'][pickupPointIndex].buyableSchedule?.startDateTime ||
        this.validator[index]['pickupPoints'][pickupPointIndex].discoverableSchedule?.startDateTime))) {
          this.openScheduleConfirmationDialog = true
          this.dialogData = {
            type: 'alert',
            width: 'small',
            title: this.$t('schedule.change_status'),
            text: this.$t('schedule.change_status_text'),
            cancelButtonText: this.$t('add-new-product.cancel-btn'),
            confirmButtonText: this.$t('schedule.change_status'),
            data: {data, index, pickupPointIndex, allChannelData},
            confirmAction: this.updateStatusDetails
          }
          return 'scheduleChanged'
      } else {
        if (data && (this.validator[index]['pickupPoints'][pickupPointIndex][displayChannelName] !== data.display
           || this.validator[index]['pickupPoints'][pickupPointIndex][buyableChannelName] !== data.buyable)) {
          this.validator[index]['pickupPoints'][pickupPointIndex][displayChannelName] = data.display
          this.validator[index]['pickupPoints'][pickupPointIndex][buyableChannelName] = data.buyable
          return 'statusChanged'
        }
        return 'scheduleNotChanged'
      }
    },
    syncStatusToggles (data, index, pickUpPointIndex) {
      let channelList = Object.keys(data).filter(key => key === 'CNC' || key === 'DEFAULT')
      let isChangeInStatusDetected = false
      for (let i = 0; i < channelList.length; i++) {
        const buyableChannelName = channelList[i] === 'CNC' ? 'cncBuyable' : 'buyable'
         const displayChannelName = channelList[i] === 'CNC' ? 'cncDisplay' : 'display'
         let detectedActionType = this.updateProductStatusFlags(data[channelList[i]], index, pickUpPointIndex, displayChannelName, buyableChannelName, data)
         if(detectedActionType === 'scheduleChanged') {
          isChangeInStatusDetected = true
          break
         } else if (detectedActionType === 'statusChanged') {
          isChangeInStatusDetected = true
         }
      }
      if (isChangeInStatusDetected) {
        this.updateProductItems(index, pickUpPointIndex)
      }
    },
    setDropdownStatusName (statusName, index, pickupPointIndex) {
      const variantIndex = this.getValidatorIndex(index)
      const ppIndex = this.getValidatorPickupPointIndex(index, pickupPointIndex)
      this.validator[variantIndex].pickupPoints[ppIndex]['dropdownStatusName'] = statusName
    },
    isAnyChannelBuyableOrTeaser (data) {
      return commonActions.isAnyChannelBuyableOrTeaser(this.getConfigData(data))
    },
    getConfigData (data) {
      return { ...data, DEFAULT: { channelId: 'DEFAULT', display: data.display, buyable: data.buyable }, CNC: { channelId: 'CNC', display: data.cncDisplay, buyable: data.cncBuyable } }
    },
    updateStatusDetails (details) {
      this.openScheduleConfirmationDialog = false
      if (details.type === 'confirm') {
        if (details.data.allChannelData['DEFAULT']) {
          this.validator[details.data.index]['pickupPoints'][details.data.pickupPointIndex]['display'] = details.data.allChannelData['DEFAULT'].display
          this.validator[details.data.index]['pickupPoints'][details.data.pickupPointIndex]['buyable'] = details.data.allChannelData['DEFAULT'].buyable
        }
        if (details.data.allChannelData['CNC']) {
          this.validator[details.data.index]['pickupPoints'][details.data.pickupPointIndex]['cncDisplay'] = details.data.allChannelData['CNC'].display
          this.validator[details.data.index]['pickupPoints'][details.data.pickupPointIndex]['cncBuyable'] = details.data.allChannelData['CNC'].buyable
        }
        this.validator[details.data.index]['pickupPoints'][details.data.pickupPointIndex].buyableSchedule = {startDateTime: '', endDateTime: '', startDate: '', startTime: '', endDate: '', endTime: ''}
        this.validator[details.data.index]['pickupPoints'][details.data.pickupPointIndex].discoverableSchedule = {startDateTime: '', endDateTime: '', startDate: '', startTime: '', endDate: '', endTime: ''}
        this.validator[details.data.index]['pickupPoints'][details.data.pickupPointIndex]['scheduleRemoval'] = true
      }
      this.loadProductStatus++
    },
    isPromoActive (itemSku, l5Data) {
      const pickUpPoint = raProductConstants.itemPickuppointObj[`${itemSku}_${l5Data.pickupPointId}`]
      if (!pickUpPoint) {
        return false
      }
      if (productListingUtils.getIsOngoingPromo(pickUpPoint) && productListingUtils.getIsRegisteredPromo(pickUpPoint)) {
        return true
      } else if (productListingUtils.getIsOngoingPromo(pickUpPoint)) {
        return true
      } else if (productListingUtils.getIsRegisteredPromo(pickUpPoint)) {
        return true
      } else {
        // nothing to do here
      }
      return false
    },
    showPriceCalculationMsg (item) {
      return item && productListingUtils.showPriceCalculationMsg(item)
    },
    getPromoTypeForPriceDisableMessage (itemSku, l5Data) {
      const pickUpPoint = raProductConstants.itemPickuppointObj[`${itemSku}_${l5Data.pickupPointId}`]
      return pickUpPoint.merchantPromoDiscount && !pickUpPoint.merchantPromoDiscountActivated
    },
    togglePromoPopup (promoPopupData) {
      this.isPromoPoupOpen = !this.isPromoPoupOpen
      if (this.isPromoPoupOpen) {
        this.promoPopupData = promoPopupData
      }
    },
    showTooltip (data) {
      this.$emit('show-tooltip', data)
    },
    isPriceEditNotAllowed (item) {
      return productListingUtils.isPriceEditNotAllowed(item)
    },
    isPriceEditAllowed (item) {
      return productListingUtils.isPriceEditAllowed(item)
    },
    toggleEditPickupPoint (index) {
      this.variantIndex = index
      this.isMultiPickupPointPopupOpen = !this.isMultiPickupPointPopupOpen
      if (this.isMultiPickupPointPopupOpen &&
        this.pageName === 'edit' &&
        this.getItemSkuInfo.fbbActivated &&
        this.getPickupPointMapping.content.length === 0) {
        this.getProductInfo()
      }
    },
    saveSelectedMutliPp (selectedPickupPoint) {
      this.toggleEditPickupPoint(this.variantIndex)
      for (let i = 0; i < selectedPickupPoint.length; i++) {
        const pickupPointObj = JSON.parse(JSON.stringify(variantListObj.pickupPointObj))
        selectedPickupPoint[i] = {
          ...pickupPointObj,
          ...selectedPickupPoint[i],
          pickupPointId: selectedPickupPoint[i].code || selectedPickupPoint[i].pickupPointId,
          pickupPointName: selectedPickupPoint[i].name || selectedPickupPoint[i].pickupPointName
        }
      }
      this.variantListData[this.variantIndex + this.startVariantIndex].pickupPoints = JSON.parse(JSON.stringify(selectedPickupPoint))
      this.validator[this.variantIndex + this.startVariantIndex].pickupPoints = JSON.parse(JSON.stringify(selectedPickupPoint))
    },
    validPickupPoints (isValidPickupPoints) {
      if (isValidPickupPoints) {
        validationObject.pickupPointsValidationState.isValid = isValidPickupPoints
      }
      this.$emit('valid-pickup-points', isValidPickupPoints)
    },
    getProductInfo () {
      useCommonStore().mutateTextLoader(true)
      productDetailStore().getPickupPointInfo({
        params: {
          productSku: this.getItemSkuInfo.productSku,
          needCorrection: this.isNeedCorrection,
          page: 0,
          size: 20,
          fbbActivated: this.defaultShippingConfig.fbb.value
        },
        successCB: this.getPickupPointDetailsForItemsSuccess
      })
    },
    getPickupPointDetailsForItemsSuccess () {
      useCommonStore().mutateTextLoader(false)
    },
    sanitizeSellerSku(index, startVariantIndex) {
      this.validator[index+startVariantIndex].sellerSku.value = this.validator[index+startVariantIndex].sellerSku.value.toString().replace(
        raProductConstants.emoticonsRegex, '')
    },
    skuExistsWithInProduct (sku, index) {
      return this.validator.some((item, itemIndex) => itemIndex !== index && item.sellerSku.value === sku)
    },
    checkSellerSkuExists (index) {
      if (commonActions.isRanchMarketEnabled() && (this.pageName !== 'edit' || 
        (this.pageName === 'edit' && this.validator[index]?.newlyAddedItem))) {
        if (this.validator[index].sellerSku.value) {
          if (this.skuExistsWithInProduct(this.validator[index].sellerSku.value, index)) {
            this.validator[index].sellerSku.isValid = false
            this.validator[index].sellerSku.existingItemSku = null
            this.validator[index].sellerSku.error = 'ranch_market.seller_sku_error_within_product'
          } else {
            flow1Store().checkSellerSkuExists({
              requestBody: {
                omniChannelSkus: [this.validator[index].sellerSku.value],
                sellerCode: this.getBusinessPartner.businessPartnerCode
              },
              successCB: this.callOnCheckSellerSkuExistsSuccess,
              index,
              vm: this
            })
          }
        } else {
          this.validator[index].sellerSku.isValid = false
          this.validator[index].sellerSku.existingItemSku = null
          this.validator[index].sellerSku.error = 'error-messages.must-be-filled'
        }
      }
    },
    callOnCheckSellerSkuExistsSuccess (response, index) {
      this.validator[index].sellerSku.isValid = !Object.keys(response)?.includes(this.validator[index].sellerSku.value)
      this.validator[index].sellerSku.existingItemSku = response[this.validator[index].sellerSku.value]?.itemSku || null
      this.validator[index].sellerSku.error = !this.validator[index].sellerSku.isValid ? 'ranch_market.seller_sku_error' : ''
    },
    isL5Disabled (pickupPointCode) {
      return commonActions.isL5Disabled(pickupPointCode)
    },
    checkAccessiblityBasedOnPageName (accessCode) {
      return !commonActions.checkAccessiblityBasedOnPageName(this.pageName, accessCode)
    },
    isDistributionL5 (index, startVariantIndex, ppIndex) {
      // only when switch is on, distribution can be true
      return commonActions.isDistributionL5(this.pageName, this.validator[index+startVariantIndex]?.pickupPoints[ppIndex]?.distribution)
    }
  },
  components: {
    ProductStatus,
    ProductStatusMobile,
    PromoLabels,
    PromoPopup,
    DlsDialogBox,
    MultiPickupPopup,
    MultiStatusToggle,
    BliIconSiUpload,
    BliIconSiImage,
    BliIconSiAlert,
    BliIconSiCircleCheck,
    BliIconSiLocation,
    BliIconSiCircleInfo,
    BliField,
    BliTextField,
    BliButton,
    BliCheckbox,
    BliSwitch,
    BliBanner,
    BliTooltip,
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
