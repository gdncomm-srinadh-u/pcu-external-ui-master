import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {productAssemblyStore} from '@vue3/store/module/product-assembly.store.js'

import BliAccordions from '@blibli/blue.accordions/dist/accordions/blue/Accordions'
import BliAccordion from '@blibli/blue.accordions/dist/accordions/blue/Accordion'
import BliAccordionHeader from '@blibli/blue.accordions/dist/accordions/blue/AccordionHeader'
import BliAccordionContent from '@blibli/blue.accordions/dist/accordions/blue/AccordionContent'
import BliDropdown from '@blibli/blue.dropdown/dist/dropdown/blue/Dropdown'
import BliDropdownTrigger from '@blibli/blue.dropdown/dist/dropdown/blue/DropdownTrigger'
import BliLists from '@blibli/blue.lists/dist/lists/blue/Lists'
import BliList from '@blibli/blue.lists/dist/lists/blue/List'
import BliField from '@blibli/blue.field/dist/field/blue/Field'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliCheckbox from '@blibli/blue.checkbox/dist/checkbox/blue/Checkbox'
import BliIconSiDelete from '@blibli/blue-dls-library-icon/dist/Delete'
import BliIconSiOpenNew from '@blibli/blue-dls-library-icon/dist/OpenNew'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'

import commonAction from '@vue3/utils/common-actions'

export default {
  name: 'AssemblyRequestList',
  props: ['requestListDetails', 'itemRecipeDetails'],
  data () {
    return {
      tableContent: [],
      selectedWarehouseIndex: null,
      selectedWarehouseName: '',
      openAccordionList: []
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getFeatureSwitchData']),
    ...mapState(productAssemblyStore, ['getItemRecipeDetails', 'getWarehouseLocationLists'])
  },
  watch: {
    getItemRecipeDetails () {
      const updatedDataList = JSON.parse(JSON.stringify(this.getItemRecipeDetails.content))
      const productSKUMap = {}
      for (let i = 0; i < this.tableContent.length; i++) {
        productSKUMap[this.tableContent[i].productSku] = this.tableContent[i]
      }
      const tableContentTemp = []
      for (let i = 0; i < updatedDataList.length; i++) {
        if (productSKUMap[updatedDataList[i].productSku]) {
          tableContentTemp.push(productSKUMap[updatedDataList[i].productSku])
        } else {
          tableContentTemp.push({...updatedDataList[i], warehouseCodeArr: []})
        }
      }
      this.tableContent = tableContentTemp
    }
  },
  created () {
    this.tableContent = JSON.parse(JSON.stringify(this.itemRecipeDetails.content))
    for (let i = 0; i < this.tableContent.length; i++) {
      this.tableContent[i].warehouseCodeArr = []
    }
  },
  methods: {
    getImagePath (path) {
      return commonAction.getImgPath(path, true)
    },
    getStockForSelectedWarehouse (selectedWarehouse, itemDetails, index) {
      this.tableContent[index].warehouseErrorPresent = false
      useCommonStore().mutateTextLoader(true)
      productAssemblyStore().getWarehouseStockByItemSku({
        params: {warehouseCode: selectedWarehouse.code},
        payload: this.getItemSkuList(itemDetails),
        successCB: this.getWarehouseStockByItemSkuSuccess,
        vm: this,
        data: {index, selectedWarehouse}
      })
    },
    getWarehouseStockByItemSkuSuccess (response, data) {
      useCommonStore().mutateTextLoader(false)
      const res = JSON.parse(JSON.stringify(response.content))
      for (let i = 0; i < res.length; i++) {
        const bundleItemIndex = this.tableContent[this.selectedWarehouseIndex].bundleRecipeList.findIndex(bundleItem => bundleItem.itemSku === res[i].itemSku)
        if (bundleItemIndex > -1) {
          this.tableContent[this.selectedWarehouseIndex].bundleRecipeList[bundleItemIndex].warehouseName = data.selectedWarehouse.text
          this.tableContent[this.selectedWarehouseIndex].bundleRecipeList[bundleItemIndex].warehouseCode = data.selectedWarehouse.code
          this.tableContent[this.selectedWarehouseIndex].bundleRecipeList[bundleItemIndex].warehouseStock  = res[i].availableStock
        } else {
          this.tableContent[this.selectedWarehouseIndex].warehouseName = data.selectedWarehouse.text
          this.tableContent[this.selectedWarehouseIndex].warehouseCode = data.selectedWarehouse.code
          this.tableContent[this.selectedWarehouseIndex].warehouseStock = res[i].availableStock
        }
      }
      this.emitUpdatedValue()
      this.tableContent = JSON.parse(JSON.stringify(this.tableContent))
      this.stockInsufficientWarning(data.index)
      this.selectedWarehouseIndex = null
    },
    getItemSkuList (itemDetails) {
      const itemSkus = itemDetails.bundleRecipeList.map(recipe => {
        return recipe.itemSku
      })
      return [...itemSkus, itemDetails.itemSku]
    },
    toggleWarehouseDropDown (index) {
      this.selectedWarehouseIndex = index
    },
    openPdpPage (pdpUrl) {
      window.open(pdpUrl, '_blank')
    },
    deleteItemSku (index) {
      this.$emit('delete-selected-product', this.tableContent[index])
    },
    updateQuota (index) {
      if (!this.tableContent[index].stockQuota) {
        this.tableContent[index].quotaErrorPresent = true
      } else {
        this.tableContent[index].quotaErrorPresent = false
      }
      this.stockInsufficientWarning(index)
      this.emitUpdatedValue()
    },
    stockInsufficientWarning (index) {
      if (this.tableContent[index].warehouseCode) {
        for (let i = 0; i < this.tableContent[index].bundleRecipeList.length; i++) {
          if ((this.tableContent[index].stockQuota * this.tableContent[index].bundleRecipeList[i].quantity) <= this.tableContent[index].bundleRecipeList[i].warehouseStock) {
            this.tableContent[index].bundleRecipeList[i].quotaWarningPresent = false
          } else {
            this.tableContent[index].bundleRecipeList[i].quotaWarningPresent = true
          }
        }
        const matchedRecipe = this.tableContent[index].bundleRecipeList.find(recipe => recipe.quotaWarningPresent)
        if (matchedRecipe) {
          this.tableContent[index].quotaWarningPresent = true
        } else {
          this.tableContent[index].quotaWarningPresent = false
        }
      }
    },
    getInsufficientStockValue (index) {
      const matchedRecipe = this.tableContent[index].bundleRecipeList.find(recipe => recipe.quotaWarningPresent)
      if (matchedRecipe) {
        return matchedRecipe.warehouseStock
      }
    },
    emitUpdatedValue () {
      this.$emit('update-assembly-list', this.tableContent)
    },
    updatePhysicalBundle (isPhysicalBundle, index) {
      this.tableContent[index].physicalBundle = isPhysicalBundle
      this.emitUpdatedValue()
    },
    updateCogsPercent (index) {
      let cogsPercent = 0
      for (let i = 0; i < this.tableContent[index].bundleRecipeList.length; i++) {
        if (parseInt(this.tableContent[index].bundleRecipeList[i].cogsPercent, 10) > 100) {
          this.tableContent[index].bundleRecipeList[i].cogsPercent = 100
        }
        cogsPercent = cogsPercent + parseInt(this.tableContent[index].bundleRecipeList[i].cogsPercent, 10)
      }
      if (parseInt(cogsPercent, 10) === 100) {
        this.tableContent[index].cogsErrorPresent = false 
      }
      this.tableContent = JSON.parse(JSON.stringify(this.tableContent))
      this.emitUpdatedValue()
    },
    isValidStock (item) {
      return item.quotaErrorPresent || item.stockQuota > this.getFeatureSwitchData.maxStockLimit
    },
  },
  components: {
    BliAccordion,
    BliAccordions,
    BliAccordionContent,
    BliAccordionHeader,
    BliDropdown,
    BliDropdownTrigger,
    BliLists,
    BliList,
    BliField,
    BliTextField,
    BliCheckbox,
    BliIconSiDelete,
    BliIconSiOpenNew,
    BliBanner
  }
}