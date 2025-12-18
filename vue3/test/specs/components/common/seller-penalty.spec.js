import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import SellerPenaltyBanner from '@vue3/components/common/js/seller-penalty-banner.js'
import { useCommonStore } from '@vue3/store/module/common-store'

setActivePinia(createPinia())

describe('SellerPenaltyBanner', () => {
  let component
  beforeEach(() => {
    component = shallowMount(SellerPenaltyBanner, {
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('navigateToPenaltyPage', () => {
    const commonStore = useCommonStore()
    window.open = vi.fn()
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => {})
    commonStore.sellerPenaltyInfo = {tickerAction: {url: 'https://www.google.com'}}
    component.vm.navigateToPenaltyPage()
    expect(openSpy).toHaveBeenCalledWith('https://www.google.com', '_blank')
  })
  it('navigateToPenaltyPage without tickerAction', () => {
    const commonStore = useCommonStore()
    window.open = vi.fn()
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => {})
    commonStore.sellerPenaltyInfo = {tickerAction: null}
    component.vm.navigateToPenaltyPage()
    expect(openSpy).not.toHaveBeenCalled()
  })
})
