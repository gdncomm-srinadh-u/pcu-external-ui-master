import {mapState} from 'pinia'

import {flow1Store} from '@vue3/store/module/flow1-store'
import {qrCodeStore} from '@vue3/store/module/qrcode-store'
import {useCommonStore} from '@vue3/store/module/common-store'

import MultiSelectCategoryTree from '@vue3/components/product-listing/filters/MultiSelectCategoryTree'
import categoryData from '@vue3/app-constants/category-data'
import treeService from '@vue3/utils/treeService'
import ClickOutside from '@vue3/directives/click-outside'
import i18n from '@vue3/i18n'

import BliIconSiChevronUp from '@blibli/blue-dls-library-icon/dist/ChevronUp'
import BliIconSiChevronDown from '@blibli/blue-dls-library-icon/dist/ChevronDown'

export default {
  name: 'categoryFilter',
  props: ['categoryCodes', 'isNotShowLabel', 'isNotShowTooltip', 'categoryHeight', 'categoryBtnPromoteStore',
    'selectedCategoryDetails'],
  data () {
    return {
      showTreeInside: false,
      selected: {
        categoryCodes: [],
        parentHierarchies: [],
        categoryNames: [],
        categoryNamesEn: []
      },
      localeObj: i18n
    }
  },
  computed: {
    ...mapState(qrCodeStore, ['categoryMenuParent', 'categoryTreeData']),
    ...mapState(useCommonStore, ['catalogData', 'getLanguageKey'])
  },
  mounted () {
    this.init()
  },
  methods: {
    init () {
      flow1Store().mutateSubCatId(' ')
      qrCodeStore().mutateCategoryMenuParent({
        name: '',
        id: '',
        code: ''
      })
      if (useCommonStore().catalogData && !useCommonStore().catalogData.id) {
        useCommonStore().mutateTextLoader(true)
        useCommonStore().getCatalogData({
          success: this.getCatalogDataSuccess,
          vm: this
        })
      }
      if (this.categoryCodes[0] === 'all') {
        this.selected.categoryNames = ['All']
        this.selected.categoryNamesEn = ['All']
      }
      if (Object.keys(this.selectedCategoryDetails || {}).length) {
        this.selected = this.selectedCategoryDetails
      }
    },
    getCatalogDataSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      categoryData.catalogData = response[0]
      if (qrCodeStore().categoryTreeData && !qrCodeStore().categoryTreeData.length) {
        useCommonStore().mutateTextLoader(true)
        flow1Store().getSubcategoryData({
          success: this.getSubcategoryDataSuccess
        })
      }
    },
    getSubcategoryDataSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      response.unshift({activated: true,
        catalog: null,
        categoryCode: 'all',
        childCount: 0,
        id: '23456',
        name: 'Semua',
        nameEnglish: 'All',
        parentCategoryId: null,
        children: [],
        sequence: 0})
      qrCodeStore().mutateCategoryTreeData(response)
      categoryData.subCategoryData = response
    },
    showCategoryTree () {
      this.selected.categoryCodes = this.categoryCodes
      this.showTreeInside = !this.showTreeInside
      document.body.click()
      let treeDataCopy = []
      let treePath = []
      if (this.showTreeInside && !this.selected.categoryCodes.length) {
        for (let index = 0; index < this.categoryTreeData.length; index++) {
          treeDataCopy = [...this.categoryTreeData]
          treePath = index.toString().split(';')
          treeService.removeChildData(index, treeDataCopy, treePath)
        }
      }
    },
    hideCategoryTree () {
      if (!this.selected.categoryCodes.length) {
        this.selected.parentHierarchies = []
      }
      let parentIndexes = []
      this.showTreeInside = false
      parentIndexes = Array.from(this.extractParentLevel(this.selected.parentHierarchies))
      let treeDataCopy = []
      let treePath = []
      for (let index = 0; index < this.categoryTreeData.length; index++) {
        treeDataCopy = [...this.categoryTreeData]
        treePath = index.toString().split(';')
        if (this.categoryTreeData[index].children && !parentIndexes.includes(index)) {
          treeService.removeChildData(index, treeDataCopy, treePath)
        }
      }
    },
    extractParentLevel (selectedHierarchies) {
      const indexes = new Set()
      for (let i = 0; i < selectedHierarchies.length; i++) {
        if (typeof (selectedHierarchies[i]) === 'string') {
          indexes.add(parseInt(selectedHierarchies[i].split(';')[0], 10))
        }
      }
      return indexes
    },
    selectedCategories (categoryCode, status, parentHierarchy, categoryName, categoryNameEn) {
      if (status && !this.selected.categoryCodes.includes(categoryCode)) {
        if (categoryCode === 'all') {
          this.selected.categoryCodes = []
          this.selected.categoryNames = []
          this.selected.categoryNamesEn = []
        } else {
          const allValueIndex = this.selected.categoryCodes.indexOf('all')
          if (allValueIndex !== -1) {
            this.selected.categoryCodes.splice(allValueIndex, 1)
            this.selected.categoryNames.splice(allValueIndex, 1)
            this.selected.categoryNamesEn.splice(allValueIndex, 1)
          }
        }
        this.selected.categoryCodes.push(categoryCode)
        this.selected.parentHierarchies.push(parentHierarchy)
        this.selected.categoryNames.push(categoryName)
        this.selected.categoryNamesEn.push(categoryNameEn || categoryName)
      } else {
        this.selected.categoryCodes.splice(this.selected.categoryCodes.indexOf(categoryCode), 1)
        this.selected.parentHierarchies.splice(this.selected.parentHierarchies.indexOf(parentHierarchy), 1)
        this.selected.categoryNames.splice(this.selected.categoryNames.indexOf(categoryName), 1)
        this.selected.categoryNamesEn.splice(this.selected.categoryNamesEn.indexOf(categoryNameEn || categoryName), 1)
      }
      this.$emit('categoryFilterData', {'selectedCategoryCodes': this.selected.categoryCodes, 'selectedCategoryDetails': this.selected})
    },
    resetSelectedCategoryNames () {
      if (!this.categoryCodes.length) {
        this.selected.categoryNames = []
        this.selected.categoryNamesEn = []
      }
    }
  },
  components: {
    MultiSelectCategoryTree,
    BliIconSiChevronUp,
    BliIconSiChevronDown
  },
  directives: {
    ClickOutside
  }
}
