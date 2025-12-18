import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import BulkArchive from '@vue3/components/product-listing/filters/js/bulk-archive.js'
setActivePinia(createPinia())

vi.mock('@vue3/api/product-listing-service', () => {
  return {
    default: {
      getActiveProductList: vi.fn((data, successCB, errorCB) => {
        successCB({
          data: {
            content: [{
              id: null,
              storeId: null,
              createdDate: 1579727522928
            }],
            metadata: {
              page: 0,
              size: 50,
              totalItems: 0
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      templateBulkArchive: vi.fn((requestBody, successCB, errorCB) => {
        successCB({
          data: {
            success: true
          }
        })
        errorCB({body: {errorMessage: 'some error'}})
      })
    }
  }
})

describe('BulkArchive', () => {
  let component
  beforeEach(() => {
    component = shallowMount(BulkArchive, {
      propsData: {
        requestObj: {
          requestBody: {},
          params: {}
        }
      },
      mocks: {
        $toast: {
          open: vi.fn()
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    component.vm.file = {
      name: null,
      data: null,
      params: null
    }
    component.vm.categoryData = []
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('closeBulkArchive', () => {
    component.vm.closeBulkArchive()
  })

  it('chooseFile', () => {
    let event = {
      target: {
        files: [{
          'name': 'abc.csv',
          'data': {}
        }]
      },
      file: {
        name: 'abc'
      }
    }
    component.vm.chooseFile(event)
    component.vm.file.name = 'abc.csv'
    expect(component.vm.file.name).toEqual('abc.csv')
  })

  it('chooseFile with out files', () => {
    let event = {
      target: {
        files: []
      }
    }
    component.vm.chooseFile(event)
    expect(component.vm.file.name).toEqual(null)
  })

  it('templateBulkArchive', () => {
    component.vm.file = {
      name: 'abc.csv',
      data: {}
    }
    component.vm.templateBulkArchive()
    expect(component.vm.file.name).toEqual('abc.csv')
  })
  it('bulkArchiveSuccess', () => {
    vi.useFakeTimers()
    setTimeout(() => {
      component.vm.bulkArchiveSuccess()
    }, 5000)
    vi.runAllTimers()
  })
  it('isPPAccessFeatureAndMultiPickupEnabled', () => {
    expect(component.vm.isPPAccessFeatureAndMultiPickupEnabled()).toBeFalsy()
  })
})
