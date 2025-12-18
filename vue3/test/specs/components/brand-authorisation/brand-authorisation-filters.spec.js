
import { vitest, expect, vi } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'
import BrandAuthorisationFilters from '@vue3/components/brand-authorisation/js/brand-authorisation-filters.js'

describe('BrandAuthorisationFilters', () => {
  let component
  beforeEach(() => {
    component = shallowMount(BrandAuthorisationFilters, {
      mocks: {
        $route: {name: ''},
        $t: vi.fn(),
        $router: {
          resolve: function () {
            return {href: 'someurl'}
          }
        }
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('getStatusList for in review brand', () => {
    component.vm.$route.name = 'in-review'
    expect(component.vm.getStatusList()).toEqual(['in_review', 'need_revision', 'rejected'])
  })
  it('getStatusList for in authorised brand', () => {
    component.vm.$route.name = 'authorised-brands'
    expect(component.vm.getStatusList()).toEqual(['inactive', 'active', 'expired'])
  })
  it('changeStatus with selectedstatus', () => {
    component.vm.selectedStatus = ['inreview']
    expect(component.vm.changeStatus('brand_authorisation.in_review')).toBeUndefined()
  })
  it('changeStatus without selectedstatus', () => {
    component.vm.selectedStatus = []
    expect(component.vm.changeStatus('brand_authorisation.in_review')).toBeUndefined()
  })
  it('resetFilters', () => {
    component.vm.resetFilters()
    expect(component.vm.selectedStatusText).toEqual('')
  })
  it('goToBrandAuthorisationDetail', () => {
    expect(component.vm.goToBrandAuthorisationDetail()).toBeUndefined()
  })
  it('clearSearchText', () => {
    component.vm.clearSearchText()
    expect(component.vm.searchText).toEqual('')
  })
})
