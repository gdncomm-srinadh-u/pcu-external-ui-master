import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import UserPicPickupPointPopup from '@vue3/components/product-listing/components/js/user-pic-pickup-point-popup.js'
import commonAction from '@vue3/utils/common-actions.js'

describe('UserPicPickupPointPopup', () => {
  let component
  beforeEach(() => {
    component = shallowMount(UserPicPickupPointPopup, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      propsData: {
        selectedPickupPoints: {
          'PP-0001': {
            name: 'Pickup point 1',
            code: 'PP-0001'
          }
        }
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('init', () => {
    expect(component.vm.init()).toBeUndefined()
  })
  it('init', () => {
    const component = shallowMount(UserPicPickupPointPopup, {
      propsData: {
        selectedPickupPoints: {}
      }
    })
    expect(component.vm.init()).toBeUndefined()
  })
  it('handleSearch length 0', () => {
    component.vm.ppSearchKeyword = ''
    expect(component.vm.handleSearch()).toBeUndefined()
  })
  it('handleSearch length less than 3', () => {
    component.vm.ppSearchKeyword = 'ab'
    expect(component.vm.handleSearch()).toBeUndefined()
  })
  it('handleSearch valid search', () => {
    component.vm.ppSearchKeyword = 'pickup point name'
    expect(component.vm.handleSearch()).toBeUndefined()
  })
  it('noOfSelectedItems', () => {
    component.vm.currentPickupPoints = {
      'PP-0001': {
        name: 'PP name',
        code: 'PP-0001'
      }
    }
    expect(component.vm.noOfSelectedItems).toBe(1)
  })
  it('isLimitReached', () => {
    expect(component.vm.isLimitReached).toBe(false)
  })
  it('getPaginatedData', () => {
    expect(component.vm.getPaginatedData()).toBeUndefined()
  })
  it('closePopUp', () => {
    expect(component.vm.closePopUp()).toBeUndefined()
  })
  it('toggleCheckBox', () => {
    component.vm.currentPickupPoints = {
      'PP-0001': {
        name: 'PP name',
        code: 'PP-0001'
      }
    }
    expect(component.vm.toggleCheckBox({code: 'PP-0001'})).toBeUndefined()
  })
  it('toggleCheckBox else', () => {
    component.vm.currentPickupPoints = {
      'PP-0001': {
        name: 'PP name',
        code: 'PP-0001'
      }
    }
    expect(component.vm.toggleCheckBox({code: 'PP-0002'})).toBeUndefined()
  })
  it('getPickuppointSelectedStatus', () => {
    expect(component.vm.getPickuppointSelectedStatus('PP-0001')).toBe(true)
  })
  it('clickApply', () => {
    expect(component.vm.clickApply()).toBeUndefined()
  })
  it('toggleSelectAll', () => {
    component.vm.selectAll = true
    expect(component.vm.toggleSelectAll()).toBeUndefined()
  })
  it('toggleSelectAll selectAll false', () => {
    component.vm.selectAll = false
    expect(component.vm.toggleSelectAll()).toBeUndefined()
  })
  it('getPickupPointDetailsSuccess', () => {
    expect(component.vm.getPickupPointDetailsSuccess({success: true})).toBeUndefined()
  })
  it('getPpForRequest multipickupenabled  false and switch false', () => {
    expect(component.vm.getPpForRequest()).toEqual([])
  })
  it('isPPAccessFeatureAndMultiPickupEnabled computed', () => {
    commonAction.isPPAccessFeatureAndMultiPickupEnabled = () => {
      return true
    }
    expect(component.vm.isPPAccessFeatureAndMultiPickupEnabled).toBeUndefined()
  })
  it('getPpForRequest', () => {
    expect(component.vm.isRanchMarketEnabled).toBeFalsy()
    expect(component.vm.getPpForRequest()).toBeUndefined()
  })
})
