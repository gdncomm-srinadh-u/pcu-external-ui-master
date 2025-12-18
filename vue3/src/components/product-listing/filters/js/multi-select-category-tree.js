import {mapState} from 'pinia'

import {qrCodeStore} from '@vue3/store/module/qrcode-store'
import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'

import treeService from '@vue3/utils/treeService'
import categoryData from '@vue3/app-constants/category-data'
import i18n from '@vue3/i18n'


import BliIconSiChevronUp from '@blibli/blue-dls-library-icon/dist/ChevronUp'
import BliIconSiChevronDown from '@blibli/blue-dls-library-icon/dist/ChevronDown'
import BliCheckbox from '@blibli/blue.checkbox/dist/checkbox/blue/Checkbox'

export default {
  props: [
    'label',
    'labelEnglish',
    'nodes',
    'depth',
    'parentNode',
    'parentId',
    'isActive',
    'childCount',
    'code',
    'type',
    'closeTreeFun',
    'selected',
    'onlyCnLevelSelect'
  ],
  name: 'multiSelectCategoryTree',
  data () {
    return {
      treeDataCopy: [],
      treePath: [],
      localeObj: i18n
    }
  },
  computed: {
    ...mapState(qrCodeStore, ['categoryMenuParent', 'categoryTreeData']),
    ...mapState(useCommonStore, ['getCatalogData']),

    indent () {
      return { 'margin-left': `${this.depth * 20}px` }
    },
    dynamicWidth () {
      return { width: `calc(100% - ${this.depth * 20}px)` }
    }
  },
  methods: {
    selectCategories (categoryCode, boolValue, parentHierarchy, categoryName, categoryNameEn) {
      this.$emit('selectedCategories', categoryCode, boolValue, parentHierarchy, categoryName, categoryNameEn)
    },
    check (categoryCode) {
      return this.selected.categoryCodes.includes(categoryCode)
    },
    selectedCategories (categoryCode, status, parentHierarchy, categoryName, categoryNameEn) {
      this.$emit('selectedCategories', categoryCode, status, parentHierarchy, categoryName, categoryNameEn)
    },
    getSubCategoryData (node, parentNode, parentId) {
      useCommonStore().mutateTextLoader(true)
      if (node) {
        this.initilizeData(parentNode)
        treeService.removeChildData(parentNode, this.treeDataCopy, this.treePath)
        useCommonStore().mutateTextLoader(false)
        return
      }
      this.initilizeData(parentNode)
      const data = {
        parentId,
        'catalogType': this.getCatalogData.catalogType,
        'id': this.getCatalogData.id,
        'filterType': 'ALL'
      }
      flow1Store().mutateSubCatId(parentId)
      categoryData.catalogData = data
      flow1Store().getSubcategoryData({
        success: this.getSubcategoryDataSuccess
      })
    },
    getSubcategoryDataSuccess (response) {
      treeService.getSubCategorySuccess(response, this.treeDataCopy, this.treePath)
      useCommonStore().mutateTextLoader(false)
    },
    initilizeData  (parentNode) {
      this.treeDataCopy = []
      this.treePath = []
      this.treeDataCopy = [...this.categoryTreeData]
      this.treePath = parentNode.toString().split(';')
    }
  },
  components: {
    BliIconSiChevronDown,
    BliIconSiChevronUp,
    BliCheckbox
  }
}
