import { vitest, expect, vi } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'
import BrandAuthorisationList from '@vue3/pages/brand-authorisation/js/brand-authorisation-list.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'


vi.mock('@vue3/api/brand-authorisation-service', () => {
  return {
    default: {
      getBrandAuthorisationList: vi.fn((requestBody, params , successCB, errorCB) => {
        successCB({
          data: {
            content: [{
              "id": "ca15df53-37c6-45a2-a2c7-4edd752135e8",
              "brandName": "Ceria Bolen Bandung",
              "brandCode": "BR-1234",
              "authStartDate": 1720370288667,
              "authExpiryDate": 1720370288667,
              "reason": "reject and revision reason",
              "status": ""//IN_REVIEW, NEED_REVISION, ACTIVE, EXPIRED, REJECTED
            }],
            metadata: {
              page: 0,
              size: 50,
              totalItems: 0
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      })
    }
  }
})
describe('BrandAuthorisationList', () => {
  let component
  beforeEach(() => {
    setActivePinia(createPinia())
    component = shallowMount(BrandAuthorisationList, {
      global: {
        plugins: [
          createTestingPinia()
        ]
      },
      mocks: {
        $route: {
          name: 'in-review'
        },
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
  it('updateFiltersData', () => {
    component = shallowMount(BrandAuthorisationList, {
      global: {
        plugins: [
          createTestingPinia()
        ]
      },
      mocks: {
        $route: {
          name: 'authorised-brands'
        }
      }
    })
    expect(component.vm.updateFiltersData({selectedStatus: 'in_review', searchText: 'apple'})).toBeUndefined()
    expect(component.vm.updateFiltersData({selectedStatus: '', searchText: 'apple '})).toBeUndefined()
  })
  it('getBrandAuthorisationList', () => {
    component.vm.getBrandAuthorisationList(1)
    expect(component.vm.requestParams.page).toEqual(1)
  })
  it('getFormattedDate', () => {
    expect(component.vm.getFormattedDate(1720370288667)).toMatch(/Jul 07, 2024|07 Jul 2024/)
  })
  it('getPaginatedData', () => {
    component.vm.getPaginatedData(2)
    expect(component.vm.requestParams.page).toEqual(1)
    component.vm.brandAuthorisationList.metadata.page = 1
    component.vm.getPaginatedData(2)
    expect(component.vm.requestParams.page).toEqual(1)
  })
  it('callOnBrandAuthorisationListSuccess', () => {
    component.vm.callOnBrandAuthorisationListSuccess({content: [], metadata: {}})
    expect(component.vm.brandAuthorisationList).toEqual({content: [], metadata: {}})
  })
  it('getStatusData', () => {
    expect(component.vm.getStatusData('ACTIVE')).toEqual({color: 'green', prominence: ''})
    expect(component.vm.getStatusData('INACTIVE')).toEqual({color: 'gray', prominence: 'secondary'})
    expect(component.vm.getStatusData('REJECTED')).toEqual({color: 'red', prominence: ''})
    expect(component.vm.getStatusData('EXPIRED')).toEqual({color: 'red', prominence: 'secondary'})
    expect(component.vm.getStatusData('NEAR_EXPIRY')).toEqual({color: 'yellow', prominence: ''})
    expect(component.vm.getStatusData('NEED_REVISION')).toEqual({color: 'yellow', prominence: 'secondary'})
    expect(component.vm.getStatusData('IN_REVIEW')).toEqual({color: 'blue', prominence: 'secondary'})
    expect(component.vm.getStatusData('someother')).toEqual('')
  })
  it('isFilterSelectedAndNoBrands with filter data', () => {
    component.vm.requestBody.status = 'apple'
    component.vm.brandAuthorisationList = {
      content: [],
      metadata: {
        page: 0,
        size: 50,
        totalItems: 0
      }
    }
    component.vm.isFilterSelectedAndNoBrands
    component.vm.requestBody.status = ''
    component.vm.requestBody.keyword = 'INACTIVE'
    component.vm.brandAuthorisationList = {
      content: [],
      metadata: {
        page: 0,
        size: 50,
        totalItems: 0
      }
    }
    expect(component.vm.isFilterSelectedAndNoBrands).toBeTruthy()
  })
  it('isFilterSelectedAndNoBrands without filter data', () => {
    component.vm.requestBody.status = ''
    component.vm.requestBody.keyword = ''
    expect(component.vm.isFilterSelectedAndNoBrands).toBeFalsy()
  })
  it('isBrandsNotPresent with content', () => {
    component.vm.brandAuthorisationList = {
      content: [{
        brandName: 'hello'
      }],
      metadata: {
        page: 0,
        size: 50,
        totalItems: 0
      }
    }
    
    expect(component.vm.isBrandsNotPresent).toBeFalsy()
  })
  it('isBrandsNotPresent without content', () => {
    useCommonStore().showTextLoader = false
    component.vm.brandAuthorisationList = {
      content: [],
      metadata: {
        page: 0,
        size: 50,
        totalItems: 0
      }
    }
    expect(component.vm.isBrandsNotPresent).toBeTruthy()
  })
  it('goToBrandAuthorisationDetail', () => {
    expect(component.vm.goToBrandAuthorisationDetail()).toBeUndefined()
    expect(component.vm.goToBrandAuthorisationDetail('ap-1234')).toBeUndefined()
  })
  it('callBrandAuthEligibiltyApi', () => {
    expect(component.vm.callBrandAuthEligibiltyApi()).toBeUndefined()
  })
  it('callOnBrandAuthCreateEligibilitySuccess', () => {
    component.vm.callOnBrandAuthCreateEligibilitySuccess({result: true})
    expect(component.vm.isBrandAuthCreateEligible).toBeTruthy()
  })
})
