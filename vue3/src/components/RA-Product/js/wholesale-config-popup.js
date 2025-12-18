import { mapState } from 'pinia'
import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliIconSiChevronLeft from '@blibli/blue-dls-library-icon/dist/ChevronLeft'
import BliIconSiChevronRight from '@blibli/blue-dls-library-icon/dist/ChevronRight'

import commonActions from '@vue3/utils/common-actions'
import {flow1Store} from '@vue3/store/module/flow1-store'

export default {
  name: 'CategoryConfigPopup',
  data () {
    return {
      configType: '',
      wholesaleConfig: [],
      disableLeftArrow: true,
      disableRightArrow: false,
      visibleModal: true
    }
  },
  computed: {
    ...mapState(flow1Store, ['getCategoryConfig']),
    getDeviceType () {
      return commonActions.getDeviceType()
    }
  },
  created () {
    this.configType = this.getCategoryConfig.configurationType
    this.wholesaleConfig = JSON.parse(JSON.stringify(this.getCategoryConfig.wholesaleConfig))
  },
  mounted () {
    this.init()
  },
  methods: {
    init () {
      if (this.getDeviceType === 'Web' && this.configType === 'PRICE_PERCENTAGE') {
        this.setDynamicWidth()
      }
    },
    closeConfigPopup () {
      this.visibleModal = false
      this.$emit('toggle-config-popup')
    },
    scrollToLeft () {
      this.$refs.price_percentage.scrollLeft -= 112
      this.checkIsDisableArrow()
    },
    scrollToRight () {
      this.$refs.price_percentage.scrollLeft += 112
      this.checkIsDisableArrow()
    },
    checkIsDisableArrow () {
      if (this.$refs && this.$refs.price_percentage) {
        const length = 112 * (this.wholesaleConfig[0].minWholesaleDiscount.length - 4)
        this.disableLeftArrow = this.$refs.price_percentage.scrollLeft === 0
        this.disableRightArrow = this.$refs.price_percentage.scrollLeft === length - 2
      }
    },
    setDynamicWidth () {
      const length = this.wholesaleConfig[0].minWholesaleDiscount.length
      const width = `${140 * (length)}px`
      let dynamicWidth = 228
      if (length <= 2) {
        this.$refs.price_percentage_header.style.width = '228px'
        this.$refs.price_percentage_item.forEach(element => {
          element.style.width = '228px'
        })
      } else {
        this.$refs.price_percentage_header.style.width = width
        this.$refs.price_percentage_item.forEach(element => {
          element.style.width = width
        })
        if (length > 2 && length <= 4) {
          this.$refs.price_percentage.style.width = width
          this.$refs.unit_price.style.width = width
          dynamicWidth = 140 * length
        } else {
          this.$refs.price_percentage.style.width = '548px'
          this.$refs.unit_price.style.width = '548px'
          dynamicWidth = 548
        }
      }
      this.$refs.content_wrapper.style.width = `${64 + 140 + dynamicWidth}px`
      this.$refs.subtitle.style.width = `${64 + 140 + dynamicWidth}px`
    }
  },
  components: {
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliButton,
    BliIconSiChevronLeft,
    BliIconSiChevronRight
  }
}
