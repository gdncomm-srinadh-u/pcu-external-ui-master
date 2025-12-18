// import {BliModal} from '@blibli/blue-internal/dist/components/modal'
// import {BliButton} from '@blibli/blue-internal/dist/components/button'
export default {
  name: 'CopyWholesaleDialog',
  props: ['dialogData'],
  data () {
    return {
      visibleModal: true
    }
  },
  methods: {
    closeDialogBox (text) {
      this.visibleModal = false
      this.dialogData.confirmAction({type: text, data: this.dialogData.data})
    }
  },
  components: {
    // BliModal,
    // BliButton
  }
}
