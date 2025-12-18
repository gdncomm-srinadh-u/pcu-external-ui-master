import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import OtherMarketPlaceOnboardingPopup from '@vue3/components/add-bulk-product/js/other-marketplace-onboarding-popup.js'
import i18n from '@vue3/i18n'

describe('OtherMarketPlaceOnboardingPopup', () => {
  let component
  beforeEach(() => {
    component = shallowMount(OtherMarketPlaceOnboardingPopup, {
      mocks: {
        $router: {
          push: vi.fn()
        }
      },
      i18n
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('closePopup', () => {
    component.vm.visibleModal = true
    component.vm.closePopup()
    expect(component.vm.visibleModal).toBe(false)
    expect(component.emitted('close-other-marketplace-onboarding-popup')).toBeTruthy()
  })
  it('redirectToOtherMarketplace', () => {
    component.vm.visibleModal = true
    component.vm.closePopup = vi.fn()
    component.vm.redirectToOtherMarketplace()
    expect(component.vm.$router.push).toHaveBeenCalledWith({ name: 'uploadFromMarketplace' })
    expect(component.vm.closePopup).toHaveBeenCalled()
  })
})

