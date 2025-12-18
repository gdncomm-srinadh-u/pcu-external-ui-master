
import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'

export default {
  name: 'VideoPreviewPopup',
  props: ['videoUrl', 'thumbnailUrl'],
  data() {
    return {
      isActive: true
    }
  },
  mounted() {
    this.$refs.videoPreview?.focus()
  },
  methods: {
    closeVideoPreviewPopup() {
      this.$emit('close-video-preview-popup')
    },
  },
  components: {
    BliModal,
    BliModalHeader,
    BliModalBody
  }
}