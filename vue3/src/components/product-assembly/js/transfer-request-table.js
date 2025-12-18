import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {productAssemblyStore} from '@vue3/store/module/product-assembly.store.js'

import BliDropdown from '@blibli/blue.dropdown/dist/dropdown/blue/Dropdown'
import BliDropdownTrigger from '@blibli/blue.dropdown/dist/dropdown/blue/DropdownTrigger'
import BliLists from '@blibli/blue.lists/dist/lists/blue/Lists'
import BliList from '@blibli/blue.lists/dist/lists/blue/List'
import BliField from '@blibli/blue.field/dist/field/blue/Field'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'

import commonAction from '@vue3/utils/common-actions'

export default {
  name: 'TrasferRequestTable',
  props: ['selectedProducts', 'showErrors'],
  data () {
    return {
      tableColumnHeadings: ['warehouse', 'transfer_from', 'available_stock', 'transfer_to', 'available_stock', 'transferred_stock'],
      availableStockMap: {},
      selectedWarehouseCode: [],
      selectedWarehouseName: '',
      transferredStock: 0,
      updateAvailableStockCount: 0
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getFeatureSwitchData']),
    ...mapState(productAssemblyStore, ['getWarehouseLocationLists'])
  },
  created () {
    this.getWarehouseList()
  },
  methods: {
    getImagePath (path) {
      return commonAction.getImgPath(path, true)
    },
    getWarehouseList () {
      useCommonStore().mutateTextLoader(true)
      productAssemblyStore().getWarehouseLocationList({
        vm: this
      })
    },
    getStockForSelectedWarehouse (selectedWarehouse) {
      this.selectedWarehouseName = selectedWarehouse.text
      this.$emit('selectedWarehouseCode', selectedWarehouse.code)
      useCommonStore().mutateTextLoader(true)
      productAssemblyStore().getWarehouseStockByItemSku({
        params: {warehouseCode: selectedWarehouse.code},
        payload: [this.selectedProducts?.selectedProductAtStep1?.itemSku, this.selectedProducts?.selectedProductAtStep2?.itemSku],
        successCB: this.getWarehouseStockByItemSkuSuccess,
        vm: this
      })
    },
    getWarehouseStockByItemSkuSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      for (let i = 0; i < response.content.length; i++) {
        this.availableStockMap[response.content[i].itemSku] = response.content[i].availableStock
      }
      this.updateAvailableStockCount++
    },
    updateTransferredStock () {
      this.$emit('updateTransferredStock', this.transferredStock)
    }
  },
  components: {
    BliDropdown,
    BliDropdownTrigger,
    BliLists,
    BliList,
    BliField,
    BliTextField
  }
}