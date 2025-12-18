export default {
  mounted(el, binding) {
    let oldValue = el.value
    // Helper to normalize value (remove commas, convert to number)
    function normalizeValue(val) {
      if (typeof val === 'string') {
        return Number(val.replace(/[,/.]/g, ''))
      }
      return Number(val)
    }

    // Store the handler on the element so it can be removed later
    const keyupHandler = () => {
      if (normalizeValue(el.value) !== normalizeValue(oldValue)) {
        oldValue = el.value
        if (Array.isArray(binding.value)) {
          const [callback, ...params] = binding.value
          if (typeof callback === 'function') {
            callback(...params)
          }
        } else if (typeof binding.value === 'function') {
          binding.value() // No params, just call the function
        }
      }
    }
    el.__keyupHandler__ = keyupHandler
    el.addEventListener('keyup', keyupHandler)
  },
  unmounted(el) {
    // Remove the event listener to prevent memory leaks
    if (el.__keyupHandler__) {
      el.removeEventListener('keyup', el.__keyupHandler__)
      delete el.__keyupHandler__
    }
  }
}