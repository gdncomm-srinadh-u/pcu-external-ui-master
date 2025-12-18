
const sanitize = {
  mounted (el, binding, vnode) {
    el.addEventListener('blur', (event) => {
      try {
        el.value = binding.instance.$sanitize(event.target.value)
        vnode.el.dispatchEvent(new CustomEvent('input')) // Dispatching custom input event to reflect new changes in v-modal
      } catch (e) {
        console.error('Some error in Sanitize Directive : ', e)
      }
    })
  }
}

export default sanitize