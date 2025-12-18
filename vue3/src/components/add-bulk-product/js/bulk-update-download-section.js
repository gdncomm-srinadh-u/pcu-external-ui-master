import {mapState} from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'

import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliRadio from '@blibli/blue.radio/dist/radio/blue/Radio'
import BliIconSiDownload from '@blibli/blue-dls-library-icon/dist/Download'
import BliDropdown from '@blibli/blue.dropdown/dist/dropdown/blue/Dropdown'
import BliDropdownTrigger from '@blibli/blue.dropdown/dist/dropdown/blue/DropdownTrigger'
import BliLists from '@blibli/blue.lists/dist/lists/blue/Lists'
import BliList from '@blibli/blue.lists/dist/lists/blue/List'
import BliSearchBar from '@blibli/blue.search-bar/dist/search-bar/blue/SearchBar'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'

import CategoryFilter from '@vue3/components/product-listing/filters/CategoryFilter'
import commonAction from '@vue3/utils/common-actions'
import raProductConstants from '@vue3/app-constants/ra-product-constants'
import productListingConstants from '@vue3/app-constants/product-listing-constants'
import UserPicPickupPointPopup from '@vue3/components/product-listing/components/UserPicPickupPointPopup'

export default {
  name: 'bulkUpdatePopup',
  props: ['requestObj'],
  data () {
    return {
      bulkUpdateOptions: JSON.parse(JSON.stringify(raProductConstants.bulkUpdateOptions)),
      selectedValue: 'regular',
      promoTypes: [],
      promoTypeList: JSON.parse(JSON.stringify(productListingConstants.promoTypesForListing)),
      priceEditableInfoList: productListingConstants.priceEditableInfoList,
      deleteEditableInfoList: productListingConstants.deleteEditableInfoList,
      basicInfoEditableInfoList: productListingConstants.basicInfoEditableInfoList,
      allValueObjPromo: {
        name: 'product-listing.all',
        code: 'product-listing.all'
      },
      selectedCategories: ['all'],
      selectedPickUpPoint: {},
      selectedPickUpPointName: this.$t('product-listing.all'),
      selectedPromos: [this.$t('product-listing.all')],
      promoListFilterValues: [],
      selectedCategoryDetails: {},
      openPickupPointPopUp: false,
    }
  },
  created () {
    this.init()
  },
  computed: {
    ...mapState(useCommonStore, ['getUserDetails', 'getBusinessPartner', 'getFeatureSwitchData', 'getUserAccessibilities', 'isMode', 'isMultiMode', 'getTemplateDownloadPathMap'])
  },
  methods: {
    init () {
      this.bulkUpdateOptions.instore.isShown = useCommonStore().getBusinessPartner.company.offlineToOnlineFlag &&
        this.getUserAccessibilities.get('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE_CHANGE-DATA') && !commonAction.isBasicInfoBulkUpdateEligible()
      const isValidSellerForVat = (useCommonStore().getUserDetails.customFields?.commissionType === 'TD' || useCommonStore().getUserDetails.customFields?.commissionType === 'TC')
      this.bulkUpdateOptions.vat.isShown = useCommonStore().getUserDetails && useCommonStore().getUserDetails.customFields && isValidSellerForVat && this.isMultiMode
      this.bulkUpdateOptions.basicInfo.isShown = commonAction.isBasicInfoBulkUpdateEligible()
      this.bulkUpdateOptions.logistic.isDisabled = !this.getFeatureSwitchData.logisticBulkUpdateSwitch
      this.bulkUpdateOptions.delete.isShown = commonAction.checkMultiPickupEnabled()
      this.setPromoTypes()
    },
    togglePickupPointPopup () {
      this.openPickupPointPopUp = !this.openPickupPointPopUp
    },
    savePickupPointsFromPopup (pickupPointsObj) {
      this.selectedPickUpPoint = pickupPointsObj
      if (Object.keys(this.selectedPickUpPoint).length) {
        this.selectedPickUpPointName = Object.values(this.selectedPickUpPoint).map(obj => obj.name)
      } else {
        this.selectedPickUpPointName = ['All']
      }
    },
    getUpdatedOptions (options) {
      const bulkOptions = []
      Object.keys(options).forEach(item => {
        if (options[item].isShown) {
          bulkOptions.push(options[item])
        }
      })
      return bulkOptions
    },
    downloadTemplateByType (selectedOption) {
      switch (selectedOption) {
        case 'logistic': {
          this.downloadLogisticTemplateAPI()
          break
        }
        case 'instore': {
          this.downloadStaticTemplate('BulkInstoreUpdateTemplate.xlsx', this.getTemplateDownloadPathMap.INSTORE)
          break
        }
        case 'vat': {
          this.downloadStaticTemplate('VAT_bulk_upload_template.xlsx', this.getTemplateDownloadPathMap.VAT)
          break
        }
        case 'delete': {
          this.downloadStaticTemplate('cnc-bulk-delete-template.xlsx', this.getTemplateDownloadPathMap.L5_DELETE)
          break
        }
        default: {
          break
        }
      }
    },
    downloadLogisticTemplateAPI () {
      useCommonStore().mutateTextLoader(true)
      productListingStore().getLogisticTemplate({
        params: {
          merchantCode: this.getBusinessPartner.businessPartnerCode,
          merchantDeliveryType: this.getBusinessPartner.company.merchantDeliveryType
        },
        successCB: this.downloadLogisticTemplateAPISuccess
      })
    },
    base64ToArrayBuffer (base64) {
      const binaryString = window.atob(base64)
      const len = binaryString.length
      const bytes = new Uint8Array(len)
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i)
      }
      return bytes.buffer
    },
    downloadLogisticTemplateAPISuccess (response) {
      useCommonStore().mutateTextLoader(false)
      let binaryArray = []
      binaryArray = this.base64ToArrayBuffer(response.body.value.content)
      const base64 = btoa(new Uint8Array(new Uint8Array(binaryArray)).reduce(
        function (data, byte) {
          return data + String.fromCharCode(byte)
        },
        ''
      ))
      const url = `data:application/vnd.ms-excel;base64,${base64}`
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `${response.body.value.name}.xlsx`)
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    },
    downloadStaticTemplate (downloadName, downloadPath) {
      const staticImagePath = commonAction.getStaticImgURL()
      const link = document.createElement('a')
      link.href = `${staticImagePath}${downloadPath}`
      link.download = downloadName
      link.click()
      commonAction.showDLSToaster(this, 'success', this.$t('product-listing.bulk_update.template_download_success'))
    },
    setPromoTypes () {
      const indexOfWholeSale = this.promoTypeList.findIndex(item => item.code === 'WHOLESALE')
      const indexOfInStore = this.promoTypeList.findIndex(item => item.code === 'INSTORE')
      if (!this.getFeatureSwitchData.enableWholesaleAndPromoFilters && indexOfWholeSale !== -1) {
        this.promoTypeList.splice(0, 2)
      }
      if (!this.getBusinessPartner.company.offlineToOnlineFlag && indexOfInStore !== -1) {
        this.promoTypeList.splice(this.promoTypeList.length - 1, 1)
      }
      this.promoListFilterValues = [this.allValueObjPromo, ...this.promoTypeList]
    },
    setSelectedCategoryCode (data) {
      this.selectedCategories = data.selectedCategoryCodes
      this.selectedCategoryDetails = data.selectedCategoryDetails
    },
    selectedFilterValue (selectedItem, filterVarName) {
      if (selectedItem === 'product-listing.all' && this[filterVarName].length) {
        if (filterVarName === 'selectedPromos') {
          this[filterVarName] = [this.$t('product-listing.all')]
        } else {
          this[filterVarName] = ['product-listing.all']
        }
      } else {
        const allIndex = this[filterVarName].findIndex(obj => obj === this.$t('product-listing.all') || obj === 'product-listing.all')
        if (allIndex !== -1) {
          this[filterVarName].splice(allIndex, 1)
        }
      }
    },
    setSelectedPromos () {
      let arraySelectedValues = []
      for (let i = 0; i < this.selectedPromos.length; i++) {
        arraySelectedValues.push(this.promoListFilterValues.find((item) => (this.$t(item.name) === this.selectedPromos[i])))
      }
      this.promoTypes = arraySelectedValues.map(item => item.code)
    },
    downloadRegularTemplate () {
      const downloadRequestBody = {
        archived: false,
        inStock: null,
        keyword: '',
        productSkus: [],
        sortField: '',
        sortOrder: 'DESC',
        suspended: null,
        merchantCode: this.getBusinessPartner.businessPartnerCode,
        categoryCodes: this.selectedCategories.length === 1 && this.selectedCategories[0] === 'all' ? [] : this.selectedCategories,
        pickupPointCodes: Object.keys(this.selectedPickUpPoint),
        promoTypes: this.promoTypes.length === 1 && this.promoTypes[0] === 'product-listing.all' ? [] : this.promoTypes
      }
      useCommonStore().mutateTextLoader(true)
      const apiDetails = {
        requestBody: downloadRequestBody,
        params: {
          isOnlyExternalUser: (this.isMode('STORE') && !this.isMultiMode)
        },
        vm: this
      }
      if (this.selectedValue === 'basicInfo') {
        productListingStore().downloadAllProductsWithBasicInfo({apiDetails})
      } else {
        productListingStore().downloadAllProducts({apiDetails})
      }
    },
    checkDownloadInQueue () {
      useCommonStore().mutateTextLoader(true)
      productListingStore().checkBulkProcessInQueue({
        params: {bulkProcessType: this.selectedValue === 'basicInfo' ? 'PRODUCT_BASIC_INFO' : 'PRODUCT', type: 'DOWNLOAD'},
        successCB: this.checkBulkProcessInQueueSuccess,
        vm: this
      })
    },
    checkBulkProcessInQueueSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      if (response && response.value && !response.value.pendingRequestsCount) {
        this.downloadRegularTemplate()
      } else {
        commonAction.showDLSToaster(this, 'danger', this.$t('product-listing.bulk-download-error'))
      }
    },
    resetFilterOnChangeBulkOption () {
      if (this.selectedValue === 'basicInfo' || this.selectedValue === 'regular') {
        this.allValueObjPromo = {
          name: 'product-listing.all',
          code: 'product-listing.all'
        }
        this.selectedCategories = ['all']
        this.selectedPickUpPoint = {}
        this.selectedPickUpPointName = this.$t('product-listing.all')
        this.selectedPromos = [this.$t('product-listing.all')]
        this.promoListFilterValues = []
        this.selectedCategoryDetails = {}
        this.setPromoTypes()
      }
    }
  },
  components: {
    BliButton,
    BliRadio,
    BliIconSiDownload,
    BliDropdown,
    BliDropdownTrigger,
    BliLists,
    BliList,
    BliSearchBar,
    BliTextField,
    BliBadge,
    CategoryFilter,
    UserPicPickupPointPopup
  }
}
