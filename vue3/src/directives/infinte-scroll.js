
const InfiniteScroll = {
  mounted (el, binding, vnode) {
    el.event = function (event) {
      if (document.documentElement.scrollTop + document.documentElement.clientHeight >= document.documentElement.scrollHeight - 200) {
        binding.instance[binding.value]()
      }
    }
    el.addEventListener('scroll', function (event) {
      event.stopPropagation()
    })
    document.addEventListener('scroll', el.event)
  },
  beforeUnmount (el) {
    el.removeEventListener('scroll', function (event) {
      event.stopPropagation()
    })
    document.removeEventListener('scroll', el.event)
  }
}

export default InfiniteScroll
