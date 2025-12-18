import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliIconSiOpenNew from '@blibli/blue-dls-library-icon/dist/OpenNew'

import commonAction from '@vue3/utils/common-actions'

export default {
  name: 'seeEvidencePopup',
  props: ['productDetails'],
  data () {
    return {
      visibleModal: true
    }
  },
  methods: {
    closeSeeEvidencePopup () {
      this.$emit('close-see-evidence-popup')
    },
    getImagePath (image) {
      return commonAction.getImgPath(image, true, true)
    },
    openPdpPage (pdpUrl) {
      window.open(pdpUrl, '_blank')
    },
    downloadMultiFile (item, index) {
      this.getFilePath(item, index)
    },
    getFilePath (path, index) {
      const link = document.createElement('a')
      link.href = `${commonAction.getStaticImgURL()}/${path}`
      link.download = `evidence_file_${index}.pdf`
      link.target = '_blank'
      link.click()
    }
  },
  components: {
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliBanner,
    BliIconSiOpenNew
  }
}