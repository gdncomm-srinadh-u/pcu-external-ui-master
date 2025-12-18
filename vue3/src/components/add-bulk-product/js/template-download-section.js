import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'

import BliRadio from '@blibli/blue.radio/dist/radio/blue/Radio'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliIconSiDownload from '@blibli/blue-dls-library-icon/dist/Download'
import BliDropdown from '@blibli/blue.dropdown/dist/dropdown/blue/Dropdown'
import BliDropdownTrigger from '@blibli/blue.dropdown/dist/dropdown/blue/DropdownTrigger'
import BliLists from '@blibli/blue.lists/dist/lists/blue/Lists'
import BliList from '@blibli/blue.lists/dist/lists/blue/List'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'

import ClickOutside from '@vue3/directives/click-outside'
import ProductListingUtils from '@vue3/utils/product-listing-utils'
import commonConstants from '@vue3/app-constants/common-constants.js'
import ExcludedCategoryPopUp from '@vue3/components/add-bulk-product/ExcludedCategoryPopUp'
import commonAction from '@vue3/utils/common-actions'
import formTrackerData from '@vue3/utils/form-trackers-data.js'

export default {
  name: 'TemplateDownloadSection',
  data () {
    return {
      catalogId: '',
      categoryData: {0: [], 1: [], 2: []},
      selectedCategoryName: {en: [], id: []},
      categorySelected: [],
      selectedCategoryCode: [],
      parentIndex: '',
      childIndex: '',
      childCount: '',
      selectedCatData: {},
      tutorialUrl: commonConstants.bulk_upload_tutorial,
      isOpenExcludedCategoryPopUp: false,
      selectedRadioIndex: 0
    }
  },
  setup() {
    const useCommonStores = useCommonStore()
    
    return {
      useCommonStores
    }
  },
  mounted () {
    this.getCatalogId()
    this.updateTemplateBanner(this.selectedRadioIndex === 0)
  },
  computed: {
    ...mapState(useCommonStore, ['getLanguageKey', 'getAddProductId', 'getUserDetails', 'getBusinessPartner', 'getFeatureSwitchData']),

    checkCncMultipp () {
      const bpValidations = this.getBusinessPartner && this.getBusinessPartner.company
      return bpValidations && this.isCncMerchant
    },
    isCncMerchant () {
      return (this.getFeatureSwitchData.multiPickupPointEnabled && (this.getBusinessPartner.company.cncActivated ||
        (this.getBusinessPartner.multiDefaultAddressFlag && (this.getBusinessPartner.company.merchantType === 'CM' || this.getBusinessPartner.company.merchantType === 'CC')))) ||
        commonAction.isMppForWHEnabled()
    },
    bulkTemplateVersion () {
      return commonAction.bulkTemplateInfo().version
    },
  },
  watch: {
    'getLanguageKey' (newVal, oldVal) {
      if (newVal !== oldVal) {
        for (let i = 0; i < this.selectedCategoryName[newVal].length; i++) {
          this.categorySelected[i][0] = this.selectedCategoryName[newVal][i]
        }
      }
    },
    selectedRadioIndex(newValue) {
      this.updateTemplateBanner(newValue === 0)
    }
  },
  methods: {
    updateTemplateBanner(value) {
      this.$emit('isTemplateBannerEnable', value)
    },
    getCatalogId () {
      this.useCommonStores.mutateTextLoader(true)
      useCommonStore().getCatalogData({
        'success': this.callOnCatalogIdSuccess,
        vm: this
      })
    },
    callOnCatalogIdSuccess (response) {
      this.useCommonStores.mutateTextLoader(false)
      this.catalogId = response[0].id
      this.parentIndex = -1
      this.getSubcategoryDetails(-1)
    },
    getSubcategoryDetailsSuccess (response) {
      this.useCommonStores.mutateTextLoader(false)
      if (parseInt(this.parentIndex, 10) < 2 || response.length) {
        this.categoryData[parseInt(this.parentIndex, 10) + 1] = response
      }
      this.categoryData = JSON.parse(JSON.stringify(this.categoryData))
      this.setSelectedCatName()
      if (this.parentIndex !== -1) {
        this.resetCategoryDataNew(parseInt(this.parentIndex, 10) + 1)
      }
    },
    setSelectedCatName () {
      if (this.parentIndex !== -1 && this.childIndex !== '') {
        this.selectedCategoryName['en'][this.parentIndex] = this.categoryData[this.parentIndex][this.childIndex].nameEnglish ||
        this.categoryData[this.parentIndex][this.childIndex].name
        this.selectedCategoryName['id'][this.parentIndex] = this.categoryData[this.parentIndex][this.childIndex].name
        this.selectedCatData = this.categoryData[this.parentIndex][this.childIndex]
        this.selectedCategoryCode[this.parentIndex] = this.categoryData[this.parentIndex][this.childIndex].categoryCode
      }
    },
    resetCategoryDataNew (index) {
      const length = Object.keys(this.categoryData).length
      for (let i = index; i < length; i++) {
        if (i !== index || !this.childCount) {
          this.categoryData[i] = []
        }
        this.categorySelected[i] = []
        this.selectedCategoryName['en'][i] = null
        this.selectedCategoryName['id'][i] = null
        if (i > 2 && !this.categoryData[i].length) {
          delete this.categoryData[i]
        }
      }
    },
    getSubcategoryDetails (parentIndex, childIndex) {
      this.parentIndex = parentIndex
      this.childIndex = childIndex
      let parentId
      if (parentIndex !== -1) {
        this.childCount = this.categoryData[parentIndex][this.childIndex].childCount
        parentId = this.categoryData[parentIndex][this.childIndex].id
      }
      const data = {
        'catalogType': 'MASTER_CATALOG',
        'catalogId': this.catalogId,
        'filterType': 'ACTIVE',
        'parentId': parentId || '  '
      }
      this.useCommonStores.mutateTextLoader(true)
      productListingStore().getSubcategoryDetails({
        'reqBody': data,
        'success': this.getSubcategoryDetailsSuccess,
        vm: this
      })
    },
    checkIsCategoryDisabled (index) {
      const categoryInfo = Object.values(this.categoryData)
      return index !== '0' && !categoryInfo[parseInt(index, 10)].length
    },
    downloadCategoryTemplate () {
      this.useCommonStores.mutateTextLoader(true)
      productListingStore().templateDownload({
        params: {'categoryId': this.selectedCatData.id},
        successCB: this.callOnTemplateDownloadSuccess,
        failureCB: this.callOnTemplateDownloadFailure,
        vm: this
      })
    },
    callOnTemplateDownloadSuccess (response) {
      this.useCommonStores.mutateTextLoader(false)
      const categoryName = this.selectedCatData.name.split(' ').join('_')
      ProductListingUtils.downloadExcelFile(response.body, `${categoryName}_template.xlsx`)
      formTrackerData.addBulkProduct('bulk-category-template-success', 'bulk', 'step1',
        'category-template-download-success', [{'id': this.selectedCategoryCode.toString(),
          'cd_1': this.selectedCategoryName[this.getLanguageKey]?.toString(),
          'cd_3': this.getAddProductId}])
      commonAction.showDLSToaster(this, 'success', this.$t('ra_product.dowload_success_toaster'))
    },
    callOnTemplateDownloadFailure (error, vm) {
      this.useCommonStores.mutateTextLoader(false)
      formTrackerData.addBulkProduct('bulk-category-template-fail', 'bulk', 'step1',
        'category-template-download-fail', [{'id': this.selectedCategoryCode.toString(),
          'cd_1': this.selectedCategoryName[this.getLanguageKey]?.toString(),
          'cd_3': this.getAddProductId}])
      commonAction.apiFailureDLSToaster(error, vm)
    },
    getExcludedCategoryPopUp () {
      this.useCommonStores.mutateTextLoader(true)
      productListingStore().getCategoryListForGenericTemplates({
        'params': {'genericTemplateEligible': false},
        'successCB': this.excludedCategoryPopUpSuccess,
        'vm': this
      })
    },
    excludedCategoryPopUpSuccess (content) {
      this.useCommonStores.mutateTextLoader(false)
      productListingStore().mutateCategoryListForGenericTemplate(content)
      this.toggleExcludedCategoryPopUp()
      if (this.isOpenExcludedCategoryPopUp) {
        formTrackerData.addBulkProduct('bulk-excluded-category-click-here', 'bulk', 'step1', 'excluded-category', [{'id': '', 'cd_3': this.getAddProductId}])
      }
    },
    toggleExcludedCategoryPopUp () {
      this.isOpenExcludedCategoryPopUp = !this.isOpenExcludedCategoryPopUp
    },
    downloadGenericTemplate () {
      this.useCommonStores.mutateTextLoader(true)
      productListingStore().genericTemplateDownload({
        successCB: this.genericTemplateDownloadSuccess,
        failureCB: this.genericTemplateDownloadFailure,
        vm: this
      })
    },
    genericTemplateDownloadSuccess (response) {
      this.useCommonStores.mutateTextLoader(false)
      if (response.errorMessage && response.errorMessage === 'Unspecified error :Download is in progress') {
        const message = this.$t('add-bulk-product.file-in-progress')
        formTrackerData.addBulkProduct('bulk-unified-template-fail', 'bulk', 'step1', 'unified-template-download-fail', [{'id': '', 'cd_3': this.getAddProductId}])
        commonAction.showNewToaster('error', message)
      } else {
        const downloadTemplate = commonAction.getStaticImgURL() + response.value.filePath
        const link = document.createElement('a')
        link.href = downloadTemplate
        link.click()
        formTrackerData.addBulkProduct('bulk-unified-template-success', 'bulk', 'step1', 'unified-template-download-success', [{'id': '', 'cd_3': this.getAddProductId}])
        commonAction.showDLSToaster(this, 'success', this.$t('ra_product.dowload_success_toaster'))
      }
    },
    genericTemplateDownloadFailure (error, vm) {
      this.useCommonStores.mutateTextLoader(false)
      formTrackerData.addBulkProduct('bulk-unified-template-fail', 'bulk', 'step1', 'unified-template-download-fail', [{'id': '', 'cd_3': this.getAddProductId}])
      commonAction.apiFailureDLSToaster(error, vm)
    },
    downloadMultiPpTemplate () {
      this.useCommonStores.mutateTextLoader(true)
      productListingStore().downloadMultiPpTemplate({vm: this})
    },
    seeTutorialTracker () {
      formTrackerData.addBulkProduct('bulk-tutorial-click-here', 'bulk', 'step1', 'tutorial', [{'id': '', 'cd_3': this.getAddProductId}])
    }
  },
  directives: {
    ClickOutside
  },
  components: {
    ExcludedCategoryPopUp,
    BliDropdown,
    BliDropdownTrigger,
    BliLists,
    BliList,
    BliRadio,
    BliButton,
    BliIconSiDownload,
    BliBadge
  }
}
