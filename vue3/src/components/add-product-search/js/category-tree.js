import {mapState} from 'pinia'
import {searchStore} from '@vue3/store/module/search-store'

import CategoryTreeNode from '@vue3/components/add-product-search/CategoryTreeNode'
import searchProduct from '@vue3/utils/search-product.js'

export default {
  name: 'CategoryTree',
  components: {
    CategoryTreeNode
  },
  computed: {
    ...mapState(searchStore, {
      categoryTree: 'getCategorySuggestionList',
      getCategorySuggestionListCopy: 'getCategorySuggestionListCopy',
      selectedNode: 'selectedFilters'
    }),
  },
  methods: {
    selectCategory () {
      searchProduct.setCategoryFilters({
        keyword: this.selectedNode.keyword,
        categoryId: 'all',
        categoryList: this.categoryTree
      })
      searchStore().mutateSearchedProductList([])
      searchStore().mutateSetCategorySuggestList(this.getCategorySuggestionListCopy)
      searchProduct.getProductListByCategory(this.selectedNode.keyword, null, this.categoryTree, {
        page: 0,
        size: 10
      })
    }
  }
}
