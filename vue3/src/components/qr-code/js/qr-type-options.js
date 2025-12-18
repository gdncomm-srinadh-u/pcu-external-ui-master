import { mapState } from 'pinia'
import { useCommonStore } from '@vue3/store/module/common-store'
import promoteStoreConstants from '@vue3/app-constants/qr-code-constants.js'

import BliRadio from '@blibli/blue.radio/dist/radio/blue/Radio'
import BliDropdown from '@blibli/blue.dropdown/dist/dropdown/blue/Dropdown'
import BliDropdownTrigger from '@blibli/blue.dropdown/dist/dropdown/blue/DropdownTrigger'
import BliList from '@blibli/blue.lists/dist/lists/blue/List'
import BliLists from '@blibli/blue.lists/dist/lists/blue/Lists'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import BliIconSiCircleInfo from '@blibli/blue-dls-library-icon/dist/CircleInfo'

export default {
  name: 'QrTypeOptions',
  props: {
    options: {
      type: Array,
      default: []
    },
    selectedOption: {
      type: String,
      default: ''
    },
    isProductQr: {
      type: Boolean,
      default: false
    },
    selectedFulfillmentType: {
      type: Array,
      default: []
    },
    qrTypeName: {
      type: String,
      default: ''
    },
    fulfillmentTypeName: {
      type: String,
      default: ''
    },
    isBulkQr: {
      type: Boolean,
      default: false
    }
  },
  data () {
    return {
      currentOption: this.selectedOption,
      fullfillmentTypes: JSON.parse(JSON.stringify(promoteStoreConstants.fullfillmentTypes)),
      currentFulfillmentType: JSON.parse(JSON.stringify(this.selectedFulfillmentType))
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getBusinessPartner', 'getFeatureSwitchData'])
  },
  methods: {
    selectOption (type) {
      if (this.isProductQr && this.getBusinessPartner.company.cncActivated) {
        this.currentFulfillmentType = JSON.parse(JSON.stringify(promoteStoreConstants.defaultFulfillmentData))
       }
      this.$emit('selectOption', type, this.qrTypeName)
    },
    selectFulfillmentType () {
      if (this.currentFulfillmentType.length && this.currentFulfillmentType[0].label === '' && this.currentFulfillmentType[0].value === '') {
        return
      }  
      if (!this.currentFulfillmentType.length) {
        this.currentFulfillmentType = [{
          label: '',
          value: ''
        }]
      }
      this.$emit('selectFulfillmentType', this.currentFulfillmentType[0], this.fulfillmentTypeName)
    },
    showOptionsBasedOnSwitch (optionData) {
      return !((optionData.value === 'ADD_TO_BAG' && !this.getFeatureSwitchData.qrCodeForAddToBagSwitch) ||
       (optionData.value === 'ALL_PRODUCTS' && !this.getFeatureSwitchData.qrCodeForAllProducts))
    }
  },
  components: {
    BliRadio,
    BliDropdown,
    BliDropdownTrigger,
    BliLists,
    BliList,
    BliTooltip,
    BliIconSiCircleInfo
  }
}
