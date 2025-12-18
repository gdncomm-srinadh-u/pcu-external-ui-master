import { mapState } from 'pinia'
import {productDetailStore} from '@vue3/store/module/product-detail-store'

import commonServiceAllDevices from '@vue3/utils/RA-Utils/common-service-all-devices.js'
import VariantSectionMppOff from '@vue3/components/RA-Product/mobile/VariantSectionMPPOff'
import VariantSectionMppOn from '@vue3/components/RA-Product/mobile/VariantSectionMPPOn'
import VariantPage from '@vue3/components/RA-Product/mobile/VariantPage'
import commonActions from '@vue3/utils/common-actions.js'
import PriceStockScheduleMobileView from '@vue3/components/RA-Product/mobile/PriceStockScheduleMobileView.vue'

import BliButton from '@blibli/blue.button/dist/button/blue/Button'

export default {
  name: 'PriceStockMobileView',
  props: ['isNeedCorrection', 'pageName'],
  data () {
    return {
      variantItemMap: {},
      openVariantPage: false,
      l5AndL4CountAndIndexObj: {2: 3, 3: 2, 4: 2},
      openSchedulePage: false
    }
  },
  mounted () {
    this.variantItemMap = {}
    this.variantItemMap = commonServiceAllDevices.getVariantList(this.variantItemMap)
  },
  computed: {
    ...mapState(productDetailStore, ['getItemSkuInfo', 'getFeatureSwitchData'])
  },
  methods: {
    checkMultiPickupEnabled () {
      return commonActions.checkMultiPickupEnabled()
    },
    getIndexOfItem (itemSku) {
      return Object.keys(this.variantItemMap).indexOf(itemSku)
    },
    openVariantPageDetails () {
      this.$router.push({query: {...this.$route.query, section: 'price-stock'}})
      this.openVariantPage = true
    },
    closeVariantPage () {
      this.$router.go(-1)
      this.openVariantPage = false
    },
    isShowMore () {
      const L4Count = Object.keys(this.variantItemMap).length
      const L5Count = this.variantItemMap[Object.keys(this.variantItemMap)[0]].length
      return (L4Count * L5Count) > 5
    },
    getItem (item, index) {
      const L5Item = commonActions.deepCopyObjOrArray(item)
      if ([2, 3, 4].includes(item.length) && (this.getIndexOfItem(index) === this.l5AndL4CountAndIndexObj[item.length] - 1)) {
        if (item.length === 2 || item.length === 3) {
          L5Item.splice(item.length - 1)
          return L5Item
        } else {
          return [L5Item[0]]
        }
      } else if (item.length > 5) {
        L5Item.splice(5, item.length - 1)
        return L5Item
      } else {
        return item
      }
    },
    showItem (item, index) {
      const isValidItem = (item.length === 1 &&
        this.getIndexOfItem(index) < 5) || ([2, 3, 4].includes(item.length) && this.getIndexOfItem(index) < this.l5AndL4CountAndIndexObj[item.length])
      return this.checkMultiPickupEnabled() &&
          (isValidItem || (item.length >= 5 && this.getIndexOfItem(index) === 0))
    },
    openSchedulePageDetails () {
      this.$router.push({query: {...this.$route.query, section: 'price-stock-schedule'}})
      this.openSchedulePage = true
    },
    closeSchedulePage () {
      this.$router.go(-1)
      this.openSchedulePage = false
    }
  },
  components: {
    VariantSectionMppOff,
    VariantPage,
    VariantSectionMppOn,
    PriceStockScheduleMobileView,
    BliButton
  }
}
