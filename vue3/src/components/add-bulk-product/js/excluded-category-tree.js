import BliIconSiChevronUp from '@blibli/blue-dls-library-icon/dist/ChevronUp'
import BliIconSiChevronDown from '@blibli/blue-dls-library-icon/dist/ChevronDown'

import i18n from '@vue3/i18n'

export default {
  name: 'ExcludedCategoryTree',
  props: ['label', 'nodes'],
  data () {
    return {
      showChildData: false
    }
  },
  methods: {
    toggleSubCategoryTree () {
      this.showChildData = !this.showChildData
    },
    getCategoryName (categoryObj) {
      if (i18n.global.locale.value === 'id') {
        return categoryObj.categoryName
      }
      return categoryObj.categoryEnglishName ? categoryObj.categoryEnglishName : categoryObj.categoryName
    }
  },
  components: {
    BliIconSiChevronUp,
    BliIconSiChevronDown
  }
}
