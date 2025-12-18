import commonActions from '@vue3/utils/common-actions'

import BliDropdown from '@blibli/blue.dropdown/dist/dropdown/blue/Dropdown'
import BliDropdownTrigger from '@blibli/blue.dropdown/dist/dropdown/blue/DropdownTrigger'
import BliLists from '@blibli/blue.lists/dist/lists/blue/Lists'
import BliList from '@blibli/blue.lists/dist/lists/blue/List'
import BliSearchBar from '@blibli/blue.search-bar/dist/search-bar/blue/SearchBar'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliIconSiPlus from '@blibli/blue-dls-library-icon/dist/Plus'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'

import { inReviewStatus, authorisedBrandsStatus } from '@vue3/app-constants/brand-authorisation-constants'

export default {
  name: 'BrandAuthorisationFilters',
  data () {
    return {
      selectedStatus: [],
      selectedStatusText: '',
      searchText: '',
      callOnDebounce: ''
    }
  },
  props: ['isBrandAuthCreateEligible'],
  created () {
    this.callOnDebounce = commonActions.debounce(this.emitCallToUpdateFilters, 600)
  },
  methods: {
    getStatusList () {
      return this.$route.name === 'in-review' ? inReviewStatus : authorisedBrandsStatus
    },
    changeStatus (value) {
      this.selectedStatusText = this.selectedStatus.length ? this.$t(value): ''
      this.emitCallToUpdateFilters()
    },
    resetFilters () {
      this.selectedStatusText = '',
      this.selectedStatus = [],
      this.searchText = ''
      this.emitCallToUpdateFilters()
    },
    emitCallToUpdateFilters () {
      this.$emit('update-filters', {selectedStatus: this.selectedStatus[0], searchText: this.searchText})
    },
    clearSearchText () {
      this.searchText = ''
      this.emitCallToUpdateFilters()
    },
    goToBrandAuthorisationDetail () {
      const routeData = this.$router.resolve({name: 'BrandAuthDetail'})
      window.open(routeData.href, '_blank')
    }
  },
  components: {
    BliDropdown,
    BliDropdownTrigger,
    BliList,
    BliLists,
    BliSearchBar,
    BliTextField,
    BliButton,
    BliIconSiPlus,
    BliTooltip
  }
}