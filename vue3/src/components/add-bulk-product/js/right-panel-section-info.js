import {mapState} from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'

import BliButton from '@blibli/blue.button/dist/button/blue/Button'

import commonActions from '@vue3/utils/common-actions.js'

export default {
  name: 'RightPanelSectionInfo',
  mounted () {
    if (this.checkAddProductAccess() === 'WRITE' && !this.isMaximumProductLimitReached) {
      this.$emit('track-user-action','button_impression', 'bulk_add_product')
    }
    this.$emit('track-user-action','button_impression', 'search_on_blibli_catalog')
  },
  computed : {
    ...mapState(useCommonStore, ['getUserAccessibilities']),
    isMaximumLimitReached () {
      return commonActions.isMaximumProductLimitReached()
    },
    isSellerHavingPenalty () {
      return commonActions.isSellerHavingPenalty()
    }
  },
  methods: {
    routeToPage (name) {
      this.$emit('track-user-action','button_click', name === 'CreateNewProduct' ? 'bulk_add_product' : 'search_on_blibli_catalog')
      this.$router.push({name})
    },
    checkAddProductAccess () {
      return this.getUserAccessibilities?.get('STORE_PRODUCT_PRODUCT-CREATION_SINGLE-CREATION')
    }
  },
  components: {
    BliButton
  }
}
