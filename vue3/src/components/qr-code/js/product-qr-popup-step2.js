import ProductQrTable from '@vue3/components/qr-code/ProductQrTable'
import ProductQrBulkDownloadUpload from '@vue3/components/qr-code/ProductQrBulkDownloadUpload'
import QrTypeOptions from '@vue3/components/qr-code/QrTypeOptions'
import promoteStore from '@vue3/app-constants/qr-code-constants.js'

export default {
  name: 'ProductQrPopupStep2',
  props: {
    productTableData: {
      type: Object,
      default: {}
    },
    l3ApiSuccess: {
      type: Boolean,
      default: false
    },
    selectedProductQrType: {
      type: String,
      default: ''
    },
    selectedFulfillmentType: {
      type: Object,
      default: []
    },
    selectedProducts: {
      type: Object,
      default: {}
    },
    isBulkQr: {
      type: Boolean,
      default: false
    },
    uploadedExcelFile: {
      type: Object,
      default: {}
    }
  },
  data () {
    return {
      productQrTypeOptions: promoteStore.productQrTypeOptions,
      l3Data: {
        categoryCodes: [],
        cncActivated: true,
        page: 0,
        selectedProductQrOption: 'PRODUCT',
        searchKey: '',
        pickupPointCodes: []
      }
    }
  },
  methods: {
    setL3Request (type, filterName) {
      this.l3Data[filterName] = type
      if (filterName !== 'page') {
        this.l3Data.page = 0
      }
      this.$emit('setL3Request', this.l3Data, filterName)
    },
    resetFilters () {
      this.$emit('resetFilters')
    },
    getVariantData (productObj) {
      this.$emit('getVariantData', productObj)
    },
    selectItem (variantData, totalItems) {
      this.$emit('selectItem', variantData, totalItems)
    },
    selectProduct (product) {
      this.$emit('selectProduct', product)
    },
    selectAllProducts () {
      this.$emit('selectAllProducts')
    },
    maxSelectionThresholdReached (value) {
      this.$emit('maxSelectionThresholdReached', value)
    },
    uploadedFile (file) {
      this.$emit('uploadedFile', file)
    }
  },
  components: {
    ProductQrTable,
    QrTypeOptions,
    ProductQrBulkDownloadUpload
  }
}
