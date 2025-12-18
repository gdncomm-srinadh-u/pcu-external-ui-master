import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'

import BliAccordions from '@blibli/blue.accordions/dist/accordions/blue/Accordions'
import BliAccordion from '@blibli/blue.accordions/dist/accordions/blue/Accordion'
import BliAccordionHeader from '@blibli/blue.accordions/dist/accordions/blue/AccordionHeader'
import BliAccordionContent from '@blibli/blue.accordions/dist/accordions/blue/AccordionContent'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'
import commonActions from '@vue3/utils/common-actions'

export default {
  name: 'BundlingRecipeView',
  props: ['isNeedCorrection'],
  computed: {
    ...mapState(productDetailStore, ['getItemSkuInfo'])
  },
  data () {
    return {
      l4ItemList: [],
      openAccordionList: []
    }
  },
  methods: {
    getL4ItemList () {
      if (this.openAccordionList.length && !this.l4ItemList.length) {
        const requestBody = {
          needRevision: this.isNeedCorrection,
          productSkus: [this.getItemSkuInfo.productSku]
        }
        useCommonStore().mutateTextLoader(true)
        productDetailStore().getL4ItemList({
          reqBody: requestBody,
          successCB: this.callOnL4ItemListSuccess,
          vm: this
        })
      }
    },
    callOnL4ItemListSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      this.l4ItemList = response.content
    },
    getMainImage (index) {
      if (this.l4ItemList[index]) {
        const mainImg = this.l4ItemList[index].mainImageUrl
        if (mainImg) {
          return commonActions.getImgPath(mainImg, true)
        }
      }
    },
    getBundleImage (index, bundleItemIndex) {
      if (this.l4ItemList && this.l4ItemList[index] && this.l4ItemList[index].bundleItemResponses[bundleItemIndex]) {
        const recipieImg = this.l4ItemList[index].bundleItemResponses[bundleItemIndex].mainImageUrl
        if (recipieImg) {
          return commonActions.getImgPath(recipieImg, true)
        }
      }
    },
    isProductInactive (index, bundleItemIndex) {
      return this.l4ItemList && this.l4ItemList[index] && this.l4ItemList[index].bundleItemResponses[bundleItemIndex] &&
        this.l4ItemList[index].bundleItemResponses[bundleItemIndex].productStatus.includes('INACTIVE')
    }
  },
  components: {
    BliAccordions,
    BliAccordion,
    BliAccordionHeader,
    BliAccordionContent,
    BliBadge
  }
}