export default {
  name: 'DialogBox',
  props: {
    'dialogBox': Object,
    'dialogWidth': {
      type: String,
      default: () => 'sweetalert__content'
    },
    'buttonWidth': String,
    'textPadding': String
  },
  data () {
    return {
      checkboxSelected: false
    }
  },
  methods: {
    callOnClick (text) {
      this.dialogBox.confirmAction({type: text, data: this.dialogBox.data, checkboxSelected: this.checkboxSelected})
    },
    toggleCheckboxValue () {
      this.checkboxSelected = !this.checkboxSelected
    },
    closeDialogBox () {
      this.$emit('closeDialogBox')
    }
  }
}
