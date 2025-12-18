import { mapState } from 'pinia'
import { useCommonStore } from '@vue3/store/module/common-store'

import CategoryFilter from '@vue3/components/product-listing/filters/CategoryFilter'
import ProductQrTableComponent from '@vue3/components/qr-code/ProductQrTableComponent'
import commonActions from '@vue3/utils/common-actions.js'
import raProductConstants from '@vue3/app-constants/ra-product-constants'
import qrService from '@vue3/utils/qrCode/QR-service.js'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliSearchBar from '@blibli/blue.search-bar/dist/search-bar/blue/SearchBar'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliDropdown from '@blibli/blue.dropdown/dist/dropdown/blue/Dropdown'
import BliDropdownTrigger from '@blibli/blue.dropdown/dist/dropdown/blue/DropdownTrigger'
import BliList from '@blibli/blue.lists/dist/lists/blue/List'
import BliLists from '@blibli/blue.lists/dist/lists/blue/Lists'
import BliEmptyState from '@blibli/blue.empty-state/dist/empty-state/blue/EmptyState'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import BliIconSiAlert from '@blibli/blue-dls-library-icon/dist/Alert'

export default {
  name: 'ProductQrTable',
  props: ['productTableData', 'selectedProductQrType', 'pageName', 'categoryCodeName', 'l3ApiSuccess', 'selectedProducts'],
  data () {
    return {
      selectedCategories: [],
      callOnDebounce: '',
      searchKeyword: '',
      selectedPickUpPoint: [],
      allValueObj: {
        name: this.$t('product-listing.all'),
        code: this.$t('product-listing.all')
      },
      pickUpPointFilterValues: [],
      selectedFilterData: false,
      callOnPickupPointDebounce: '',
      searchKeyForPickupPoint: '',
      searchKey: 0
    }
  },
  watch: {
    getAllPickupPoints () {
      this.updatePickupPointFilterValue()
    }
  },
  created () {
    this.callOnDebounce = commonActions.debounce(this.handleSearch, 300)
    this.callOnPickupPointDebounce = commonActions.debounce(this.searchPickUpPoints, 300)
    this.callActions()
  },
  mounted () {
    this.updatePickupPointFilterValue()
  },
  computed: {
    ...mapState(useCommonStore , [
      'getAllPickupPoints',
      'getUserDetails',
      'getFeatureSwitchData'
    ]),
    showResetButton () {
      return this.searchKeyword.length || this.selectedCategories.length || this.selectedPickUpPoint.length
    },
    getTotalProductAndVariantSelectedCounts () {
      return qrService.getTotalProductAndVariantSelectedCounts(this.selectedProducts)
    },
    getMaxSelectionStatus () {
      const totalSelectedCount = this.getTotalProductAndVariantSelectedCounts
      this.$emit('maxSelectionThresholdReached', totalSelectedCount > parseInt(this.getFeatureSwitchData.qrSelectionThreshold, 10))
      return totalSelectedCount >= parseInt(this.getFeatureSwitchData.qrSelectionThreshold, 10)
    }
  },
  methods: {
    getPickUpPoints () {
      this.searchKeyForPickupPoint = ''
      this.searchPickUpPoints()
    },
    addProduct () {
      this.$router.push({ path: 'CreateNewProduct' })
    },
    updatePickupPointFilterValue () {
      this.pickUpPointFilterValues = [this.allValueObj, ...this.getAllPickupPoints.content]
    },
    getVariantData (productObject) {
      this.$emit('getVariantData', productObject)
    },
    setSelectedCategoryCode (data) {
      this.selectedCategories = data.selectedCategoryCodes
      this.callActions(this.selectedCategories, this.categoryCodeName)
    },
    handleSearch () {
      this.callActions(this.searchKeyword, 'searchKey')
    },
    callActions (type, filterName) {
      this.selectedFilterData = this.showResetButton
      this.$emit('callActions', type, filterName)
    },
    searchPickUpPoints () {
      const pickUpPoints = JSON.parse(JSON.stringify(this.getAllPickupPoints.content))
      pickUpPoints.unshift(this.allValueObj)
      const requestBody = JSON.parse(JSON.stringify(raProductConstants.pickupPointRequestBody))
      requestBody.keyword = this.searchKeyForPickupPoint
      requestBody.businessPartnerCode = this.getUserDetails?.mode.code
      requestBody.defaultAddress = null
      useCommonStore().getAllPickupPointDetails({
        requestBody,
        params: {
          page: 0,
          size: 100
        },
        vm: this
      })
    },
    selectPickUpPoints (selectedItem) {
      if (selectedItem.name === this.$t('product-listing.all') && this.selectedPickUpPoint.length) {
        this.selectedPickUpPoint = [this.$t('product-listing.all')]
      } else {
        const allIndex = this.selectedPickUpPoint.findIndex(obj => obj === this.$t('product-listing.all'))
        if (allIndex !== -1) {
          this.selectedPickUpPoint.splice(allIndex, 1)
        }
      }
      const pickUpPoints = []
      for (let i = 0; i < this.selectedPickUpPoint.length; i++) {
        pickUpPoints.push(this.selectedPickUpPoint[i])
      }
      const filteredPickUpPoints = (pickUpPoints.length === 1 && pickUpPoints[0] === this.$t('product-listing.all')) ? [] : pickUpPoints
      this.callActions(filteredPickUpPoints, 'pickupPointCodes')
    },
    selectItem (variantData, totalItems) {
      this.$emit('selectItem', variantData, totalItems)
    },
    selectProduct (product) {
      this.$emit('selectProduct', product)
    },
    selectAllProducts () {
      this.$emit('selectAllProducts')
    },
    resetFilters () {
      this.searchKeyword = ''
      this.selectedCategories = []
      this.selectedPickUpPoint = []
      this.$emit('resetFilters')
    }
  },
  components: {
    BliBanner,
    BliSearchBar,
    BliTextField,
    BliDropdown,
    BliList,
    BliLists,
    BliDropdownTrigger,
    CategoryFilter,
    BliButton,
    BliEmptyState,
    ProductQrTableComponent,
    BliTooltip,
    BliIconSiAlert
  }
}
