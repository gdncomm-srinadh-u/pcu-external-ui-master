import { mapState } from 'pinia'
import { useCommonStore } from '@vue3/store/module/common-store'

import pickupPointTable from '@vue3/components/qr-code/PickupPointTable'
import promoteStoreConstants from '@vue3/app-constants/qr-code-constants'
import commonActions from '@vue3/utils/common-actions'

import BliDropdown from '@blibli/blue.dropdown/dist/dropdown/blue/Dropdown'
import BliEmptyState from '@blibli/blue.empty-state/dist/empty-state/blue/EmptyState'
import BliDropdownTrigger from '@blibli/blue.dropdown/dist/dropdown/blue/DropdownTrigger'
import BliLists from '@blibli/blue.lists/dist/lists/blue/Lists'
import BliList from '@blibli/blue.lists/dist/lists/blue/List'
import BliSearchBar from '@blibli/blue.search-bar/dist/search-bar/blue/SearchBar'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliTabs from '@blibli/blue.tabs/dist/tabs/blue/Tabs'
import BliTab from '@blibli/blue.tabs/dist/tabs/blue/Tab'
import BliCheckbox from '@blibli/blue.checkbox/dist/checkbox/blue/Checkbox'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliIconSiAlert from '@blibli/blue-dls-library-icon/dist/Alert'

export default {
  name: 'qrPickupPoint',
  props: ['selectedPickupPointsObj', 'pickupPointApiSuccess', 'selectedFilters'],
  data () {
    return {
      cncFilterData: promoteStoreConstants.cncFilter,
      storeTabs: promoteStoreConstants.qrPickupPointTabs,
      selectedPickupPoints: {},
      selectAll: false,
      callOnDebounce: '',
      selectedFilterData: {
        cncFilter: [{
          text: '',
          value: ''
        }],
        ppSearchValue: '',
        selectedTab: 0
      },
      isPartiallySelected: false
    }
  },
  created () {
    this.callOnDebounce = commonActions.debounce(this.updateStoreList, 300)
  },
  mounted () {
    this.init()
  },
  watch: {
    currentSelectedPickupPoints () {
      this.selectAll = this.currentSelectedPickupPoints.length !== 0
      this.isPartiallySelected = this.selectAll && this.currentSelectedPickupPoints.length < this.getCountsBasedOnTab.content.length
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getPickupPointList', 'getFbbPickupPointList', 'getFeatureSwitchData', 'getBusinessPartner']),
    getCountsBasedOnTab () {
      if (this.selectedFilterData.selectedTab === 1) {
        return this.getFbbPickupPointList
      } else {
        return this.getPickupPointList
      }
    },
    isFbbSeller () {
      return commonActions.isFbbSeller()
    },
    checkMaxSelectionLimit () {
      return Object.keys(this.selectedPickupPoints).length >= parseInt(this.getFeatureSwitchData.qrSelectionThreshold, 10)
    },
    selectAllTotalItemsCount () {
      return Object.keys(this.selectedPickupPoints).length
    },
    currentSelectedPickupPoints () {
      return this.getCountsBasedOnTab.content.filter((item) => this.selectedPickupPoints[item.code]).map((item) => item.code)
    },
    showResetButton () {
      return this.selectedFilterData.ppSearchValue?.length || (this.selectedFilterData.cncFilter?.length && this.selectedFilterData?.cncFilter[0].text)
    }
  },
  methods: {
    updateStoreList (data) {
      if (data === 'cncFilter' && this.selectedFilterData.cncFilter.length && this.selectedFilterData.cncFilter[0].text === '' && this.selectedFilterData.cncFilter[0].value === '') {
        return
      }
      
      if (data) {
        if(!this.selectedFilterData.cncFilter.length) {
          this.selectedFilterData.cncFilter = [{
            text: '',
            value: ''
          }]
        }
      }
      this.$emit('fetchStoreQrList', this.selectedFilterData)
    },
    resetSelectedData () {
      this.selectedFilterData = {
        cncFilter: [{
          text: '',
          value: ''
        }],
        ppSearchValue: '',
        selectedTab: 0
      }
      this.selectedPickupPoints = {}
      this.updateSelectedPickupPointsForRequest()
    },
    ppTabClick (currentTab) {
      this.resetSelectedData()
      this.selectedFilterData.selectedTab = currentTab
      this.updateStoreList()
    },
    selectPickupPoint (selectedPickupData) {
      if (this.selectedPickupPoints[selectedPickupData.code]) {
        delete this.selectedPickupPoints[selectedPickupData.code]
      } else {
        this.selectedPickupPoints[selectedPickupData.code] = selectedPickupData
      }
      this.selectedPickupPoints = JSON.parse(JSON.stringify(this.selectedPickupPoints))
      this.updateSelectedPickupPointsForRequest()
    },
    toggleSelectAll () {
      this.getCountsBasedOnTab.content.forEach((item) => {
        if (!this.selectAll && this.selectedPickupPoints[item.code]) {
          delete this.selectedPickupPoints[item.code]
        } else if (this.selectAll && !this.selectedPickupPoints[item.code]) {
          if (Object.keys(this.selectedPickupPoints).length >= parseInt(this.getFeatureSwitchData.qrSelectionThreshold, 10)) {
            return
          }
          this.selectedPickupPoints[item.code] = item
        }
      })
      this.selectedPickupPoints = JSON.parse(JSON.stringify(this.selectedPickupPoints))
      this.updateSelectedPickupPointsForRequest()
    },
    updateSelectedPickupPointsForRequest () {
      const ppData = this.selectedPickupPoints
      this.$emit('selectedPickupPoints', ppData)
    },
    init () {
      const text = `product-listing.${this.selectedFilters?.cncActivated === 'true'? 'active': 'inactive-label'}`
      this.selectedFilterData = {
        cncFilter: [{
          text: this.selectedFilters?.cncActivated === null ? '' : text,
          value: this.selectedFilters?.cncActivated === null ? '' : this.selectedFilters?.cncActivated
        }],
        ppSearchValue: this.selectedFilters.keyword,
        selectedTab: 0
      }
      if (this.selectedPickupPointsObj) {
        this.selectedPickupPoints = JSON.parse(JSON.stringify(this.selectedPickupPointsObj))
      }
    },
    resetFilters () {
      this.selectedFilterData = {
        cncFilter: [{
          text: '',
          value: ''
        }],
        ppSearchValue: '',
        selectedTab: 0
      }
      this.updateStoreList()
    },
    setPickupPoint () {
      window.location.href = `${window.location.origin}/store/address/create`
    }
  },
  components: {
    pickupPointTable,
    BliDropdown,
    BliDropdownTrigger,
    BliLists,
    BliList,
    BliSearchBar,
    BliTextField,
    BliCheckbox,
    BliTab,
    BliTabs,
    BliTooltip,
    BliButton,
    BliEmptyState,
    BliIconSiAlert
  }
}
