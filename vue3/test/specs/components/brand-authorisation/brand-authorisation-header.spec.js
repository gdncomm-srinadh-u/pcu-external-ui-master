import { vitest, expect } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'
import BrandAuthorisationHeader from '@vue3/components/brand-authorisation/js/brand-authorisation-header.js'

describe('BrandAuthorisationHeader', () => {
  let component
  beforeEach(() => {
    component = shallowMount(BrandAuthorisationHeader, {
      mocks: {
        $route: {name: ''},
        $router: {currentRoute: {_value: {name: 'in-review', path: '/in-review'}}},
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('tabClick', () => {
    component.vm.$router = []
    expect(component.vm.tabClick(0)).toBeUndefined()
  })
  it('changeCurrentTab for in review tab', () => {
    component = shallowMount(BrandAuthorisationHeader, {
      mocks: {
        $route: {name: ''},
        $router: {currentRoute: {_value: {name: 'in-review', path: '/in-review'}}},
      }
    })
    component.vm.changeCurrentTab()
    expect(component.vm.selectedTab).toEqual(1)
  })
  it('changeCurrentTab for in authorised tab', () => {
    component = shallowMount(BrandAuthorisationHeader, {
      mocks: {
        $router: {currentRoute: {_value: {name: 'authorised-brands', path: '/authorised-brands'}}},
      }
    })
    component.vm.changeCurrentTab()
    expect(component.vm.selectedTab).toEqual(2)
  })
  it('changeCurrentTab for in upcoming tab', () => {
    component = shallowMount(BrandAuthorisationHeader, {
      mocks: {
        $router: {currentRoute: {_value: {name: 'upcoming-brands', path: '/upcoming-brands'}}},
      }
    })
    component.vm.changeCurrentTab()
    expect(component.vm.selectedTab).toEqual(3)
  })
})
