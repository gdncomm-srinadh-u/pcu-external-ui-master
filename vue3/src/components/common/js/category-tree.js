import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {qrCodeStore} from '@vue3/store/module/qrcode-store.js'
import {flow1Store} from '@vue3/store/module/flow1-store.js'

import treeService from '@vue3/utils/treeService'
import i18n from '@vue3/i18n'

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
    'onlyCnLevelSelect',
    'callToAction',
    'selected',
    'categoryId',
    'selectedCategoryId',
    'categoryData'
  ],
  name: 'categoryMenuTree',
  data () {
    return {
      treeDataCopy: [],
      treePath: [],
      listApiInProgress: false,
      localeObj: i18n
    }
  },
  computed: {
    ...mapState(useCommonStore, ['catalogData']),
    ...mapState(qrCodeStore, ['categoryTreeData', 'categoryMenuParent']),
    indent () {
      return { 'margin-left': `${this.depth * 20}px` }
    },
    dynamicWidth () {
      return { width: `calc(100% - ${this.depth * 20}px)` }
    }
  },
  methods: {
    selectCategories (categoryData, parentHierarchy) {
      this.$emit('selectedCategories', categoryData, parentHierarchy)
    },
    getSubCategoryData (node, parentNode, parentId) {
      useCommonStore().mutateTextLoader(true)
      if (node) {
        this.initalizeData(parentNode)
        treeService.removeChildData(parentNode, this.treeDataCopy, this.treePath)
        useCommonStore().mutateTextLoader(false)
        return
      }
      this.initalizeData(parentNode)
      flow1Store().mutateSubCatId(parentId)
      flow1Store().getSubcategoryData({
        success: this.getSubCategorySuccess
      })
    },
    getSubCategorySuccess (response) {
      treeService.getSubCategorySuccess(response, this.treeDataCopy, this.treePath)
      useCommonStore().mutateTextLoader(false)
    },
    initalizeData (parentNode) {
      this.treeDataCopy = []
      this.treePath = []
      this.treeDataCopy = [...this.categoryTreeData]
      this.treePath = parentNode.toString().split(';')
    },
    selectedCategories (categoryData, parentHierarchy) {
      this.$emit('selectedCategories', categoryData, parentHierarchy)
    }
  },
  created () {
    this.listApiInProgress = true
  }
}
