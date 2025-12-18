
import { vitest, expect, vi } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'
import BrandAuthView from '@vue3/components/brand-authorisation/js/brand-auth-view.js'
import { setActivePinia, createPinia } from 'pinia'

setActivePinia(createPinia())
vi.mock('@vue3/api/brand-authorisation-service', () => {
  return {
    default: {
      checkBrandAuthAlreadyRequested: vi.fn((brandCode, sellerCode, edited , successCB, errorCB) => {
        successCB({
          body: {
            success: true,
            value: {
              validBrandAuthRequest: true
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      })
    }
  }
})
describe('BrandAuthView', () => {
  let component
  beforeEach(() => {
    component = shallowMount(BrandAuthView, {
      mocks: {
        $route: {query: {brandCode: '1', selletCode: '2'}},
        $t: vi.fn(),
        $router: []
      },
      propsData: {
        brandData: {
          status: 'IN_REVIEW'
        }
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('showReason IN_REVIEW', () => {
    component.vm._props.brandData = {
      status: 'IN_REVIEW'
    }
    expect(component.vm.showReason).toBeFalsy()
  })
  it('showReason NEED_REVISION', () => {
    component.vm._props.brandData = {
      status: 'NEED_REVISION'
    }
    expect(component.vm.showReason).toBeTruthy()
  })

  it('showReason ACTIVE', () => {
    component.vm._props.brandData = {
      status: 'ACTIVE'
    }
    expect(component.vm.showReason).toBeFalsy()
  })
  it('showReason REJECTED', () => {
    component.vm._props.brandData = {
      status: 'REJECTED'
    }
    expect(component.vm.showReason).toBeTruthy()
  })
  it('convertDate', () => {
    expect(component.vm.convertDate(1234567890)).toBe('15 Jan 1970')
  })
  it('getBrandStatus', () => {
    expect(component.vm.getBrandStatus('ACTIVE')).toEqual({color: 'green', prominence: ''})
    expect(component.vm.getBrandStatus('INACTIVE')).toEqual({color: 'gray', prominence: 'secondary'})
    expect(component.vm.getBrandStatus('REJECTED')).toEqual({color: 'red', prominence: ''})
    expect(component.vm.getBrandStatus('EXPIRED')).toEqual({color: 'red', prominence: 'secondary'})
    expect(component.vm.getBrandStatus('NEAR_EXPIRY')).toEqual({color: 'yellow', prominence: ''})
    expect(component.vm.getBrandStatus('NEED_REVISION')).toEqual({color: 'yellow', prominence: 'secondary'})
    expect(component.vm.getBrandStatus('IN_REVIEW')).toEqual({color: 'blue', prominence: 'secondary'})
    expect(component.vm.getBrandStatus('someother')).toEqual('')
  })
  it('editBrandAuthDetail', () => {
    component = shallowMount(BrandAuthView, {
      mocks: {
        $route: {query: {brandCode: '1', selletCode: '2'}},
        $t: vi.fn(),
        $router: []
      },
      propsData: {
        brandData: {
          status: 'ACTIVE'
        }
      }
    })
    expect(component.vm.editBrandAuthDetail()).toBeUndefined()
  })
  it('getDocument', () => {
    component.vm._props.brandData = {
      status: 'ACTIVE'
    }
    component.vm._props.brandData.brandCode = '1'
    expect(component.vm.getDocument('abc')).toBe('/xbulk-assets/1/undefined/abc')
  })
  it('getDocument else', () => {
    expect(component.vm.getDocument('')).toBe('')
  })
  it('init', () => {
    component.vm.init()
  })
  it('showIprNo IN_REVIEW', () => {
    expect(component.vm.showIprNo('IN_REVIEW')).toBeTruthy()
  })
  it('showIprNo NEED_REVISION', () => {
    expect(component.vm.showIprNo('NEED_REVISION')).toBeTruthy()
  })
  it('showIprNo REJECTED', () => {
    expect(component.vm.showIprNo('REJECTED')).toBeTruthy()
  })
  it('showIprNo UPCOMING', () => {
    expect(component.vm.showIprNo('UPCOMING')).toBeTruthy()
  })
  it('showIprNo ABC', () => {
    expect(component.vm.showIprNo('ABC')).toBeFalsy()
  })
})
