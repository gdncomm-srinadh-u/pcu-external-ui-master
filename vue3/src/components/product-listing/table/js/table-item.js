import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'

import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliCheckbox from '@blibli/blue.checkbox/dist/checkbox/blue/Checkbox'
import BliSwitch from '@blibli/blue.switch/dist/switch/blue/Switch'
import BliField from '@blibli/blue.field/dist/field/blue/Field'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliIconSiAlert from '@blibli/blue-dls-library-icon/dist/Alert'
import BliIconSiChevronUp from '@blibli/blue-dls-library-icon/dist/ChevronUp'
import BliIconSiChevronDown from '@blibli/blue-dls-library-icon/dist/ChevronDown'
import BliIconSiMore from '@blibli/blue-dls-library-icon/dist/More'
import BliIconSiOpenNew from '@blibli/blue-dls-library-icon/dist/OpenNew'
import BliIconSiCircleInfo from '@blibli/blue-dls-library-icon/dist/CircleInfo'
import BliIconSiSetting from '@blibli/blue-dls-library-icon/dist/Setting'
import BliIconSiCalendar from '@blibli/blue-dls-library-icon/dist/Calendar'
import BliIconSiTime from '@blibli/blue-dls-library-icon/dist/Time'
import BliOnboardingTooltip from '@blibli/blue-pattern.onboarding-tooltip/dist/onboarding-tooltip/blue-pattern/OnboardingTooltip'


import commonAction from '@vue3/utils/common-actions'
import commonService from '@vue3/utils/common-service.js'
import DialogBox from '@vue3/components/common/DialogBox'
import ReservedStockPopUp from '@vue3/components/common/ReservedStockPopUp'
import ClickOutside from '@vue3/directives/click-outside.js'
import KeyupHandler from '@vue3/directives/keyup-handler'
import digitsonly from '@vue3/directives/digits-only'
import TableDialog from '@vue3/components/common/TableDialog'
import sanitize from '@vue3/directives/sanitize'
import accessibility from '@vue3/directives/accessibility'
import ProductListingUtils from '@vue3/utils/product-listing-utils'
import ProductStatus from '@vue3/components/common/ProductStatus'
import MultiStatusToggle from '@vue3/components/common/MultiStatusToggle'
import VariantSectionTable from '@vue3/components/product-listing/components/VariantSectionTable'
import ScoreProgressBar from '@vue3/components/RA-Product/ScoreProgressBar'
import productListingConstants from '@vue3/app-constants/product-listing-constants'
import OtherTagsPopup from '@vue3/components/product-listing/components/OtherTagsPopup'
import commonConstants from '@vue3/app-constants/common-constants.js'
import PromoPopup from '@vue3/components/RA-Product/PromoPopup'
import DlsDialogBox from '@vue3/components/common/DLSDialogBox'
import productDetailsService from '@vue3/utils/RA-Utils/product-details-service'
import ConsignmentFormPopup from '@vue3/components/product-listing/components/ConsignmentFormPopup'
import ProductLimitTooltip from '@vue3/components/product-listing/components/ProductLimitTooltip'
import ProductStatusLabel from '@vue3/components/common/ProductStatusLabel'

export default {
  props: [
    'columns',
    'actions',
    'options',
    'item',
    'tableClass',
    'isTableEdit',
    'isAmphiUser',
    'isCheckboxChecked',
    'company',
    'getIsSyncStockAndProductPermission',
    'itemIndex',
    'moreDropDownValues',
    'mainPageName',
    'variantClass',
    'tableEditClass'
  ],
  data () {
    return {
      rowData: {},
      estimatedPrice: null,
      discountPercent: 0,
      dialogData: {},
      openDialog: false,
      isOpenTableDialog: false,
      isCheckboxSelected: false,
      isPromoPopupOpen: false,
      lateFulfillment: null,
      showPromoPopUp: false,
      isDropdownOpen: false,
      dialogBox: [],
      showWholesalePriceUpdatePopup: false,
      showWholesaleUpdatePopup: false,
      isWholesalePromoActive: false,
      status: '',
      isVariantSectionEdit: JSON.parse(JSON.stringify(productListingConstants.variantSectionMode)),
      showMoreDropDown: false,
      promoLabels: [],
      showOtherStatusPopup: false,
      otherTagsPopupLabels: [],
      promoLabelType: '',
      priceValidator: productListingConstants.validator,
      focusInput: '',
      isInStorePresentInOtherPromos: false,
      isPreOrderPresentInOtherPromos: false,
      priceSimulationArticle: commonConstants.priceSimulationArticle,
      editRowIndex: null,
      reservedStockObj: {},
      isOpenReservedStockPopup: false,
      priceLockUrl: commonConstants.priceLockTutorialUrl,
      campaignWarningTickerUrl: commonConstants.campaignWarningTickerUrl,
      warehouseWarningDialog: false,
      warehouseStockDialogData: {},
      b2bStatus: '',
      toggleConsignmentPopup: false,
      isAppealedProduct: false,
      openScheduleConfirmationDialog: false,
      loadProductStatus: 0,
      showQuickEditDisallowedPopup: false,
      isActiveAppealTooltip: false,
      dropDownStatusName: ''
    }
  },
  watch: {
    isCheckboxChecked (value) {
      if (this.isCheckboxSelected !== value) {
        this.isCheckboxSelected = value
        this.callActions({
          type: 'checkBoxAction',
          data: { item: this.item, value }
        })
      }
    }
  },
  beforeMount () {
    this.rowData = JSON.parse(JSON.stringify(this.item))
    this.lateFulfillment = !this.rowData['lateFulfillment']
  },
  mounted () {
    if (this.isShowOption('showLabelsAtL3')) {
      if (this.item[this.getTheVariantCountOrL5CountKey()] > 1) {
        this.promoLabels = this.item.promoLabels
      } else {
        this.promoLabels = this.item && this.item.itemPickupPointSummary && this.item.itemPickupPointSummary.promoLabels
      }
      this.formOtherTagPopupLabels()
    }
    this.validatePrice()
  },
  computed: {
    ...mapState(useCommonStore, ['getLanguageKey', 'getUserAccessibilities', 'getFeatureSwitchData',
      'getUserDetails', 'getBusinessPartner', 'getMinimumPrice', 'isMode', 'isMultiMode', 'getInternalFeatureSwitchData']), 
    ...mapState(productListingStore, ['getActiveProductList', 'getPrimaryFilterCounts']),
    isAnyPickupointAccessible () {
      if (!useCommonStore().getUserDetails?.pickupPoints.length) {
        return true
      }
      return this.item.pickupPointCodes.some(pickupPointCode => 
         useCommonStore().getUserDetails?.pickupPoints.some(pickupPoint => pickupPoint === pickupPointCode)
       )
    },
    getDiscountPercent () {
      if (this.item.itemPickupPointSummary && !this.item.itemPickupPointSummary.prices) {
        // Added check if price not available on initial loading
        return 0
      }
      if (this.item.itemPickupPointSummary && this.item.itemPickupPointSummary.prices) {
        const deltaPrice = (
          this.item.itemPickupPointSummary.prices[0].price - this.item.itemPickupPointSummary.prices[0].salePrice
        ).toFixed(2)
        if (deltaPrice > 0) {
          return Math.round(Number(
            ((Number(deltaPrice) / this.item.itemPickupPointSummary.prices[0].price) * 100).toFixed(2))
          )
        } else {
          return 0
        }
      }
      return 0
    },
    isWarehouseMerchant () {
      return (this.getBusinessPartner.company && this.getBusinessPartner.company.inventoryFulfillment === 'BL')
    },
    isRowEdit () {
      this.validatePrice()
      this.editRowIndex = this.isVariantSectionEdit['itemIndex']
      return this.item[this.getTheVariantCountOrL5CountKey()] === 1 && this.isVariantSectionEdit['itemIndex'] === this.itemIndex
    },
    isFbbSeller () {
      return commonAction.isFbbSeller()
    },
    isB2bSeller () {
      return commonAction.isOnlyB2bSeller()
    },
    isPureB2bSeller () {
      return commonAction.isPureB2bSeller()
    },
    getLabelValue () {
      return this.$t(commonAction.getB2bOptionValue(this.item))
    },
    isMaximumProductLimitReached () {
      return commonAction.isMaximumProductLimitReached()
    },
    getSessionPickupPoints () {
      return useCommonStore().getUserDetails?.pickupPoints.length
    },
    isEvidencePresent () {
      return this.item.evidenceFilePath || this.item.evidenceUrl
    },
    isRanchMarketEnabled () {
      return commonAction.isRanchMarketEnabled()
    },
    isPenaltySellerIncreasingStock () {
      return commonAction.isPenaltySellerIncreasingStock(this.rowData.itemPickupPointSummary, this.item.itemPickupPointSummary)
    }
    // will add appealed product check after api call
  },
  methods: {
    resetStock () {
      commonAction.resetStock(this.rowData.itemPickupPointSummary, this.item.itemPickupPointSummary)
    },
    checkAccessiblityBasedOnPageName (accessCode) {
      return !commonAction.checkAccessiblityBasedOnPageName('edit', accessCode)
    },
    isStockDisabled () {
      return this.rowData.itemPickupPointSummary.webSyncStock
    },
    isMaxStockValueReached (itemPickupPointSummary) {
      let stockValue = itemPickupPointSummary.availableStockLevel2
      if (itemPickupPointSummary.webSyncStock) {
        stockValue = itemPickupPointSummary.availableStockLevel1
      }
      return stockValue > this.getFeatureSwitchData.maxStockLimit
    },
    goToArchiveDetailPage (details) {
      const routeData = this.$router.resolve({ name: 'archiveDetailPage', params: {productSku: details.data.productSku} })
      window.open(routeData.href, '_blank')
    },
    callActions (data) {
      if (data.type === 'reActivate') {
        this.reActivateProduct(data)
      } else {
        this.$emit('callActions', data)
      }
    },
    getTheVariantCountOrL5CountKey () {
      return useCommonStore().getFeatureSwitchData.multiPickupPointEnabled ? 'l5Count' : 'variantCount'
    },
    isShowColumn (columnName) {
      return this.columns.includes(columnName)
    },
    isShowAction (actionName) {
      return this.actions.includes(actionName)
    },
    isShowOption (optionName) {
      return this.options.includes(optionName)
    },
    getVariantTableClass () {
      return ProductListingUtils.getVariantTableClassName(this.isVariantSectionEdit['itemIndex'] !== null)
    },
    isL5Disabled (pickupPointCode) {
      return commonAction.isL5Disabled(pickupPointCode)
    },
    openReservedStockPopup (data) {
      this.reservedStockObj = {
        itemSku: data.itemSku,
        isWareHouse: data.isWareHouse,
        pickUpPointCode: data.pickUpPointCode
      }
      this.isOpenReservedStockPopup = true
    },
    closeReservedPopUp () {
      this.isOpenReservedStockPopup = false
    },
    getImagePath (image, active) {
      if (typeof (image) === 'object') {
        const mainImage = image.filter(img => img.mainImage)
        if (mainImage?.length && mainImage[0].locationPath) {
          return commonAction.getImgPath(mainImage[0].locationPath, true)
        }
      } else if (image) {
        return commonAction.getImgPath(image, active, true)
      }
    },
    checkIsVariantEditOpen () {
      if (this.isVariantSectionEdit['itemIndex'] !== null && this.isVariantSectionEdit['itemIndex'] !== this.itemIndex) {
        this.openDialog = true
        this.dialogData = {
          type: 'alert',
          title: this.$t('product-listing.discard-changes'),
          text: this.$t('product-listing.discard-changes-text', {productName: this.getActiveProductList.content[this.itemIndex].productName}),
          cancelButtonText: this.$t('promote-store.back'),
          confirmButtonText: this.$t('product-listing.discard'),
          confirmAction: this.variantEditAction,
          data: ''
        }
      } else {
        if (!this.isVariantSectionEdit['itemIndex']) {
          this.editRowData()
        }
      }
    },
    variantEditAction (response) {
      this.openDialog = false
      if (response.type !== 'cancel') {
        this.isVariantSectionEdit['openVariantSection'][this.isVariantSectionEdit['itemIndex']] = false
        commonAction.showDLSToaster(this, 'success', this.$t('product-listing.changes-discarded'))
        this.editRowData()
      }
    },
    editRowData () {
      this.isVariantSectionEdit['itemIndex'] = this.itemIndex
      if (this.item[this.getTheVariantCountOrL5CountKey()] > 1) {
        // open variants section
        this.toggleVariantDetails(true)
      } else {
        if (this.item.itemPickupPointSummary && this.item.itemPickupPointSummary.wholesalePriceActivated !== null) {
          this.getWholesalePromoDetails()
        }
        this.discountPercent = this.getDiscountPercent
        this.rowData = JSON.parse(JSON.stringify(this.item))
        this.lateFulfillment = !this.rowData['lateFulfillment']
      }
      this.$emit('editRowData')
    },
    toggleVariantDetails (isEdit) {
      if (!this.isVariantSectionEdit['openVariantSection'][this.itemIndex]) {
        if (this.item[this.getTheVariantCountOrL5CountKey()] > 50) {
          this.openDialog = true
          this.dialogData = {
            type: this.isVariantSectionEdit['itemIndex'] === null ? 'alert' : 'info',
            title: this.$t('product-listing.dialog_property.more_than_50_variants'),
            text: this.isVariantSectionEdit['itemIndex'] !== null ? this.$t('product-listing.dialog_property.more_than_50_variants_edit_text')
              : this.$t('product-listing.dialog_property.more_than_50_variants_text'),
            cancelButtonText: this.isVariantSectionEdit['itemIndex'] !== null ? this.$t('product-listing.dialog_property.edit_this_page')
              : this.$t('product-listing.dialog_property.view_firs_50'),
            confirmButtonText: this.$t('product-listing.dialog_property.go_to_pdp_page'),
            blurAction: true,
            confirmAction: this.goToDetailPage,
            closeIcon: true,
            data: {isEdit}
          }
        } else {
          this.setVariantSectionMode(isEdit)
          this.callActions({type: 'getVariantDetails', data: this.item})
          this.openDialog = false
        }
      } else {
        this.setVariantSectionMode(isEdit)
      }
    },
    setVariantSectionMode (isEdit) {
      if (!isEdit) {
        this.isVariantSectionEdit['openVariantSection'][this.itemIndex] = !this.isVariantSectionEdit['openVariantSection'][this.itemIndex]
        this.isVariantSectionEdit['openVariantSection'] = JSON.parse(JSON.stringify(this.isVariantSectionEdit['openVariantSection']))
      } else {
        this.isVariantSectionEdit['openVariantSection'][this.itemIndex] = true
      }
    },
    goToDetailPage (data) {
      this.openDialog = false
      const productSku = this.item.productSku
      if (data.type === 'confirm') {
        this.isVariantSectionEdit['itemIndex'] = null
        let listingName = window.location.href.split('/')
        listingName = listingName[listingName.length - 1] === 'out-of-stock' ? 'outOfStockDetailPage' : 'activeDetailPage'
        let routeData = ''
        if (this.item.bundleProduct) {
          routeData = this.$router.resolve({ name: listingName, params: {productSku}, query: {bundleProduct: 'true'} })
        } else {
          routeData = this.$router.resolve({ name: listingName, params: {productSku} })
        }
        window.open(routeData.href, '_blank')
      } else if (data.type === 'cancel') {
        this.setVariantSectionMode(data.data.isEdit)
        this.callActions({type: 'getVariantDetails', data: this.item})
      } else {
        this.isVariantSectionEdit['itemIndex'] = null
        this.$emit('editRowData')
      }
    },
    closeVariantSection (boolVal) {
      this.isVariantSectionEdit['itemIndex'] = null
      if (boolVal) {
        this.isVariantSectionEdit['openVariantSection'] = {}
      }
      this.$emit('cancelRowData')
    },
    getWholesalePromoDetails () {
      const reqBody = [{
        'itemSku': this.item.itemPickupPointSummary.itemSku,
        'pickupPointCode': this.item.itemPickupPointSummary.pickupPointCode
      }]
      useCommonStore().mutateTextLoader(true)
      productListingStore().getWholesalePromoStatus({
        reqBody,
        successCB: this.getWholesalePromoDetailSuccess
      })
    },
    getWholesalePromoDetailSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      this.isWholesalePromoActive = false
      if (response && response.length) {
        this.isWholesalePromoActive = response[0].wholesalePromo
      }
    },
    saveRowData () {
      this.editRowIndex = null
      if (this.checkIsPriceValid() && !this.isMaxStockValueReached(this.rowData.itemPickupPointSummary) && !this.isPenaltySellerIncreasingStock) {
        this.editConfirmation({
          type: 'saveRowData',
          data: { ...this.rowData },
          successCB: this.closeEdit
        })
      }
    },
    checkIsPriceValid () {
      if (this.isPriceEditAllowed(this.rowData.itemPickupPointSummary)) {
        return this.priceValidator.salePrice.isValid && this.priceValidator.price.isValid
      }
      return true
    },
    closeEdit () {
      this.isVariantSectionEdit['openVariantSection'][this.itemIndex] = false
      this.isVariantSectionEdit['itemIndex'] = null
      commonAction.showDLSToaster(this, 'success', this.$t('product-listing.variant-update-success', {productName: this.item.productName}))
    },
    cancelRowData () {
      this.editRowIndex = null
      this.rowData = JSON.parse(JSON.stringify(this.item))
      this.isVariantSectionEdit['openVariantSection'][this.itemIndex] = false
      this.isVariantSectionEdit['itemIndex'] = null
      this.$emit('cancelRowData')
    },
    selectedProducts (item) {
      this.callActions({
        type: 'checkBoxAction',
        data: { item, value: this.isCheckboxSelected }
      })
    },
    getDate (longValue) {
      let date = '-'
      if (longValue) {
        const newDate = new Date(longValue)
        const day = String(newDate.getDate()).padStart(2, '0')
        const month = String(newDate.getMonth() + 1).padStart(2, '0')
        const hour = String(newDate.getHours()).padStart(2, '0')
        const minute = String(newDate.getMinutes()).padStart(2, '0')
        date = `${day}/${month}/${newDate.getFullYear()} ${hour}:${minute}`
      }
      return date
    },
    setEstimatedPrice (data) {
      this.estimatedPrice = data[0]
    },
    calculateDeltaStock (newTotalStock, type) {
      const deltaStock = newTotalStock - this.item[type]
      this.rowData['deltaStock'] = deltaStock
    },
    resetSellingPrice () {
      if (!this.rowData.itemPickupPointSummary.prices[0].price) {
        this.rowData.itemPickupPointSummary.prices[0].price = 0
        // on removing the price
      }
      this.rowData.itemPickupPointSummary.prices[0].salePrice = this.rowData.itemPickupPointSummary.prices[0].price
      this.updateDiscountPercent()
    },
    resetB2bBasePrice () {
      if (!this.rowData.itemPickupPointSummary.b2bFields.basePrice) {
        this.rowData.itemPickupPointSummary.b2bFields.basePrice = 0
      }
    },
    updateSalePrice () {
      let discountedAmount = 0
      if (!isNaN(this.discountPercent)) {
        discountedAmount = Number((
          (this.rowData.itemPickupPointSummary.prices[0].price * this.discountPercent) /
          100
        ).toFixed(2))
      } else {
        this.discountPercent = 0
      }
      this.rowData.itemPickupPointSummary.prices[0].salePrice = Number((
        this.rowData.itemPickupPointSummary.prices[0].price - discountedAmount
      ).toFixed(2))

      if (this.discountPercent > 100) {
        this.rowData.itemPickupPointSummary.prices[0].salePrice = this.rowData.itemPickupPointSummary.prices[0].price
        this.discountPercent = 0
      }
    },
    updateDiscountPercent () {
      if (!this.rowData.itemPickupPointSummary.prices[0].salePrice) {
        this.rowData.itemPickupPointSummary.prices[0].salePrice = 0
        // on removing salePrice
      }
      if (Number(this.rowData.itemPickupPointSummary.prices[0].salePrice) > Number(this.rowData.itemPickupPointSummary.prices[0].price)) {
        this.rowData.itemPickupPointSummary.prices[0].salePrice = this.rowData.itemPickupPointSummary.prices[0].price
      }
      const deltaPrice = Number((
        this.rowData.itemPickupPointSummary.prices[0].price - this.rowData.itemPickupPointSummary.prices[0].salePrice
      ).toFixed(2))
      if (deltaPrice > 0) {
        this.discountPercent = Math.round(Number(
          ((Number(deltaPrice) / this.rowData.itemPickupPointSummary.prices[0].price) * 100).toFixed(2))
        )
      } else {
        this.discountPercent = 0
      }
    },
    validatePrice () {
      this.priceValidator = JSON.parse(JSON.stringify(productListingConstants.validator))
      if (this.item[this.getTheVariantCountOrL5CountKey()] === 1 && this.rowData.itemPickupPointSummary) {
        const itemValue = this.rowData.itemPickupPointSummary
        itemValue.prices[0].price = parseInt(itemValue.prices[0].price, 10)
        itemValue.prices[0].salePrice = parseInt(itemValue.prices[0].salePrice, 10)
        this.discountPercent = parseInt(this.discountPercent, 10)
        this.priceValidator.price.isValid = itemValue.prices[0].price >= this.getMinimumPrice
        if (this.isB2bSeller) {
          this.validateB2bPrice()
        }
        if (!this.priceValidator.price.isValid) {
          this.priceValidator.price.errorMessage = this.getMinPriceError()
        }
        this.priceValidator.salePrice.isValid = itemValue.prices[0].salePrice >= this.getMinimumPrice
        if (!this.priceValidator.salePrice.isValid) {
          this.priceValidator.salePrice.errorMessage = this.getMinPriceError()
        } else {
          if (this.item.itemPickupPointSummary && productDetailsService.checkCampaignOrFlashsaleProduct(this.item.itemPickupPointSummary)) {
            this.setBlibliPriceValidation()
          }
        }
      }
    },
    validateB2bPrice () {
      const itemValue = this.rowData.itemPickupPointSummary
      this.priceValidator.b2bBasePrice.isValid = itemValue.b2bFields.basePrice >= this.getMinimumPrice
      if (!this.priceValidator.b2bBasePrice.isValid) {
        this.priceValidator.b2bBasePrice.errorMessage = this.getMinPriceError()
      }
    },
    setBlibliPriceValidation () {
      const isPriceAllowedWithInRange = this.item.itemPickupPointSummary.priceUpdateCriteria.includes('IN_RANGE')
      const isZeroPercentDiscount = this.item.itemPickupPointSummary.priceUpdateCriteria.includes('ZERO_PERCENTAGE_DISCOUNT')
      const isPriceChangeAllowed = isPriceAllowedWithInRange || isZeroPercentDiscount
      if (this.item.itemPickupPointSummary && this.item.itemPickupPointSummary.itemCampaignMapped && this.isPriceEditAllowed(this.item.itemPickupPointSummary) && isPriceChangeAllowed) {
        const itemValue = this.rowData.itemPickupPointSummary
        const salePrice = itemValue.prices[0].salePrice
        if (ProductListingUtils.checkPriceConditions(itemValue.minAllowedPrice, itemValue.maxAllowedPrice, salePrice, isPriceAllowedWithInRange,
          isZeroPercentDiscount, this.item.itemPickupPointSummary.prices[0].salePrice)) {
          const minPrice = this.getFormattedPrice(itemValue.minAllowedPrice)
          const maxPrice = this.getFormattedPrice(itemValue.maxAllowedPrice)
          this.priceValidator['salePrice'] = {
            isValid: false,
            errorMessage: `${this.$t('campaign_promo.blibli-price-error', {minPrice, maxPrice})}`
          }
        }
      }
    },
    getMinPriceError () {
      return `${this.$t('product-detail.price-error-msg')}${this.getFormattedPrice(this.getMinimumPrice)}`
    },
    reActivateProduct (itemData) {
      const isMultiPickupEnabled = commonAction.isPPAccessFeatureAndMultiPickupEnabled()
      this.openDialog = true
      this.dialogData = {
        type: 'alert',
        title: isMultiPickupEnabled ? this.$t('product-listing.activate-mpp') : `${this.$t('product-listing.activate')} ${
          itemData.data['productName']
        } ?`,
        text: isMultiPickupEnabled ? this.$t('product-listing.activate-text-mpp') : this.$t('product-listing.activate-text'),
        cancelButtonText: this.$t('product-listing.cancel'),
        confirmButtonText: this.$t('product-listing.activate'),
        confirmAction: this.productAction,
        data: itemData
      }
    },
    openEditConfirm (data, flag) {
      const productData = data.data
      if (this.discountPercent > 70 && !flag) {
        this.isOpenTableDialog = true
        this.dialogData = {
          type: 'alert',
          title: this.$t(
            'product-listing.dialog_property.bulk_single_save_text'
          ),
          text: this.$t('product-listing.dialog_property.price_update_text'),
          columns: [
            {
              name: 'productName',
              value: this.$t(
                'product-listing.table_heading_columns.PRODUCT_NAME'
              )
            },
            {
              name: 'price',
              value: this.$t(
                'product-listing.table_heading_columns.NORMAL_PRICE'
              )
            },
            {
              name: 'discountPercent',
              value: this.$t('product-listing.table_heading_columns.DISCOUNT')
            },
            {
              name: 'salePrice',
              value: this.$t(
                'product-listing.table_heading_columns.SELLING_PRICE'
              )
            }
          ],
          values: [
            {
              productName: productData.productName,
              price: productData.itemPickupPointSummary.prices[0].price,
              discountPercent: `${this.discountPercent} %`,
              salePrice: productData.itemPickupPointSummary.prices[0].salePrice
            }
          ],
          cancelBtnText: this.$t('product-listing.dialog_property.CANCEL'),
          confirmBtnText: this.$t('product-listing.dialog_property.SAVE'),
          tableClass: 'discounted-price',
          confirmAction: this.productAction,
          data
        }
      } else if (flag) {
        const response = {
          data,
          type: 'confirm'
        }
        this.productAction(response)
      } else {
        this.openDialog = true
        const salePriceCheck = data.data.itemPickupPointSummary.maxAllowedPrice < data.data.itemPickupPointSummary.prices[0].salePrice ||
          data.data.itemPickupPointSummary.minAllowedPrice > data.data.itemPickupPointSummary.prices[0].salePrice
        const showTicker = data.data.itemPickupPointSummary.itemCampaignMapped && data.data.itemPickupPointSummary.priceUpdateCriteria &&
          data.data.itemPickupPointSummary.priceUpdateCriteria.includes('ALLOWED') && salePriceCheck
        this.dialogData = {
          type: 'alert',
          title: `${this.$t('product-listing.dialog_property.save_changes_title')}`,
          text: `${this.$t('product-listing.dialog_property.save_changes_text', {productName: this.item.productName})}`,
          ticker: showTicker ? {
            type: 'info',
            text: this.$t('ra_product.revise_the_price_info_ticker')
          } : {},
          cancelButtonText: this.$t('product-listing.dialog_property.save_changes_back'),
          confirmButtonText: this.$t('product-listing.dialog_property.save_changes_btn'),
          confirmAction: this.productAction,
          data
        }
      }
    },
    onConfirmClose (response) {
      this.openDialog = false
      if (response.type !== 'cancel') {
        this.openEditConfirm(response.data)
      }
    },
    editConfirmation (data) {
      const productData = data.data
      if ((this.item.itemPickupPointSummary.prices[0].price !== productData.itemPickupPointSummary.prices[0].price ||
          this.item.itemPickupPointSummary.prices[0].salePrice !== productData.itemPickupPointSummary.prices[0].salePrice) && productData.promoBundling
      ) {
        this.openDialog = true
        this.dialogData = {
          title: `${this.$t(
            'product-listing.dialog_property.change_price_confirmation'
          )}`,
          text: `<b>${productData['productName']}</b> ${this.$t(
            'product-listing.dialog_property.change_price_confirm_text'
          )}`,
          cancelButtonText: this.$t('product-listing.dialog_property.CANCEL'),
          confirmButtonText: this.$t(
            'product-listing.dialog_property.CHANGE_PRICE'
          ),
          confirmAction: this.onConfirmClose,
          data
        }
      } else if (this.item.itemPickupPointSummary.prices[0].salePrice !==
        productData.itemPickupPointSummary.prices[0].salePrice && productData.itemPickupPointSummary.wholesalePriceActivated) {
        this.checkPriceThreshold(productData, 'updatedPriceChange')
      } else if (!this.item.itemPickupPointSummary.wholesalePriceActivated && productData.itemPickupPointSummary.wholesalePriceActivated) {
        this.checkPriceThreshold(productData, 'wholesaleFlagUpdated')
      } else {
        this.openEditConfirm(data)
      }
    },
    checkPriceThreshold (productData, type) {
      const data = [{
        categoryCode: this.item.categoryCode,
        itemSku: this.item.itemPickupPointSummary.itemSku,
        salePrice: productData.itemPickupPointSummary.prices[0].salePrice,
        pickUpPointCode: this.item.itemPickupPointSummary.pickupPointCode
      }]
      productListingStore().checkPriceThreshold({
        requestBody: data,
        type: 'saveRowData',
        successCB: type === 'wholesaleFlagUpdated' ? this.showWholesaleThresholdPopup : this.showUpdatePriceChangePopup
      })
    },
    showWholesaleThresholdPopup (response, type) {
      if (response.content && response.content.length) {
        this.showWholesaleUpdatePopup = true
        const isUpdateAllowed = response.content[0].updateAllowed
        let dialogText = ''
        const data = {
          popupType: !isUpdateAllowed ? 'differentThreshold'
            : 'sameThreshold',
          saveType: type
        }
        if (isUpdateAllowed) {
          dialogText = this.discountPercent >= 70 ? `${this.$t(
            'product-listing.dialog_property.wholesale_will_active_text_discount'
          )}` : `${this.$t(
            'product-listing.dialog_property.wholesale_will_active_text'
          )}`
        } else {
          dialogText = `${this.$t(
            'product-listing.dialog_property.cant_activate_wholesale_text'
          )}`
        }
        this.formDialogData(isUpdateAllowed, dialogText, data)
      }
    },
    formDialogData (isUpdateAllowed, dialogText, data) {
      this.dialogData = {
        data,
        type: !isUpdateAllowed ? 'danger' : 'alert',
        title: !isUpdateAllowed ? `${this.$t(
          'product-listing.dialog_property.cant_activate_wholesale'
        )}` : `${this.$t(
          'product-listing.dialog_property.wholesale_will_active'
        )}`,
        text: dialogText,
        cancelBtnText: this.$t('product-listing.dialog_property.CANCEL'),
        confirmBtnText: !isUpdateAllowed ? this.$t(
          'product-listing.dialog_property.check_detail_page')
          : this.$t('product-listing.dialog_property.CONTINUE'),
        confirmAction: this.performWholesalePopupAction
      }
    },
    performWholesalePopupAction (response) {
      this.showWholesaleUpdatePopup = false
      if (response.type !== 'cancel') {
        if (response.data.popupType === 'differentThreshold') {
          const url = `${window.location.origin}/external/product/detail/active/${this.item.productSku}`
          window.open(url, '_blank')
        } else if (response.data.popupType === 'sameThreshold') {
          this.rowData.wholesalePriceActivated = true
          const data = {
            type: 'saveRowData',
            data: {...this.rowData},
            successCB: this.closeEdit
          }
          this.openEditConfirm(data, true)
        } else {
          // no action
        }
      }
    },
    showUpdatePriceChangePopup (response, type) {
      if (response.content && response.content.length) {
        this.showWholesalePriceUpdatePopup = true
        const isUpdateAllowed = response.content[0].updateAllowed
        let dialogText = ''
        if (isUpdateAllowed) {
          dialogText = this.discountPercent >= 70 ? `${this.$t(
            'product-listing.dialog_property.wholesale_price_update_discount'
          )}` : `${this.$t(
            'product-listing.dialog_property.wholesale_price_update'
          )}`
        } else {
          dialogText = this.discountPercent >= 70 ? `${this.$t(
            'product-listing.dialog_property.different_threshold_text_discount'
          )}` : `${this.$t(
            'product-listing.dialog_property.different_threshold_text'
          )}`
        }
        const data = {
          popupType: !isUpdateAllowed ? 'differentThreshold'
            : 'wholesalePriceUpdate',
          saveType: type
        }
        this.dialogData = {
          type: 'alert',
          title: `${this.$t(
            'product-listing.dialog_property.save_changes'
          )}`,
          text: dialogText,
          cancelBtnText: this.$t('product-listing.dialog_property.CANCEL'),
          confirmBtnText: this.$t(
            'product-listing.dialog_property.SAVE'
          ),
          confirmAction: this.performAction,
          data
        }
      }
    },
    performAction (response) {
      this.showWholesalePriceUpdatePopup = false
      if (response.type !== 'cancel') {
        this.rowData.itemPickupPointSummary.wholesalePriceActivated = response.data.popupType !== 'differentThreshold'
        const data = {
          type: 'saveRowData',
          data: {...this.rowData},
          successCB: this.closeEdit
        }
        this.openEditConfirm(data, true)
      }
    },
    productAction (response) {
      this.openDialog = false
      this.isOpenTableDialog = false
      const data = response.data
      if (response.type !== 'cancel') {
        this.$emit('callActions', data)
      }
    },
    toggleMoreActionDropDown (boolValue) {
      if (boolValue) {
        this.showMoreDropDown = true
        document.body.click()
      } else {
        this.showMoreDropDown = false
      }
    },
    clickOnMoreActionValue (value) {
      this.$emit('callActions', value)
      this.toggleMoreActionDropDown(false)
      if (value.type === 'quickEdit') {
        if (this.isPPAccessFeatureAndMultiPickupEnabled() && !this.isAnyPickupointAccessible) {
          this.dialogData = {
            type: 'alert',
            width: 'small',
            title: this.$t('product-listing.quick-edit-disallowed-title'),
            text: this.$t('product-listing.quick-edit-disallowed-text'),
            confirmButtonText: this.$t('product-listing.quick-edit-disallowed-action'),
            confirmAction: this.toggleQuickEditDisallowedPopup
          }
          this.toggleQuickEditDisallowedPopup() 
        } else {
          this.checkIsVariantEditOpen()
        }
      }
      if (value.type === 'previewProduct') {
        const previewLink = value.data.productDetailPageLink
        window.open(previewLink, '_blank')
      }
    },
    getUpdatedProductStatus (data, channelId = 'DEFAULT') {
      if (this.item[this.getTheVariantCountOrL5CountKey()] === 1 && this.rowData.itemPickupPointSummary &&
          this.rowData.itemPickupPointSummary.viewConfigs && this.rowData.itemPickupPointSummary.viewConfigs.length) {
        const channelIndex = this.rowData.itemPickupPointSummary.viewConfigs.findIndex(config => config.channelId === channelId)
        if (this.getFeatureSwitchData.enableSchedulesAtL5 && ((this.rowData.itemPickupPointSummary.viewConfigs[channelIndex].buyable !== data.buyable || this.rowData.itemPickupPointSummary.viewConfigs[channelIndex].display !== data.display) &&
          (this.rowData.itemPickupPointSummary.viewConfigs[channelIndex].buyableSchedule?.startDateTime || this.rowData.itemPickupPointSummary.viewConfigs[channelIndex].discoverableSchedule?.startDateTime))) {
          this.openScheduleConfirmationDialog = true
          this.dialogData = {
            type: 'alert',
            width: 'small',
            title: this.$t('schedule.change_status'),
            text: this.$t('schedule.change_status_text'),
            cancelButtonText: this.$t('add-new-product.cancel-btn'),
            confirmButtonText: this.$t('schedule.change_status'),
            data: {data, channelIndex},
            confirmAction: this.updateStatusDetails
          }
        } else {
          this.rowData.itemPickupPointSummary.viewConfigs[channelIndex].buyable = data.buyable
          this.rowData.itemPickupPointSummary.viewConfigs[channelIndex].display = data.display
        }
      }
    },
    syncStatusToggles (data) {
      if (!this.rowData.itemPickupPointSummary.viewConfigs.find(item => item.channelId === 'CNC')) {
        this.rowData.itemPickupPointSummary.viewConfigs.push({ channelId: 'CNC'})
      }
      Object.keys(data).forEach((channel) => {
         this.getUpdatedProductStatus(data[channel], channel)
      })
    },
    setDropdownStatusName (statusName) {
      this.dropDownStatusName = statusName
    },
    isAnyChannelBuyableOrTeaser (obj) {
      return commonAction.isAnyChannelBuyableOrTeaser(this.getConfigData(obj))
    },
    getConfigData (obj) {
      return { DEFAULT: this.getChannelInfo(obj, 'DEFAULT'), CNC: this.getChannelInfo(obj, 'CNC') || { display: false, buyable: false} }
    },
    updateStatusDetails (details) {
      this.openScheduleConfirmationDialog = false
      if (details.type === 'confirm') {
        this.rowData.itemPickupPointSummary.viewConfigs[details.data.channelIndex].buyable = details.data.data.buyable
        this.rowData.itemPickupPointSummary.viewConfigs[details.data.channelIndex].display = details.data.data.display
        this.rowData.itemPickupPointSummary.viewConfigs[details.data.channelIndex].buyableSchedule = {
          startDateTime: '',
          endDateTime: ''
        }
        this.rowData.itemPickupPointSummary.viewConfigs[details.data.channelIndex].discoverableSchedule = {
          startDateTime: '',
          endDateTime: ''
        }
        this.rowData.itemPickupPointSummary['scheduleRemoval'] = true
      }
      this.loadProductStatus++
    },
    convertCurrency (number) {
      const languageKey = this.getLanguageKey
      return new Intl.NumberFormat(languageKey === 'en' ? 'EN' : 'IN').format(
        number
      )
    },
    toggleActionDropdown (toggleVal) {
      if (this.actions.length > 3) {
        if (!this.isDropdownOpen) {
          document.getElementById('product-listing').click()
        }
        this.isDropdownOpen = toggleVal ? !this.isDropdownOpen : false
      }
    },
    closeTableDialogPopup () {
      this.isOpenTableDialog = false
    },
    getClassBasedOnProductScore (productScore) {
      const scoreClassAndStatus = {
        className: '',
        status: ''
      }
      switch (true) {
        case (productScore >= 0 && productScore <= 30) : {
          scoreClassAndStatus.className = 'red'
          scoreClassAndStatus.status = 'enough'
          break
        }
        case (productScore > 30 && productScore <= 60) : {
          scoreClassAndStatus.className = 'orange'
          scoreClassAndStatus.status = 'good'
          break
        }
        case (productScore > 60 && productScore <= 80) : {
          scoreClassAndStatus.className = 'green'
          scoreClassAndStatus.status = 'very_good'
          break
        }
        case (productScore > 80 && productScore <= 100) : {
          scoreClassAndStatus.className = 'blue'
          scoreClassAndStatus.status = 'excellent'
          break
        }
        default:
          break
      }
      return scoreClassAndStatus
    },
    updateFlags (flagName) {
      this.rowData.itemPickupPointSummary[flagName] = !this.rowData.itemPickupPointSummary[flagName]
      this.rowData.itemPickupPointSummary = JSON.parse(JSON.stringify(this.rowData.itemPickupPointSummary))
    },
    checkAllowedKeys (event) {
      return event.charCode >= 48 && event.charCode <= 57
    },
    closeDialogBox () {
      this.openDialog = false
      this.isVariantSectionEdit['itemIndex'] = null
    },
    toggleOtherStatusPopUp (boolVal) {
      if (boolVal && !this.showOtherStatusPopup) {
        document.body.click()
      }
      this.showOtherStatusPopup = boolVal ? !this.showOtherStatusPopup : false
    },
    formOtherTagPopupLabels () {
      if (this.promoLabels && this.promoLabels.length > 2) {
        const promoKeys = commonConstants.promoKeys
        let labelCount = 0
        for (let i = 0; i < promoKeys.length; i++) {
          if (this.promoLabels.includes(promoKeys[i].key) && labelCount++ > 1) {
            if (promoKeys[i].key === 'INSTORE') {
              this.otherTagsPopupLabels.push({value: 'product-detail.instore'})
              this.isInStorePresentInOtherPromos = true
            } else {
              this.otherTagsPopupLabels.push({value: 'product-detail.preorder'})
              this.isPreOrderPresentInOtherPromos = true
            }
          }
        }
      }
      this.setPromoType()
    },
    getRedirectionLink (boolVal) {
      if (this.isShowOption('goToBlibli') && !boolVal) {
        return this.item.productDetailPageLink
      }
      const listingName = window.location.href.split('/')
      if (this.rowData && this.rowData.bundleProduct) {
        return `/external/product/detail/${listingName[listingName.length - 1]}/${this.item.productSku}?bundleProduct=true`
      }
      return `/external/product/detail/${listingName[listingName.length - 1]}/${this.item.productSku}`
    },
    setPromoType () {
      if (this.item[this.getTheVariantCountOrL5CountKey()] === 1 && this.item.itemPickupPointSummary) {
        const ongoingPromo = ProductListingUtils.getIsOngoingPromo(this.item.itemPickupPointSummary)
        const registeredPromo = ProductListingUtils.getIsRegisteredPromo(this.item.itemPickupPointSummary)
        if (ongoingPromo || registeredPromo) {
          if (ongoingPromo && registeredPromo) {
            this.promoLabelType = 'both'
          } else {
            this.promoLabelType = ongoingPromo ? 'ongoing' : 'registered'
          }
        }
      }
    },
    togglePromoDetailPopUp () {
      this.isPromoPopupOpen = !this.isPromoPopupOpen
    },
    getFormattedPrice (price) {
      return commonAction.getConvertedPrice(price)
    },
    getNeedCorrectionReason (reason) {
      if (reason && reason.includes('-')) {
        const reasons = reason.split('-')
        const reasonArr = reasons[0].split(',')
        for (let i = 0; i < reasonArr.length; i++) {
          reasonArr[i] = this.$te(`need_correction.${reasonArr[i]}`) ? this.$t(`need_correction.${reasonArr[i]}`) : reasonArr[i]
        }
        reasons[0] = reasonArr.join()
        return reasons.join('-')
      }
      return reason
    },
    showPriceCalculationMsg (item) {
      return item.itemPickupPointSummary && ProductListingUtils.showPriceCalculationMsg(item.itemPickupPointSummary)
    },
    showStockCopy () {
      const isArchivedList = window.location.href.split('/').includes('archived')
      return isArchivedList ? this.$t('product-listing.not-found') : this.$t('product-listing.view-stock')
    },
    getProductStatus () {
      const viewConfigs = this.item.itemPickupPointSummary.viewConfigs
      const statusMap = {}
      for (let i = 0; i < viewConfigs.length; i++) {
        if (viewConfigs[i].buyable && viewConfigs[i].display) {
          statusMap[viewConfigs[i].channelId] = 'product-detail.online'
        } else if (!viewConfigs[i].buyable && !viewConfigs[i].display) {
          statusMap[viewConfigs[i].channelId] = 'product-detail.offline'
        } else if (!viewConfigs[i].buyable && viewConfigs[i].display) {
          statusMap[viewConfigs[i].channelId] = 'product-detail.teaser'
        } else {
          statusMap[viewConfigs[i].channelId] = 'product-detail.b2b'
        }
      }
      this.status = statusMap['DEFAULT']
      this.b2bStatus = statusMap['B2B']
    },
    checkMultiPickupEnabled () {
      return commonAction.checkMultiPickupEnabled()
    },
    isPickupPointThresholdReached () {
      return commonAction.isPickupPointThresholdReached()
    },
    isPPAccessFeatureAndMultiPickupEnabled () {
      return commonAction.isPPAccessFeatureAndMultiPickupEnabled()
    },
    getSellingPriceAtL3 () {
      const salePriceForMoreVariants = this.item.minSellingPrice === this.item.maxSellingPrice ? this.convertCurrency(this.item.maxSellingPrice)
        : `${this.convertCurrency(this.item.minSellingPrice)} - ${this.convertCurrency(this.item.maxSellingPrice)}`
      return this.item[this.getTheVariantCountOrL5CountKey()] > 1 ? salePriceForMoreVariants
        : this.item.itemPickupPointSummary && this.convertCurrency(this.item.itemPickupPointSummary.prices[0].salePrice)
    },
    showReservedStock () {
      if (this.item[this.getTheVariantCountOrL5CountKey()] === 1 && this.item.itemPickupPointSummary) {
        return this.isWarehouseMerchant && this.item.itemPickupPointSummary.webSyncStock ? this.item.itemPickupPointSummary.reservedStockLevel1 !== null &&
          this.item.itemPickupPointSummary.reservedStockLevel1 > 0
          : this.item.itemPickupPointSummary.reservedStockLevel2 !== null && this.item.itemPickupPointSummary.reservedStockLevel2 > 0
      }
      return false
    },
    isPriceEditNotAllowed (item) {
      return ProductListingUtils.isPriceEditNotAllowed(item)
    },
    isPriceEditAllowed (item) {
      return ProductListingUtils.isPriceEditAllowed(item)
    },
    toggleWarningIcon () {
      this.warehouseWarningDialog = !this.warehouseWarningDialog
      this.warehouseStockDialogData = {
        type: 'alert',
        title: `${this.$t('product-listing.dialog_property.warehouse_stock_title')}`,
        text: `${this.$t('product-listing.dialog_property.warehouse_stock_text')}`,
        cancelButtonText: this.$t('product-listing.cancel'),
        confirmButtonText: this.$t('ra_product.consignment_form'),
        confirmAction: this.toggleWarehouseStockPopup
      }
    },
    toggleWarehouseStockPopup (response) {
      this.warehouseWarningDialog = false
      if (response.type !== 'cancel') {
        window.open('https://seller.blibli.com/fbb/create-consignment/form', '_blank', 'noopener')
      }
    },
    checkB2bInfo () {
      if (this.item.itemPickupPointSummary && this.item.itemPickupPointSummary.viewConfigs &&
        this.item.itemPickupPointSummary.viewConfigs.length) {
        return this.item.itemPickupPointSummary.viewConfigs.some(config => config.channelId === 'B2B')
      }
    },
    getChannelInfo (dataObj, channelId = 'DEFAULT') {
      const channelIndex = this[dataObj].itemPickupPointSummary.viewConfigs.findIndex(config => config.channelId === channelId)
      if (channelIndex !== -1) {
        return this[dataObj].itemPickupPointSummary.viewConfigs[channelIndex]
      }
    },
    showConsignmentPopup () {
      this.toggleConsignmentPopup = !this.toggleConsignmentPopup
    },
    getScheduleInfo (viewConfigs) {
      const defaultConfig = viewConfigs.find(item => item.channelId === 'DEFAULT')
      if (defaultConfig.buyableSchedule?.startDateTime || defaultConfig.discoverableSchedule?.startDateTime) {
        return commonAction.formScheduleInfo(defaultConfig.buyableSchedule, defaultConfig.discoverableSchedule)
      }
    },
    toggleQuickEditDisallowedPopup () {
      this.showQuickEditDisallowedPopup = !this.showQuickEditDisallowedPopup
    },
    getEvidenceSlaEndDate (reqDate) {
      let slaEndDateEpoch = new Date(reqDate).getTime()
      let threshold = parseInt(useCommonStore().getInternalFeatureSwitchData?.evidenceSubmissionSLA, 10) || 0
      while (threshold !== 0) {
        slaEndDateEpoch += 24 * 60 * 60 * 1000
        const currentDay =  new Date(slaEndDateEpoch).getDay()
        if (currentDay === 0 ||  currentDay === 6) {
          threshold ++
        }
        threshold --
      }
      return new Date(slaEndDateEpoch)
    },
    getSLAEndDate (reqDate) {
      const slaEndDate = this.getEvidenceSlaEndDate(reqDate)
      return commonAction.getOnlyDateInSlashFormat(slaEndDate)
    },
    closeOnboardingTooltip () {
      this.isActiveAppealTooltip = false
      document.body.style.overflow = 'auto'
    },
    checkToShowAppealTooltip () {
      const showAppealTooltipCheck = commonService.checkUserIdInCookieExists('appealOnboardingVisitedUser', useCommonStore().getUserDetails.userId)
      if (!showAppealTooltipCheck.isUserExist) {
        this.isActiveAppealTooltip = true
        commonService.setValuesInCookie('appealOnboardingVisitedUser', (10 * 365 * 24 * 60 * 60), showAppealTooltipCheck.userArr, useCommonStore().getUserDetails.userId)
        document.body.style.overflow = 'hidden'
      }
    },
    updateNormalPrice () {
      this.resetSellingPrice()
      this.validatePrice()
    },
    updateSalePriceData () {
      this.updateDiscountPercent()
      this.validatePrice()
    },
    updateDiscount () {
      this.updateSalePrice()
      this.validatePrice()
    }
  },
  created () {
    if (this.item[this.getTheVariantCountOrL5CountKey()] === 1) {
      this.discountPercent = this.getDiscountPercent
      if (this.item.itemPickupPointSummary && this.item.itemPickupPointSummary.viewConfigs &&
          this.item.itemPickupPointSummary.viewConfigs.length) {
        this.getProductStatus()
      }
    }
    if (this.getFeatureSwitchData.appealProductEnable && (this.$route.name === 'WaitingForApproval' || this.$route.name === 'NeedCorrection')) {
      this.checkToShowAppealTooltip()
    }
  },
  components: {
    DialogBox,
    TableDialog,
    ProductStatus,
    VariantSectionTable,
    ScoreProgressBar,
    OtherTagsPopup,
    ReservedStockPopUp,
    PromoPopup,
    DlsDialogBox,
    ConsignmentFormPopup,
    MultiStatusToggle,
    ProductStatusLabel,
    BliSwitch,
    BliCheckbox,
    BliField,
    BliTextField,
    BliTooltip,
    BliBadge,
    BliBanner,
    BliButton,
    BliIconSiAlert,
    BliIconSiChevronUp,
    BliIconSiChevronDown,
    BliIconSiMore,
    BliIconSiOpenNew,
    BliIconSiCircleInfo,
    BliIconSiSetting,
    ProductLimitTooltip,
    BliIconSiCalendar,
    BliIconSiTime,
    BliOnboardingTooltip
  },
  directives: {
    ClickOutside,
    sanitize,
    accessibility,
    KeyupHandler,
    'digits-only': digitsonly
  }
}
