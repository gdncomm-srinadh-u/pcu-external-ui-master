const DigitsOnly = {
  mounted (el, binding, vnode) {
    el.addEventListener('keypress', (evt) => {
      if ((evt.keyCode > 31 && (evt.keyCode < 48 || evt.keyCode > 57)) && evt.keyCode !== 46) {
        evt.preventDefault()
      }
    })

    el.addEventListener('keyup', (evt) => {
      const event = new Event('input', { bubbles: true })
      // If the value starts with 0 and has other digits, remove the leading 0
      if (el.value.length > 1 && el.value.startsWith('0')) {
        el.value = el.value.replace(/^0+/, '')
        el.dispatchEvent(event)
      }
      // Set to 0 only if the field is completely empty
      if (el.value === '') {
        el.value = '0'
        el.dispatchEvent(event)
      }
    })
  }
}

export default DigitsOnly
