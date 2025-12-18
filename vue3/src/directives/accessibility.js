
import {useCommonStore} from '@vue3/store/module/common-store'

const accessibility = {
  mounted (el, binding, vnode) {
    binding.instance.$nextTick(() => {
      try {
        const accessibility = useCommonStore().getUserAccessibilities
        if (!accessibility || binding.value.ESCAPE_IT) {
          // if accessibility is not present, we will escape next conditions check
          return
        }
        if (accessibility.get(binding.value.WRITE_KEY)) {
          // no change, will show element as it is
        } else if (accessibility.get(binding.value.READ_KEY)) {
          // disable the element with wrapping not-allowed element
          if (el.parentNode) {
            const wrapperElement = document.createElement('span')
            wrapperElement.style.cursor = 'not-allowed'
            el.parentNode.appendChild(wrapperElement)
            el.style.pointerEvents = 'none'
            el.style.opacity = '0.8'
            el.firstChild && (el.firstChild.disabled = true)
            wrapperElement.appendChild(el)
          }
        } else {
          // if accessibility not present will hide that element, replace HTMLElement with comment node
          const comment = document.createComment(' ')
          if (el.parentNode) {
            el.parentNode.replaceChild(comment, el)
          }
        }
      } catch (err) {
        console.error('Error in accessibility ', err)
      }
    })
  }
}

export default accessibility
