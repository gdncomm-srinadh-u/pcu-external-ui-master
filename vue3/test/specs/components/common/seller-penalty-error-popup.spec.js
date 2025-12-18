import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import SellerPenaltyErrorPopup from '@vue3/components/common/js/seller-penalty-error-popup.js'
import { useCommonStore } from '@vue3/store/module/common-store'

setActivePinia(createPinia())

describe('SellerPenaltyErrorPopup', () => {
  let component
  beforeEach(() => {
    component = shallowMount(SellerPenaltyErrorPopup, {
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('closeSellerPenaltyErrorPopup', () => {
    expect(component.vm.closeSellerPenaltyErrorPopup()).toBeUndefined()
  })
  it('navigateToPenaltyPage', () => {
    const commonStore = useCommonStore()
    window.open = vi.fn()
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => {})
    commonStore.sellerPenaltyInfo = {tickerAction: {url: 'https://www.google.com'}}
    component.vm.navigateToPenaltyPage()
    expect(openSpy).toHaveBeenCalledWith('https://www.google.com', '_blank')
  })
})
