import BliRadio from '@blibli/blue.radio/dist/radio/blue/Radio'

export default {
  name: 'ProductQrPopupStep1',
  props: {
    options: {
      type: Array,
      default: []
    },
    isBulkQr: {
      type: Boolean,
      default: false
    }
  },
  data () {
    return {
      bulkQr: this.isBulkQr
    }
  },
  methods: {
    selectOption (data) {
      this.$emit('selectOption', data)
    }
  },
  components: {
    BliRadio
  }
}
