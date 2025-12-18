import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'

import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'
import BliPaginationInput from '@blibli/blue.pagination/dist/pagination/blue/PaginationInput'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliOnboardingTooltip from '@blibli/blue-pattern.onboarding-tooltip/dist/onboarding-tooltip/blue-pattern/OnboardingTooltip'

import TableComponent from '@vue3/components/product-listing/table/Table'
import FilterComponent from '@vue3/components/product-listing/filters/Filters'
import productListingRequestObj from '@vue3/app-constants/product-listing-request-obj'
import productListingConstants from '@vue3/app-constants/product-listing-constants'
import ProductHistory from '@vue3/components/product-listing/components/ProductHistory'
import commonAction from '@vue3/utils/common-actions'
import productListingUtils from '@vue3/utils/product-listing-utils'
import FailedUploadProductPopup from '@vue3/components/common/FailedUploadProductPopup'
import TableDialog from '@vue3/components/common/TableDialog'
import formTrackerData from '@vue3/utils/form-trackers-data.js'
import DialogBox from '@vue3/components/common/DialogBox'
import DlsDialogBox from '@vue3/components/common/DLSDialogBox'
// import BulkProductCreation from '@vue3/components/product-listing/filters/BulkProductCreation'
import BulkProcessFailurePopup from '@vue3/components/product-listing/components/BulkProcessFailurePopup'
import commonService from '@vue3/utils/common-service.js'
import SellerPenaltyErrorPopup from '@vue3/components/common/SellerPenaltyErrorPopup'
import OtherMarketPlaceOnboardingPopup from '@vue3/components/add-bulk-product/OtherMarketPlaceOnboardingPopup'

export default {
  name: 'App',
  props: ['triggerSFS', 'isFromCreate'],
  data () {
    return {
      requestBody: {},
      params: {},
      columns: ['checkbox', 'product_name', 'l5_location', 'category',
        'normal_price', 'discount', 'selling_price', 'stock', 'status', 'cnc', 'action',
        'product_score', 'b2b_info'],
      columnsWithWarehouseStock: ['checkbox', 'product_name',
        'category', 'normal_price', 'selling_price', 'stock', 'warehouse_stock', 'status',
        'action', 'product_score', 'b2b_info'],
      actions: ['more', 'showVariant'],
      options: ['goToBlibli', 'promo', 'warehouse-stock-tooltip', 'showLabelsAtL3', 'productSku',
        'image'],
      filters: ['search', 'category', 'promo', 'store', 'bulkAction'],
      sortingColumns: ['normal_price', 'selling_price'],
      moreActionDropDownValues: [],
      searchData: {
        suggestionData: [],
        showSuggestions: true,
        placeholders: {
          search: 'product-listing.search-by-product-name-or-sku',
          pickupPoint: 'product-listing.store-warehouse',
          pickupPointSearch: 'product-listing.search-store-warehouse',
          promo: 'product-listing.filter'
        },
        promoTypes: JSON.parse(JSON.stringify(productListingConstants.promoTypesForListing))
      },
      tableClass: 'active-all-product',
      tableEditClass: 'active-all-edit-product',
      tableClassWithWarehouseStock: 'active-all-product-with-warehouse-stock',
      tableItems: [],
      selectedSku: [],
      productData: {},
      openProductHistory: false,
      selectedStatus: null,
      productNameOfSingleAction: '',
      selectedProductName: '',
      openFailedUploadProductPopup: false,
      dialogData: {},
      isOpenTableDialog: false,
      openDialog: false,
      openDlsDialog: false,
      sortReq: {
        normalPrice: 'DESC',
        sellingPrice: 'DESC'
      },
      isUpdateElementsHeight: null,
      productPickupPoint: {},
      currentPage: 1,
      isOpenBulkProcessFailurePopup: false,
      showOnboardingTooltip: false,
      showSellerPenaltyErrorPopup: false,
      openOtherMarketplaceOnboardingPopup: false
    }
  },
  beforeMount () {
    this.getBusinessPartnerSuccess()
  },
  created () {
    this.checkRouteQueryParam()
    if (this.getAccessibility()) {
      this.moreActionDropDownValues = [{name: 'product-listing.TABLE_ACTIONS.QUICK_EDIT', value: 'quickEdit'}, ...productListingConstants.moreActionDropDownList]
    } else {
      this.moreActionDropDownValues = productListingConstants.moreActionDropDownList
    }
    if (this.triggerSFS) {
      // emit SFS event
      commonAction.emitSFSEvent(this, this.isFromCreate ? 'PRODUCT_CREATE' : 'PRODUCT_EDIT')
    }
  },
  mounted () {
    if (this.isOtherMarketPlaceUploadEnabled) {
      this.showOtherMarketPlaceOnboardingPopup()
    }
  },
  setup() {
    const useCommonStores = useCommonStore()
    
    return {
      useCommonStores
    }
  },
  computed: {
    ...mapState(productListingStore, ['getActiveProductList', 'getIsSyncStockAndProductPermission', 'getCreateProductId']),
    ...mapState(useCommonStore, ['getBusinessPartner', 'getUserAccessibilities', 'getUserDetails', 'getAllPickupPoints', 'getFeatureSwitchData', 'isMode', 'isMultiMode']),
    ...mapState(flow1Store, ['getSwitchableMode']),
    ...mapState(productDetailStore, ['getL5Variants']),

    numberOfPages () {
      const { totalItems, size } = this.getActiveProductList.metadata
      return Math.ceil(totalItems / size)
    },
    isOtherMarketPlaceUploadEnabled () {
      return commonAction.isOtherMarketPlaceUploadEnabled()
    }
  },
  methods: {
    showCampaignRegisteredOnBoarding () {
      for (let i = 0; i < this.getL5Variants.content.length; i++) {
        if (this.getL5Variants.content[i].priceNeedRevision && this.getUserDetails.userId) {
          const cookieCheck = commonService.checkUserIdInCookieExists('registeredCampaignWarningTutorial', this.getUserDetails.userId)
          if (!cookieCheck.isUserExist) {
            this.toggleTooltip()
            window.scrollTo(0, 0)
            document.body.style.overflow = 'hidden'
            commonService.setValuesInCookie('registeredCampaignWarningTutorial', (10 * 365 * 24 * 60 * 60), cookieCheck.userArr, this.getUserDetails.userId)
          }
          break
        }
      }
    },
    toggleTooltip () {
      this.showOnboardingTooltip = !this.showOnboardingTooltip
      if (!this.showOnboardingTooltip) {
        document.body.style.overflow = 'auto'
      }
    },
    getBusinessPartnerSuccess () {
      this.setDefaultRequestData()
      const indexOfWholeSale = this.searchData.promoTypes.findIndex(item => item.code === 'WHOLESALE')
      const indexOfInStore = this.searchData.promoTypes.findIndex(item => item.code === 'INSTORE')
      if (!this.getFeatureSwitchData.enableWholesaleAndPromoFilters && indexOfWholeSale !== -1) {
        this.searchData.promoTypes.splice(0, 2)
      }
      if (!this.getBusinessPartner.company.offlineToOnlineFlag && indexOfInStore !== -1) {
        this.searchData.promoTypes.splice(this.searchData.promoTypes.length - 1, 1)
      }
    },
    getAccessibility () {
      return this.getUserAccessibilities?.get('STORE_PRODUCT_MANAGE-PRODUCT_LISTING-ALLOW-UPDATE')
    },
    getBoxShadowClassName () {
      if (this.getBusinessPartner.company &&
      this.getBusinessPartner.company.inventoryFulfillment === 'BL' && this.getActiveProductList.content.length) {
        return 'columns9__box_shadow'
      } else if (!this.getActiveProductList.content.length) {
        return 'noresult__box_shadow'
      } else {
        return ''
      }
    },
    tableActions (actionData) {
      // table actions will be done here
      switch (actionData.type) {
        case 'saveRowData': {
          const quickEditRequests = []
          quickEditRequests.push(this.createSaveProductObj(actionData.data, actionData.index))
          const requestBody = {
            quickEditRequests
          }
          useCommonStore().mutateTextLoader(true)
          productListingStore().saveUpdatedSkuDetails({
            requestBody,
            productSku: actionData.data.productSku,
            successCB: this.saveUpdatedSkuDetailsSuccess,
            errorCB: this.saveUpdatedSkuDetailsFailure,
            callback: actionData.successCB
          })
          break
        }
        case 'getActiveList': {
          setTimeout(() => {
            useCommonStore().mutateTextLoader(false)
            this.fetchActiveProducts()
          }, 5000)
          break
        }
        case 'checkBoxAction': {
          if (actionData.data.value) {
            this.selectedSku.push(actionData.data.item.productSku)
          } else {
            this.selectedSku.splice(this.selectedSku.indexOf(actionData.data.item.productSku), 1)
          }
          this.selectedProductName = productListingUtils.getProductName(this.selectedSku, this.getActiveProductList.content, 'productSku')
          break
        }
        case 'updateTableData': {
          productListingStore().updateProductTableData(
            { requestBody: productListingUtils.updatedVersionForItem(actionData.data, 'bulk'),
              successCB: {close: actionData.successCB, refresh: this.fetchActiveProducts} })
          break
        }
        case 'archive': {
          this.productNameOfSingleAction = actionData.data.productName
          this.showArchiveConfirmationPopUp(actionData.data)
          break
        }
        case 'history': {
          this.openProductHistoryDialog(actionData.data)
          break
        }
        case 'copy': {
          if (!commonAction.isSellerHavingPenalty() ) {
            this.callOnCopyProduct(actionData.data)
          } else {
            this.toggleSellerPenaltyErrorPopup()
          }
          break
        }
        case 'getVariantDetails': {
          this.callOnProductItemPickupPoint(actionData)
          break
        }
        case 'seeProduct': {
          this.openProductDetailPage(actionData.data.productSku, actionData.data.bundleProduct)
          break
        }
        case 'sortBy': {
          this.sortByColumn(actionData.data)
          break
        }
        default:
          break
      }
    },
    toggleSellerPenaltyErrorPopup () {
      this.showSellerPenaltyErrorPopup = !this.showSellerPenaltyErrorPopup
    },
    callOnProductItemPickupPoint (actionData) {
      const requestBody = {
        businessPartnerCode: this.getBusinessPartner.businessPartnerCode,
        needCorrection: false,
        productCode: actionData.data.productCode,
        productSku: actionData.data.productSku,
        keyword: '',
        pickupPointCodes: commonAction.isPPAccessFeatureAndMultiPickupEnabled() ? this.requestBody.pickupPointCodes : []
      }
      const reqParam = {
        page: 0,
        size: 50
      }
      useCommonStore().mutateTextLoader(true)
      productDetailStore().getProductItemPickupPoint({
        reqBody: requestBody,
        index: actionData.index,
        params: reqParam,
        successCB: this.callOnProductItemPickupPointSuccess,
        vm: this
      })
    },
    callOnProductItemPickupPointSuccess (response, index) {
      useCommonStore().mutateTextLoader(false)
      this.productPickupPoint = response
      const getL3Details = this.getActiveProductList
      getL3Details.content[index]['variants'] = response.content
      productListingStore().mutateResetProductListing()
      productListingStore().mutateProductListing(getL3Details)
      this.showCampaignRegisteredOnBoarding()
    },
    saveUpdatedSkuDetailsSuccess (cb) {
      useCommonStore().mutateTextLoader(false)
      cb && cb()
      this.fetchActiveProducts()
    },
    saveUpdatedSkuDetailsFailure (error) {
      useCommonStore().mutateTextLoader(false)
      let errorMessage = ''
      if(error.body?.errorCode === 'ERR-PBP100114') {
        errorMessage = this.$t('error-messages.ERR-PBP100114')
      } else if (error.body.errorCode === 'ERR-PBP100006' || error.body.errorCode === 'ERR-PBP400016') {
        errorMessage = error.body.errorMessage
      } else if (error.body.errorCode == 400 && error.body.errorMessage !== 'BAD_REQUEST') {
        errorMessage = error.body.errorMessage
      }  else {
        errorMessage = this.$t('product-listing.variant-update-failure')
      }
      commonAction.showDLSToaster(this, 'danger', errorMessage)
    },
    sortByColumn (columnName) {
      if (this.requestBody.sortField !== columnName) {
        this.requestBody.sortField = columnName
      }
      this.requestBody.sortOrder = (this.sortReq[columnName] === 'ASC') ? 'DESC' : 'ASC'
      this.sortReq[columnName] = this.requestBody.sortOrder
      this.fetchActiveProducts()
    },
    showArchiveConfirmationPopUp (data) {
      const isMultiVariant = useCommonStore().getFeatureSwitchData.multiPickupPointEnabled ? data.l5Count > 1 : data.variantCount > 1
      const isPPAccessFeatureAndMultiPickupEnabled = commonAction.isPPAccessFeatureAndMultiPickupEnabled()
      this.openDlsDialog = true
      const ppAccessFeatureAndMultiPickupDisabledTitle = isMultiVariant ? this.$t('product-listing.dialog_property.archive_all_variants')
        : `${this.$t('product-listing.dialog_property.archive')} ${data.productName}`
      const ppAccessFeatureAndMultiPickupDisabledText = isMultiVariant ? this.$t('product-listing.dialog_property.archive_text') : this.$t('product-listing.dialog_property.archive_product_text')
      this.dialogData = {
        type: 'alert',
        title: isPPAccessFeatureAndMultiPickupEnabled ?  this.$t('product-listing.dialog_property.archive_title_mpp') : ppAccessFeatureAndMultiPickupDisabledTitle,
        text: isPPAccessFeatureAndMultiPickupEnabled ?  this.$t('product-listing.dialog_property.archive_text_mpp') : ppAccessFeatureAndMultiPickupDisabledText,
        cancelButtonText: this.$t('product-listing.dialog_property.CANCEL'),
        confirmButtonText: this.$t('product-listing.dialog_property.archive'),
        confirmAction: this.archiveProduct,
        data: data.productSku
      }
    },
    archiveProduct (dataObj) {
      this.openDlsDialog = false
      if (dataObj.type === 'confirm') {
        this.archiveProducts([dataObj.data])
      }
    },
    filterActions (filterData) {
      switch (filterData.type) {
        case 'searchText': {
          productListingStore().getActiveNameSuggestions({
            params: { searchKey: filterData.data, isProductName: true },
            successCB: this.setSearchSuggestion,
            errorCB: this.setSearchSuggestion
          })
          break
        }
        case 'selectedItem': {
          this.requestBody['searchKey'] = filterData.data
          this.params['page'] = 0
          // Resetting page to 0 in case of search
          this.fetchActiveProducts()
          break
        }
        case 'resetFilter': {
          this.currentPage = 1
          this.setDefaultRequestData()
          break
        }
        case 'search': {
          // will make fetch active product list call based on data
          this.requestBody = {...this.requestBody, ...filterData.data}
          this.params['page'] = 0
          this.currentPage = 1
          // Resetting page to 0 in case of search
          this.fetchActiveProducts(filterData.searchSuccessCB)
          break
        }
        default:
          break
      }
    },
    pageActions (pageAction) {
      switch (pageAction) {
        case 'downloadAll':
          const apiDetails = {
            requestBody: this.requestBody,
            params: {isOnlyExternalUser: (this.isMode('STORE') && !this.isMultiMode),
              productSize: this.getActiveProductList.metadata.totalItems},
            vm: this
          }
          productListingStore().downloadAllProducts({apiDetails})
          break
        case 'downloadSelected':
          useCommonStore().mutateTextLoader(true)
          productListingStore().downloadSelectedProductsByProdSku({
            requestBody: {productSkus: this.selectedSku},
            params: {isOnlyExternalUser: (this.isMode('STORE') && !this.isMultiMode)}
          })
          break
        case 'deleteSelected': {
          this.archiveProducts(this.selectedSku, true)
          break
        }
        default:
          break
      }
    },
    openProductDetailPage (productSku, bundleProduct) {
      let query = {isEdit: 'true'}
      if (bundleProduct) {
        query = {isEdit: 'true', bundleProduct}
      }
      const routeData = this.$router.resolve({ name: 'activeDetailPage', params: {productSku}, query })
      window.open(routeData.href, '_blank')
    },
    archiveProducts (productSkus, isBulk) {
      const params = { doArchive: true }
      const requestBody = productSkus
      useCommonStore().mutateTextLoader(true)
      productListingStore().archiveProducts({
        requestBody,
        params,
        successCB: isBulk ? this.archiveBulkProductSuccess : this.archiveProductSuccess,
        errorCB: this.archiveProductsFailure
      })
    },
    archiveBulkProductSuccess () {
      let toastMessage = ''
      if (this.selectedSku.length > 1) {
        toastMessage = `${this.$t('product-listing.archive-success-message')} ${this.selectedSku.length} ${this.$t('product-listing.products')}.`
      } else {
        toastMessage = `${this.$t('product-listing.archive-success-message')} ${this.selectedProductName}.`
      }
      const toasterObj = {
        type: 'success',
        text: toastMessage,
        show: true
      }
      this.refreshProducts(toasterObj)
    },
    archiveProductSuccess () {
      const toasterObj = {
        type: 'success',
        text: `${this.$t('product-listing.archive-success-message')} ${this.productNameOfSingleAction}.`,
        show: true
      }
      this.refreshProducts(toasterObj)
    },
    archiveProductsFailure (error) {
      useCommonStore().mutateTextLoader(false)
      commonAction.showDLSToaster(this, 'danger', error.body.errorMessage)
    },
    refreshProducts (toasterObj) {
      commonAction.showDLSToaster(this, toasterObj.type, toasterObj.text)
      setTimeout(() => {
        useCommonStore().mutateTextLoader(false)
        this.fetchActiveProducts()
      }, 5000)
    },
    openProductHistoryDialog ({productName, productSku}) {
      this.productData['productName'] = productName
      this.productData['productSku'] = productSku
      this.openProductHistory = true
    },
    closeHistoryPopUp () {
      this.openProductHistory = false
    },
    closeFailedUploadProductPopUp () {
      this.openFailedUploadProductPopup = false
    },
    callOnCopyProduct (actionData) {
      sessionStorage.clear()
      flow1Store().mutateIsDuplicateProduct(true)
      useCommonStore().mutateShowWarningAlert(true)
      flow1Store().mutateUndoOption({show: false, clicked: false})
      if (actionData.bundleProduct) {
        const routeData = this.$router.resolve({name: 'CreateDuplicateProduct', query: {productSKU: actionData.productSku, bundleProduct: true}})
        window.open(routeData.href, '_blank')
      } else {
        const routeData = this.$router.resolve({name: 'CreateDuplicateProduct', query: {productSKU: actionData.productSku}})
        window.open(routeData.href, '_blank')
      }
      flow1Store().mutateCopyNeedRevSku(actionData.productSku)
      commonAction.generateCreateProductId()
      formTrackerData.createProduct('f1-s0-create-product-from-copy-product', 'flow1',
        actionData.productSku, 'create-product-from-copy-product',
        [{'id': '', 'cd_4': this.getCreateProductId}])
    },
    createSaveProductObj (rowData, index) {
      productListingRequestObj.listingUpdateReqObj = productListingUtils.resetListingUpdateReqObj()
      const reqBody = {}
      const reqObj = productListingRequestObj.listingUpdateReqObj
      for (const key in reqObj) {
        let value
        if (rowData[key] !== undefined) {
          value = rowData[key]
        } else {
          value = rowData.itemPickupPointSummary[key]
        }
        reqBody[key] = value
      }
      let deltaStock = null
      if (!rowData.itemPickupPointSummary.webSyncStock && this.getActiveProductList.content[index].itemPickupPointSummary.webSyncStock) {
        deltaStock = rowData.itemPickupPointSummary.availableStockLevel2
      } else {
        deltaStock = rowData.itemPickupPointSummary.availableStockLevel2 - this.getActiveProductList.content[index].itemPickupPointSummary.availableStockLevel2
      }
      reqBody['deltaStock'] = deltaStock !== 0 ? deltaStock : null
      reqBody['off2OnActiveFlag'] = rowData.off2OnActiveFlag
      reqBody['synchronizeStock'] = rowData.itemPickupPointSummary.webSyncStock
      reqBody['prices'] = rowData.itemPickupPointSummary['prices']
      reqBody['fbbActivated'] = rowData.fbbActivated
      const status = productListingUtils.getSkuStatus(rowData)
      reqBody['status'] = status ? status.replace('product-detail.', '').toUpperCase() : ''
      const cncStatus = productListingUtils.getSkuStatus(rowData, 'CNC')
      reqBody['cncStatus'] = cncStatus ? cncStatus.replace('product-detail.', '').toUpperCase() : ''
      if (commonAction.isOnlyB2bSeller()) {
        reqBody['b2bFields'] = rowData.itemPickupPointSummary['b2bFields']
        const b2bStatus = productListingUtils.getSkuStatus(rowData, 'B2B')
        reqBody['b2bFields']['status'] = b2bStatus ? b2bStatus.replace('product-detail.', '').toUpperCase() : ''
      }
      reqBody.version++
      return reqBody
    },
    fetchActiveProducts (searchSuccessCB) {
      this.useCommonStores.mutateTextLoader(true)
      productListingConstants.variantSectionMode = {itemIndex: null, openVariantSection: {}}
      productListingStore().getStockCounts({
        filter: 'Active'
      })
      this.selectedSku = []
      productListingStore().fetchActiveProducts({ requestBody: this.requestBody, params: this.params, vm: this, successCB: this.fetchActiveProductsSuccess, searchSuccessCB })
    },
    fetchActiveProductsSuccess() {
      this.useCommonStores.mutateTextLoader(false)
      window.scrollTo(0, 0)
    },
    setSearchSuggestion (data) {
      this.searchData['suggestionData'] = data
    },
    setDefaultRequestData () {
      const { requestBody, params } = { ...productListingRequestObj.activeListingRequestObj }
      this.requestBody = {...requestBody}
      this.requestBody['merchantCode'] = this.getBusinessPartner.businessPartnerCode
      this.requestBody['inStock'] = this.$route.name === 'all' ? null : (this.$route.name === 'inStockProduct')
      this.requestBody['pickupPointCodes'] = commonAction.isPPAccessFeatureAndMultiPickupEnabled() && !commonAction.isPickupPointThresholdReached() ? useCommonStore().getUserDetails?.pickupPoints : [] 
      this.params = {...params}
      this.fetchActiveProducts()
    },
    getPaginatedData (pageNo) {
      let pageNumber = pageNo
      pageNumber -= 1
      if (pageNumber !== this.getActiveProductList.metadata.page) {
        this.params['page'] = pageNumber
        this.fetchActiveProducts()
      }
    },
    callBulkPromoUpdate (bulkProcessCode) {
      useCommonStore().mutateTextLoader(true)
      productListingStore().getBulkPromoUpdate({
        bulkProcessCode,
        successCB: this.callBulkPromoUpdateSuccess
      })
    },
    callBulkPromoUpdateSuccess (response) {
      const productData = []
      for (let i = 0; i < response.length; i++) {
        const productName = `${response[i].itemName}`
        productData.push({productInfo: [productName, response[i].itemSku]})
      }
      this.openProductCampaignPopup(productData, response.length)
    },
    openProductCampaignPopup (productData, totalProducts) {
      this.dialogData = {
        type: 'alert',
        title: `${totalProducts}${this.$t('campaign_promo.bulk-promo-heading')}`,
        text: this.$t('campaign_promo.bulk-promo-subheading'),
        columns: [{name: 'productInfo', value: this.$t('campaign_promo.product-name')}],
        values: productData,
        confirmBtnText: this.$t('campaign_promo.close'),
        tableStyleClass: 'bulk__campaign',
        confirmAction: this.closeProductCampaignPopup
      }
      useCommonStore().mutateTextLoader(false)
      this.isOpenBulkProcessFailurePopup = true
    },
    closeProductCampaignPopup () {
      this.isOpenBulkProcessFailurePopup = false
      if (this.$route.query['bulk-process-code']) {
        this.$router.push('/external/product/active/all')
      }
    },
    callWholesaleBulkUploadStatus (bulkCode) {
      useCommonStore().mutateTextLoader(true)
      productListingStore().getWholeSaleConfigForBulkUpload({
        bulkProcessCode: bulkCode,
        successCB: this.callOnWholesaleBulkUploadStatusSuccess
      })
    },
    callOnWholesaleBulkUploadStatusSuccess (response) {
      if (response.wholeSaleUpdatedCount > 0 && response.wholeSaleTurnOffCount > 0) {
        this.dialogData = {
          type: 'alert',
          title: `${this.$t('wholesale-section.bulk-update.title')}`,
          text: `${this.$t('wholesale-section.bulk-update.start-info')}
           ${response.wholeSaleTurnOffCount} ${this.$t('wholesale-section.bulk-update.deactivated')}
           ${response.wholeSaleUpdatedCount} ${this.$t('wholesale-section.bulk-update.both-thresold')}
           ${response.wholeSaleFailedCount} ${this.$t('wholesale-section.bulk-update.failed')}
           ${this.$t('wholesale-section.bulk-update.detail')}`,
          data: response,
          cancelBtnText: this.$t('wholesale-section.bulk-update.close'),
          confirmBtnText: this.$t('wholesale-section.bulk-update.download'),
          confirmAction: this.downloadBulkFile
        }
        useCommonStore().mutateTextLoader(false)
        this.openDialog = true
      } else if (response.wholeSaleUpdatedCount > 0) {
        this.dialogData = {
          type: 'alert',
          title: `${this.$t('wholesale-section.bulk-update.title')}`,
          text: `${this.$t('wholesale-section.bulk-update.start-info')}
           ${response.wholeSaleUpdatedCount}
            ${this.$t('wholesale-section.bulk-update.deactivated')}
             ${response.wholeSaleFailedCount}
              ${this.$t('wholesale-section.bulk-update.failed')}
               ${this.$t('wholesale-section.bulk-update.same-thresold-reason')}
                ${this.$t('wholesale-section.bulk-update.detail')}`,
          data: response,
          cancelBtnText: this.$t('wholesale-section.bulk-update.close'),
          confirmBtnText: this.$t('wholesale-section.bulk-update.download'),
          confirmAction: this.downloadBulkFile
        }
        useCommonStore().mutateTextLoader(false)
        this.openDialog = true
      } else if (response.wholeSaleTurnOffCount > 0) {
        this.dialogData = {
          type: 'alert',
          title: `${this.$t('wholesale-section.bulk-update.title')}`,
          text: `${this.$t('wholesale-section.bulk-update.start-info')}
           ${response.wholeSaleTurnOffCount}
            ${this.$t('wholesale-section.bulk-update.updated')}
             ${response.wholeSaleFailedCount}
              ${this.$t('wholesale-section.bulk-update.failed')}
               ${this.$t('wholesale-section.bulk-update.detail')}`,
          data: response,
          cancelBtnText: this.$t('wholesale-section.bulk-update.close'),
          confirmBtnText: this.$t('wholesale-section.bulk-update.download'),
          confirmAction: this.downloadBulkFile
        }
        useCommonStore().mutateTextLoader(false)
        this.openDialog = true
      } else {
        // no action
      }
    },
    downloadBulkFile (response) {
      if (response.type !== 'cancel') {
        window.open(commonAction.getStaticImgURL() + response.data.downloadFilePath, '_blank')
      }
      if (this.$route.query['bulkCode']) {
        this.$router.push({name: 'All'})
      }
      this.openDialog = false
    },
    checkRouteQueryParam () {
      setTimeout(() => {
        if (this.$route.query.isBuyable === 'true') {
          this.selectedStatus = 'buyable'
          this.filterActions({type: 'search', data: { buyable: true }})
        } else if (this.$route.query.isBuyable === 'false') {
          this.selectedStatus = 'non-buyable'
          this.filterActions({type: 'search', data: { buyable: false }})
        } else if (this.$route.query.isDisplayable === 'true') {
          this.selectedStatus = 'displayable'
          this.filterActions({type: 'search', data: { displayable: true }})
        } else if (this.$route.query.isDisplayable === 'false') {
          this.selectedStatus = 'non-displayable'
          this.filterActions({type: 'search', data: { displayable: false }})
        } else if (this.$route.query['add-bulk-product'] === 'true') {
          if (this.getAllPickupPoints.content.length) {
            if (!this.getFeatureSwitchData.unifiedBulkUploadSwitch) {
              // this.openBulkProductPopUp = true
            } else {
              this.$router.push({name: 'uploadTemplate'})
            }
          } else {
            this.openFailedUploadProductPopup = true
          }
        } else if (this.$route.query['bulk-process-code']) {
          this.callBulkPromoUpdate(this.$route.query['bulk-process-code'])
        } else if (this.$route.query['bulkCode']) {
          this.callWholesaleBulkUploadStatus(this.$route.query['bulkCode'])
        } else {
          // no action
        }
      }, 2000)
    },
    getTableClass () {
      return productListingUtils.getActivePagesClassName('active-product')
    },
    updateHeaderAndBoxShadowTop (value) {
      this.isUpdateElementsHeight = value ? 1 : 0
    },
    showOtherMarketPlaceOnboardingPopup () {
      const cookieCheck = commonService.checkOtherMarketPlaceOnboardingExistsInCookie()
      if (!cookieCheck.isUserExist) {
        this.toggleOtherMarketplaceOnboardingPopup()
        commonService.setValuesInCookie('otherMarketplaceOnboardingVisitedUser', (10 * 365 * 24 * 60 * 60), cookieCheck.userArr, this.getUserDetails.userId)
      }
    },
    toggleOtherMarketplaceOnboardingPopup () {
      this.openOtherMarketplaceOnboardingPopup = !this.openOtherMarketplaceOnboardingPopup
    }
  },
  unmounted () {
    productListingConstants.variantSectionMode = {itemIndex: null, openVariantSection: {}}
    productListingStore().mutateResetProductListing()
  },
  components: {
    FilterComponent,
    TableComponent,
    ProductHistory,
    BliPagination,
    BliPaginationInput,
    BliBanner,
    BliButton,
    FailedUploadProductPopup,
    TableDialog,
    DialogBox,
    DlsDialogBox,
    // BulkProductCreation,
    BulkProcessFailurePopup,
    BliOnboardingTooltip,
    SellerPenaltyErrorPopup,
    OtherMarketPlaceOnboardingPopup
  }
}
