
import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import PriceStockB2bInfo from '@vue3/components/RA-Product/js/price-stock-b2b-info.js'
import validationObj from '@vue3/app-constants/validation-object'
import commonActions from '@vue3/utils/common-actions'
import apiMock from '@vue3/api-mock/product-detail-mock.js'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {useCommonStore} from '@vue3/store/module/common-store'
setActivePinia(createPinia())

validationObj['productItems'] = [{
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
    b2bPrice: {
      value: '123'
    },
    stock: {
      isValid: false
    }
  }]
}]
validationObj.salesOption['b2cActivated'] = false
validationObj.salesOption['b2bActivated'] = false
const productDetail = global.matchApiMockPath('/backend/product-external/api/products/TOQ-15779-07778/get-product-details', apiMock).value
productDetail.l5Count = 0
productDetail.fbbActivated = true
productDetailStore().mutateItemSkuDetail(productDetail)
document.cookie = 'Static-Base-Url="https://static-uata.gdn-app.com"'

describe('variantSection', () => {
  let component
  beforeEach(() => {
    component = shallowMount(PriceStockB2bInfo, {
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
    component.vm.$options.watch.isB2bActivated.call(component.vm, true)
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

  it('copyPrice emit', () => {
    validationObj['productItems'] = [{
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
        b2bPrice: {
          value: '123'
        },
        stock: {
          isValid: false
        }
      }]
    }]
    component.vm.copyPrice()
    expect(component.emitted('copy-price')).toBeTruthy()
  })

  it('copyToAll emit', () => {
    component.vm.copyToAll()
    expect(component.emitted('copy-to-all')).toBeTruthy()
  })

  it('page name edit', () => {
    beforeEach(() => {
      component = shallowMount(PriceStockB2bInfo, {
        i18n,
        propsData: {
          pageName: 'edit',
          variantList: [{
            pickupPoints: [{
              normalPrice: {
                value: ''
              },
              sellingPrice: {
                value: ''
              },
              discount: 400
            }],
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
  it('action changeToBasePrice', () => {
    expect(component.vm.checkMultiPickupEnabled).toBeFalsy()
  })

  it('action changeToBasePrice', () => {
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: ''
        },
        b2bPrice: {
          value: ''
        }
      }]
    }]
    productDetail.l5Count = 1
    productDetailStore().mutateItemSkuDetail(productDetail)
    expect(component.vm.changeToBasePrice(0, 0, 'normalPrice')).toBeUndefined()
  })

  it('action changeToBasePrice', () => {
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: '2,500'
        },
        b2bPrice: {
          value: '1,23'
        }
      }]
    }]
    expect(component.vm.changeToBasePrice(0, 0, 'normalPrice')).toBeUndefined()
  })
  it('action convertToLangPrice', () => {
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: ''
        },
        b2bPrice: {
          value: ''
        }
      }]
    }]
    expect(component.vm.convertToLangPrice(0, 0, 'normalPrice')).toBeUndefined()
  })
  it('getValidatorPickupPointIndex', () => {
    expect(component.vm.getValidatorPickupPointIndex(1, 0)).toEqual(0)
  })
  it('getValidatorPickupPointIndex', () => {
    expect(component.vm.getValidatorIndex(undefined)).toBeUndefined()
  })
  it('getValidatorPickupPointIndex', () => {
    component.vm.validator = [
      {
        pickupPoints: [{
          stock: {
            value: 999,
            isValid: true
          },
          b2bPrice: {
            error: '',
            value: 99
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
    expect(component.vm.validateB2bPrice(0, 0)).toBeUndefined()
  })
  it('validateB2bPrice if', () => {
    component.vm.validator = [
      {
        pickupPoints: [{
          stock: {
            value: 999,
            isValid: true
          },
          b2bPrice: {
            error: '',
            value: 99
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
    expect(component.vm.validateB2bPrice(0, 0)).toBeUndefined()
  })
  it('validateB2bPrice else', () => {
    useCommonStore().mutateMinPrice(1)
    component.vm.validator = [
      {
        pickupPoints: [{
          stock: {
            value: 999,
            isValid: true
          },
          b2bPrice: {
            error: '',
            value: 0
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
    expect(component.vm.validateB2bPrice(0, 0)).toBeUndefined()
  })
  it('updateBuyableFlags', () => {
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
    expect(component.vm.updateBuyableFlags({display: true, buyable: true},0, 0)).toBeUndefined()
  })
  it('isPureB2bSeller', () => {
    expect(component.vm.isPureB2bSeller).toBeFalsy()
  })
  it('isB2bSeller', () => {
    expect(component.vm.isB2bSeller).toBeFalsy()
  })
  it('isL5Disabled', () => {
    expect(component.vm.isL5Disabled('PP-0001')).toBeFalsy()
  })
  it('copyPrice emit', () => {
    component = shallowMount(PriceStockB2bInfo, {
      i18n,
      propsData: {
        variantList: [{
          pickupPoints: [{
            normalPrice: {
              value: ''
            },
            sellingPrice: {
              value: ''
            },
            discount: 400
          }],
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
  it('copyPrice emit', () => {
    component = shallowMount(PriceStockB2bInfo, {
      i18n,
      propsData: {
        variantList: [{
          pickupPoints: [{
            normalPrice: {
              value: ''
            },
            sellingPrice: {
              value: ''
            },
            discount: 400
          }],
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
})
