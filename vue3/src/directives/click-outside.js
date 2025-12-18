
const ClickOutside = {
  mounted (el, binding, vnode) {
    el.event = function (event) {
      binding.instance[binding.value]()
    }
    el.addEventListener('click', function (event) {
      event.stopPropagation()
    })
    document.body.addEventListener('click', el.event)
  },
  beforeUnmount (el) {
    el.removeEventListener('click', function (event) {
      event.stopPropagation()
    })
    document.body.removeEventListener('click', el.event)
  }
}

export default ClickOutside
