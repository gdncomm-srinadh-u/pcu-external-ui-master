import {mapState} from 'pinia'

import {qrCodeStore} from '@vue3/store/module/qrcode-store'
import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'

import categoryData from '@vue3/app-constants/category-data'

import BliDropdown from '@blibli/blue.dropdown/dist/dropdown/blue/Dropdown'
import BliDropdownTrigger from '@blibli/blue.dropdown/dist/dropdown/blue/DropdownTrigger'
import BliLists from '@blibli/blue.lists/dist/lists/blue/Lists'
import BliList from '@blibli/blue.lists/dist/lists/blue/List'

export default {
  name: 'CategoryDropdownWithOnlyC1',
  data () {
    return {
      selectedCategory: [],
      selectedCategoryName: [],
      activeCategoryDropdown: false
    }
  },
  props: ['selectedCategoryCode'],
  computed: {
    ...mapState(qrCodeStore, ['categoryTreeData']),
    ...mapState(useCommonStore, ['getCatalogData', 'getLanguageKey'])
  },
  watch: {
    selectedCategoryCode (val) {
      if (!val) {
        this.selectedCategory = []
        this.selectedCategoryName = []
     }
    }
  },
  created() {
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
      useCommonStore().mutateTextLoader(true)
      useCommonStore().getCatalogData({
        success: this.getSubCategoryData,
        vm: this
      })
    },
    getSubCategoryData () {
      const data = {
        'parentId': '',
        'catalogType': this.getCatalogData.catalogType,
        'id': this.getCatalogData.id,
        'filterType': 'ALL'
      }
      flow1Store().mutateSubCatId(' ')
      categoryData.catalogData = data
      flow1Store().getSubcategoryData({
        success: this.getSubcategoryDataSuccess,
        ignoreSubCatId: true
      })
    },
    getSubcategoryDataSuccess () {
      useCommonStore().mutateTextLoader(false)
    },
    updateCategoryName (categoryCode) {
      const {nameEnglish, name} =  this.categoryTreeData.find(item => item.categoryCode === categoryCode)
      this.selectedCategoryName = [this.getLanguageKey === 'en' && nameEnglish ? nameEnglish : name]
      this.$emit('selected-category-code', categoryCode)
    }
  },
  components: {
    BliDropdown,
    BliDropdownTrigger,
    BliList,
    BliLists
  }
}