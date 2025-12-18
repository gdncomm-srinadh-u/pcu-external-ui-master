import {mapState} from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'

import { refreshDataLayer, pushToDataLayer, getOriginScreen, getComponentName} from "@vue3/utils/tracker.js"
import { useRoute } from "vue-router"

import SearchComponent from '@vue3/components/product-listing/filters/SearchComponent'
import CategoryFilter from '@vue3/components/product-listing/filters/CategoryFilter'
import ProductCreation from '@vue3/components/product-listing/filters/ProductCreation'
import BulkActions from '@vue3/components/product-listing/filters/BulkActions'
import UserPicPickupPointPopup from '@vue3/components/product-listing/components/UserPicPickupPointPopup'
import productListingConstants from '@vue3/app-constants/product-listing-constants'
import DlsDialogBox from '@vue3/components/common/DLSDialogBox'
import TableDialog from '@vue3/components/common/TableDialog'
import BulkArchive from '@vue3/components/product-listing/filters/BulkArchive'
import commonConstants from '@vue3/app-constants/common-constants.js'
import commonActions from '@vue3/utils/common-actions.js'
import mainTabObserver from '@vue3/utils/main-tab-observer.js'
import ProductLimitTooltip from '@vue3/components/product-listing/components/ProductLimitTooltip'

import BliIconSiSearch from '@blibli/blue-dls-library-icon/dist/Search'
import BliDropdown from '@blibli/blue.dropdown/dist/dropdown/blue/Dropdown'
import BliDropdownTrigger from '@blibli/blue.dropdown/dist/dropdown/blue/DropdownTrigger'
import BliLists from '@blibli/blue.lists/dist/lists/blue/Lists'
import BliList from '@blibli/blue.lists/dist/lists/blue/List'
import BliSearchBar from '@blibli/blue.search-bar/dist/search-bar/blue/SearchBar'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'

export default {
  name: 'Filters',
  props: ['searchData', 'components', 'pageActionsData', 'isAmphiUser', 'tableItems', 'selectedSku', 'totalItems', 'requestObj', 'promoList', 'mainPageName', 'resetSearchKey'],
  data () {
    return {
      filterData: {},
      suggestionData: [],
      selectedCategories: [],
      searchKey: '',
      promoTypes: [],
      bulkActionOptions: JSON.parse(JSON.stringify(productListingConstants.bulkActions)),
      dialogData: {},
      openDialog: false,
      isOpenTableDialog: false,
      showTotalCount: false,
      isBulkArchive: false,
      selectedPromos: [],
      allValueObj: {
        name: this.$t('product-listing.all'),
        code: 'product-listing.all'
      },
      promoListFilterValues: [],
      salesOptionFilterValues: commonConstants.salesOption,
      salesOptionSelectedValue: [],
      salesOption: {
        b2cActivated: null,
        b2bActivated: null
      },
      selectedPromoText: '',
      bundlingFilterObj: {
        name: 'bundle_product.product_bundling',
        code: 'BUNDLE_PRODUCT'
      },
      selectedPickupPoints: {},
      openPickupPointPopUp: false,
      pickupPointFilterSelectedValues: ['All'],
      tickerOffSet: 0,
      toggleQrOnboardingMasking: false,
      route: null
    }
  },
  watch: {
    selectedStatus (val) {
      if (val !== null) {
        this.status = val
      }
    },
    searchData: {
      handler (searchData) {
        this.filterData.suggestionData = searchData.suggestionData
      },
      immediate: true,
      deep: true
    }
  },
  created () {
    mainTabObserver.addCallbackToMainTabObserver(this.setProperties)
    if (this.promoList && this.promoList.length) {
      if (commonActions.checkBundlingEligible()) {
        this.promoListFilterValues = [this.allValueObj, ...this.promoList, this.bundlingFilterObj]
      } else {
        this.promoListFilterValues = [this.allValueObj, ...this.promoList]
      }
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getUserAccessibilities', 'getBusinessPartner', 'getFeatureSwitchData']),
    cssVars () {
      return {
        '--tickerOffSet': `${this.tickerOffSet}px`
      }
    },
    showReset () {
      return this.showOrHideReset()
    },
    updatedBulkOptions () {
      let bulkOptions = this.bulkActionOptions
      if (this.pageActionsData.isProductSelected) {
        bulkOptions[0].childNodes[1].isDisabled = false
        bulkOptions[1].childNodes[0].isDisabled = false
      } else {
        bulkOptions[0].childNodes[1].isDisabled = true
        bulkOptions[1].childNodes[0].isDisabled = true
      }
      const accessibility = this.getUserAccessibilities
      if (accessibility && accessibility.get('STORE_PRODUCT_MANAGE-PRODUCT_BULK-ARCHIVE') === 'WRITE') {
        bulkOptions[1].childNodes[1].isDisabled = false
      }
      if (accessibility && !accessibility.get('STORE_PRODUCT_MANAGE-PRODUCT_BULK-ARCHIVE')) {
        bulkOptions[1].childNodes[1].isDisabled = true
      }
      if (accessibility && accessibility.get('STORE_PRODUCT_MANAGE-PRODUCT_ARCHIVE') === 'WRITE' && this.pageActionsData.isProductSelected) {
        bulkOptions[1].childNodes[0].isDisabled = false
      }
      if (accessibility && !accessibility.get('STORE_PRODUCT_MANAGE-PRODUCT_ARCHIVE')) {
        bulkOptions[1].childNodes[0].isDisabled = true
      }
      const isMassUploadEnabled = this.getFeatureSwitchData.externalBulkOtherMarketPlaceUploadEnabled
      const hasMassUploadPermission = accessibility && accessibility.get('STORE_PRODUCT_MASS-UPLOAD') === 'WRITE'
      
      if (isMassUploadEnabled && hasMassUploadPermission) {
        bulkOptions[3].childNodes[0].isDisabled = false
        bulkOptions[3].childNodes[1].isDisabled = false
      } else {
        bulkOptions = bulkOptions.filter(obj => obj.value !== 'massUpload')
      }
      if (accessibility && !accessibility.get('STORE_PRODUCT_MANAGE-PRODUCT_BULK-UPDATE')) {
        const filteredArray = bulkOptions.filter(function (obj) {
          return obj.name !== 'product-listing.update_using_excel'
        })
        bulkOptions = filteredArray
      }
      return bulkOptions
    },
    getStatusData () {
      if (this.isAmphiUser) {
        return this.searchData.statusData
      } else {
        return this.searchData.statusData.slice(0, 2)
      }
    },
    isB2bSeller () {
      return commonActions.isOnlyB2bSeller()
    },
    isMaximumProductLimitReached () {
      return commonActions.isMaximumProductLimitReached()
    },
    isPPAccessFeatureAndMultiPickupEnabled () {
      return commonActions.isPPAccessFeatureAndMultiPickupEnabled()
    }
  },
  beforeMount () {
    this.filterData = this.searchData
  },
  mounted () {
    this.setProperties()
    this.route = useRoute()
    this.trackUserAction('button_impression')
  },
  methods: {
    trackUserAction (event) {
      if (!this.showComponent('bulkAction')) {
        return
      }
      const originScreen = getOriginScreen(this.route)
      if (!originScreen) {
        return
      }
      refreshDataLayer()
      pushToDataLayer({
        event,
        params: {
          origin_screen: originScreen,
          component: getComponentName(this.route),
          cp1: 'view_mass_action',
        },
      })
    },
    setProperties () {
      if(document.getElementById('access-ticker')) {
        this.tickerOffSet = 60
      } else {
        this.tickerOffSet = 0
      }
    },
    itemSearch (data) {
      this.makeAction('filterActions', { type: 'searchText', data })
    },
    searchProducts () {
      const data = {
        'keyword': this.searchKey,
        'categoryCodes': this.selectedCategories.length === 1 && this.selectedCategories[0] === 'all' ? [] : this.selectedCategories,
        'pickupPointCodes': commonActions.isPPAccessFeatureAndMultiPickupEnabled() &&
          !commonActions.isPickupPointThresholdReached() &&
          !Object.keys(this.selectedPickupPoints).length ? useCommonStore().getUserDetails?.pickupPoints : Object.keys(this.selectedPickupPoints),
        'promoTypes': this.promoTypes.length === 1 && this.promoTypes[0] === 'product-listing.all' ? [] : this.promoTypes,
        'b2cActivated': this.salesOption.b2cActivated,
        'b2bActivated': this.salesOption.b2bActivated
      }
      this.makeAction('filterActions', { type: 'search', searchSuccessCB: this.searchSuccessCB, data })
    },
    makeAction (name, data) {
      this.$emit(name, data)
    },
    showComponent (name) {
      return this.components.includes(name)
    },
    resetFilters () {
      this.searchKey = ''
      this.selectedCategories = []
      this.selectedPickupPoints = {}
      this.pickupPointFilterSelectedValues = ['All']
      this.selectedPromos = []
      this.promoTypes = []
      this.status = ''
      this.filterData['searchKey'] = this.searchKey
      this.filterData = {...this.filterData}
      this.filterData.suggestionData = []
      this.showTotalCount = false
      this.salesOptionSelectedValue = []
      this.salesOption.b2cActivated = null
      this.salesOption.b2bActivated = null
      this.selectedPromoText = ''
      this.makeAction('filterActions', { type: 'resetFilter', data: true })
      this.makeAction('updateElementsHeight', false)
    },
    showOrHideReset () {
      return !!(((this.checkResetCondition('search', this.searchKey)) || this.showTotalCount) ||
        (this.checkResetCondition('category', this.selectedCategories.length)) ||
        (this.checkResetCondition('store', Object.keys(this.selectedPickupPoints).length)) ||
        (this.checkResetCondition('promo', this.promoTypes.length)))
    },
    checkResetCondition (compName, key) {
      return this.components.includes(compName) && key
    },
    getSelectedCategoryCode (data) {
      this.selectedCategories = data.selectedCategoryCodes
    },
    getSelectedProductName (searchData) {
      this.searchKey = searchData.searchKeyWord
      this.filterData['searchKey'] = this.searchKey
      if (searchData.isEnterPressed) {
        this.searchProducts()
      }
    },
    setPickUpPointCodes (fieldName) {
      let reqObjName = ''
      if (fieldName === 'selectedPromos') {
        reqObjName = 'promoTypes'
      }
      this[reqObjName] = []
      for (let i = 0; i < this[fieldName].length; i++) {
        this[reqObjName].push(this[fieldName][i])
      }
    },
    selectPickUpPoints (selectedItem, filterVarName) {
      if (selectedItem.includes('product-listing.all') && this[filterVarName].length) {
        this[filterVarName] = ['product-listing.all']
      } else {
        const allIndex = this[filterVarName].findIndex(obj => obj === 'product-listing.all')
        if (allIndex !== -1) {
          this[filterVarName].splice(allIndex, 1)
        }
      }
    },
    updateFilterName (typeOfDropdown) {
      let arraySelectedValues = []
      for (let i = 0; i < this.selectedPromos.length; i++) {
        arraySelectedValues.push(this.$t(this.promoListFilterValues.find((item) => item.code === this.selectedPromos[i]).name))
      }
      this[typeOfDropdown] = arraySelectedValues.toString()
    },
    getDialogMessage (msgText) {
      let dialogMessage = ''
      if (this.pageActionsData.lengthOfSelectedProducts === 1) {
        dialogMessage = `${this.$t(msgText)} ${this.pageActionsData.selectedProductName} ?`
      } else {
        dialogMessage = `${this.$t(msgText)} ${this.pageActionsData.lengthOfSelectedProducts} ${this.$t('product-listing.products')} ?`
      }
      return dialogMessage
    },
    getDialogMessageMpp(msgText) {
      return this.$t(msgText,{ ...{ count: this.pageActionsData.lengthOfSelectedProducts > 1 ? this.pageActionsData.lengthOfSelectedProducts : null } })
    },
    callOnSingleAction (data) {
      let dialogMessage = ''
      let confirmBtnText = ''
      let dialogBodyText = ''
      if (data === 'reActivate' || data === 'activate') {
        dialogMessage = this.isPPAccessFeatureAndMultiPickupEnabled ? this.getDialogMessageMpp('product-listing.activate-mpp') : this.getDialogMessage('product-listing.activate')
        confirmBtnText = 'product-listing.activate'
        dialogBodyText = this.isPPAccessFeatureAndMultiPickupEnabled ? this.$t('product-listing.activate-text-mpp') : this.$t('product-listing.activate-text')
      } else if (data === 'delete') {
        confirmBtnText = 'product-listing.delete'
        dialogMessage = this.getDialogMessage('product-listing.delete')
        dialogBodyText = this.$t('product-listing.delete-text')
      } else {
        // no action
      }
      this.dialogData = {
        type: 'alert',
        title: dialogMessage,
        text: dialogBodyText,
        cancelButtonText: this.$t('product-listing.cancel'),
        confirmButtonText: this.$t(confirmBtnText),
        confirmAction: this.productAction,
        data
      }
      this.openDialog = true
    },
    bulkAction (data) {
      switch (data) {
        case 'updateUsingExcel':
          this.$router.push({name: 'updateUploadTemplate'})
          break
        case 'usingBlibliTemplate':
          this.$router.push({name: 'UploadProduct'})
          break
        case 'usingOtherMarketplaceTemplate':
          this.$router.push({name: 'uploadFromMarketplace'})
          break
        case 'deleteSelected':
          this.deleteConfirm(data)
          break
        case 'downloadSelected':
          this.downloadConfirm(data)
          break
        case 'archiveUsingExcel':
          this.isBulkArchive = true
          break
        case 'createQr':
          this.$router.push({name: 'PromoteStoreHome'})
          break
        default:
          this.makeAction('pageActions', data)
          break
      }
    },
    downloadConfirm (data) {
      const selectedItems = this.tableItems.filter(item => this.selectedSku.includes(item.productSku))
      const promoItems = selectedItems.map(item => {
        if (item.promoBundling) {
          return {
            productName: item.productName,
            itemSku: item.productSku
          }
        }
      }).filter(item => item)
      if (promoItems.length) {
        this.isOpenTableDialog = true
        this.dialogData = {
          type: 'alert',
          title: this.$t('product-listing.dialog_property.download_confirm_title'),
          text: `${this.$t('product-listing.dialog_property.there_are')} <b>${promoItems.length}
            ${this.$t('product-listing.dialog_property.products')}</b> ${this.$t('product-listing.dialog_property.download_confirm_text')}`,
          columns: [{name: 'itemName', value: 'Product name'}, {name: 'itemSku', value: 'Blibli SKU'}],
          values: promoItems,
          cancelBtnText: this.$t('product-listing.dialog_property.CANCEL'),
          confirmBtnText: this.$t('product-listing.dialog_property.DOWNLOAD'),
          tableClass: 'promo-download',
          confirmAction: this.productAction,
          data
        }
      } else {
        this.makeAction('pageActions', data)
      }
    },
    deleteConfirm (data) {
      let dialogMessage = ''
      if (this.pageActionsData.lengthOfSelectedProducts === 1) {
        dialogMessage = `${this.$t('product-listing.archive_product.delete')} ${this.pageActionsData.selectedProductName} ?`
      } else {
        dialogMessage = `${this.$t('product-listing.archive_product.delete')} ${this.pageActionsData.lengthOfSelectedProducts} ${this.$t('product-listing.products')}?`
      }
      this.dialogData = {
        type: 'alert',
        title: this.isPPAccessFeatureAndMultiPickupEnabled ? this.getDialogMessageMpp('product-listing.dialog_property.archive_title_mpp') : dialogMessage,
        text: this.isPPAccessFeatureAndMultiPickupEnabled ? this.$t('product-listing.dialog_property.archive_text_mpp') : this.$t('product-listing.archive_product.body_text'),
        cancelButtonText: this.$t('product-listing.cancel'),
        confirmButtonText: this.$t('product-listing.archive_product.delete'),
        confirmAction: this.productAction,
        data
      }
      this.openDialog = true
    },
    productAction (response) {
      this.openDialog = false
      this.isOpenTableDialog = false
      const data = response.data
      if (response.type !== 'cancel') {
        this.makeAction('pageActions', data)
      }
    },
    closeBulkUpload (bulkType) {
      this[bulkType] = false
    },
    searchSuccessCB () {
      this.showTotalCount = true
      this.makeAction('updateElementsHeight', true)
    },
    selectedSalesOption (salesOption) {
      if (salesOption[0] === 'All' || !salesOption.length) {
        this.salesOption.b2cActivated = null
        this.salesOption.b2bActivated = null
      } else if (salesOption[0] === 'Blibli') {
        this.salesOption.b2cActivated = true
        this.salesOption.b2bActivated = false
      } else if (salesOption[0] === 'BFB') {
        this.salesOption.b2cActivated = false
        this.salesOption.b2bActivated = true
      } else {
        this.salesOption.b2cActivated = true
        this.salesOption.b2bActivated = true
      }
    },
    togglePickupPointPopup () {
      this.openPickupPointPopUp = !this.openPickupPointPopUp
    },
    savePickupPointsFromPopup (pickupPointsObj) {
      this.selectedPickupPoints = pickupPointsObj
      if (Object.keys(this.selectedPickupPoints).length) {
        this.pickupPointFilterSelectedValues = Object.values(this.selectedPickupPoints).map(obj => obj.name)
      } else {
        this.pickupPointFilterSelectedValues = ['All']
      }
    },
    qrOnboardingMasking(boolVal) {
      this.toggleQrOnboardingMasking = boolVal
    }
  },
  components: {
    SearchComponent,
    CategoryFilter,
    ProductCreation,
    UserPicPickupPointPopup,
    BulkActions,
    TableDialog,
    BulkArchive,
    DlsDialogBox,
    BliIconSiSearch,
    BliDropdown,
    BliDropdownTrigger,
    BliLists,
    BliList,
    BliSearchBar,
    BliTextField,
    BliButton,
    BliTooltip,
    ProductLimitTooltip
  }
}
