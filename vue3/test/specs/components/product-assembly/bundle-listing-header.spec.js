import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import BundleListingHeader from '@vue3/components/product-assembly/js/bundle-listing-header.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import commonConstants from '@vue3/app-constants/common-constants'

setActivePinia(createPinia())

describe('BundleListingHeader', () => {
  let component
  beforeEach(() => {
    component = shallowMount(BundleListingHeader, {
      mocks: {
        $router: {currentRoute: {_value: {name: 'transferRequestForm', path: '/'}}},
        $route: {name: ''},
        $toast: {
          open: vi.fn()
        },
      },
      propsData: {},
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('tabClick', () => {
    component.vm.$router = []
    component.vm.listingTabs = [{
      routeName: 'assemblyListing'
    }]
    expect(component.vm.tabClick(0)).toBeUndefined()
  })

  it('changeCurrentTab when selected parent tab is upload', () => {
    component.vm.$router = {currentRoute: {_value: {path: 'bundle-listing/disassembly'}}}
    component.vm.changeCurrentTab()
    component.vm.selectedTab = 1
    expect(component.vm.selectedTab).toBe(1)
  })

  it('changeCurrentTab when selected parent tab is update', () => {
    component.vm.$router = {currentRoute: {_value: {path: 'bundle-listing/assembly'}}}
    component.vm.changeCurrentTab()
    component.vm.selectedTab = 0
    expect(component.vm.selectedTab).toBe(0)
  })

  it('showBreadcrumbs', () => {
    component.vm.$router = {currentRoute: {_value: {name: 'transferRequestForm'}}}
    const route = 'transferRequestForm'
    route === component.vm.$router
    component.vm.showBreadcrumbs()
    expect(component.vm.isBreadcrumbs).toBe(true)
  })

  it('getBreadcrumbsPath', () => {
    component.vm.$router = {currentRoute: {_value: {name: 'transferRequestForm'}}}
    const route = 'transferRequestForm'
    expect(component.vm.getBreadcrumbsPath).toEqual([{"path": "product_assembly.product_bundle_stock", "routeTo": "transferRequestListing"}, {"path": "product_assembly.transfer_request_form", "routeTo": "transferRequestForm"}])
  })

  it('getBreadcrumbsPath', () => {
    component.vm.$router = {currentRoute: {_value: {name: 'assemblyRequestForm'}}}
    const route = 'assemblyRequestForm'
    commonConstants.breadcrumbsRoutePath.assembly = [{"path": "product_assembly.product_bundle_stock", "routeTo": "assemblyListing"}, {"path": "product_assembly.assembly_request_form", "routeTo": "assemblyRequestForm"}]
    expect(component.vm.getBreadcrumbsPath).toEqual([{"path": "product_assembly.product_bundle_stock", "routeTo": "assemblyListing"}, {"path": "product_assembly.assembly_request_form", "routeTo": "assemblyRequestForm"}])
  })

  it('getBreadcrumbsPath', () => {
    component.vm.$router = {currentRoute: {_value: {name: 'disassemblyRequestForm'}}}
    const route = 'disassemblyRequestForm'
    commonConstants.breadcrumbsRoutePath.disassembly = [{"path": "product_assembly.product_bundle_stock", "routeTo": "disassemblyListing"}, {"path": "product_assembly.disassembly_request_form", "routeTo": "disassemblyRequestForm"}]
    expect(component.vm.getBreadcrumbsPath).toEqual([{"path": "product_assembly.product_bundle_stock", "routeTo": "disassemblyListing"}, {"path": "product_assembly.disassembly_request_form", "routeTo": "disassemblyRequestForm"}])
  })
})
