
import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import PriceStockScheduleInfo from '@vue3/components/RA-Product/js/price-stock-schedule-info.js'
import validationObj from '@vue3/app-constants/validation-object'
import commonActions from '@vue3/utils/common-actions'
import {useCommonStore} from '@vue3/store/module/common-store'

setActivePinia(createPinia())

describe('PriceStockScheduleInfo', () => {
  let component
  beforeEach(() => {
    component = shallowMount(PriceStockScheduleInfo, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      i18n,
      propsData: {
        variantList: [{
          normalPrice: {
            value: ''
          },
          sellingPrice: {
            value: ''
          },
          discount: 400,
          upcCode: {
            value: '12345',
            isValid: true,
            isReused: false
          },
          generatedItemName: 'test',
          buyableSchedule: {}
        }],
        pageData: {
          pageSize: 50,
          currentPage: 0
        },
        isFlowOne: true,
        searchText: '',
        startVariantIndex: 0,
        previousPageRemainingPP: 0
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  validationObj.productItems = [{
    generatedItemName: 'test prd',
    upcCode: {
      value: '',
      isValid: false,
      isReused: true
    },
    pickupPoints: [{
      pickupPointName: 'pp1',
      sellingPrice: {
        error: '',
        value: '0'
      },
      normalPrice: {
        error: '',
        value: '0'
      },
      stock: {
        isValid: false
      },
      buyableSchedule: {
        startDate: '06 Mei 2024',
        endDate: '07 Mei 2024',
        startTime: '10:30',
        endTime: '12:30'
      },
      discoverableSchedule: {
        startDate: '06 Mei 2024',
        endDate: '07 Mei 2024',
        startTime: '10:30',
        endTime: '12:30'
      }
    }]
  }]
  it('isMultiPickupPoint is false - validator length is 1', () => {
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: ''
        }
      }]
    }]
    expect(component.vm.isMultiPickupPoint).toBeFalsy()
  })

  it('isMultiPickupPoint is true - validator length is 1', () => {
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: ''
        }
      }, {
        normalPrice: {
          value: ''
        }
      }]
    }]
    expect(component.vm.isMultiPickupPoint).toBeTruthy()
  })

  it('isAllNewlyAddedItems', () => {
    expect(component.vm.isAllNewlyAddedItems).toBeFalsy()
  })

  it('isAmphiUser - multimode false', () => {
    expect(component.vm.isAmphiUser).toBeFalsy()
  })

  it('isAmphiUser - multimode true', () => {
    useCommonStore().userDetails = {modes: ['STORE', 'INTERNAL'], mode: {type: 'STORE'}}
    expect(component.vm.isAmphiUser).toBeTruthy()
  })

  it('isFbbSeller', () => {
    const businessPartner = {
      company: {
        merchantType: 'CC',
        cncActivated: true
      },
      multiDefaultAddressFlag: true
    }
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    useCommonStore().mutateBusinessPartner(businessPartner)
    expect(component.vm.isFbbSeller).toBe(true)
  })

  it('updateProductItems without index', () => {
    component.vm.validator = [
      {
        upcCode: {
          value: '',
          isValid: true,
          isReused: false
        }
      }
    ]
    expect(component.vm.updateProductItems(0)).toBeUndefined()
  })

  it('updateProductItems with index', () => {
    component.vm.validator = [
      {
        pickupPoints: [{
          stock: {
            value: 999,
            isValid: true
          },
          buyableSchedule: {},
          discoverableSchedule: {},
          display: true,
          buyable: true
        }]
      }
    ]
    expect(component.vm.updateProductItems(0, 0)).toBeUndefined()
  })

  it('updateProductItems with index as 1', () => {
    component.vm.validator = [
      {
        pickupPoints: [{
          stock: {
            value: 999,
            isValid: true
          },
          buyableSchedule: {},
          discoverableSchedule: {},
          display: true,
          buyable: true
        }]
      }, {
        pickupPoints: [{
          stock: {
            value: 999,
            isValid: true
          },
          buyableSchedule: {},
          discoverableSchedule: {},
          display: true,
          buyable: true
        }]
      }
    ]
    expect(component.vm.updateProductItems(1, 0)).toBeUndefined()
  })

  it('copyPrice emit', () => {
    commonActions.getDeviceType = vi.fn().mockReturnValue('Mweb')
    component.vm.copyPrice()
    expect(component.emitted('copy-price')).toBeTruthy()
  })

  it('copyToAll emit', () => {
    commonActions.getDeviceType = vi.fn().mockReturnValue('Web')
    component.vm.copyToAll()
    expect(component.emitted('copy-to-all')).toBeTruthy()
  })

  it('updateDateValue', () => {
    const event = {start: new Date()}
    component.vm.updateDateValue(event, 0, 0, 0, 'buyableSchedule', 'startDate', 'startDateTime')
  })

  it('updateDateValue status not offline and cnc', () => {
    component.vm.validator = [
      {
        pickupPoints: [{
          stock: {
            value: 999,
            isValid: true
          },
          buyableSchedule: {
          },
          discoverableSchedule: {
          },
          display: false,
          buyable: false,
          cncDisplay: true,
          cncBuyable: true,
          scheduleErrors: {
            discoverableEndTime: '12:00',
            discoverableStartDate: '10: 00',
            discoverableStartTime: '10: 00'
          }
        }]
      }
    ]
    const event = {start: new Date()}
    component.vm.updateDateValue(event, 0, 0, 0, 'buyableSchedule', 'startDate', 'startDateTime')
  })

  it('updateTimeValue', () => {
    component.vm.validator = [
      {
        pickupPoints: [{
          discoverableSchedule: {
            startDate: '06 Mei 2024',
            endDate: '07 Mei 2024',
            startTime: '10:30',
            endTime: '12:30'
          },
          buyableSchedule: {
            startDate: '06 Mei 2024',
            endDate: '07 Mei 2024',
            startTime: '10:30',
            endTime: '10:30'
          },
          display: false,
          buyable: false,
          cncDisplay: true,
          cncBuyable: true,
          scheduleErrors: {
            discoverableEndDate: '12:00',
            discoverableEndTime: '12:00',
            discoverableStartDate: '10: 00',
            discoverableStartTime: '10: 00'
          }
        }]
      }
    ]
    component.vm.updateTimeValue(0, 0, 0)
  })

  it('updateTimeValue else', () => {
    component.vm.validator = [
      {
        pickupPoints: [{
          discoverableSchedule: {
            startDate: '06 Mei 2024',
            endDate: '07 Mei 2024',
            startTime: '10:30',
            endTime: '12:30'
          },
          buyableSchedule: {
            startDate: '06 Mei 2024',
            endDate: '07 Mei 2024',
            startTime: '10:30',
            endTime: '10:30'
          },
          display: true,
          buyable: true,
          cncDisplay: true,
          cncBuyable: true,
          scheduleErrors: {
            discoverableEndDate: '12:00',
            discoverableEndTime: '12:00',
            discoverableStartDate: '10: 00',
            discoverableStartTime: '10: 00'
          }
        }]
      }
    ]
    expect(component.vm.updateTimeValue(0, 0, 0)).toBeUndefined()
  })

  it('updateTimeValue endtime', () => {
    component.vm.validator = [
      {
        pickupPoints: [{
          discoverableSchedule: {
            startDate: '06 Mei 2024',
            endDate: '07 Mei 2024',
            startTime: '10:30',
            endTime: '12:30'
          },
          buyableSchedule: {
            startDate: '06 Mei 2024',
            endDate: '07 Mei 2024',
            endTime: '10:30'
          },
          display: false,
          buyable: false,
          cncDisplay: true,
          cncBuyable: true,
          scheduleErrors: {
            discoverableEndDate: '12:00',
            discoverableEndTime: '12:00',
            discoverableStartDate: '10: 00',
            discoverableStartTime: '10: 00'
          }
        }]
      }
    ]
    expect(component.vm.updateTimeValue(0, 0, 0)).toBeUndefined()
  })

  it('isSchedulePresentOnRow - when values are present', () => {
    expect(component.vm.isSchedulePresentOnRow('buyableSchedule', 0, 0)).toBeDefined()
  })

  it('removeSchedule', () => {
    component.vm.removeSchedule('buyableSchedule', 0, 0, 0)
    component.vm.removeSchedule('discoverableSchedule', 0, 0, 0)
  })

  it('removeSchedule else', () => {
    validationObj.productItems[0].pickupPoints[0].scheduleErrors = undefined
    component.vm.removeSchedule('buyableSchedule', 0, 0, 0)
    component.vm.removeSchedule('discoverableSchedule', 0, 0, 0)
  })
  it('removeSchedule isAmphiUser else', () => {
    useCommonStore().userDetails = {modes: ['STORE', 'INTERNAL'], mode: {type: 'STORE'}}
    validationObj.productItems[0].pickupPoints[0].scheduleErrors = undefined
    component.vm.removeSchedule('buyableSchedule', 0, 0, 0)
    component.vm.removeSchedule('discoverableSchedule', 0, 0, 0)
  })
  it('removeSchedule isDiscoverableScheduleNotPresent else', () => {
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: ''
        },
        discoverableSchedule: {
          startDate: '06 Mei 2024',
          endDate: '07 Mei 2024',
          startTime: '10:30',
          endTime: '12:30'
        },
        buyableSchedule: {
          startDate: '06 Mei 2024',
          endDate: '07 Mei 2024',
          startTime: '10:30',
          endTime: '10:30'
        }
      }]
    }]
    useCommonStore().userDetails = {modes: ['STORE', 'INTERNAL'], mode: {type: 'STORE'}}
    validationObj.productItems[0].pickupPoints[0].scheduleErrors = undefined
    component.vm.removeSchedule('discoverableSchedule', 0, 0, 0)
    component.vm.removeSchedule('buyableSchedule', 0, 0, 0)
  })

  it('isSchedulePresentOnRow - when key itself is not present', () => {
    validationObj.productItems[0].pickupPoints[0].buyableSchedule = undefined
    expect(component.vm.isSchedulePresentOnRow('buyableSchedule', 0, 0)).toBeFalsy()
  })
  
  it('isSchedulePresentOnRow - when no value is present', () => {
    validationObj.productItems[0].pickupPoints[0].buyableSchedule = {}
    validationObj.productItems[0].pickupPoints[0].discoverableSchedule = {}
    expect(component.vm.isSchedulePresentOnRow('buyableSchedule', 0, 0)).toBeFalsy()
    expect(component.vm.isSchedulePresentOnRow('discoverableSchedule', 0, 0)).toBeFalsy()
  })

  document.getElementById = () => {
    return {
      style: {
        overflow: ''
      }
    }
  }
  it('isL5Disabled', () => {
    const businessPartner = {
      company: {
        merchantType: 'CC',
        cncActivated: true
      },
      multiDefaultAddressFlag: true,
    }
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'onboardingSteps': ['PAYMENT-AND-LEGAL']
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }],
      'modes': ['STORE', 'INTERNAL'],
      'pickupPoints': ['ABC-123']
    }
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, userPicFeatureSwitch: true}
    useCommonStore().mutateBusinessPartner(businessPartner)
    useCommonStore().mutateUserDetails(userDetails)
    expect(component.vm.isL5Disabled('ABC-124')).toBeTruthy()
  })
  it('isStatusNotOffline', () => {
    const businessPartner = {
      company: {
        merchantType: 'CC',
        cncActivated: true
      },
      multiDefaultAddressFlag: true,
    }
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'onboardingSteps': ['PAYMENT-AND-LEGAL']
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }],
      'modes': ['STORE', 'INTERNAL'],
      'pickupPoints': ['ABC-124']
    }
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, userPicFeatureSwitch: true}
    useCommonStore().mutateBusinessPartner(businessPartner)
    useCommonStore().mutateUserDetails(userDetails)
    expect(component.vm.isL5Disabled('ABC-124', 0, 0)).toBeFalsy()
    validationObj.productItems[0].pickupPoints[0].display = true
    validationObj.productItems[0].pickupPoints[0].buyable = false
    expect(component.vm.isL5Disabled('ABC-124', 0, 0)).toBeTruthy()
  })
  it('isStatusNotOfflineAndCnc', () => {
    validationObj.productItems[0].pickupPoints[0].cncDisplay = true
    validationObj.productItems[0].pickupPoints[0].cncBuyable = true
    expect(component.vm.isStatusNotOfflineAndCnc(0, 0, true, true)).toBe(false)
  })

  it('isStatusNotOfflineAndShippingOffCncOn', () => {
    validationObj.productItems[0].pickupPoints[0].cncDisplay = true
    validationObj.productItems[0].pickupPoints[0].cncBuyable = true
    expect(component.vm.isStatusNotOfflineAndShippingOffCncOn(0, 0)).toBe(false)
  })

  it('getStatusValue', () => {
    expect(component.vm.getStatusValue(0, 0)).toBe('Upcoming')
    validationObj.productItems[0].pickupPoints[0].buyable = true
    expect(component.vm.getStatusValue(0, 0)).toBe('Online')
    validationObj.productItems[0].pickupPoints[0].display = false
    validationObj.productItems[0].pickupPoints[0].buyable = true
    expect(component.vm.getStatusValue(0, 0)).toBe('Buyable link')
    validationObj.productItems[0].pickupPoints[0].buyable = false
    expect(component.vm.getStatusValue(0, 0)).toBe('Online cnc')
    validationObj.productItems[0].pickupPoints[0].cncBuyable = false
    expect(component.vm.getStatusValue(0, 0)).toBe('Upcoming cnc')
    validationObj.productItems[0].pickupPoints[0].cncDisplay = false
    validationObj.productItems[0].pickupPoints[0].cncBuyable = true
    expect(component.vm.getStatusValue(0, 0)).toBe('Buyable link cnc')
    validationObj.productItems[0].pickupPoints[0].cncBuyable = false
    expect(component.vm.getStatusValue(0, 0)).toBe('Offline')
  })

  it('updateTimeValue with index as 1', () => {
    component.vm.validator = [
      {
        pickupPoints: [{
          discoverableSchedule: {
            startDate: '06 Mei 2024',
            endDate: '07 Mei 2024',
            startTime: '10:30',
            endTime: '12:30'
          },
          buyableSchedule: {
            startDate: '06 Mei 2024',
            endDate: '07 Mei 2024',
            startTime: '10:30',
            endTime: '10:30'
          },
          display: false,
          buyable: false,
          cncDisplay: true,
          cncBuyable: true,
          scheduleErrors: {
            discoverableEndDate: '12:00',
            discoverableEndTime: '12:00',
            discoverableStartDate: '10: 00',
            discoverableStartTime: '10: 00'
          }
        }]
      },
      {
        pickupPoints: [{
          discoverableSchedule: {
            startDate: '06 Mei 2024',
            endDate: '07 Mei 2024',
            startTime: '10:30',
            endTime: '12:30'
          },
          buyableSchedule: {
            startDate: '06 Mei 2024',
            endDate: '07 Mei 2024',
            startTime: '10.30',
            endTime: '10.30'
          },
          display: false,
          buyable: false,
          cncDisplay: true,
          cncBuyable: true,
          scheduleErrors: {
            discoverableEndDate: '12:00',
            discoverableEndTime: '12:00',
            discoverableStartDate: '10: 00',
            discoverableStartTime: '10: 00'
          }
        }]
      }
    ]
    validationObj.productItems = [{
      pickupPoints: [{
        pickupPointName: 'pp1',
        sellingPrice: {
          error: '',
          value: '0'
        },
        normalPrice: {
          error: '',
          value: '0'
        },
        stock: {
          isValid: false
        },
        buyableSchedule: {
          startDate: '06 Mei 2024',
          endDate: '07 Mei 2024',
          startTime: '10:30',
          endTime: '12:30'
        },
        discoverableSchedule: {
          startDate: '06 Mei 2024',
          endDate: '07 Mei 2031',
          startTime: '10:30',
          endTime: '12:30'
        }
      }]
    }, {
      pickupPoints: [{
        pickupPointName: 'pp1',
        sellingPrice: {
          error: '',
          value: '0'
        },
        normalPrice: {
          error: '',
          value: '0'
        },
        stock: {
          isValid: false
        },
        buyableSchedule: {
          startDate: '06 Mei 2024',
          endDate: '07 Mei 2024',
          startTime: '10.30',
          endTime: '12.30'
        },
        discoverableSchedule: {
          startDate: '06 Mei 2024',
          endDate: '07 Mei 2031',
          startTime: '10:30',
          endTime: '12:30'
        },
        scheduleErrors: {
          discoverableEndDate: '12:00',
          discoverableEndTime: '12:00',
          discoverableStartDate: '10: 00',
          discoverableStartTime: '10: 00'
        }
      }]
    }]
    expect(component.vm.updateTimeValue(1, 0, 0)).toBeUndefined()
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
    let userDetail = {modes: ['STORE', 'INTERNAL'], mode: {type: 'STORE'}}
    useCommonStore().userDetails = userDetail
    const businessPartnerDetail = useCommonStore()
    businessPartnerDetail.featureSwitchData = {ranchMarketEnabled: true}
    useCommonStore().mutateBusinessPartner({
      distributionSeller: true
    })
    validationObj.pickupPointIds = [{
      pickupPointId: 'PP-1234',
      distribution: true
    }]
    expect(component.vm.isDistributionPP('PP-1234')).toBe(true)
  })
  it('isDistributionPP false', () => {
    validationObj.pickupPointIds = [{
      pickupPointId: 'PP-1234',
      distribution: true
    }, {
      pickupPointId: 'PP-12345',
      distribution: false
    }]
    expect(component.vm.isDistributionPP('PP-12345')).toBe(false)
  })
  it('isDistributionL5 pageName edit', () => {
    commonActions.isAmphiUser = vi.fn().mockReturnValue(false)
    component.vm.validator = [
      { newlyAddedItem: false, pickupPoints: [{ distribution: true, stock: { value: 10 } }] },
      { newlyAddedItem: false, pickupPoints: [{ stock: { value: 20 } }] },
      { newlyAddedItem: true, pickupPoints: [{ stock: { value: 30 } }] } // index 2
    ]
    component.vm._props.pageName = 'edit'
    expect(component.vm.isDistributionL5(0, 0, 0)).toBe(true)
  })
  it('isDistributionL5 pageName flow1', () => {
    commonActions.isAmphiUser = vi.fn().mockReturnValue(false)
    component.vm.validator = [
      { newlyAddedItem: false, pickupPoints: [{ distribution: true, stock: { value: 10 } }] },
      { newlyAddedItem: false, pickupPoints: [{ stock: { value: 20 } }] },
      { newlyAddedItem: true, pickupPoints: [{ stock: { value: 30 } }] } // index 2
    ]
    component.vm._props.pageName = 'flow1'
    expect(component.vm.isDistributionL5(0, 0, 0)).toBe(false)
  })
  it('isDistributionL5 pageName edit distribution false', () => {
    commonActions.isAmphiUser = vi.fn().mockReturnValue(false)
    component.vm.validator = [
      { newlyAddedItem: false, pickupPoints: [{ distribution: false, stock: { value: 10 } }] },
      { newlyAddedItem: false, pickupPoints: [{ stock: { value: 20 } }] },
      { newlyAddedItem: true, pickupPoints: [{ stock: { value: 30 } }] } // index 2
    ]
    component.vm._props.pageName = 'flow1'
    expect(component.vm.isDistributionL5(0, 0, 0)).toBe(false)
  })
})
