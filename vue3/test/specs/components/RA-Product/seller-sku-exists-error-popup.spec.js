import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import sellerSkuExistsErrorPopup from '@vue3/components/RA-Product/js/seller-sku-exists-error-popup.js'
import i18n from '@vue3/i18n'

describe('sellerSkuExistsErrorPopup', () => {
  let component
  beforeEach(() => {
    component = shallowMount(sellerSkuExistsErrorPopup, {
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('closeSellerSkuExistsErrorPopup', () => {
    component.vm.closeSellerSkuExistsErrorPopup()
    expect(component.emitted('close-seller-sku-exists-error-popup')).toBeTruthy()
  })
})
