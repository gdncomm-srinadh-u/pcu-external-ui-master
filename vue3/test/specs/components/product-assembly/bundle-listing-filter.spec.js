import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import BundleListingFilters from '@vue3/components/product-assembly/js/bundle-listing-filters.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
setActivePinia(createPinia())

vi.mock('@vue3/api/product-assembly.service', () => ({
  getProductAssemblyListing: vi.fn((params, requestBody, successCB, errorCB) => {
    errorCB && errorCB({ body: { errorMessage: 'some error' } })
    successCB({"content": [
      {
        "requestFormNumber": "string",
        "itemsku": "string",
        "itemName": "string",
        "categoryName": "string",
        "warehouseCode": "string",
        "createdDate": "date",
        "confirmedDate": "date", // can be null
        "status": "string"
      }
    ],
    "metaData": {
      "page": 1,
      "size": 1,
      "totalItems": 1
    }})
  })
}))
describe('BundleListingFilters', () => {
  let component
  beforeEach(() => {
    component = shallowMount(BundleListingFilters, {
      mocks: {
        $router: [],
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

  it('toggleDatePicker', () => {
    component.vm.showDatePicker = true
    component.vm.toggleDatePicker()
    expect(component.vm.showDatePicker).toBeFalsy()
  })
  it('toggleDatePicker', () => {
    component.vm.toggleDatePicker()
    expect(component.vm.showDatePicker).toBeTruthy()
  })
  it('showReset', () => {
    expect(component.vm.showReset).toBeFalsy()
  })
  it('updateValue', () => {
    component = shallowMount(BundleListingFilters, {
      mocks: {
        $router: [],
        $route: {name: 'assemblyListing'},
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
    component.vm.showDatePicker = true
    const date = new Date(1579890600000)
    component.vm.updateValue({start: date, end: date})
    component.vm.openCreatePopup()
    expect(component.vm.filterRequestObject.dateValue).toMatch(/1\/25\/2020 - 1\/25\/2020|25\/1\/2020 - 25\/1\/2020/)
  })
  it('updateValue with end date null', () => {
    const date = new Date(1579890600000)
    component.vm.updateValue({start: date, end: null})
    expect(component.vm.filterRequestObject.dateValue).toMatch(/1\/25\/2020|25\/1\/2020/)
  })
  it('resetDate', () => {
    component = shallowMount(BundleListingFilters, {
      mocks: {
        $router: [],
        $route: {name: 'assemblyListing'},
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {},
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    component.vm.getRequestedListing('ra_product.status')
    expect(component.vm.resetDate()).toBeUndefined()
  })
  it('enableOrDisableReset if case', () => {
    component.vm.filterRequestObject = {
      searchedText: 'abc'
    }
    expect(component.vm.enableOrDisableReset()).toBeTruthy()
  })
  it('enableOrDisableReset else case', () => {
    component.vm.filterRequestObject = {
      searchedText: '',
      statusSelectedValue: {}
    }
    expect(component.vm.enableReset).toBeFalsy()
  })
  it('resetFilters', () => {
    component.vm.$refs = {
      datepicker: {
        dateRange: {
          start: null,
          end: null
        }
      }
    }
    expect(component.vm.resetFilters()).toBeUndefined()
  })
  it('getPageNameBasedOnCurrentRoute', () => {
    component = shallowMount(BundleListingFilters, {
      mocks: {
        $router: [],
        $route: {name: 'disassemblyListing'},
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
    component.vm.openCreatePopup()
    expect(component.vm.getPageNameBasedOnCurrentRoute).toBe('DISASSEMBLY_REQUEST')
  })
  it('openCreatePopup', () => {
    component.vm.openCreatePopup()
    component = shallowMount(BundleListingFilters, {
      mocks: {
        $router: [],
        $route: {name: 'transferRequestListing'},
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
    expect(component.vm.openCreatePopup()).toBeUndefined()
  })
})
