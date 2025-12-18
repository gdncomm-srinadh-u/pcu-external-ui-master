import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'

import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliCheckbox from '@blibli/blue.checkbox/dist/checkbox/blue/Checkbox'
import BliField from '@blibli/blue.field/dist/field/blue/Field'
import BliSwitch from '@blibli/blue.switch/dist/switch/blue/Switch'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import BliIconSiAlert from '@blibli/blue-dls-library-icon/dist/Alert'
import BliIconSiCircleInfo from '@blibli/blue-dls-library-icon/dist/CircleInfo'
import BliIconSiDiscount from '@blibli/blue-dls-library-icon/dist/Discount'
import BliIconSiSetting from '@blibli/blue-dls-library-icon/dist/Setting'
import BliIconSiLink from '@blibli/blue-dls-library-icon/dist/Link'

import accessibility from '@vue3/directives/accessibility'
import KeyupHandler from '@vue3/directives/keyup-handler'
import digitsonly from '@vue3/directives/digits-only'
import commonAction from '@vue3/utils/common-actions'
import ProductStatus from '@vue3/components/common/ProductStatus'
import MultiStatusToggle from '@vue3/components/common/MultiStatusToggle'
import productListingUtils from '@vue3/utils/product-listing-utils'
import productListingRequestObj from '@vue3/app-constants/product-listing-request-obj'
import DialogBox from '@vue3/components/common/DialogBox'
import TableDialog from '@vue3/components/common/TableDialog'
import wholesalePriceChangePopUp from '@vue3/components/product-listing/components/wholesalePriceThresholdPopUp'
import productListingConstants from '@vue3/app-constants/product-listing-constants'
import commonConstants from '@vue3/app-constants/common-constants.js'
import ProductStatusLabel from '@vue3/components/common/ProductStatusLabel'

import PromoPopup from '@vue3/components/RA-Product/PromoPopup'
import DlsDialogBox from '@vue3/components/common/DLSDialogBox'
import productDetailsService from '@vue3/utils/RA-Utils/product-details-service'
import ConsignmentFormPopup from '@vue3/components/product-listing/components/ConsignmentFormPopup'

export default {
  props: [ 'variantData', 'isEdit', 'company', 'getIsSyncStockAndProductPermission',
    'itemIndex', 'l3Instore', 'item', 'variantClass', 'isAmphiUser'],
  data () {
    return {
      variantRowData: [],
      discountPercent: 0,
      isPromoPopupOpen: false,
      selectedPromoVariantData: {},
      openDialog: false,
      dialogData: {},
      tableData: {},
      isOpenTableDialog: false,
      openWholesaleDialog: false,
      discountWarnStatus: false,
      focusInput: '',
      wholesalePromoStatus: {},
      priceSimulationArticle: commonConstants.priceSimulationArticle,
      priceLockUrl: commonConstants.priceLockTutorialUrl,
      campaignWarningTickerUrl: commonConstants.campaignWarningTickerUrl,
      toggleConsignmentPopup: false,
      itemSku: '',
      openScheduleConfirmationDialog: false,
      loadProductStatus: 0,
      dropDownStatusNameMap: {},
    }
  },
  watch: {
    l3Instore: {
      handler () {
        this.updateInstoreForVariants()
      },
      deep: true,
      immediate: true
    }
  },
  created () {
    this.variantRowData = JSON.parse(JSON.stringify(this.variantData))
    for (let i = 0; i < this.variantRowData.length; i++) {
      this.updateDiscountPercent(i)
      this.validatePrice(i)
      this.setPromoLabels(i)
    }
    this.getWholesalePromoStatus()
  },
  computed: {
    ...mapState(useCommonStore, ['getBusinessPartner', 'getLanguageKey', 'getMinimumPrice', 'getFeatureSwitchData',
      'isMode', 'isMultiMode']),
    ...mapState(productListingStore, ['getActiveProductList']),

    isWarehouseMerchant () {
      return (this.getBusinessPartner.company && this.getBusinessPartner.company.inventoryFulfillment === 'BL')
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
    isRanchMarketEnabled () {
      return commonAction.isRanchMarketEnabled()
    }
  },
  methods: {
    isPenaltySellerIncreasingStock (index) {
      return commonAction.isPenaltySellerIncreasingStock(this.variantRowData[index], this.variantData[index])
    },
    resetStockValue (index) {
      commonAction.resetStock(this.variantRowData[index], this.variantData[index])
    },
    checkAccessiblityBasedOnPageName (accessCode) {
      return !commonAction.checkAccessiblityBasedOnPageName('edit', accessCode)
    },
    isStockDisabled (rowData) {
      return rowData.webSyncStock
    },
    isMaxStockValueReached (variant) {
      let stockValue = variant.availableStockLevel2
      if (variant.webSyncStock) {
        stockValue = variant.availableStockLevel1
      }
      return stockValue > this.getFeatureSwitchData.maxStockLimit
    },
    isStockValid () {
      return !this.variantRowData.some((variant, index) => this.isMaxStockValueReached(variant) || this.isPenaltySellerIncreasingStock(index))
    },
    getMainImage (variant) {
      const mainImage = variant.images.find(img => img.mainImages)
      if (mainImage?.locationPath) {
        return commonAction.getImgPath(mainImage.locationPath, mainImage.activeLocation)
      }
    },
    convertCurrency (number) {
      const languageKey = this.getLanguageKey
      return new Intl.NumberFormat(languageKey === 'en' ? 'EN' : 'IN').format(
        number
      )
    },
    getWholesalePromoStatus () {
      const wholesalePromoArr = []
      for (let i = 0; i < this.variantRowData.length; i++) {
        if (this.variantRowData[i].wholesalePriceActivated !== null) {
          wholesalePromoArr.push({'itemSku': this.variantRowData[i].itemSku, 'pickupPointCode': this.variantRowData[i].pickupPointCode})
        }
      }
      if (wholesalePromoArr.length) {
        useCommonStore().mutateTextLoader(true)
        productListingStore().getWholesalePromoStatus({
          reqBody: wholesalePromoArr,
          successCB: this.getWholesalePromoStatusSuccess
        })
      }
    },
    getWholesalePromoStatusSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      for (let i = 0; i < response.length; i++) {
        const ppCode = this.checkMultiPickupEnabled() ? `_${response[i].pickUpPointCode}` : ''
        this.wholesalePromoStatus[`${response[i].itemSku}${ppCode}`] = response[i].wholesalePromo
      }
      this.wholesalePromoStatus = JSON.parse(JSON.stringify(this.wholesalePromoStatus))
    },
    validatePrice (index) {
      this.variantRowData[index]['validator'] = JSON.parse(JSON.stringify(productListingConstants.validator))
      const itemValue = this.variantRowData[index]
      itemValue.prices[0].price = parseInt(itemValue.prices[0].price, 10)
      itemValue.prices[0].salePrice = parseInt(itemValue.prices[0].salePrice, 10)
      itemValue.prices[0].discountPercentage = parseInt(itemValue.prices[0].discountPercentage, 10)
      if (this.isB2bSeller) {
        this.validateB2bBasePrice(index)
      }
      itemValue.validator.price.isValid = itemValue.prices[0].price >= this.getMinimumPrice
      if (!itemValue.validator.price.isValid) {
        itemValue.validator.price.errorMessage = this.getMinPriceError()
      }
      itemValue.validator.salePrice.isValid = itemValue.prices[0].salePrice >= this.getMinimumPrice
      if (!itemValue.validator.salePrice.isValid) {
        itemValue.validator.salePrice.errorMessage = this.getMinPriceError()
      } else {
        if (productDetailsService.checkCampaignOrFlashsaleProduct(this.variantRowData[index])) {
          this.setBlibliPriceValidation(index)
        }
      }
      this.variantRowData = JSON.parse(JSON.stringify(this.variantRowData))
    },
    validateB2bBasePrice (index) {
      this.variantRowData[index]['validator'] = JSON.parse(JSON.stringify(productListingConstants.validator))
      const itemValue = this.variantRowData[index]
      itemValue.validator.b2bBasePrice.isValid = itemValue.b2bFields?.basePrice >= this.getMinimumPrice
      if (!itemValue.validator.b2bBasePrice.isValid) {
        itemValue.validator.b2bBasePrice.errorMessage = this.getMinPriceError()
      }
    },
    setBlibliPriceValidation (index) {
      const isPriceAllowedWithInRange = this.variantRowData[index].priceUpdateCriteria.includes('IN_RANGE')
      const isZeroPercentDiscount = this.variantRowData[index].priceUpdateCriteria.includes('ZERO_PERCENTAGE_DISCOUNT')
      const isPriceChangeAllowed = isPriceAllowedWithInRange || isZeroPercentDiscount
      if (this.variantRowData[index].itemCampaignMapped && this.isPriceEditAllowed(this.variantRowData[index]) && isPriceChangeAllowed) {
        const itemValue = this.variantRowData[index]
        const salePrice = itemValue.prices[0].salePrice
        if (productListingUtils.checkPriceConditions(itemValue.campaignMinPrice, itemValue.campaignMaxPrice, salePrice, isPriceAllowedWithInRange,
          isZeroPercentDiscount, this.variantData[index].prices[0].salePrice)) {
          const minPrice = this.getFormattedPrice(itemValue.campaignMinPrice)
          const maxPrice = this.getFormattedPrice(itemValue.campaignMaxPrice)
          itemValue.validator.salePrice = {
            isValid: false,
            errorMessage: `${this.$t('campaign_promo.blibli-price-error', {minPrice, maxPrice})}`
          }
        }
      }
    },
    getMinPriceError () {
      return `${this.$t('product-detail.price-error-msg')}${this.getFormattedPrice(this.getMinimumPrice)}`
    },
    resetSellingPrice (index) {
      if (this.variantRowData[index].prices[0].price === '') {
        this.variantRowData[index].prices[0].price = 0
      }
      this.variantRowData[index].prices[0].salePrice = this.variantRowData[index].prices[0].price
      this.updateDiscountPercent(index)
    },
    resetB2bBasePrice (index) {
      if (!this.variantRowData[index].b2bFields.basePrice) {
        this.variantRowData[index].b2bFields.basePrice = 0
      }
    },
    updateDiscountPercent (index) {
      if (!this.variantRowData[index].prices[0].salePrice) {
        this.variantRowData[index].prices[0].salePrice = 0
        // on removing salePrice
      }
      if (Number(this.variantRowData[index].prices[0].salePrice) > Number(this.variantRowData[index].prices[0].price)) {
        this.variantRowData[index].prices[0].salePrice = this.variantRowData[index].prices[0].price
      }
      const deltaPrice = Number((this.variantRowData[index].prices[0].price - this.variantRowData[index].prices[0].salePrice).toFixed(2))
      if (deltaPrice > 0) {
        this.variantRowData[index].prices[0].discountPercentage = Math.round(Number(
          ((deltaPrice / this.variantRowData[index].prices[0].price) * 100).toFixed(2)))
      } else {
        this.variantRowData[index].prices[0].discountPercentage = 0
      }
    },
    getSkuStatus (index, objName, channelId = 'DEFAULT') {
      if (this[objName][index] && this[objName][index].viewConfigs &&
        this[objName][index].viewConfigs.length) {
        const channelIndex = this[objName][index].viewConfigs.findIndex(config => config.channelId === channelId)
        if (channelIndex !== -1) {
          if (this[objName][index].viewConfigs[channelIndex].buyable && this[objName][index].viewConfigs[channelIndex].display) {
            return 'product-detail.online'
          } else if (!this[objName][index].viewConfigs[channelIndex].buyable && !this[objName][index].viewConfigs[channelIndex].display) {
            return 'product-detail.offline'
          } else if (!this[objName][index].viewConfigs[channelIndex].buyable && this[objName][index].viewConfigs[channelIndex].display) {
            return 'product-detail.teaser'
          } else {
            return 'product-detail.b2b'
          }
        }
      }
    },
    getStatusImage (index, objName, channelId = 'DEFAULT') {
      if (this[objName][index] && this[objName][index].viewConfigs &&
        this[objName][index].viewConfigs.length) {
        const channelIndex = this[objName][index].viewConfigs.findIndex(config => config.channelId === channelId)
        if (channelIndex !== -1) {
          if (this[objName][index].viewConfigs[channelIndex].buyable && this[objName][index].viewConfigs[channelIndex].display) {
            return 'success'
          } else if (!this[objName][index].viewConfigs[channelIndex].buyable && !this[objName][index].viewConfigs[channelIndex].display) {
            return 'offline'
          } else {
            // do nothing
          }
        }
      }
    },
    getChannelInfo (objName, index, channelId = 'DEFAULT') {
      // objName can be variantRowData or variantData
      const channelIndex = this[objName][index].viewConfigs.findIndex(config => config.channelId === channelId)
      if (channelIndex !== -1) {
        return this[objName][index].viewConfigs[channelIndex]
      }
    },
    updateSalePrice (index) {
      let discountedAmount = 0
      if (!isNaN(this.variantRowData[index].prices[0].discountPercentage)) {
        discountedAmount =
          Number(((this.variantRowData[index].prices[0].price * this.variantRowData[index].prices[0].discountPercentage) /
          100).toFixed(2))
      } else {
        this.variantRowData[index].prices[0].discountPercentage = 0
      }
      this.variantRowData[index].prices[0].salePrice = Number((
        this.variantRowData[index].prices[0].price - discountedAmount
      ).toFixed(2))

      if (this.variantRowData[index].prices[0].discountPercentage > 100) {
        this.variantRowData[index].prices[0].salePrice = this.variantRowData[index].prices[0].price
        this.variantRowData[index].prices[0].discountPercentage = 0
      }
      this.variantRowData[index].prices[0].discountPercentage = this.variantRowData[index].prices[0].discountPercentage || 0
    },
    checkIsPriceValid () {
      let isPriceValid = true
      for (let i = 0; i < this.variantRowData.length; i++) {
        if (this.isPriceEditAllowed(this.variantRowData[i]) && this.variantRowData[i]['validator'] &&
          (!this.variantRowData[i]['validator'].salePrice.isValid || !this.variantRowData[i]['validator'].price.isValid)) {
          isPriceValid = false
          break
        }
      }
      return isPriceValid
    },
    openWholesalePriceChangesPopUp (priceData) {
      this.openWholesaleDialog = true
      let title = ''
      let text = ''
      if (priceData.table1.tableData && priceData.table1.tableData.length && priceData.table2.tableData && priceData.table2.tableData.length) {
        title = this.$t('wholesale-section.bulk-update-both-threshold-title')
        text = this.discountWarnStatus ? this.$t('wholesale-section.bulk-update-both-threshold-discount-msg') : this.$t('wholesale-section.bulk-update-both-threshold-msg')
      } else if (priceData.table1.tableData && priceData.table1.tableData.length) {
        title = this.$t('wholesale-section.bulk-update-same-threshold-title')
        text = this.discountWarnStatus ? this.$t('wholesale-section.bulk-update-same-threshold-discount-msg') : this.$t('wholesale-section.bulk-update-same-threshold-msg')
      } else if (priceData.table2.tableData && priceData.table2.tableData.length) {
        title = this.$t('wholesale-section.bulk-update-different-threshold-title')
        text = this.discountWarnStatus ? this.$t('wholesale-section.bulk-update-different-threshold-discount-msg')
          : this.$t('wholesale-section.bulk-update-different-threshold-msg')
      } else {
        // no action
      }
      this.dialogData = {
        title,
        text,
        type: 'alert',
        columns: [
          {
            name: 'productName',
            value: this.$t(
              'add-new-product.product-name'
            )
          },
          {
            name: 'price',
            value: this.$t(
              'wholesale-section.normal-price'
            )
          },
          {
            name: 'discountPercent',
            value: this.$t('wholesale-section.discount-percent')
          },
          {
            name: 'salePrice',
            value: this.$t(
              'wholesale-section.selling-price'
            )
          }
        ],
        values: priceData,
        confirmBtnText: this.$t('product-listing.dialog_property.revise'),
        tableClass: 'discounted-price',
        data: {
          type: 'updateTableData',
          data: this.variantRowData,
          successCB: this.closeEditTable
        },
        confirmAction: this.saveUpdatedSkuDetails
      }
    },
    getThresholdTableProductData (itemData) {
      const deltaPrice = itemData.prices[0].price - itemData.prices[0].salePrice
      let product = {
        productName: '',
        price: 0,
        discountPercent: 0,
        salePrice: 0
      }
      if (deltaPrice === 0) {
        product.productName = itemData.itemName
        product.price = itemData.prices[0].price
        product.salePrice = itemData.prices[0].salePrice
        product.discountPercent = Number(0)
      } else {
        product = this.calculateDiscount(itemData)
        if (product.discountPercent >= 70) {
          this.discountWarnStatus = true
        }
      }
      return product
    },
    checkPriceThresholdSuccess (response) {
      const validatedWholeSaleItems = response.content
      const inThresholdTableData = []
      const notInThresholdTableData = []
      let product = {}
      for (let i = 0; i < validatedWholeSaleItems.length; i++) {
        const item = this.variantRowData.find(variant => variant.itemSku === validatedWholeSaleItems[i].itemSku)
        if (item && Object.keys(item).length) {
          product = this.getThresholdTableProductData(item)
          if (validatedWholeSaleItems[i].updateAllowed) {
            inThresholdTableData.push(product)
          } else {
            notInThresholdTableData.push(product)
          }
        }
      }
      const priceData = {
        table1: {
          title: this.$t('wholesale-section.in-threshold-subtitle'),
          tableData: inThresholdTableData.length ? inThresholdTableData : null
        },
        table2: {
          title: this.$t('wholesale-section.not-in-threshold-subtitle'),
          tableData: notInThresholdTableData.length ? notInThresholdTableData : null
        }
      }
      this.openWholesalePriceChangesPopUp(priceData)
    },
    checkPriceThreshold (wholesaleAllowedPrices) {
      for (let i = 0; i < wholesaleAllowedPrices.length; i++) {
        delete wholesaleAllowedPrices[i]['wholesalePriceActivated']
      }
      productListingStore().checkPriceThreshold({
        requestBody: wholesaleAllowedPrices,
        type: 'saveRowData',
        successCB: this.checkPriceThresholdSuccess
      })
    },
    calculateDiscount (data) {
      const deltaPrice = data.prices[0].price - data.prices[0].salePrice
      const product = {
        productName: '',
        price: 0,
        discountPercent: 0,
        salePrice: 0
      }
      if (deltaPrice > 0) {
        product.productName = data.itemName
        product.price = data.prices[0].price
        product.salePrice = data.prices[0].salePrice
        product.discountPercent = Math.round(Number(
          ((deltaPrice / data.prices[0].price) * 100).toFixed(2))
        )
      }
      return product
    },
    getDiscountedProduct (variantData) {
      const discountedProduct = []
      for (let i = 0; i < variantData.data.length; i++) {
        const product = this.calculateDiscount(variantData.data[i])
        if (product.discountPercent >= 70) {
          discountedProduct.push(product)
        }
      }
      return discountedProduct
    },
    updateConfirm (data) {
      const discountedProduct = this.getDiscountedProduct(data)
      if (discountedProduct.length) {
        this.isOpenTableDialog = true
        let title = ''
        title =
          discountedProduct.length === 1
            ? this.$t('product-listing.dialog_property.bulk_single_save_text')
            : this.$t('product-listing.dialog_property.bulk_save_text', {
              numberOfProducts: discountedProduct.length
            })
        this.dialogData = {
          type: 'alert',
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
          values: discountedProduct,
          cancelBtnText: this.$t('product-listing.dialog_property.CANCEL'),
          confirmBtnText: this.$t('product-listing.dialog_property.SAVE'),
          tableClass: 'discounted-price',
          confirmAction: this.saveUpdatedSkuDetails,
          title,
          data
        }
      } else {
        this.openConfirmationDialog(data.data)
      }
    },
    afterPriceValidated () {
      this.updateConfirm({
        type: 'updateTableData',
        data: this.variantRowData,
        successCB: this.closeEditTable
      })
    },
    getPricesForWholesaleValidation (productsData) {
      const wholesaleAllowedPrices = []
      for (let i = 0; i < productsData.length; i++) {
        if (productsData[i].wholesalePriceActivated) {
          const itemRequest = {
            categoryCode: productsData[i].categoryCode,
            itemSku: productsData[i].itemSku,
            salePrice: productsData[i].prices[0].salePrice,
            wholesalePriceActivated: productsData[i].wholesalePriceActivated,
            pickUpPointCode: productsData[i].pickupPointCode
          }
          wholesaleAllowedPrices.push(itemRequest)
        }
      }
      for (let i = 0; i < this.variantData.length; i++) {
        for (let j = 0; j < wholesaleAllowedPrices.length; j++) {
          if ((this.variantData[i].itemSku === wholesaleAllowedPrices[j].itemSku) &&
            (this.variantData[i].prices[0].salePrice === wholesaleAllowedPrices[j].salePrice) &&
            (this.variantData[i].wholesalePriceActivated === wholesaleAllowedPrices[j].wholesalePriceActivated)) {
            wholesaleAllowedPrices.splice(j, 1)
          }
        }
      }
      if (wholesaleAllowedPrices && wholesaleAllowedPrices.length) {
        this.checkPriceThreshold(wholesaleAllowedPrices)
      } else {
        this.afterPriceValidated()
      }
    },
    updateVariantDetails () {
      if (this.checkIsPriceValid() && this.isStockValid()) {
        this.getPricesForWholesaleValidation(this.variantRowData)
      }
    },
    openConfirmationDialog (data) {
      let showTicker = false
      for (let i = 0; i < data.length; i++) {
        const salePriceCheck = data[i].campaignMaxPrice < data[i].prices[0].salePrice || data[i].campaignMinPrice > data[i].prices[0].salePrice
        if (data[i].itemCampaignMapped && data[i].priceUpdateCriteria && data[i].priceUpdateCriteria.includes('ALLOWED') && salePriceCheck) {
          showTicker = true
          break
        }
      }
      this.openDialog = true
      this.dialogData = {
        type: 'alert',
        title: this.$t('product-listing.save-changes'),
        text: this.$t('product-listing.save-changes-text', {productName: this.getActiveProductList.content[this.itemIndex].productName}),
        ticker: showTicker ? {
          type: 'info',
          text: this.$t('ra_product.revise_the_price_info_ticker')
        } : {},
        cancelButtonText: this.$t('promote-store.back'),
        confirmButtonText: this.$t('product-detail.save'),
        confirmAction: this.saveUpdatedSkuDetails
      }
    },
    saveUpdatedSkuDetails (action) {
      // save variant call
      this.openDialog = false
      this.isOpenTableDialog = false
      this.openWholesaleDialog = false
      this.discountWarnStatus = false
      if (action.type !== 'cancel') {
        let quickEditRequests = []
        quickEditRequests = this.createSaveReqObj()
        // if no change then just return, don't hit update api
        if (!quickEditRequests.length) {
          this.$emit('closeVariantSection', true)
          return
        }
        const requestBody = {
          quickEditRequests
        }
        useCommonStore().mutateTextLoader(true)
        productListingStore().saveUpdatedSkuDetails({
          requestBody,
          productSku: this.variantData[0].productSku,
          successCB: this.saveUpdatedSkuDetailsSuccess,
          errorCB: this.saveUpdatedSkuDetailsFailure
        })
      }
    },
    saveUpdatedSkuDetailsSuccess () {
      useCommonStore().mutateTextLoader(false)
      this.$emit('closeVariantSection', true)
      const data = {
        type: 'confirm',
        data: {
          type: 'getActiveList',
          data: this.variantRowData
        }
      }
      this.$emit('callFetchActiveList', data)
      commonAction.showDLSToaster(this, 'success', this.$t('product-listing.variant-update-success', {productName: this.getActiveProductList.content[this.itemIndex].productName}))
    },
    saveUpdatedSkuDetailsFailure (error) {
      useCommonStore().mutateTextLoader(false)
      let errorMessage = ''
      if(error.body?.errorCode === 'ERR-PBP100114') {
        errorMessage = this.$t('error-messages.ERR-PBP100114')
      } else if (error.body?.errorCode === 'ERR-PBP100006' || error.body?.errorCode === 'ERR-PBP400016') {
        errorMessage = error.body.errorMessage
      } else if (error.body?.errorCode == 400 && error.body.errorMessage !== 'BAD_REQUEST') {
        errorMessage = error.body.errorMessage
      } else {
        errorMessage = this.$t('product-listing.variant-update-failure')
      }
      commonAction.showDLSToaster(this, 'danger', errorMessage)
    },
    updateVariantRowData (index) {
      this.variantRowData[index].itemUpdate = true
    },
    createSaveReqObj () {
      const reqBody = []
      const reqObj = productListingRequestObj.listingUpdateReqObj
      for (let i = 0; i < this.variantRowData.length; i++) {
        if (commonAction.isL5Disabled(this.variantRowData[i]['pickupPointCode'])) {
          continue
        }
        reqBody[i] = {}
        for (const key in reqObj) {
          reqBody[i][key] = this.variantRowData[i][key]
        }
        if (!this.variantRowData[i].webSyncStock && this.variantData[i].webSyncStock) {
          reqBody[i]['deltaStock'] = this.variantRowData[i].availableStockLevel2
        } else {
          reqBody[i]['deltaStock'] = this.variantRowData[i].availableStockLevel2 - this.variantData[i].availableStockLevel2
        }
        reqBody[i]['synchronizeStock'] = this.variantRowData[i].webSyncStock
        reqBody[i]['fbbActivated'] = this.variantRowData[i].fbbActivated
        const status = this.getSkuStatus(i, 'variantRowData')
        reqBody[i]['status'] = status.replace('product-detail.', '').toUpperCase()
        const cncStatus = this.getSkuStatus(i, 'variantRowData', 'CNC')
        reqBody[i]['cncStatus'] = cncStatus.replace('product-detail.', '').toUpperCase()
        if (commonAction.isOnlyB2bSeller()) {
          reqBody[i]['b2bFields'] = this.variantRowData[i].b2bFields
          const b2bStatus = this.getSkuStatus(i, 'variantRowData', 'B2B')
          reqBody[i]['b2bFields']['status'] = b2bStatus.replace('product-detail.', '').toUpperCase()
        }
        reqBody[i].version++
      }
      // will discard null elements in inaccessible pickupPoint cases
      return reqBody.filter(value => value !== null && value.itemUpdate)
    },
    cancelVariantEdit () {
      this.variantRowData = JSON.parse(JSON.stringify(this.variantData))
      for (let i = 0; i < this.variantRowData.length; i++) {
        // on cancel, promo labels should be retained
        this.setPromoLabels(i)
      }
      this.$emit('closeVariantSection', false)
    },
    showReservedStockInfo (itemSku, isWareHouse, pickUpPointCode) {
      this.$emit('open-reserved-stock-popup', {itemSku, isWareHouse, pickUpPointCode})
    },
    setPromoLabels (index) {
      this.variantRowData[index]['ongoingPromo'] = productListingUtils.getIsOngoingPromo(this.variantRowData[index])
      this.variantRowData[index]['registeredPromo'] = productListingUtils.getIsRegisteredPromo(this.variantRowData[index])
    },
    togglePromoPopup (variant) {
      this.selectedPromoVariantData = variant || {}
      this.isPromoPopupOpen = !!variant
    },
    getPromoName (variant) {
      if (variant.registeredPromo && variant.ongoingPromo) {
        return 'campaign_promo.ongoing-upcoming-promo-details'
      } else if (variant.registeredPromo) {
        return 'campaign_promo.upcoming-promo-details'
      } else {
        return 'campaign_promo.ongoing-promo-details'
      }
    },
    getFormattedPrice (price) {
      return commonAction.getConvertedPrice(price)
    },
    getUpdatedProductStatus (data, index, channelId = 'DEFAULT') {
      if (this.variantRowData[index] && this.variantRowData[index].viewConfigs &&
        this.variantRowData[index].viewConfigs.length) {
        const channelIndex = this.variantRowData[index].viewConfigs.findIndex(config => config.channelId === channelId)
        if (this.getFeatureSwitchData.enableSchedulesAtL5 && ((this.variantRowData[index].viewConfigs[channelIndex].buyable !== data.buyable || this.variantRowData[index].viewConfigs[channelIndex].display !== data.display) &&
          (this.variantRowData[index].viewConfigs[channelIndex].buyableSchedule?.startDateTime || this.variantRowData[index].viewConfigs[channelIndex].discoverableSchedule?.startDateTime))) {
          this.openScheduleConfirmationDialog = true
          this.dialogData = {
            type: 'alert',
            width: 'small',
            title: this.$t('schedule.change_status'),
            text: this.$t('schedule.change_status_text'),
            cancelButtonText: this.$t('add-new-product.cancel-btn'),
            confirmButtonText: this.$t('schedule.change_status'),
            data: {data, index, channelIndex},
            confirmAction: this.updateStatusDetails
          }
        }  else {
          this.variantRowData[index].viewConfigs[channelIndex].buyable = data.buyable
          this.variantRowData[index].viewConfigs[channelIndex].display = data.display
        }
      }
    },
    syncStatusToggles (data, index) {
      if (!this.variantRowData[index].viewConfigs.find(item => item.channelId === 'CNC')) {
        this.variantRowData[index].viewConfigs.push({ channelId: 'CNC'})
      }
      Object.keys(data).forEach((channel) => {
         this.getUpdatedProductStatus(data[channel], index, channel)
      })
    },
    setDropdownStatusName (statusName, index) {
      this.dropDownStatusNameMap[`${this.variantRowData[index].itemSku}_${this.variantRowData[index].pickupPointCode}`] = statusName
    },
    isAnyChannelBuyableOrTeaser (index, obj) {
      return commonAction.isAnyChannelBuyableOrTeaser(this.getConfigData(index, obj))
    },
    getConfigData (index, obj) {
      return { DEFAULT: this.getChannelInfo(obj, index, 'DEFAULT'), CNC: this.getChannelInfo(obj, index, 'CNC') || { channelId:'CNC', display: false, buyable: false} }
    },
    updateStatusDetails (details) {
      this.openScheduleConfirmationDialog = false
      if (details.type === 'confirm') {
        this.variantRowData[details.data.index].viewConfigs[details.data.channelIndex].buyable = details.data.data.buyable
        this.variantRowData[details.data.index].viewConfigs[details.data.channelIndex].display = details.data.data.display
        this.variantRowData[details.data.index].viewConfigs[details.data.channelIndex].buyableSchedule = {
          startDateTime: '',
          endDateTime: ''
        }
        this.variantRowData[details.data.index].viewConfigs[details.data.channelIndex].discoverableSchedule = {
          startDateTime: '',
          endDateTime: ''
        }
        this.variantRowData[details.data.index]['scheduleRemoval'] = true
      }
      this.loadProductStatus++
    },
    updateInstoreForVariants () {
      for (let i = 0; i < this.variantRowData.length; i++) {
        this.variantRowData[i].off2OnActiveFlag = this.l3Instore
        if (i === 0) {
          this.updateVariantRowData(i)
        }
      }
    },
    showPriceCalculationMsg (variant) {
      return productListingUtils.showPriceCalculationMsg(variant)
    },
    checkAllowedKeys (event) {
      return event.charCode >= 48 && event.charCode <= 57
    },
    checkMultiPickupEnabled () {
      return commonAction.checkMultiPickupEnabled()
    },
    isL5Disabled (pickupPointCode) {
      return commonAction.isL5Disabled(pickupPointCode)
    },
    showReservedStock (variant) {
      return this.isWarehouseMerchant && variant.webSyncStock ? variant.reservedStockLevel1 !== null && variant.reservedStockLevel1 > 0 : variant.reservedStockLevel2 !== null && variant.reservedStockLevel2 > 0
    },
    isPriceEditNotAllowed (item) {
      return productListingUtils.isPriceEditNotAllowed(item)
    },
    isPriceEditAllowed (item) {
      return productListingUtils.isPriceEditAllowed(item)
    },
    openWarehouseStockPopup () {
      this.dialogData = {
        type: 'alert',
        text: `${this.$t('product-listing.dialog_property.warehouse_stock_text')}`,
        cancelButtonText: this.$t('product-listing.cancel'),
        title: `${this.$t('product-listing.dialog_property.warehouse_stock_title')}`,
        confirmButtonText: this.$t('ra_product.consignment_form'),
        confirmAction: this.closeWarehouseStockPopup
      }
      this.openDialog = true
    },
    closeWarehouseStockPopup (response) {
      this.openDialog = false
      if (response.type !== 'cancel') {
        window.open('https://seller.blibli.com/fbb/create-consignment/form', '_blank', 'noopener')
      }
    },
    showConsignmentPopup (index) {
      if (index !== undefined && index !==  null) {
        this.itemSku = this.variantRowData[index].itemSku
      }
      this.toggleConsignmentPopup = !this.toggleConsignmentPopup
    }, 
    getScheduleInfo (viewConfigs) {
      const defaultConfig = viewConfigs.find(item => item.channelId === 'DEFAULT')
      if (defaultConfig.buyableSchedule?.startDateTime || defaultConfig.discoverableSchedule?.startDateTime) {
        return commonAction.formScheduleInfo(defaultConfig.buyableSchedule, defaultConfig.discoverableSchedule)
      }
    },
    copyToClipboard (pdpUrl) {
      commonAction.copyToClipboard(pdpUrl)
      commonAction.showDLSToaster(this, 'success', this.$t('product-listing.pdp_copied'))
    },
    updateSalePriceData (index) {
      this.updateDiscountPercent(index)
      this.updateVariantAndValidatePrice(index)
    },
    updateVariantAndValidatePrice (index) {
      this.validatePrice(index)
      this.updateVariantRowData(index)
    },
    updateDiscountData (index) {
      this.updateSalePrice(index)
      this.updateVariantAndValidatePrice(index)
    },
    updateNormalPriceData (index) {
      this.resetSellingPrice(index)
      this.updateVariantAndValidatePrice(index)
    },
    isDistributionL5 (isDistribution) {
      // passing edit in PLP, since in quick also we have to disabled
      return commonAction.isRanchMarketEnabled() && commonAction.isDistributionL5('edit', isDistribution)
    }
  },
  components: {
    ConsignmentFormPopup,
    DialogBox,
    DlsDialogBox,
    ProductStatus,
    PromoPopup,
    TableDialog,
    wholesalePriceChangePopUp,
    MultiStatusToggle,
    ProductStatusLabel,
    
    BliBadge,
    BliBanner,
    BliButton,
    BliCheckbox,
    BliField,
    BliSwitch,
    BliTextField,
    BliTooltip,
    BliIconSiAlert,
    BliIconSiCircleInfo,
    BliIconSiDiscount,
    BliIconSiSetting,
    BliIconSiLink
  },
  directives: {
    accessibility,
    KeyupHandler,
    'digits-only': digitsonly
  }
}
