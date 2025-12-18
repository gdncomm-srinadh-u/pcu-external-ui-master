import {mapState} from 'pinia'

import {productListingStore} from '@vue3/store/module/product-listing-store'

import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'

import ExcludedCategoryTree from '@vue3/components/add-bulk-product/ExcludedCategoryTree'
import i18n from '@vue3/i18n'

export default {
  name: 'ExcludedCategoryPopUp',
  computed: {
    ...mapState(productListingStore, ['getCategoryListForGenericTemplate'])
  },
  methods: {
    closeExcludedCategoryPopUp () {
      this.$emit('closeExcludedCategoryPopUp')
    },
    getCategoryName (categoryObj) {
      if (i18n.global.locale.value === 'id') {
        return categoryObj.categoryName
      }
      return categoryObj.categoryEnglishName ? categoryObj.categoryEnglishName : categoryObj.categoryName
    }
  },
  components: {
    ExcludedCategoryTree,
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliButton
  }
}
