import {mapState} from 'pinia'

import promoteStore from '@vue3/app-constants/qr-code-constants.js'
import {qrCodeStore} from '@vue3/store/module/qrcode-store'

import commonActions from '@vue3/utils/common-actions.js'

import BliRadio from '@blibli/blue.radio/dist/radio/blue/Radio'

export default {
  name: 'storeQrPopupTemplate',
  props: {
    sizes: {
      type: Array,
      default: []
    },
    showPrice: {
      type: Boolean,
      default: false
    },
    selectedProductQrType: {
      type: String,
      default: ''
    },
    selectedPickupPointType: {
      type: String,
      default: ''
    }
  },
  data () {
    return {
      qrData: {
        selectedSize: null,
        selectedDisplayMode: null,
        selectedPerPage: null
      }
    }
  },
  created () {
    this.init()
  },
  computed: {
    ...mapState(qrCodeStore,['getQrGenerationType']),
    getDisplayModes () {
      return this.sizes.find(item => item.value === this.qrData.selectedSize).displayModes
    },
    getQrsPerPage () {
      return this.sizes.find(item => item.value === this.qrData.selectedSize).qrsPerPage
    },
    getPriceStatus () {
      return this.showPrice ? 'WITH_PRICE' : 'WITHOUT_PRICE'
    },
    getGenerationTypeForStore () {
      return this.selectedPickupPointType === 'ALL_PRODUCTS' || this.selectedPickupPointType === 'SELLER_LOCATION' ? this.selectedPickupPointType : this.getQrGenerationType
    },
    getGenerationType () {
      return this.getQrGenerationType === 'PRODUCT' ? this.selectedProductQrType : this.getGenerationTypeForStore
    },
    getImageSrc () {
      const imageName = commonActions.getQrTemplateImageName(this.qrData, this.getPriceStatus, this.getGenerationType)
      return `${commonActions.getStaticImgURL()}${promoteStore.qrTemplateBasePath}${imageName}`
    }
  },
  methods: {
    init () {
      this.qrData.selectedSize = this.sizes[0]?.value
      this.selectOption('SIZE')
    },
    selectOption (type = 'DEFAULT') {
      if (type === 'SIZE') {
        this.qrData.selectedDisplayMode = typeof this.getDisplayModes[0]?.value === 'boolean' ? this.getDisplayModes[0].value : null
        this.qrData.selectedPerPage = this.getQrsPerPage[0]?.value || null
      }
      this.$emit('selectTemplate', this.qrData)
    }
  },
  components: {
    BliRadio
  }
}
