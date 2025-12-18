import {mapState} from 'pinia'
import {searchStore} from '@vue3/store/module/search-store'
import {flow2Store} from '@vue3/store/module/flow2-store'

import searchProduct from '@vue3/utils/search-product.js'
import BliCheckbox from '@blibli/blue.checkbox/dist/checkbox/blue/Checkbox'
import BliIconSiChevronUp from '@blibli/blue-dls-library-icon/dist/ChevronUp'
import BliIconSiChevronDown from '@blibli/blue-dls-library-icon/dist/ChevronDown'

export default {
  name: 'CategoryTreeNode',
  props: {
    node: Object,
    selected: Boolean,
    categoryCode: String,
    parentNode: String,
    indeterminate: Boolean
  },
  data () {
    return {
      openNode: false,
      checkboxValue: false,
      categoryList: {},
      isParentCalculations: true
    }
  },
  created () {
    this.checkboxValue = this.selected
    const checkbox = document.getElementById(this.categoryCode)
    if (checkbox) {
      checkbox.indeterminate = this.indeterminate || false
    }
  },
  watch: {
    selected (isSelected) {
      this.checkboxValue = null
      this.checkboxValue = isSelected
    }
  },
  computed: {
    ...mapState(searchStore, ['getCategorySuggestionList', 'selectedFilters']),
    ...mapState(flow2Store, ['getIsUpcCodeStatus']),

    isChildPresent () {
      return this.node.childCategories &&
        this.node.childCategories.length
    },
    changeCheckboxValue () {
      this.checkboxValue = this.selected
      this.categoryList = this.getCategorySuggestionList
      const checkbox = document.getElementById(this.categoryCode)
      if (checkbox) {
        checkbox.indeterminate = this.indeterminate || false
      }
    }
  },
  methods: {
    toggle () {
      if (this.isChildPresent) {
        this.openNode = !this.openNode
      }
    },
    selectCategory (node, isChildPresent) {
      node.selected = this.checkboxValue
      if (this.checkboxValue) {
        node.indeterminate = false
      }
      if (isChildPresent) {
        for (let i = 0; i < node.childCategories.length; i++) {
          this.selectCategory(node.childCategories[i], !!node.childCategories[i].childCategories.length)
        }
      }
      if (this.isParentCalculations) {
        this.setParentHierarchy()
      }
      searchStore().mutateSetCategorySuggestList({...this.categoryList})
    },
    setParentHierarchy () {
      const parentHierarchy = this.parentNode.split(';')
      const temp = []
      let j = 0
      for (let i = 0; i < parentHierarchy.length - 1; i++) {
        temp[j] = parentHierarchy[i]
        j++
        temp[j] = 'childCategories'
        j++
      }
      while (temp.length !== 0) {
        let category = this.categoryList[temp[0]]
        for (let i = 1; i < temp.length - 1; i++) {
          category = category[temp[i]]
        }
        const selectedValues = []
        const indeterminateValue = []

        for (let i = 0; i < category['childCategories'].length; i++) {
          selectedValues.push(category['childCategories'][i]['selected'] || false)
          indeterminateValue.push(category['childCategories'][i]['indeterminate'] || false)
        }
        if (!selectedValues.includes(true)) {
          category['selected'] = false
          category['indeterminate'] = false
        } else if (!selectedValues.includes(false) && !indeterminateValue.includes(true)) {
          category['selected'] = true
          category['indeterminate'] = false
        } else {
          category['selected'] = false
          category['indeterminate'] = true
        }
        temp.pop()
        temp.pop()
      }
      this.isParentCalculations = false
    },
    searchProducts () {
      this.isParentCalculations = true
      searchStore().mutateSearchedProductList([])
      searchProduct.getProductListByCategory(this.selectedFilters.keyword, null, this.categoryList, {
        page: 0,
        size: 10
      }, false, true)
    }
  },
  components: {
    BliCheckbox,
    BliIconSiChevronUp,
    BliIconSiChevronDown
  }
}
