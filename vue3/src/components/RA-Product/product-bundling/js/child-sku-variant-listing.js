import commonAction from '@vue3/utils/common-actions'
import {maxAllowedChildSku} from '@vue3/app-constants/bundling-constant'

import {qrCodeStore} from '@vue3/store/module/qrcode-store'

import BliAccordions from '@blibli/blue.accordions/dist/accordions/blue/Accordions'
import BliAccordion from '@blibli/blue.accordions/dist/accordions/blue/Accordion'
import BliAccordionHeader from '@blibli/blue.accordions/dist/accordions/blue/AccordionHeader'
import BliAccordionContent from '@blibli/blue.accordions/dist/accordions/blue/AccordionContent'
import BliCheckbox from '@blibli/blue.checkbox/dist/checkbox/blue/Checkbox'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'

export default {
  name: 'ChildSkuVariantListing',
  props: ['l3ProductData', 'preiviouslySelectedItemMap', 'L4ItemsByProductSku', 'totalSelectedL4Count'],
  data () {
    return {
      selectedItemMap: this.preiviouslySelectedItemMap,
      l4ListingResponse: [],
      updateCheckboxKey1: 0,
      updateCheckboxKey2: 0,
      openAccordion: []
    }
  },
  watch: {
    preiviouslySelectedItemMap (itemMap) {
      this.selectedItemMap = itemMap
    }
  },
  computed: {
    getSelectedItemSkuCount () {
      let selectedCount = 0
      for (let itemSku in this.selectedItemMap) {
        if (this.selectedItemMap[itemSku]['productSku'] === this.l3ProductData.productSku && this.selectedItemMap[itemSku]['isSelected']) {
          selectedCount++
        }
      }
      return selectedCount
    }
  },
  methods: {
    getL4List () {
      if (this.openAccordion.length) {
        if (!this.L4ItemsByProductSku) {
          const params = {
            productSku: this.l3ProductData.productSku,
            fetchAllDetails: false
          }
          qrCodeStore().getProductQrL4Listing({
            params,
            successCB: this.getProductQrL4ListingSuccess,
            vm: this
          })
        } else {
          this.getProductQrL4ListingSuccess({body: {content: this.L4ItemsByProductSku}})
        }
      }
    },
    getProductQrL4ListingSuccess (response) {
      this.l4ListingResponse = JSON.parse(JSON.stringify(response.body.content))
    },
    getImage (path) {
      return commonAction.getImgPath(path, true)
    },
    selectItem (isSelected, item) {
      if (this.totalSelectedL4Count < maxAllowedChildSku || !isSelected) {
        this.selectedItemMap[item.itemSku] = {...item, isSelected}
      } else {
        this.selectedItemMap[item.itemSku] = false
        this.updateCheckboxKey1++
        this.updateCheckboxKey2++
        commonAction.showDLSToaster(this, 'danger', this.$t('bundle_product.max_variants', {variantCount: maxAllowedChildSku}))
      }
      this.$emit('updateSelectedItemMap', this.selectedItemMap)
    }
  },
  components: {
    BliAccordions,
    BliAccordion,
    BliAccordionHeader,
    BliAccordionContent,
    BliCheckbox,
    BliBadge
  }
}