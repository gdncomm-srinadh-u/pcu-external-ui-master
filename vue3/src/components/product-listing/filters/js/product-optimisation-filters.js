import commonActions from '@vue3/utils/common-actions.js'

import BliSearchBar from '@blibli/blue.search-bar/dist/search-bar/blue/SearchBar'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'

import CategoryDropdownWithOnlyC1 from '@vue3/components/product-listing/filters/CategoryDropdownWithOnlyC1'

export default {
  name: 'ProductOptimisationFilter',
  data () {
    return {
      optimiseListRequest: {
        categoryCode: '',
        keyword: ''
      },
      callOnDebounce: ''
    }
  },
  created () {
    this.callOnDebounce = commonActions.debounce(this.searchByProductSku, 300)
  },
  methods: {
    updateCategoryCode (categoryCode) {
      this.optimiseListRequest.categoryCode = categoryCode
      this.emitCallToUpdateFilter()
    },
    resetFilters () {
      this.optimiseListRequest = {
        categoryCode: '',
        keyword: ''
      }
      this.emitCallToUpdateFilter()
    },
    searchByProductSku () {
      this.emitCallToUpdateFilter()
    },
    emitCallToUpdateFilter () {
      this.$emit('update-optimise-filters', this.optimiseListRequest)
    }
  },
  components: {
    CategoryDropdownWithOnlyC1,
    BliSearchBar,
    BliTextField,
    BliButton
  }
}