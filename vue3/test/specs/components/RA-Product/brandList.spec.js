import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import brandList from '@vue3/components/RA-Product/js/brand-list.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import commonActions from '@vue3/utils/common-actions'
import {flow1Store} from '@vue3/store/module/flow1-store'

setActivePinia(createPinia())
const flow1Stores = flow1Store()

global.window.dataLayer = []

vi.mock('@vue3/api/flow1-api-service', () => {
  return {
    default: {
      getAvailableBrandList: vi.fn((data, success, errorHandler) => {
        success({
          body: {
            'success': true,
            content: [{
              brandCode: 'BRD-01759',
              brandDescription: 'Memory, Storage and SIM: 4GB RAM | 64GB internal memory expandable up to 512GB | Dual SIM (nano+nano) dual-standby (4G+4G)',
              brandLogoPath: '/BRD-01759/automationnewbrand-2019-07-03-120027-logo.jpeg',
              brandName: 'AutomationNewBrand 2019-07-03_120027',
              createdBy: 'userdemo4@mailinator.com',
              createdDate: 1562135529998,
              id: 'd5ecbbf0-745a-4726-bac6-e2d6c865a638',
              profileBannerPath: '/BRD-01759/automationnewbrand-2019-07-03-120027-banner.jpg',
              storeId: '10001',
              updatedBy: 'userdemo4@mailinator.com',
              updatedDate: 1562135529998,
              version: 1
            }],
            'metadata': {
              'page': 10,
              'size': 10,
              'totalItems': 200
            }
          }
        })
        errorHandler({body: {errorMessage: 'some error'}})
      })
    }
  }
})

describe('brandList', () => {
  let component
  beforeEach(() => {
    component = shallowMount(brandList, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      i18n
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('hideBrandListPopUp', () => {
    component.vm.hideBrandListPopUp()
  })
  it('scrollBrandsMore if', () => {
    document.getElementById = () => {
      return {offsetHeight: 155,
        scrollTop: 10,
        scrollHeight: 166,
        addEventListener: () => {
          return true
        }
      }
    }
    expect(component.vm.scrollBrandsMore()).toBeUndefined()
  })
  it('scrollToBottom', () => {
    expect(component.vm.scrollToBottom({offsetHeight: 156, scrollTop: 10, scrollHeight: 166})).toBeUndefined()
  })
  it('scrollBrandsMore else', () => {
    document.getElementById = () => {
      return null
    }
    expect(component.vm.scrollBrandsMore()).toBeUndefined()
  })
  it('loadMore', () => {
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.availableBrandsList = {content: [],
      metadata: {
        page: 12,
        size: 10,
        totalItems: 1146
      }}
    expect(component.vm.loadMore()).toBeUndefined()
  })
  it('getBrandList', () => {
    expect(component.vm.getBrandList()).toBeUndefined()
  })
  it('getBrandList', () => {
    component.vm.numberOfPages = 20
    expect(component.vm.numberOfPages).toEqual(20)
  })
  it('callOnAvailableBrandListSuccess', () => {
    commonActions.getDeviceType = vi.fn().mockReturnValue('Web')
    expect(component.vm.callOnAvailableBrandListSuccess({content: [], metadata: {
      page: 12,
      size: 10,
      totalItems: 1146
    }})).toBeUndefined()
  })
  it('callOnAvailableBrandListSuccess', () => {
    commonActions.getDeviceType = vi.fn().mockReturnValue('MWeb')
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.availableBrandsList = {content: ['1', '2'],
      metadata: {
        page: 12,
        size: 10,
        totalItems: 1146
      }}
    expect(component.vm.callOnAvailableBrandListSuccess({content: [], metadata: {
      page: 12,
      size: 10,
      totalItems: 1146
    }})).toBeUndefined()
  })
  it('searchBrand', () => {
    commonActions.getDeviceType = vi.fn().mockReturnValue('Web')
    expect(component.vm.searchBrand()).toBeUndefined()
  })
  it('searchBrand', () => {
    commonActions.getDeviceType = vi.fn().mockReturnValue('Mweb')
    expect(component.vm.searchBrand()).toBeUndefined()
  })
  it('searchBrand', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['Web']
    })
    expect(component.vm.searchBrand()).toBeUndefined()
  })
  it('closeBrandListMobile', () => {
    flow1Stores.createNewProduct.availableBrandsList = {content: [],
      metadata: {
        page: 0,
        size: 10,
        totalItems: 0
      }}
    expect(component.vm.closeBrandListMobile()).toBeUndefined()
  })
})
