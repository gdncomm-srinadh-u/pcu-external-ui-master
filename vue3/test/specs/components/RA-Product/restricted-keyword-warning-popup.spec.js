import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import RestrictedKeywordWarningPopup from '@vue3/components/RA-Product/js/restricted-keyword-warning-popup.js'

describe('ProductDetails', () => {
  let component
  beforeEach(() => {
    component = shallowMount(RestrictedKeywordWarningPopup, {
      propsData: {
        restrictedKeywords: []
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('closePopup', () => {
    component.vm.closePopup()
    expect(component.emitted('toggle-restricted-keyword-popup')).toBeTruthy()
  })
})
