export default {
  name: 'NewToaster',
  data () {
    return {
      toasterArray: []
    }
  },
  mounted () {
    this.$root.$on('showToaster', toast => {
      this.toasterArray.push(toast)
      setTimeout(() => {
        if (this.toasterArray.length) {
          this.toasterArray.shift()
        }
      }, toast.duration || 5000)
    })
  }
}
