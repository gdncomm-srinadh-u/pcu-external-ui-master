// import { BliModal, BliModalContainer } from '@blibli/blue-internal/dist/components/modal'
export default {
  name: 'PhotoGuidelinesTooltipMobile',
  data () {
    return {
      visibleModal: true
    }
  },
  methods: {
    toggleWatermarkPopup () {
      this.visibleModal = false
      this.$emit('toggle-watermark-popup')
    }
  },
  components: {
    // BliModal,
    // BliModalContainer
  }
}
