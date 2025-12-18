import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi} from 'vitest'
import { nextTick } from 'vue'
import { setActivePinia, createPinia } from 'pinia'
import MultiStatusToggle from '@vue3/components/common/js/multi-status-toggle.js'
import commonActions from '@vue3/utils/common-actions'
import {useCommonStore} from '@vue3/store/module/common-store'
import validationObject from '@vue3/app-constants/validation-object.js'

setActivePinia(createPinia())

describe('MultiStatusToggle', () => {
  let component
  beforeEach(() => {
    component = shallowMount(MultiStatusToggle, {
      propsData: {
       configData: {
         DEFAULT: {
           buyable: true,
           display: true
         },
         CNC: {
           buyable: false,
           display: false
         }
        },
        currentProductStatusData: {
          DEFAULT: {
            buyable: true,
            display: true
          },
          CNC: {
            buyable: false,
            display: false
          }
        },
        cncDisabled: false,
        cncVisible: true,
        variantIndex: 0,
        disabled: false,
        item: {
          freeSample: false
        },
        shippingConfig: true,
        disabled: false,
        pageName: 'PDP',
        dimensionsMissing: false,
        variantIndex: 0,
        pickupPointIndex: 0,
        isB2cActivated: true
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  
  
  it('toggleChannelFlag', async () => {
    const event = {
      target: {
        value: "true"
      }
    }
    const spy = vi.spyOn(commonActions, 'validateAndSetData')
    component.vm.toggleChannelFlag(event, 'CNC', 'DEFAULT')
    await nextTick()
    expect(spy).toHaveBeenCalled()
  })

  it('toggleChannelFlag', async () => {
    const event = {
      target: {
        value: "false"
      }
    }
    commonActions.isAmphiUser = vi.fn().mockReturnValue(false)
    commonActions.isAnyChannelBuyableOrTeaser = vi.fn().mockReturnValue(true)
    const spy = vi.spyOn(commonActions, 'validateAndSetData')
    component.vm.toggleChannelFlag(event, 'CNC', 'DEFAULT')
    await nextTick()
    expect(spy).toHaveBeenCalled()
  })

  it('toggleChannelFlag', async () => {
    const event = {
      target: {
        value: "false"
      }
    }
    commonActions.isAmphiUser = vi.fn().mockReturnValue(false)
    commonActions.isAnyChannelBuyableOrTeaser = vi.fn().mockReturnValue(false)
    const spy = vi.spyOn(commonActions, 'validateAndSetData')
    component.vm.toggleChannelFlag(event, 'CNC', 'DEFAULT')
    await nextTick()
    expect(spy).toHaveBeenCalled()
  })

  it('isOnlineDeliveryDisabled false', () => {
    component.vm.getFeatureSwitchData.freeSampleWorkflowSwitch = true
    commonActions.isL5Disabled = vi.fn().mockReturnValue(false)
    expect(component.vm.isOnlineDeliveryDisabled()).toBeFalsy()
  })
  
  it('isOnlineDeliveryDisabled true', () => {
    component.vm.getFeatureSwitchData.freeSampleWorkflowSwitch = true
    component.vm._props.item.freeSample = true
    commonActions.isL5Disabled = vi.fn().mockReturnValue(false)
    expect(component.vm.isOnlineDeliveryDisabled()).toBeTruthy()
  })

  it('isBothChannelsOffline true', () => {
    const configData = {
      DEFAULT: {
        buyable: false,
        display: false
      },
      CNC: {
        buyable: false,
        display: false
      }
    }
    component.vm._props.configData = configData
    expect(component.vm.isBothChannelsOffline()).toBeTruthy()
  })

  it('isBothChannelsOffline false', () => {
    const configData = {
      DEFAULT: {
        buyable: false,
        display: false
      },
      CNC: {
        buyable: true,
        display: true
      }
    }
    component.vm._props.configData = configData
    expect(component.vm.isBothChannelsOffline()).toBeFalsy()
  })

  it('init', () => {
    component.vm._props.pageName = 'PLP'
    const configData = {
      DEFAULT: {
        buyable: false,
        display: true
      },
      CNC: {
        buyable: true,
        display: true
      }
    }
    const emittedData = {
      DEFAULT: {
        buyable: false,
        display: true
      },
      CNC: {
        buyable: false,
        display: true
      }
    }
    component.vm._props.configData = configData
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.init()
    expect(spy).toHaveBeenCalledWith('syncStatusToggles', emittedData, 0, 0)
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
  it('scrollToTop element found', () => {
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
    expect(component.vm.isShowToolTipWhenB2cFalse).toBeFalsy()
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
    component.vm._props.pageName = 'PLP'
    component.vm._props.isB2cActivated = false
    const businessPartner = {
      company: {
        offlineToOnlineFlag: true
      }
    }
    const featureSwitchData = {
      instore2Enabled: true
    }
    commonActions.checkAccessiblityBasedOnPageName = vi.fn().mockReturnValue(true)
    useCommonStore().mutateBusinessPartner(businessPartner)
    useCommonStore().mutateFeatureSwitchData(featureSwitchData)
    expect(component.vm.showTooltipContent).toBeFalsy()
    expect(component.vm.showShippingTooltipContent).toBeFalsy()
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
    component.vm._props.currentProductStatusData = {
      pickupPointId: '123'
    }
    validationObject.pickupPointIds = [{
      pickupPointId: '123',
      distribution: true
    }]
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
  })
})
