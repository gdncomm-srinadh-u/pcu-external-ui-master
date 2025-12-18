import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import BundleHistoryPopup from '@vue3/components/product-assembly/js/bundle-history-popup.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
setActivePinia(createPinia())

vi.mock('@vue3/api/product-assembly.service', () => ({
  getproductAssemblyHistory: vi.fn((params, successCB, errorCB) => {
    successCB({
      body: {
        "success" : true,
        "requestId" : "string",
        "content" : [
          {
            "createdDate":1642233600000,
            "activity" : "Approved",
            "notes" : "Consignment created",
            "createdBy" : "swetha@gdn-commerce.com"
          },
          {
            "createdDate":1642233600000,
            "activity" : "string",
            "notes" : "Consignment created",
            "createdBy" : "pavan.sai@gdn-commerce.com"
          }
        ],
        "pageMetaData": {
          "page": 0,
          "size": 2,
          "totalItems": 2
        }
      }
    })
    errorCB({ body: { errorMessage: 'some error' } })
  })
}))

describe('BundleHistoryPopup', () => {
  let component
  beforeEach(() => {
    component = shallowMount(BundleHistoryPopup, {
      mocks: {
        $router: [],
        $route: {name: ''},
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {requestFormNumber: 'BL-FBB/2108/00375'},
      global: {
        plugins: [
          createTestingPinia()
        ]
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('setHistoryTableContent', () => {
    const content = [
      {
        "date":1642233600000,
        "activity" : "Approved",
        "description" : "Consignment created",
        "action" : "swetha@gdn-commerce.com"
      },
      {
        "date":1642233600000,
        "activity" : "Approved",
        "description" : "Consignment created",
        "action" : "swetha@gdn-commerce.com"
      }
    ]
    expect(component.vm.setHistoryTableContent(content)).toBeUndefined()
  })
  it('setHistoryTableContent', () => {
    expect(component.vm.setHistoryTableContent()).toBeUndefined()
  })
  it('closePopup', () => {
    component.vm.closePopup()
    expect(component.emitted('closeHistoryPopup')).toBeTruthy()
  })
  it('callOnProductAssemblyHistorySuccess', () => {
    const response = {
      content: [
        {
          "date":1642233600000,
          "activity" : "Approved",
          "description" : "Consignment created",
          "action" : "swetha@gdn-commerce.com"
        },
        {
          "date":1642233600000,
          "activity" : "Approved",
          "description" : "Consignment created",
          "action" : "swetha@gdn-commerce.com"
        }
      ],
      pageMetaData: {
        "page": 1,
        "size": 1,
        "totalItems": 1
      }
    }
    expect(component.vm.callOnProductAssemblyHistorySuccess(response)).toBeUndefined()
  })
  it('getPaginatedData', () => {
    expect(component.vm.getPaginatedData(1)).toBeUndefined()
  })
  it('sortDate', () => {
    expect(component.vm.sortDate(1)).toBeUndefined()
  })
  it('sortDate', () => {
    expect(component.vm.sortDate({index: 0})).toBeUndefined()
  })
  it('sortDate', () => {
    component.vm.historyParams.sortOrder = 'ASC'
    expect(component.vm.sortDate({index: 0})).toBeUndefined()
  })
})
