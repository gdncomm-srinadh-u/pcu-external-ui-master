import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import ConsignmentFormPopup from '@vue3/components/product-listing/components/js/consignment-form-popup.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
setActivePinia(createPinia())


vi.mock('@vue3/api/product-listing-service', () => ({
  getConsignmentDetails: vi.fn((itemSku, params, successCB, errorCB) => {
    successCB({
      body: {
        'requestId': 'saloni.farkya@gdn-commerce.com-b40e7f4b-51fa-47e8-a3fd-da8552cff62d',
        'success': true,
        'content': [{
          'createdDate': 1692336385223,
          'consignmentCode': 'CF-FBB/2308/01678',
          'status': 'IN_PROGRESS'
        },
        {
          'createdDate': 1692339415527,
          'consignmentCode': 'CF-FBB/2308/01680',
          'status': 'IN_PROGRESS'
        },
        {
          'createdDate': 1692339501125,
          'consignmentCode': 'CF-FBB/2308/01681',
          'status': 'IN_PROGRESS'
        },
        {
          'createdDate': 1692339532949,
          'consignmentCode': 'CF-FBB/2308/01682',
          'status': 'IN_PROGRESS'
        },
        {
          'createdDate': 1692339569530,
          'consignmentCode': 'CF-FBB/2308/01683',
          'status': 'IN_PROGRESS'
        }
        ],
        'pageMetaData': {
          'pageSize': 5,
          'pageNumber': 0,
          'totalRecords': 5
        }
      }
    })
    errorCB({ body: { errorMessage: 'some error' } })
  }
  )
}))

describe('ConsignmentFormPopup', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ConsignmentFormPopup, {
      global: {
        plugins: [
          createTestingPinia()
        ]
      },
      propsData: {
        'itemSku': '124'
      },
      mocks: {
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      }
    })
    afterEach(() => {
      component.destroy()
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('closeConsignmentPopup', () => {
    component.vm.closeConsignmentPopup()
    expect(component.emitted('close-consignment-popup')).toBeTruthy()
  })

  it('getFbbConsignmentUrl', () => {
    expect(component.vm.getFbbConsignmentUrl('CF-FBB/2308/01678')).toEqual('http://localhost:3000/fbb/consignment-details/form?documentNumber=CF-FBB/2308/01678')
  })

  it('getFormattedDate', () => {
    expect(component.vm.getFormattedDate(1719257400000)).toMatch(/25\/06\/2024 - 01:00 AM|25\/06\/2024 - 02:30 AM|25\/06\/2024 - 01:00 am/);
  })

  it('getFbbConsignmentUrl', () => {
  expect(component.vm.getFbbConsignmentUrl()).toEqual('http://localhost:3000/fbb/consignment/form')
  })

  it('getPaginatedData', () => {
    expect(component.vm.getPaginatedData(1)).toBeUndefined()
  })
  it('getConsignmentDetailsSuccess', () => {
    expect(component.vm.getConsignmentDetailsSuccess(1)).toBeUndefined()
  })
})
