import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import ProductStatus from '@vue3/components/common/js/product-status.js'
import productDetailConstants from '@vue3/app-constants/product-detail-constants.js'
import {useCommonStore} from '@vue3/store/module/common-store'
import commonActions from '@vue3/utils/common-actions'
import validationObject from '@vue3/app-constants/validation-object.js'

setActivePinia(createPinia())

describe('ProductStatus', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ProductStatus, {
      propsData: {
        configData: {
          buyable: true,
          display: true
        },
        currentProductStatusData: {
          buyable: true,
          display: false,
          pickupPointId: 'PP-12345'
        },
        pickupPointIndex: 0,
        variantIndex: 0
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    component.vm.dropDownList = productDetailConstants.productStatusData
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('toggleDropDown', () => {
    component.vm.isDropDownOpen = true
    component.vm.toggleDropDown()
    expect(component.vm.isDropDownOpen).toBeFalsy()
  })
  it('toggleDropDown', () => {
    component.vm.isDropDownOpen = false
    component.vm.toggleDropDown()
    expect(component.vm.isDropDownOpen).toBeTruthy()
  })
  it('hideDropDown', () => {
    component.vm.hideDropDown()
    expect(component.vm.isDropDownOpen).toBeFalsy()
  })
  it('hideDropDown', () => {
    component.vm.isDropDownOpen = false
    expect(component.vm.hideDropDown()).toBeUndefined()
  })
  it('toggleDropDown with container id', () => {
    const ele1 = document.createElement('div')
    ele1.setAttribute('id', 'basic-info-container')
    document.body.appendChild(ele1)
    const ele2 = document.createElement('div')
    ele2.setAttribute('class', 'status__list')
    document.body.appendChild(ele2)
    component.vm._props.containerId = 'basic-info-container'
    component.vm.isDropDownOpen = false
    expect(component.vm.toggleDropDown()).toBeUndefined()
  })
  it('when configData is null', () => {
    component = shallowMount(ProductStatus, {
      propsData: {
        configData: null,
        currentProductStatusData: null
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    component.vm.getSelectedProductName({buyable: false, display: false})
    expect(component.vm.selectedStatusName).toEqual('product-detail.offline')
  })
  it('getSelectedProductName', () => {
    component.vm.getSelectedProductName({buyable: false, display: false})
    expect(component.vm.selectedStatusName).toEqual('product-detail.offline')
  })
  it('getSelectedProductName', () => {
    component.vm.getSelectedProductName({buyable: true, display: false})
    expect(component.vm.selectedStatusName).toEqual('product-detail.b2b')
  })
  it('getSelectedProductName', () => {
    component.vm.getSelectedProductName({buyable: false, display: true})
    expect(component.vm.selectedStatusName).toEqual('product-detail.teaser')
  })
  it('selectStatus', () => {
    component.vm.selectStatus({ singleChannel: {buyable: true, display: true} })
    expect(component.vm.selectedStatusName).toEqual('product-detail.online')
  })
  it('changeStatusForExternalUser', () => {
    component.vm.changeStatusForExternalUser({buyable: true, display: true})
    expect(component.vm.productStatusData.display).toBeTruthy()
  })
  it('isProductStatusDropDown with buyable false and display true', () => {
    component.vm._props.currentProductStatusData = {buyable: false, display: true}
    expect(component.vm.isProductStatusDropDown()).toEqual(true)
  })
  it('isProductStatusDropDown with buyable true and display false', () => {
    component.vm._props.currentProductStatusData = {buyable: true, display: false}
    expect(component.vm.isProductStatusDropDown()).toEqual(true)
  })
  it('isProductStatusDropDown with buyable true and display true and external user', () => {
    component.vm._props.currentProductStatusData = {buyable: true, display: true}
    useCommonStore().mutateUserDetails({mode: {type: 'STORE'}, modes: ['STORE']})
    expect(component.vm.isProductStatusDropDown()).toEqual(false)
  })
  it('isProductStatusDropDown with buyable true and display true and amphi user', () => {
    component.vm._props.currentProductStatusData = {buyable: true, display: true}
    useCommonStore().mutateUserDetails({mode: {type: 'STORE'}, modes: ['STORE', 'INTERNAL']})
    expect(component.vm.isProductStatusDropDown()).toEqual(true)
  })
  it('freeSampleTooltip', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData.freeSampleWorkflowSwitch = true
    component.vm._props.defaultShippingConfig = {
      regular: {
        value: true,
        isShown: true
      }
    }
    component.vm._props.item = {
      freeSample: true
    }
    expect(component.vm.showTooltipContent).toBeTruthy()
    expect(component.vm.freeSampleTooltip({freeSample: true})).toBeUndefined()
  })
  it('freeSampleTooltip', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData.freeSampleWorkflowSwitch = false
    component.vm._props.defaultShippingConfig = {
      regular: {
        value: true,
        isShown: true
      }
    }
    component.vm._props.item = {
      freeSample: true
    }
    expect(component.vm.showTooltipContent).toBeFalsy()
    expect(component.vm.freeSampleTooltip({freeSample: true})).toBeUndefined()
  })
  it('getPickupPointId', () => {
    expect(component.vm.getPickupPointId).toEqual('PP-12345')
  })
  it('isL5Disabled', () => {
    expect(component.vm.isL5Disabled()).toBeFalsy()
  })
  it('isShowToolTipWhenB2cFalse instore enabled and b2c enabled', () => {
    const businessPartner = {
      company: {
        offlineToOnlineFlag: true
      }
    }
    const featureSwitchData = {
      instore2Enabled: true
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    useCommonStore().mutateFeatureSwitchData(featureSwitchData)
    component.vm.isB2cActivated=true
    expect(component.vm.isShowToolTipWhenB2cFalse).toBeFalsy()
  })
  it('isShowToolTipWhenB2cFalse instore enabled and b2c disabled', () => {
    const businessPartner = {
      company: {
        offlineToOnlineFlag: true
      }
    }
    const featureSwitchData = {
      instore2Enabled: true
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    useCommonStore().mutateFeatureSwitchData(featureSwitchData)
    component.vm.isB2cActivated=false
    expect(component.vm.isShowToolTipWhenB2cFalse).toBeTruthy()
  })
  it('isShowToolTipWhenB2cFalse instore disabled', () => {
    const businessPartner = {
      company: {
        offlineToOnlineFlag: true
      }
    }
    const featureSwitchData = {
      instore2Enabled: false
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    useCommonStore().mutateFeatureSwitchData(featureSwitchData)
    component.vm.isB2cActivated=false
    expect(component.vm.isShowToolTipWhenB2cFalse).toBeFalsy()
  })
  it('isOnlineDeliveryDisabled false', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData.freeSampleWorkflowSwitch = true
    component.vm._props.item = { freeSample : false}
    component.vm._props.shippingConfig = true
    component.vm._props.dimensionsMissing = false
    expect(component.vm.isOnlineDeliveryDisabled).toBeFalsy()
  })
  it('isOnlineDeliveryDisabled true', () => {
    component.vm._props.dimensionsMissing = true
    expect(component.vm.isOnlineDeliveryDisabled).toBeTruthy()
  })
  it('selectStatus bichannel', () => {
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm._props.dropDownType = 'DEFAULT'
    component.vm._props.dimensionsMissing = false
    component.vm._props.cncDisabled = false
    component.vm._props.cncVisible = true
    component.vm._props.dropDownStatusName = 'name'
    component.vm.selectStatus({ singleChannel: { buyable: true, display: true }, 
      biChannel:{ DEFAULT: { buyable: true, display: true } ,CNC: { buyable: true, display: true }}})
    expect(spy).toBeCalledWith('syncStatusToggles', { DEFAULT: { buyable: true, display: true } ,CNC: { buyable: true, display: true }}, 0, 0)
  })
  it('selectStatus bichannel cnc only', () => {
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm._props.dropDownType = 'DEFAULT'
    component.vm._props.dimensionsMissing = true
    component.vm._props.dropDownStatusName = 'name'
    component.vm.selectStatus({ singleChannel: { buyable: true, display: true }, 
      biChannel:{ DEFAULT: { buyable: true, display: true } ,CNC: { buyable: true, display: true }}})
    expect(spy).toBeCalledWith('syncStatusToggles', { CNC: { buyable: true, display: true }}, 0, 0)
  })
  it('selectStatus bichannel default only', () => {
    component.vm._props.dimensionsMissing = false
    component.vm._props.dropDownType = 'DEFAULT'
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm._props.dropDownStatusName = ''
    component.vm.selectStatus({ singleChannel: { buyable: true, display: true }, 
      biChannel:{ DEFAULT: { buyable: true, display: true } ,CNC: { buyable: true, display: true }}})
    expect(spy).toBeCalledWith('syncStatusToggles', { DEFAULT: { buyable: true, display: true } }, 0, 0)
  })
  it('setConfigData', () => {
    component.vm._props.dropDownStatusName = 'name'
    component.vm._props.dropDownType = 'DEFAULT'
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.setConfigData()
    expect(spy).toBeCalledTimes(0)
  })
  it('setConfigData', () => {
    component.vm._props.dropDownStatusName = ''
    component.vm._props.pageName = 'PLP'
    component.vm._props.dropDownType = 'DEFAULT'
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.setConfigData()
    expect(spy).toBeCalledWith('syncStatusToggles', { DEFAULT: { buyable: true, display: true }, CNC: { buyable: false, display: false } }, 0, 0)
  })
  it('scrollToTop element not found', () => {
    expect(component.vm.scrollToTop()).toBeUndefined()
  })
  it('scrollToTop element found', () => {
    document.getElementById = () => {
      return `<div></div>`
    }
    expect(component.vm.scrollToTop()).toBeUndefined()
  })
  it('checkAccessiblityBasedOnPageName PLP', () => {
    component.vm._props.pageName = 'PLP'
    commonActions.checkAccessiblityBasedOnPageName = vi.fn().mockReturnValue(true)
    expect(component.vm.checkAccessiblityBasedOnPageName).toBe(false)
  })
  it('checkAccessiblityBasedOnPageName edit', () => {
    component.vm._props.pageName = 'edit'
    commonActions.checkAccessiblityBasedOnPageName = vi.fn().mockReturnValue(true)
    expect(component.vm.checkAccessiblityBasedOnPageName).toBe(false)
  })
  it('isRanchMarketEnabled false', () => {
    let userDetail = {modes: ['STORE', 'INTERNAL'], mode: {type: 'STORE'}}
    useCommonStore().userDetails = userDetail
    const businessPartnerDetail = useCommonStore()
    businessPartnerDetail.featureSwitchData = {ranchMarketEnabled: false}
    expect(component.vm.isRanchMarketEnabled).toBe(false)
  })
  it('isRanchMarketEnabled true', () => {
    let userDetail = {modes: ['STORE', 'INTERNAL'], mode: {type: 'STORE'}}
    useCommonStore().userDetails = userDetail
    const businessPartnerDetail = useCommonStore()
    businessPartnerDetail.featureSwitchData = {ranchMarketEnabled: true}
    useCommonStore().mutateBusinessPartner({
      distributionSeller: true
    })
    expect(component.vm.isRanchMarketEnabled).toBe(true)
  })
  it('isDistributionPP true', () => {
    component = shallowMount(ProductStatus, {
      propsData: {
        configData: null,
        currentProductStatusData: {
          pickupPointId: 'PP-12345'
        }
      }
    })
    validationObject.pickupPointIds = [{
      pickupPointId: 'PP-12345',
      distribution: true
    }]
    commonActions.isRanchMarketEnabled = vi.fn().mockReturnValue(true)
    expect(component.vm.isDistributionPP).toBe(true)
  })
  it('isDistributionPP false', () => {
    component.vm._props.currentProductStatusData = {
      pickupPointId: '1234'
    }
    validationObject.pickupPointIds = [{
      pickupPointId: '123',
      distribution: true
    }, {
      pickupPointId: '1234',
      distribution: false
    }]
    expect(component.vm.isDistributionPP).toBe(false)
  })

  describe('isDistributionL5InPlpForAmphiUser', () => {
    beforeEach(() => {
      // Reset mocks before each test
      vi.clearAllMocks()
    })

    it('should return true when all conditions are met', () => {
      // Setup: isRanchMarketEnabled = true, isDistributionL5ForAmphiUser = true, pageName = 'PLP'
      component.vm._props.pageName = 'PLP'
      component.vm._props.distributionPp = true
      
      // Mock isRanchMarketEnabled to return true
      commonActions.isRanchMarketEnabled = vi.fn().mockReturnValue(true)
      commonActions.isDistributionL5ForAmphiUser = vi.fn().mockReturnValue(true)
      
      expect(component.vm.isDistributionL5InPlpForAmphiUser).toBe(true)
      expect(commonActions.isRanchMarketEnabled).toHaveBeenCalled()
      expect(commonActions.isDistributionL5ForAmphiUser).toHaveBeenCalledWith(true)
    })

    it('should return false when isRanchMarketEnabled is false', () => {
      // Setup: isRanchMarketEnabled = false, isDistributionL5ForAmphiUser = true, pageName = 'PLP'
      component.vm._props.pageName = 'PLP'
      component.vm._props.distributionPp = true
      
      // Mock isRanchMarketEnabled to return false
      commonActions.isRanchMarketEnabled = vi.fn().mockReturnValue(false)
      commonActions.isDistributionL5ForAmphiUser = vi.fn().mockReturnValue(true)
      
      expect(component.vm.isDistributionL5InPlpForAmphiUser).toBe(false)
      expect(commonActions.isRanchMarketEnabled).toHaveBeenCalled()
      // isDistributionL5ForAmphiUser should not be called due to short-circuit evaluation
      expect(commonActions.isDistributionL5ForAmphiUser).not.toHaveBeenCalled()
    })

    it('should return false when isDistributionL5ForAmphiUser returns false', () => {
      // Setup: isRanchMarketEnabled = true, isDistributionL5ForAmphiUser = false, pageName = 'PLP'
      component.vm._props.pageName = 'PLP'
      component.vm._props.distributionPp = false
      
      // Mock isRanchMarketEnabled to return true
      commonActions.isRanchMarketEnabled = vi.fn().mockReturnValue(true)
      commonActions.isDistributionL5ForAmphiUser = vi.fn().mockReturnValue(false)
      
      expect(component.vm.isDistributionL5InPlpForAmphiUser).toBe(false)
      expect(commonActions.isRanchMarketEnabled).toHaveBeenCalled()
      expect(commonActions.isDistributionL5ForAmphiUser).toHaveBeenCalledWith(false)
    })

    it('should return false when pageName is not PLP', () => {
      // Setup: isRanchMarketEnabled = true, isDistributionL5ForAmphiUser = true, pageName = 'edit'
      component.vm._props.pageName = 'edit'
      component.vm._props.distributionPp = true
      
      // Mock isRanchMarketEnabled to return true
      commonActions.isRanchMarketEnabled = vi.fn().mockReturnValue(true)
      commonActions.isDistributionL5ForAmphiUser = vi.fn().mockReturnValue(true)
      
      expect(component.vm.isDistributionL5InPlpForAmphiUser).toBe(false)
      expect(commonActions.isRanchMarketEnabled).toHaveBeenCalled()
      expect(commonActions.isDistributionL5ForAmphiUser).toHaveBeenCalledWith(true)
    })

    it('should return false when pageName is PDP', () => {
      // Setup: isRanchMarketEnabled = true, isDistributionL5ForAmphiUser = true, pageName = 'PDP'
      component.vm._props.pageName = 'PDP'
      component.vm._props.distributionPp = true
      
      // Mock isRanchMarketEnabled to return true
      commonActions.isRanchMarketEnabled = vi.fn().mockReturnValue(true)
      commonActions.isDistributionL5ForAmphiUser = vi.fn().mockReturnValue(true)
      
      expect(component.vm.isDistributionL5InPlpForAmphiUser).toBe(false)
      expect(commonActions.isRanchMarketEnabled).toHaveBeenCalled()
      expect(commonActions.isDistributionL5ForAmphiUser).toHaveBeenCalledWith(true)
    })

    it('should return false when all conditions are false', () => {
      // Setup: isRanchMarketEnabled = false, isDistributionL5ForAmphiUser = false, pageName = 'edit'
      component.vm._props.pageName = 'edit'
      component.vm._props.distributionPp = false
      
      // Mock isRanchMarketEnabled to return false
      commonActions.isRanchMarketEnabled = vi.fn().mockReturnValue(false)
      commonActions.isDistributionL5ForAmphiUser = vi.fn().mockReturnValue(false)
      
      expect(component.vm.isDistributionL5InPlpForAmphiUser).toBe(false)
      expect(commonActions.isRanchMarketEnabled).toHaveBeenCalled()
      // isDistributionL5ForAmphiUser should not be called due to short-circuit evaluation
      expect(commonActions.isDistributionL5ForAmphiUser).not.toHaveBeenCalled()
    })

    it('should return false when isRanchMarketEnabled is true but isDistributionL5ForAmphiUser is false and pageName is PLP', () => {
      // Setup: isRanchMarketEnabled = true, isDistributionL5ForAmphiUser = false, pageName = 'PLP'
      component.vm._props.pageName = 'PLP'
      component.vm._props.distributionPp = false
      
      // Mock isRanchMarketEnabled to return true
      commonActions.isRanchMarketEnabled = vi.fn().mockReturnValue(true)
      commonActions.isDistributionL5ForAmphiUser = vi.fn().mockReturnValue(false)
      
      expect(component.vm.isDistributionL5InPlpForAmphiUser).toBe(false)
      expect(commonActions.isRanchMarketEnabled).toHaveBeenCalled()
      expect(commonActions.isDistributionL5ForAmphiUser).toHaveBeenCalledWith(false)
    })

    it('should return false when isRanchMarketEnabled is false but isDistributionL5ForAmphiUser is true and pageName is PLP', () => {
      // Setup: isRanchMarketEnabled = false, isDistributionL5ForAmphiUser = true, pageName = 'PLP'
      component.vm._props.pageName = 'PLP'
      component.vm._props.distributionPp = true
      
      // Mock isRanchMarketEnabled to return false
      commonActions.isRanchMarketEnabled = vi.fn().mockReturnValue(false)
      commonActions.isDistributionL5ForAmphiUser = vi.fn().mockReturnValue(true)
      
      expect(component.vm.isDistributionL5InPlpForAmphiUser).toBe(false)
      expect(commonActions.isRanchMarketEnabled).toHaveBeenCalled()
      // isDistributionL5ForAmphiUser should not be called due to short-circuit evaluation
      expect(commonActions.isDistributionL5ForAmphiUser).not.toHaveBeenCalled()
    })

    it('should return false when pageName is null', () => {
      // Setup: isRanchMarketEnabled = true, isDistributionL5ForAmphiUser = true, pageName = null
      component.vm._props.pageName = null
      component.vm._props.distributionPp = true
      
      // Mock isRanchMarketEnabled to return true
      commonActions.isRanchMarketEnabled = vi.fn().mockReturnValue(true)
      commonActions.isDistributionL5ForAmphiUser = vi.fn().mockReturnValue(true)
      
      expect(component.vm.isDistributionL5InPlpForAmphiUser).toBe(false)
      expect(commonActions.isRanchMarketEnabled).toHaveBeenCalled()
      expect(commonActions.isDistributionL5ForAmphiUser).toHaveBeenCalledWith(true)
    })

    it('should return false when pageName is undefined', () => {
      // Setup: isRanchMarketEnabled = true, isDistributionL5ForAmphiUser = true, pageName = undefined
      component.vm._props.pageName = undefined
      component.vm._props.distributionPp = true
      
      // Mock isRanchMarketEnabled to return true
      commonActions.isRanchMarketEnabled = vi.fn().mockReturnValue(true)
      commonActions.isDistributionL5ForAmphiUser = vi.fn().mockReturnValue(true)
      
      expect(component.vm.isDistributionL5InPlpForAmphiUser).toBe(false)
      expect(commonActions.isRanchMarketEnabled).toHaveBeenCalled()
      expect(commonActions.isDistributionL5ForAmphiUser).toHaveBeenCalledWith(true)
    })
  })
})
