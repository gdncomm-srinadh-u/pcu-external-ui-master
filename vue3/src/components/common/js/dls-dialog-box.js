import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliCheckbox from '@blibli/blue.checkbox/dist/checkbox/blue/Checkbox'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'

export default {
  name: 'DlsDialogBox',
  props: ['dialogData', 'buttonWidth', 'isLongAction'],
  data () {
    return {
      visibleModal: true,
      checkboxSelected: false
    }
  },
  methods: {
    closeDialogBox (text) {
      this.visibleModal = false
      this.dialogData.confirmAction({type: text, data: this.dialogData.data || null, checkboxSelected: this.checkboxSelected})
    },
    closeDialogBoxOnBlur () {
      if (this.dialogData.blurAction) {
        this.visibleModal = false
        this.dialogData.confirmAction({type: '', data: this.dialogData.data || null, checkboxSelected: this.checkboxSelected})
      }
    }
  },
  components: {
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliCheckbox,
    BliBanner,
    BliButton
  }
}
