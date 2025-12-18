import {useCommonStore} from '@vue3/store/module/common-store'
import {qrCodeStore} from '@vue3/store/module/qrcode-store.js'

import BliAccordion from '@blibli/blue.accordions/dist/accordions/blue/Accordion'
import BliAccordions from '@blibli/blue.accordions/dist/accordions/blue/Accordions'
import BliAccordionContent from '@blibli/blue.accordions/dist/accordions/blue/AccordionContent'
import BliAccordionHeader from '@blibli/blue.accordions/dist/accordions/blue/AccordionHeader'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliStepperSimple from '@blibli/blue.stepper-simple/dist/stepper-simple/blue/StepperSimple'
import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'

import {childSkuListingParams, childSkuListingPayload} from '@vue3/app-constants/bundling-constant'
import commonAction from '@vue3/utils/common-actions'
import BundlePopupFilters from '@vue3/components/product-assembly/BundlePopupFilters.vue'

export default {
  name: 'transferRequestPopup',
  data () {
    return {
      visibleModal: true,
      totalStep: 2,
      activeStep: 1,
      selectedProducts : {
        selectedProductAtStep1: {},
        selectedProductAtStep2: {},
      },
      childSkuListingParams: JSON.parse(JSON.stringify(childSkuListingParams)),
      childSkuListingPayload: JSON.parse(JSON.stringify(childSkuListingPayload)),
      l3ListingResponseMap: {},
      l4ListingResponseMap: {},
      updateL4ListingTableCount: 0
    }
  },
  computed: {
    getFlagBasedOnActiveStep () {
      return this.activeStep === 1 ? 'selectedProductAtStep1' : 'selectedProductAtStep2'
    }
  },
  created () {
    this.getL3ProductListing()
  },
  methods: {
    selectedFilters (childSkuListingPayload, reset) {
      this.childSkuListingPayload = childSkuListingPayload
      if (reset) {
        this.childSkuListingParams = childSkuListingParams
      }
      this.getL3ProductListing()
    },
    updateStepperValue (stepperValue) {
      this.activeStep = stepperValue
      this.childSkuListingParams = JSON.parse(JSON.stringify(childSkuListingParams))
      this.childSkuListingPayload = JSON.parse(JSON.stringify(childSkuListingPayload))
      this.getL3ProductListing()
    },
    getL3ProductListing () {
      useCommonStore().mutateTextLoader(true)
      qrCodeStore().getProductQrL3Listing({
        params: this.childSkuListingParams,
        payload: this.childSkuListingPayload,
        successCB: this.getL3ProductListingSuccess,
        vm: this
      })
    },
    getL3ProductListingSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      this.l3ListingResponseMap = JSON.parse(JSON.stringify(response.body))
    },
    updateL3listing (response) {
      this.l3ListingResponseMap = JSON.parse(JSON.stringify(response))
    },
    getImage (path) {
      return commonAction.getImgPath(path, true)
    },
    getL4ProductList (event, productSku) {
      if (event.length) {
        const params = {
          productSku,
          fetchAllDetails: false
        }
        if (!this.l4ListingResponseMap[productSku]) {
          useCommonStore().mutateTextLoader(true)
          qrCodeStore().getProductQrL4Listing({
            params,
            successCB: this.getL4ProductListSuccess,
            vm: this
          })
        }
      }
    },
    getL4ProductListSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      if (response.body.content.length) {
        this.l4ListingResponseMap[response.body.content[0].productSku] = response.body.content
        this.updateL4ListingTableCount++
      }
    },
    getPaginatedData (page) {
      this.childSkuListingParams.page = page - 1
      this.getL3ProductListing()
    },
    selectedItem (productData, isL4Selected) {
      if (productData.variantCount === 1 || isL4Selected) {
        this.selectedProducts[this.getFlagBasedOnActiveStep] = {
          productSku: productData.productSku,
          itemSku: productData.item ? productData.item.itemSku : productData.itemSku,
          itemCode: productData.item ? productData.item.itemCode : productData.itemCode,
          itemName: productData.item ? productData.item.itemName : productData.itemName,
          imageUrl: productData.imageUrl ? productData.imageUrl : productData.mainImageUrl,
          pdpUrl: productData.pdpUrl,
          categoryName: productData.categoryName,
        }
      }
    },
    updateSelectedProduct () {
      this.emitClosePopup(this.selectedProducts)
    },
    emitClosePopup (selectedProducts) {
      this.$emit('closeTransferRequestPopup', selectedProducts)
    },
    isButtonDisabled (selectedStep) {
      return !Object.values(selectedStep).length
    }
  },
  components: {
    BliAccordion,
    BliAccordions,
    BliAccordionContent,
    BliAccordionHeader,
    BliButton,
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliStepperSimple,
    BliPagination,
    BundlePopupFilters
  }
}
