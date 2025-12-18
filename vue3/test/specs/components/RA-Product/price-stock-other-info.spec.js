
import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import PriceStockOtherInfo from '@vue3/components/RA-Product/js/price-stock-other-info.js'
import productScoringRules from '@vue3/app-constants/product-scoring-rules.js'
import validationObj from '@vue3/app-constants/validation-object'
import addNewProdMock from '@vue3/api-mock/add-new-product-mock'
import commonActions from '@vue3/utils/common-actions'
import {useCommonStore} from '@vue3/store/module/common-store'

setActivePinia(createPinia())

const prodScoreRules = global.matchApiMockPath('/backend/product-external/api/products/product-score-rules', addNewProdMock).value
useCommonStore().mutateProductScoringRules( prodScoreRules)
productScoringRules.productScoringConsideredRules = JSON.parse(JSON.stringify(productScoringRules.globalProductScoringObj))
productScoringRules.totalProductScore = 100
validationObj['productItems'] = [{generatedItemName: 'test'}]

document.cookie = 'Static-Base-Url="https://static-uata.gdn-app.com"'

vi.mock('@vue3/api/product-detail-service', () => {
  return {
    default: {
      getUpcStatus: vi.fn((data, successCB, errorCB) => {
        successCB({body: {
          'errorCode': '',
          'errorMessage': '',
          'requestId': 'string',
          'success': true,
          'content': [{}]
        }})
        errorCB({ body: { errorMessage: 'some error' } })
      })
    }
}
})
describe('variantSection', () => {
  let component
  beforeEach(() => {
    component = shallowMount(PriceStockOtherInfo, {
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
          generatedItemName: 'test'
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

  it('isMultiPickupPoint is false - validator length is more than 1', () => {
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: ''
        }
      }]
    }, {
      pickupPoints: [{
        normalPrice: {
          value: ''
        }
      }]
    }]
    expect(component.vm.isMultiPickupPoint).toBeFalsy()
  })

  it('isMultiPickupPoint is true - validator length is moe than 1', () => {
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
    }, {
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

  it('validateEanUpc', () => {
    component.vm.validator = [
      {
        upcCode: {
          value: '12345',
          isValid: true,
          isReused: false
        }
      }
    ]
    commonActions.getEanUpcAllowedCharactersLimit = vi.fn().mockReturnValue([0,5,8,12,13,14,15])
    component.vm.validateEanUpc()
    expect(component.vm.validator[0].upcCode.value.length).toEqual(5)
  })

  it('validateEanUpc', () => {
    component.vm.validator = [
      {
        upcCode: {
          value: '12345678',
          isValid: true,
          isReused: false
        }
      }
    ]
    component.vm.validateEanUpc()
    expect(component.vm.validator[0].upcCode.value.length).toEqual(8)
  })

  it('validateEanUpc', () => {
    component.vm.validator = [
      {
        upcCode: {
          value: '123456789999',
          isValid: true,
          isReused: false
        }
      }
    ]
    component.vm.validateEanUpc()
    expect(component.vm.validator[0].upcCode.value.length).toEqual(12)
  })

  it('validateEanUpc', () => {
    component.vm.validator = [
      {
        upcCode: {
          value: '1234567899999',
          isValid: true,
          isReused: false
        }
      }
    ]
    component.vm.validateEanUpc()
    expect(component.vm.validator[0].upcCode.value.length).toEqual(13)
  })

  it('validateEanUpc', () => {
    component.vm.validator = [
      {
        upcCode: {
          value: '1234',
          isValid: true,
          isReused: false
        }
      }
    ]
    component.vm.validateEanUpc()
    expect(component.vm.validator[0].upcCode.value.length).toEqual(4)
  })

  it('validateEanUpc', () => {
    component.vm.validator = [
      {
        upcCode: {
          value: '',
          isValid: true,
          isReused: false
        }
      }
    ]
    component.vm.validateEanUpc()
    expect(component.vm.validator[0].upcCode.value.length).toEqual(0)
  })

  it('validateEanUpc', () => {
    component.vm.validator = [
      {
        upcCode: {
          value: '',
          isValid: true,
          isReused: false
        }
      }
    ]
    component.vm.validateEanUpc(true)
    expect(component.vm.validator[0].upcCode.value.length).toEqual(0)
  })

  it('validateEanUpc', () => {
    component.vm.validator = [
      {
        upcCode: {
          value: '12345',
          isValid: true,
          isReused: false
        }
      },
      {
        upcCode: {
          value: '12345',
          isValid: true,
          isReused: false
        }
      }
    ]
    validationObj['productItems'] = []
    component.vm.validateEanUpc()
    expect(component.vm.validator[1].upcCode.isReused).toEqual(true)
  })

  it('validateEanUpc', () => {
    component.vm.validator = [
      {
        upcCode: {
          value: '12345',
          isValid: true,
          isReused: false
        }
      },
      {
        upcCode: {
          value: '12345',
          isValid: true,
          isReused: false
        }
      }
    ]
    component.vm.getFeatureSwitchData.eanUpcValidationFeatureSwitch = true
    component.vm.getBusinessPartner.company.cncActivated = true
    validationObj['productItems'] = []
    component.vm.validateEanUpc(false, 0)
    expect(component.vm.validator[1].upcCode.isReused).toEqual(true)
  })

  it('copyPrice emit', () => {
    component.vm.copyPrice()
    expect(component.emitted('copy-price')).toBeTruthy()
  })

  it('copyToAll emit', () => {
    component.vm.copyToAll()
    expect(component.emitted('copy-to-all')).toBeTruthy()
  })

  it('page name edit', () => {
    beforeEach(() => {
      component = shallowMount(PriceStockOtherInfo, {
        global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
        i18n,
        propsData: {
          pageName: 'edit',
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
            generatedItemName: 'test'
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
      expect(component.vm.pageName).toBe('edit')
    })
  })

  it('copyPrice emit', () => {
    component = shallowMount(PriceStockOtherInfo, {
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
          generatedItemName: 'test'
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
    navigator.__defineGetter__('userAgent', function () {
      return ['MTA Android']
    })
    component.vm.copyPrice()
    expect(component.emitted('copy-price')).toBeTruthy()
  })
  it('copyPrice emit', () => {
    component = shallowMount(PriceStockOtherInfo, {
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
          generatedItemName: 'test'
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
    commonActions.getDeviceType = vi.fn().mockReturnValue('Mweb')
    component.vm.copyPrice()
    expect(component.emitted('copy-price')).toBeTruthy()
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
          display: true,
          buyable: true
        }]
      }, {
        pickupPoints: [{
          stock: {
            value: 999,
            isValid: true
          },
          display: true,
          buyable: true
        }]
      }
    ]
    expect(component.vm.updateProductItems(1, 0)).toBeUndefined()
  })
  it('isAllNewlyAddedItems', () => {
    expect(component.vm.isAllNewlyAddedItems).toBeFalsy()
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
  it('isL5Disabled', () => {
    expect(component.vm.isL5Disabled()).toBeFalsy()
  })
  it('checkEanUpcAlreadyExistsWithinSeller', () => {
    component.vm.validator = [
      {
        upcCode: {
          value: '12345',
          isValid: true,
          isReused: false
        }
      },
      {
        upcCode: {
          value: '12345',
          isValid: true,
          isReused: false
        }
      }
    ]
    component.vm.startVariantIndex = 0
    component.vm.variantListData = [
      {
        upcCode: {
          value: '12347',
          isValid: true,
          isReused: false
        }
      }
    ]
    const spy = vi.spyOn(component.vm, 'getUpcStatus')
    component.vm.checkEanUpcAlreadyExistsWithinSeller(0)
    expect(spy).toHaveBeenCalled()
  })
  it('checkEanUpcAlreadyExistsWithinSeller', () => {
    component.vm.validator = [
      {
        upcCode: {
          value: '123456',
          isValid: false,
          isReused: false
        }
      },
      {
        upcCode: {
          value: '12345',
          isValid: true,
          isReused: false
        }
      }
    ]
    const spy = vi.spyOn(component.vm, 'getUpcStatus')
    component.vm.checkEanUpcAlreadyExistsWithinSeller(0)
    expect(spy).toHaveBeenCalledTimes(0)
  })
  it('checkEanUpcAlreadyExistsWithinSellerFailure', () => {
    const error = {
      body: {
        errorMessage: 'ERR'
      }
    }
    component.vm.validator = [
      {
        upcCode: {
          value: '12345',
          isValid: true,
          isReused: false
        }
      },
      {
        upcCode: {
          value: '12345',
          isValid: true,
          isReused: false
        }
      }
    ]
    expect(component.vm.checkEanUpcAlreadyExistsWithinSellerFailure(error,0)).toBeUndefined()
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
  it('isDistributionL5 pageName edit isAmphiUser true', () => {
    commonActions.isAmphiUser = vi.fn().mockReturnValue(true)
    commonActions.isDistributionL5 = vi.fn().mockReturnValue(false)
    component.vm.validator = [
      { newlyAddedItem: false, pickupPoints: [{ distribution: true, stock: { value: 10 } }] },
      { newlyAddedItem: false, pickupPoints: [{ stock: { value: 20 } }] },
      { newlyAddedItem: true, pickupPoints: [{ stock: { value: 30 } }] } // index 2
    ]
    component.vm._props.pageName = 'edit'
    expect(component.vm.isDistributionL5(0, 0, 0)).toBe(false)
  })
  it('isRanchMarketEnabled false', () => {
    let userDetail = {modes: ['STORE', 'INTERNAL'], mode: {type: 'STORE'}}
    useCommonStore().userDetails = userDetail
    const businessPartnerDetail = useCommonStore()
    businessPartnerDetail.featureSwitchData = {ranchMarketEnabled: false}
    expect(component.vm.isRanchMarketEnabled).toBe(false)
  })
  it('eanUpcAllowedCharactersLimit', () => {
    const mockInfoMsg = '8, 12, 13, 14, 15'
    commonActions.getEanUpcAllowedCharactersLimitInfoMsg = vi.fn().mockReturnValue(mockInfoMsg)
    expect(component.vm.eanUpcAllowedCharactersLimit).toBe(mockInfoMsg)
    expect(commonActions.getEanUpcAllowedCharactersLimitInfoMsg).toHaveBeenCalled()
  })
})
