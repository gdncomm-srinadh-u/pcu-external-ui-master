import {useCommonStore} from '@vue3/store/module/common-store'
import {productAssemblyStore} from '@vue3/store/module/product-assembly.store.js'
import {changeItemSkuParams} from '@vue3/app-constants/bundling-constant'
import commonAction from '@vue3/utils/common-actions'

import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliEmptyState from '@blibli/blue.empty-state/dist/empty-state/blue/EmptyState'
import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'
import BliSearchBar from '@blibli/blue.search-bar/dist/search-bar/blue/SearchBar'
import BliTable from '@blibli/blue.table/dist/table/blue/Table'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'

export default {
  name: 'ChangeSkuPopup',
  props: ['selectedVariantObj'],
  data () {
    return {
      callOnDebounce: '',
      titles: ['bundle_product.sku_or_product_name', '', ''],
      productData: [],
      pageMetaData: {},
      selectedItem: undefined,
      changeSkuParams: JSON.parse(JSON.stringify(changeItemSkuParams))
    }
  },
  created () {
    this.getProductData()
    this.callOnDebounce = commonAction.debounce(this.getSearchProductData, 300)
  },
  methods: {
    closeChangeSkuPopup (isSave) {
      if (isSave) {
        this.$emit('closeChangeSkuPopup', this.selectedItem)
      } else {
        this.$emit('closeChangeSkuPopup')
      }
    },
    getSearchProductData (searchKey) {
      this.changeSkuParams.searchKey = searchKey
      this.getProductData()
    },
    getProductData (page = 0) {
      this.changeSkuParams.page = page
      useCommonStore().mutateTextLoader(true)
      productAssemblyStore().getItemCodeBasicDetail({
        itemCode: this.selectedVariantObj.variantItemCode,
        params: this.changeSkuParams,
        successCB: this.getItemBasicCodeDetailsSuccess,
        vm: this
      })
    },
    getItemBasicCodeDetailsSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      this.productData = response.content
      this.pageMetaData = response.pageMetaData
      this.selectedItem = undefined
    },
    selectRow (item) {
      this.productData.forEach(item => {
        if (item.state) {
          delete item.state
        }
      })
      item.state = 'info'
      this.selectedItem = item
    },
    changePage (page) {
      this.getProductData(page - 1)
    },
    resetProductData () {
      this.selectedItem = undefined
      this.changeSkuParams = JSON.parse(JSON.stringify(changeItemSkuParams))
      this.getProductData()
    }
  },
  components: {
    BliBadge,
    BliButton,
    BliEmptyState,
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliPagination,
    BliSearchBar,
    BliTable,
    BliTextField
  }
}