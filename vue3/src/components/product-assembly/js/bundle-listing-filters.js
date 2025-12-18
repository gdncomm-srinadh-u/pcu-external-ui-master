import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {productAssemblyStore} from '@vue3/store/module/product-assembly.store.js'

import {statusValues} from '@vue3/app-constants/bundling-constant'
import commonActions from '@vue3/utils/common-actions.js'

import BliDropdown from '@blibli/blue.dropdown/dist/dropdown/blue/Dropdown'
import BliDropdownTrigger from '@blibli/blue.dropdown/dist/dropdown/blue/DropdownTrigger'
import BliLists from '@blibli/blue.lists/dist/lists/blue/Lists'
import BliList from '@blibli/blue.lists/dist/lists/blue/List'
import BliDatePicker from '@blibli/blue.date-picker/dist/date-picker/blue/DatePicker'
import BliIconSiCalendar from '@blibli/blue-dls-library-icon/dist/Calendar'
import BliSearchBar from '@blibli/blue.search-bar/dist/search-bar/blue/SearchBar'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliIconSiPlus from '@blibli/blue-dls-library-icon/dist/Plus'

export default {
  name: 'BundleListingFilters',
  data () {
    return {
      statusValues,
      showDatePicker: false,
      filterRequestObject : {
        dateValue: '',
        statusSelectedValue: [],
        statusDropdownValue: [],
        searchedText: '',
      },
      callOnDebounce: '',
      currentDate: '',
      selectedStartDate: undefined,
      selectedEndDate: undefined
    }
  },
  created () {
    this.callOnDebounce = commonActions.debounce(this.getRequestedListing, 600)
    const newDate = new Date()
    this.currentDate = new Date(Date.UTC(newDate.getFullYear(), newDate.getMonth(), newDate.getDate()))
  },
  computed: {
    ...mapState(useCommonStore, ['getLanguageKey', 'getBusinessPartner']),

    enableReset () {
      return this.enableOrDisableReset()
    },
    getPageNameBasedOnCurrentRoute () {
      if (this.$route.name === 'assemblyListing') {
        return 'ASSEMBLY_REQUEST'
      } else if (this.$route.name === 'disassemblyListing') {
        return 'DISASSEMBLY_REQUEST'
      } else {
        return 'TRANSFER_REQUEST'
      }
    }
  },
  methods: {
    openCreatePopup () {
      if (this.getPageNameBasedOnCurrentRoute === 'TRANSFER_REQUEST') {
        this.$router.push({ name: 'transferRequestForm'})
      } else if (this.getPageNameBasedOnCurrentRoute === 'ASSEMBLY_REQUEST') {
        productAssemblyStore().mutateItemRecipeDetails({content: [], metadata: {}})
        this.$router.push({ name: 'assemblyRequestForm'})
      } else {
        productAssemblyStore().mutateItemRecipeDetails({content: [], metadata: {}})
        this.$router.push({ name: 'disassemblyRequestForm'})
      }
    },
    toggleDatePicker () {
      this.showDatePicker = !this.showDatePicker
      if (!this.showDatePicker) {
        this.getRequestedListing()
      }
    },
    updateValue (event) {
      const t = event.end ? ' - ' + event.end.toLocaleDateString() : ''
      this.filterRequestObject.dateValue = event.start.toLocaleDateString() + t
      this.filterRequestObject.dateValue = this.filterRequestObject.dateValue
      this.selectedStartDate = event.start
      this.selectedEndDate = event.end
      event.start && event.end && this.toggleDatePicker()
    },
    resetDate() {
      this.filterRequestObject.dateValue = ''
      this.selectedStartDate = undefined
      this.selectedEndDate = undefined
      this.getRequestedListing()
    },
    resetFilters () {
      this.filterRequestObject = {
        dateValue: '',
        statusSelectedValue: [],
        searchedText: '',
      }
      this.selectedStartDate = undefined
      this.selectedEndDate = undefined
      this.getRequestedListing()
    },
    enableOrDisableReset () {
      return !!(this.filterRequestObject.searchedText || Object.values(this.filterRequestObject.statusSelectedValue).length || this.filterRequestObject.dateValue)
    },
    getRequestedListing (text) {
      const dates = this.filterRequestObject.dateValue && this.filterRequestObject.dateValue.split('-')
      const request = {
        merchantCode : this.getBusinessPartner.businessPartnerCode,
        type : this.getPageNameBasedOnCurrentRoute,
        status : this.filterRequestObject.statusSelectedValue[0],
        startDate: dates[0] ? commonActions.convertDateToTimeStamp(dates[0]) : '',
        endDate: dates[1] ? commonActions.convertDateToTimeStamp(dates[1].trim()) : '',
        keyword : this.filterRequestObject.searchedText
      }
      if (text) {
        this.filterRequestObject.statusDropdownValue = this.$t(text)
      }
      this.$emit('updateFilterRequest', request)
    }
  },
  components: {
    BliDropdown,
    BliDropdownTrigger,
    BliList,
    BliLists,
    BliDatePicker,
    BliIconSiCalendar,
    BliSearchBar,
    BliTextField,
    BliButton,
    BliIconSiPlus
  }
}
