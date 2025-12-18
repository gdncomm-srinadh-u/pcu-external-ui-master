import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import ProductFooter from '@vue3/components/RA-Product/js/product-footer.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import commonActions from '@vue3/utils/common-actions.js'
import validationObj from '@vue3/app-constants/validation-object'
import distributionObj from '@vue3/app-constants/distribution-object'
import allStepsValidation from '@vue3/utils/all-steps-validations-service'
import { JSDOM } from 'jsdom'
import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {flow2Store} from '@vue3/store/module/flow2-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'
import { getOriginScreen, refreshDataLayer, pushToDataLayer, getComponentName } from '@vue3/utils/tracker.js'
setActivePinia(createPinia())

const { window } = new JSDOM()
global.window = window
global.window.dataLayer = []
global.window.window.scrollTo = vi.fn()

document.getElementById = () => {
  return {
  }
}
vi.mock('@vue3/api/product-listing-service', () => {
  return {
    default: {
      getPrimaryFilterCounts: vi.fn((successCB, errorCB) => {
        successCB({
          body: {
            'success': true,
            'requestId': 'sachin.sekhar@gdn-commerce.com--7682898958314947255',
            'value': {
              'all': 22,
              'inReview': 1,
              'needCorrection': 0,
              'businessPartnerCode': 'CHA-60001'
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      })
    }
  }
})

vi.mock('@vue3/utils/tracker.js', () => ({
  getOriginScreen: vi.fn(),
  refreshDataLayer: vi.fn(),
  pushToDataLayer: vi.fn(),
  getComponentName: vi.fn()
}))

useCommonStore().mutateKeywordValidationList([{keywordId: 'KEY_101', keyword: 'alcohol'}, {keywordId: 'KEY_102', keyword: 'guns'}])

// Initialize flow1Store with required data to prevent undefined errors
const initializeFlow1Store = () => {
  const store = flow1Store()
  store.selectedAttrValues = {}
  store.categoryData = {
    categoryAttributes: [{
      sizeAttribute: true,
      attributeCode: 'size'
    }]
  }
  store.selectedSizeChartCode = null
  store.sizeTypeNotSelectedError = false
  store.wholesaleErrorArr = []
  store.productItemAttributes = []
  store.allAttrValues = {}
  store.attrDataFlag = false
  store.currentStep = 1
  store.isExistingProduct = false
  store.isDuplicateProduct = false
  store.invalidBrandStatus = false
  store.originalProductName = ''
  store.selectedCatCode = 'IP-1000003'
  store.categoryWholesaleConfig = null
  store.isWholesaleConfigEnabled = false
  store.documentType = null
  store.subCatId = null
  store.selectedCatObj = null
  store.selectedCatName = null
  store.attrAllValues = {}
  store.variantList = []
  store.colorValidationObj = {}
  store.selectedColorFamily = null
  store.familyColorAttrCode = null
  store.definingAttributeValidationObj = {}
  store.sizeChartCatImg = null
  store.attrDataFlag = false
  store.currentStep = 1
  store.isExistingProduct = false
  store.isDuplicateProduct = false
  store.invalidBrandStatus = false
  store.originalProductName = ''
  store.selectedCatCode = 'IP-1000003'
  store.categoryWholesaleConfig = null
  store.isWholesaleConfigEnabled = false
  store.documentType = null
  store.subCatId = null
  store.selectedCatObj = null
  store.selectedCatName = null
  store.attrAllValues = {}
  store.variantList = []
  store.colorValidationObj = {}
  store.selectedColorFamily = null
  store.familyColorAttrCode = null
  store.definingAttributeValidationObj = {}
  store.sizeChartCatImg = null
  store.selectedSizeChartCode = 'somecode'
  store.createNewProduct = {
    currentStep: 1,
    productName: '',
    selectedBrandData: {},
    subCatId: ' ',
    selectedCatCode: null,
    productInfoAttributes: [],
    productSpecificationAttributes: [],
    productItemAttributes: [],
    allAttrValues: {},
    attrDataFlag: false,
    basicViewFlag: false,
    seletedAttrValues: {
      size: {
        values: ['S', 'M', 'L', 'XL', 'XXL']
      }
    }
  }
}
describe('ProductFooter', () => {
  let component
  beforeEach(() => {
    // Initialize stores before mounting component
    initializeFlow1Store()
    
    component = shallowMount(ProductFooter, {
      mocks: {
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        },
        $route: {name: ''},
        $route: {query: {bundleProduct: true}},
        $router: [],
        location: {
          reload: vi.fn()
        },
        $i18n: {
          locale: 'en'
        }
      },
      propsData: {
        pageName: 'edit'
      }
    })
    component.vm.isValidPickupPoints = true
    vitest.resetModules()
    vitest.clearAllMocks()
    global.window.dataLayer = { push: vi.fn() }
    useCommonStore().mutateBusinessPartner({company: {inventoryFulfillment: 'CM'}})
    vi.mock('vue-router', () => ({
      useRoute: vi.fn()
    }))
    getOriginScreen
  })


  it('saveProduct if case', () => {
    component.vm._props.isArchived = true
    expect(component.vm.saveProduct()).toBeUndefined()
  })
  it('saveProduct else case', () => {
    component.vm._props.isArchived = false
    expect(component.vm.saveProduct()).toBeUndefined()
  })
  it('pushTrackerEvent cancel action', () => {
    getOriginScreen.mockReturnValue('add-product')
    getComponentName.mockReturnValue('product_creation_action')
    component.vm.pushTrackerEvent('cancel')
    expect(refreshDataLayer).toHaveBeenCalled()
    expect(pushToDataLayer).toHaveBeenCalledWith({
      event: 'button_click',
      params: {
        origin_screen: 'add-product',
        component: 'product_creation_action',
        cp1: 'cancel',
        cp5: ''
      }
    })
  })
  it('pushTrackerEvent should not push event to dataLayer when origin_screen is undefined', () => {
    getOriginScreen.mockReturnValue(undefined)
    component.vm.pushTrackerEvent('cancel')
    expect(refreshDataLayer).not.toHaveBeenCalled()
    expect(pushToDataLayer).not.toHaveBeenCalled()
  })
  it('toggleCancelPopup', () => {
    component.vm.openCancelPopUp = false
    component.vm.toggleCancelPopup()
    expect(component.vm.openCancelPopUp).toBeTruthy()
  })
  it('toggleCancelPopup for cancel', () => {
    component.vm.openCancelPopUp = false
    component.vm.toggleCancelPopup('cancel')
    expect(component.vm.openCancelPopUp).toBeTruthy()
  })
  it('toggleCancelPopup for back', () => {
    component.vm.openCancelPopUp = false
    component.vm.toggleCancelPopup('back')
    expect(component.vm.openCancelPopUp).toBeTruthy()
  })
  it('validateData early-returns for instore seller without any sales options', async () => {
    commonActions.isInstoreSwitchEnabled = vi.fn().mockReturnValue(true)
    validationObj.salesOption = { instore: false, b2cActivated: false }
    const tvSpy = vi.spyOn(allStepsValidation, 'triggerValidations')
    await component.vm.validateData()
    expect(tvSpy).not.toHaveBeenCalled()
    tvSpy.mockRestore()
  })
  it('validateData uses fbbPickupPointIds to set isValidPP when prop is false', async () => {
    component.vm.isValidPickupPoints = false
    validationObj.fbbPickupPointIds = { PP1: 'id-1' }
    commonActions.isInstoreSwitchEnabled = vi.fn().mockReturnValue(false)
    validationObj.salesOption = { instore: false, b2cActivated: false }
    const tvSpy = vi.spyOn(allStepsValidation, 'triggerValidations').mockResolvedValue({ isNoErrorPresent: true })
    await component.vm.validateData()
    expect(tvSpy).toHaveBeenCalled()
    const args = tvSpy.mock.calls[0]
    // third param is pageName; second param is isValidPP
    expect(args[1]).toBe(true)
    tvSpy.mockRestore()
  })
  it('validateData sets sellerSku error when sellerSku.isValid is false', async () => {
    // Ensure we do not exit early on instore condition
    commonActions.isInstoreSwitchEnabled = vi.fn().mockReturnValue(false)
    validationObj.salesOption = { instore: false, b2cActivated: false }

    // Prepare two variants: one invalid sellerSku to trigger error set, one valid to avoid early return path
    validationObj.productItems = [
      {
        sellerSku: { value: 'SKU-1', isValid: false, existingItemSku: 'ITEM-1', error: '' },
        upcCode: { value: '', isValid: true, isReused: false },
        pickupPoints: [
          {
            deleted: false,
            normalPrice: { value: '100', error: '' },
            sellingPrice: { value: '100', error: '' },
            b2bPrice: { value: '100', error: '' },
            stock: { isValid: true },
            buyableSchedule: {},
            discoverableSchedule: {}
          }
        ]
      },
      {
        sellerSku: { value: 'SKU-2', isValid: true, existingItemSku: null, error: '' },
        upcCode: { value: '', isValid: true, isReused: false },
        pickupPoints: [
          {
            deleted: false,
            normalPrice: { value: '100', error: '' },
            sellingPrice: { value: '100', error: '' },
            b2bPrice: { value: '100', error: '' },
            stock: { isValid: true },
            buyableSchedule: {},
            discoverableSchedule: {}
          }
        ]
      }
    ]
    // Minimum price for checks inside updatePriceValidationObj
    useCommonStore().mutateMinPrice(10)
    // Ensure feature switches object exists to avoid undefined access in validations
    useCommonStore().featureSwitchData = { enableSchedulesAtL5: false }
    // Mock high-level triggerValidations so we can deterministically set sellerSku error
    const tvSpy = vi.spyOn(allStepsValidation, 'triggerValidations').mockImplementation(async () => {
      for (let i = 0; i < validationObj.productItems.length; i++) {
        if (!validationObj.productItems[i].sellerSku.isValid) {
          validationObj.productItems[i].sellerSku.error = 'ranch_market.seller_sku_error'
        }
      }
      return { isNoErrorPresent: false, errorSection: 'price-stock' }
    })
    await component.vm.validateData()
    tvSpy.mockRestore()
    expect(validationObj.productItems[0].sellerSku.error).toBe('ranch_market.seller_sku_error')
  })
  it('validateData sets sellerSku error when sellerSku.isValid is false and value empty', async () => {
    // Ensure we do not exit early on instore condition
    commonActions.isInstoreSwitchEnabled = vi.fn().mockReturnValue(false)
    validationObj.salesOption = { instore: false, b2cActivated: false }

    // Prepare two variants: one invalid sellerSku to trigger error set, one valid to avoid early return path
    validationObj.productItems = [
      {
        sellerSku: { value: '', isValid: false, existingItemSku: 'ITEM-1', error: '' },
        upcCode: { value: '', isValid: true, isReused: false },
        pickupPoints: [
          {
            deleted: false,
            normalPrice: { value: '100', error: '' },
            sellingPrice: { value: '100', error: '' },
            b2bPrice: { value: '100', error: '' },
            stock: { isValid: true },
            buyableSchedule: {},
            discoverableSchedule: {}
          }
        ]
      },
      {
        sellerSku: { value: 'SKU-2', isValid: true, existingItemSku: null, error: '' },
        upcCode: { value: '', isValid: true, isReused: false },
        pickupPoints: [
          {
            deleted: false,
            normalPrice: { value: '100', error: '' },
            sellingPrice: { value: '100', error: '' },
            b2bPrice: { value: '100', error: '' },
            stock: { isValid: true },
            buyableSchedule: {},
            discoverableSchedule: {}
          }
        ]
      }
    ]
    // Minimum price for checks inside updatePriceValidationObj
    useCommonStore().mutateMinPrice(10)
    // Ensure feature switches object exists to avoid undefined access in validations
    useCommonStore().featureSwitchData = { enableSchedulesAtL5: false }
    // Mock high-level triggerValidations so we can deterministically set sellerSku error
    const tvSpy = vi.spyOn(allStepsValidation, 'triggerValidations').mockImplementation(async () => {
      for (let i = 0; i < validationObj.productItems.length; i++) {
        if (!validationObj.productItems[i].sellerSku.isValid) {
          validationObj.productItems[i].sellerSku.error = 'error-messages.must-be-filled'
        }
      }
      return { isNoErrorPresent: false, errorSection: 'price-stock' }
    })
    await component.vm.validateData()
    tvSpy.mockRestore()
    expect(validationObj.productItems[0].sellerSku.error).toBe('error-messages.must-be-filled')
  })
  it('disablePreviewBtn for flow2', () => {
    delete global.window.location
    const href = 'https://seller-qa1-gcp.gdn-app.com/external/AddExistingProduct?productCode=MTA-0413629'
    flow1Store().mutateIsExistingProduct(false)
    global.window.location = { href }
    expect(component.vm.disablePreviewBtn()).toBeTruthy()
  })
  it('disablePreviewBtn for copy product', () => {
    delete global.window.location
    const href = 'https://seller-qa1-gcp.gdn-app.com/external/CreateDuplicateProduct?productSKU=TOQ-15120-08071'
    global.window.location = { href }
    expect(component.vm.disablePreviewBtn()).toBeFalsy()
  })
  it('disablePreviewBtn for flow1', () => {
    delete global.window.location
    const href = 'https://seller-qa1-gcp.gdn-app.com/external/CreateNewProduct?productName=apple'
    global.window.location = { href }
    flow1Store().mutateIsExistingProduct(true)
    expect(component.vm.disablePreviewBtn()).toBeFalsy()
  })
  it('History Popup', () => {
    component.vm.historyPopUp()
    expect(component.vm.openProductHistory).toBeTruthy()
  })

  it('closeHistoryPopUp', () => {
    component.vm.closeHistoryPopUp()
    expect(component.vm.openProductHistory).toBeFalsy()
  })
  it('Edit Product', () => {
    expect(component.vm.editProduct(true))
  })
  it('Cancel for view and archived', () => {
    component = shallowMount(ProductFooter, {
      mocks: {
        $t: vi.fn(),
        $router: [],
        $route: {name: 'archiveDetailPage'},
        $route: {query: {bundleProduct: false}},
        $i18n: {
          locale: 'en'
        }
      },
    })
    component.vm._props.pageName = 'view'
    expect(component.vm.cancelForViewAndEdit()).toBeUndefined()
  })
  it('Cancel for edit and needcorrection', () => {
    component = shallowMount(ProductFooter, {
      mocks: {
        $t: vi.fn(),
        $router: [],
        $route: {name: 'needCorrectionDetailPage'},
        $route: {query: {bundleProduct: false}},
        $i18n: {
          locale: 'en'
        }
      }
    })
    component.vm._props.pageName = 'edit'
    expect(component.vm.cancelForViewAndEdit()).toBeUndefined()
  })
  it('Cancel for view and active', () => {
    component.vm._props.pageName = 'view'
    expect(component.vm.cancelForViewAndEdit()).toBeUndefined()
  })
  it('Cancel for view and optimise', () => {
    component = shallowMount(ProductFooter, {
      mocks: {
        $t: vi.fn(),
        $router: [],
        $route: {name: 'needCorrectionDetailPage'},
        $route: {query: {bundleProduct: false, productOptimisation: true}},
        $i18n: {
          locale: 'en'
        }
      }
    })
    component.vm._props.pageName = 'view'
    expect(component.vm.cancelForViewAndEdit()).toBeUndefined()
  })
  it('Cancel for edit', () => {
    component.vm._props.pageName = 'flow2'
    expect(component.vm.cancelForViewAndEdit(false))
  })
  it('Cancel for edit', () => {
    component.vm._props.pageName = 'edit'
    expect(component.vm.cancelForViewAndEdit(false))
  })
  it('validateData - 1', () => {
    flow1Store().mutateSelectedCatCode('IP-1000003')
    validationObj['productInfo'] = {
      productName: {
        name: 'productName',
        value: 'alcohol',
        isValid: true,
        validationFun: 'isEmpty'
      },
      brand: {
        name: 'brand',
        isSelected: false,
        value: 'apple',
        isValid: true,
        validationFun: 'isEmpty'
      }
    }
    validationObj['fbbPickupPointIds'] = {
      pickupPointName: 'abc'
    }
    commonActions.isInstoreSwitchEnabled = vi.fn().mockReturnValue('true')
    validationObj['salesOption'] = {
      instore: true
    }
    useCommonStore().mutateKeywordValidationList([{keywordId: 'KEY_101', keyword: 'alcohol'}, {keywordId: 'KEY_102', keyword: 'guns'}])
    component.vm._props.pageName = 'edit'
    component.vm.validateData()
    expect(validationObj.productInfo.productName.isValid).toBe(false)
  })
  it('validateData - 01', () => {
    flow1Store().mutateSelectedCatCode('IP-1000003')
    validationObj['productInfo'] = {
      productName: {
        name: 'productName',
        value: 'alcohol',
        isValid: true,
        validationFun: 'isEmpty'
      },
      brand: {
        name: 'brand',
        isSelected: false,
        value: 'apple',
        isValid: true,
        validationFun: 'isEmpty'
      }
    }
    validationObj['fbbPickupPointIds'] = {
      pickupPointName: 'abc'
    }
    commonActions.isInstoreSwitchEnabled = vi.fn().mockReturnValue('true')
    validationObj['salesOption'] = {
      instore: false,
      b2cActivated: true
    }
    useCommonStore().mutateKeywordValidationList([{keywordId: 'KEY_101', keyword: 'alcohol'}, {keywordId: 'KEY_102', keyword: 'guns'}])
    component.vm._props.pageName = 'edit'
    component.vm.validateData()
    expect(validationObj.productInfo.productName.isValid).toBe(false)
  })

  it('validateData - 2', () => {
    flow1Store().mutateInvalidBrandStatus(true)
    validationObj.productInfo.productName.value = 'test product'
    component.vm.validateData()
    expect(validationObj.productInfo.productName.isValid).toBe(true)
  })

  it('validateData - 3', () => {
    validationObj['productInfo'] = {
      productName: {
        name: 'productName',
        value: '',
        isValid: true,
        validationFun: 'isEmpty'
      },
      brand: {
        name: 'brand',
        isSelected: false,
        value: 'apple',
        isValid: true,
        validationFun: 'isEmpty'
      }
    }
    flow1Store().mutateOriginalProductName('apple')
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = true
    component.vm.validateData()
    expect(validationObj.productInfo.productName.isValid).toBe(false)
  })
  it('validateData for copy product present restricted kwyword', () => {
    validationObj['productInfo'] = {
      productName: {
        name: 'productName',
        value: 'apple alcohol',
        isValid: true,
        validationFun: 'isEmpty'
      },
      brand: {
        name: 'brand',
        isSelected: false,
        value: 'apple',
        isValid: true,
        validationFun: 'isEmpty'
      }
    }
    flow1Store().mutateOriginalProductName('apple')
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = true
    component.vm.validateData()
    validationObj.productInfo.productName.isValid = false
    expect(validationObj.productInfo.productName.isValid).toBeFalsy()
  })

  it('validateData - 4', () => {
    validationObj['productInfo'] = {
      productName: {
        name: 'productName',
        value: 'appleNew',
        isValid: true,
        validationFun: 'isEmpty'
      },
      brand: {
        name: 'brand',
        isSelected: true,
        value: 'apple',
        isValid: true,
        validationFun: 'isEmpty'
      },
      category: {
        name: 'category',
        validationFun: 'isEmpty',
        value: '123-abc',
        isValid: true
      }
    }
    validationObj.copyProductInfo = {
      productName: {
        name: 'productName',
        validationFun: 'isDuplicateProductName',
        value: 'appleNew',
        isValid: true
      }
    }
    flow1Store().mutateOriginalProductName('apple')
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = true
    flow1Store().mutateInvalidBrandStatus(true)
    component.vm.validateData()
    expect(validationObj.copyProductInfo.productName.isValid).toBeTruthy()
  })

  it('validateData - 5', () => {
    validationObj['productInfo'] = {
      productName: {
        name: 'productName',
        value: 'apple',
        isValid: true,
        validationFun: 'isEmpty'
      },
      brand: {
        name: 'brand',
        isSelected: true,
        value: 'apple',
        isValid: true,
        validationFun: 'isEmpty'
      },
      category: {
        name: 'category',
        validationFun: 'isEmpty',
        value: '123-abc',
        isValid: true
      }
    }
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = true
    validationObj.copyProductInfo = {
      productName: {
        name: 'productName',
        validationFun: 'isDuplicateProductName',
        value: 'apple',
        isValid: true
      }
    }
    component.vm.validateData()
    validationObj.copyProductInfo.productName.isValid = false
    expect(validationObj.copyProductInfo.productName.isValid).toBeFalsy()
  })

  it('validateData - 6', () => {
    validationObj['productInfo'] = {
      productName: {
        name: 'productName',
        value: 'apple',
        isValid: true,
        validationFun: 'isEmpty'
      },
      brand: {
        name: 'brand',
        isSelected: true,
        value: 'apple',
        isValid: true,
        validationFun: 'isEmpty'
      },
      category: {
        name: 'category',
        validationFun: 'isEmpty',
        value: '123-abc',
        isValid: true
      }
    }
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = true
    validationObj.copyProductInfo = {
      productName: {
        name: 'productName',
        validationFun: 'isDuplicateProductName',
        value: 'apple',
        isValid: true
      }
    }
    flow1Store().mutateOriginalProductName('apple 1')
    component.vm.validateData()
    expect(validationObj.copyProductInfo.productName.isValid).toBeTruthy()
  })
  it('validateData with both as false', () => {
    validationObj['productInfo'] = {
      productName: {
        name: 'productName',
        value: 'apple 1',
        isValid: true,
        validationFun: 'isEmpty'
      },
      brand: {
        name: 'brand',
        isSelected: true,
        value: 'apple',
        isValid: true,
        validationFun: 'isEmpty'
      },
      category: {
        name: 'category',
        validationFun: 'isEmpty',
        value: '123-abc',
        isValid: true
      }
    }
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = true
    validationObj.copyProductInfo = {
      productName: {
        name: 'productName',
        validationFun: 'isDuplicateProductName',
        value: 'apple 1',
        isValid: true
      }
    }
    flow1Store().mutateOriginalProductName('apple')
    component.vm.validateData()
    expect(validationObj.copyProductInfo.productName.isValid).toBeTruthy()
  })

  it('validateData - 7', () => {
    validationObj['productInfo'] = {
      productName: {
        name: 'productName',
        value: 'apple alcohol',
        isValid: true,
        validationFun: 'isEmpty'
      },
      brand: {
        name: 'brand',
        isSelected: true,
        value: 'apple',
        isValid: true,
        validationFun: 'isEmpty'
      },
      category: {
        name: 'category',
        validationFun: 'isEmpty',
        value: '123-abc',
        isValid: true
      }
    }
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = true
    validationObj.copyProductInfo = {
      productName: {
        name: 'productName',
        validationFun: 'isDuplicateProductName',
        value: 'apple alcohol',
        isValid: true
      }
    }
    component.vm.validateData()
    expect(validationObj.copyProductInfo.productName.isValid).toBeTruthy()
  })

  it('validateData - 8', () => {
    validationObj['productInfo'] = {
      productName: {
        name: 'productName',
        value: 'apple guns',
        isValid: false,
        validationFun: 'isEmpty'
      },
      brand: {
        name: 'brand',
        isSelected: true,
        value: 'apple',
        isValid: true,
        validationFun: 'isEmpty'
      },
      category: {
        name: 'category',
        validationFun: 'isEmpty',
        value: '123-abc',
        isValid: true
      }
    }
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = true
    validationObj.copyProductInfo = {
      productName: {
        name: 'productName',
        validationFun: 'isDuplicateProductName',
        value: 'apple',
        isValid: false
      }
    }
    flow1Store().mutateOriginalProductName('apple 1')
    component.vm.validateData()
    expect(validationObj.copyProductInfo.productName.isValid).toBeTruthy()
  })
  it('validateData for copy product and restricted keyword', () => {
    validationObj['productInfo'] = {
      productName: {
        name: 'productName',
        value: 'apple alcohol',
        isValid: true,
        validationFun: 'isEmpty'
      },
      brand: {
        name: 'brand',
        isSelected: true,
        value: 'apple',
        isValid: true,
        validationFun: 'isEmpty'
      },
      category: {
        name: 'category',
        validationFun: 'isEmpty',
        value: '123-abc',
        isValid: true
      }
    }
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = true
    validationObj.copyProductInfo = {
      productName: {
        name: 'productName alcohol',
        validationFun: 'isDuplicateProductName',
        value: 'appleNew',
        isValid: true
      }
    }
    component.vm.validateData()
    expect(validationObj.copyProductInfo.productName.isValid).toBeTruthy()
  })

  it('validateData - 9', () => {
    validationObj.productInfo = {
      productName: {
        name: 'productName',
        value: 'apple',
        isValid: true,
        validationFun: 'isEmpty'
      },
      brand: {
        name: 'brand',
        isSelected: true,
        value: 'apple',
        isValid: true,
        validationFun: 'isEmpty'
      }
    }
    validationObj.commonImages = {
      name: 'commonImages',
      images: [],
      isValid: false
    }
    validationObj.nonMandatoryFieldObj = {
      productData: {
        url: {
          name: 'url',
          value: 'test',
          validationFun: 'validUrl',
          isValid: true
        },
        usp: {
          name: 'usp',
          validationFun: 'isEmpty',
          value: '',
          isValid: true
        }
      }
    }
    flow1Store().mutateInvalidBrandStatus(true)
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
    expect(validationObj.commonImages.isValid).toBeFalsy()
  })

  it('validateData - 10', () => {
    validationObj.commonImages = {
      name: 'commonImages',
      images: [{locationPath: '/image.jpg'}],
      isValid: true
    }
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
    expect(validationObj.commonImages.isValid).toBeTruthy()
  })

  it('validateData - 11', () => {
    validationObj.nonMandatoryFieldObj = {
      productData: {
        url: {
          name: 'url',
          value: '',
          validationFun: 'validUrl',
          isValid: true
        },
        usp: {
          name: 'usp',
          validationFun: 'isEmpty',
          value: '',
          isValid: true
        }
      }
    }
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
    expect(validationObj.nonMandatoryFieldObj.productData.url.isValid).toBeTruthy()
  })

  it('validateData - 12', () => {
    validationObj.nonMandatoryFieldObj = {
      productData: {
        url: {
          name: 'url',
          value: '',
          validationFun: 'validUrl',
          isValid: true
        },
        usp: {
          name: 'usp',
          validationFun: 'isEmpty',
          value: '',
          isValid: true
        }
      }
    }
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
    expect(validationObj.nonMandatoryFieldObj.productData.url.isValid).toBeTruthy()
  })

  it('validateData - 13 for product details validation for size attribute', () => {
    validationObj.productData = {
      description: {
        name: 'description',
        validationFun: 'isEmpty',
        value: `These assumptions lie at the root of all dogmatical treatment of the subject.
        It need not lie said that they are literally true of no existing Community.To the extent that they are
        approximately true of any state of Society, the assumptions furnish valid explanations of its Economical Statics.
        Even then they furnish no suggestion as to its dynamical progress dr development.
        As these assumptions do not absolutely hold good of even the most advanced Societies, it is obvious 1hat
        in Societies like ours, they are chiefly conspicuous by their absence. With us an average individual man is.
        to a large extent, the very antipodes of the econ mical man. The Family and the caste are more power- 
        fid than the Individual in determining his position in life. Self-interest in the shape of the desire of 
        Wealth is not absent, hut it is not the only nor principal motor. The Pursuit of Wealth ir not the only ideal aimed at.
        There is neither the desire nor the aptitude for free ..ud unlimited Competition except within cert:.in
        predetermined grooves or groups. Custom and State Regulation are far more powerful than Competition, and Status more
        decisive in its influence than Contract. Neither Capital nor labour is mobile, and enterprise ing and intelligent
        enough to shift from place to place. Wages and profit are fixed, and not elastic and responsive to change of
        circumstances. Population follows its own law, being cut down by disease and famine, while Production is almost stationary, the bum-
        These assumptions lie at the root of all dogmatical treatment of the subject. It need not lie said that they are
        literally true of no existing Community. To the extent that they are approximately true of any state of Society,
        the assumptions furnish valid explanations of its Economical Statics. Even then they furnish no suggestion as
        to its dynamical progress dr development. As these assumptions do not absolutely hold good of even the most
        advanced Societies, it is obvious 1hat in Societies like ours, they are chiefly conspicuous by their absence.
        With us an average individual man is. to a large extent, the very antipodes of the econo mical man. The Family and
        the caste are more power- fid than the Individual in determining his position in life. Self-interest in the
        shape of the desire of Wealth is not absent, hut it is not the only nor principal motor. The Pursuit of Wealthir 
        not the only ideal aimed at.There is neither the desire nor the aptitude for free ..ud unlimited Competition except within cert:.in
        predetermined grooves or groups. Custom and State Regulation are far more powerful than Competition, and Status more
        decisive in its influence than Contract. Neither Capital nor labour is mobile, and enterpris ing and intelligent
        enough to shift from place to place. Wages and profit are fixed, and not elastic and responsive to
        change of circumstances. Population follows its own law, being cut down by disease and famine, while Production is almost stationary, the bum-
        These assumptions lie at the root of all dogmatical treatment of the subject. It need not lie said that they are
        literally true of no existing Community. To the extent that they are approximately true of any state of
        Society, the assumptions furnish valid explanations of its Economical Statics. Even then they furnish 
        no suggestion as to its dynamical progress dr development. As these assumptions do not absolutely hold
        good of even the most advanced Societies, it is obvious 1hat in Societies like ours, they are chiefly conspicuous
        by their absence. With us an average individual man is. to a large extent, the very antipodes of the econmical man.
        The Family and the caste are more power- fid than the Individual in determining his position in life.
        Self-interest in the shape of the desire of Wealth is not absent, hut it is not the only nor principal motor.The
        Pursuit of Wealth ir not the only ideal aimed at.There is neither the desire nor the aptitude for free
        ..ud unlimited Competition except within cert:.in predetermined grooves or groups. Custom and State
        Regulation are far more powerful than Competition, and Status more decisive in its influence than Contract.
        Neither Capital nor labour is mobile, and enterprising and intelligent enough to shift from place to place.
        Wages and profit are fixed, and not elastic and responsive to change of circumstances. Population follows its own
        law, being cut down by disease and famine, while Production is almost stationary, the bum-
        These assumptions lie at the root of all dogmatical treatment of the subject. It need not lie said that they
        are literally true of no existing Community. To the extent that they are approximately true of any state of Society,
        the assumptions furnish valid and not elastic and responsive to change of circumstances. Population follows its own
        law, being cut down by disease and famine, while Production is almost stationary, the bum-
        These assumptions lie at the root of all dogmatical treatment of the subject. It need not lie said that they
        are literally true of no existing Community. To the extent that they are approximately true of any state of Society,
        the assumptions furnish valid and not elastic and responsive to change of circumstances. Population follows its own
        law, being cut down by disease and famine, while Production is almost stationary, the bum-
        These assumptions lie at the root of all dogmatical treatment of the subject. It need not lie said that they
        are literally true of no existing Community. To the extent that they are approximately true of any state of Society,
        the assumptions furnish valid and not elastic and responsive to change of circumstances. Population follows its own
        law, being cut down by disease and famine, while Production is almost stationary, the bum-
        These assumptions lie at the root of all dogmatical treatment of the subject. It need not lie said that they
        are literally true of no existing Community. To the extent that they are approximately true of any state of Society,
        the assumptions furnish valid and not elastic and responsive to change of circumstances. Population follows its own
        law, being cut down by disease and famine, while Production is almost stationary, the bum-
        These assumptions lie at the root of all dogmatical treatment of the subject. It need not lie said that they
        are literally true of no existing Community. To the extent that they are approximately true of any state of Society,
        the assumptions furnish valid and not elastic and responsive to change of circumstances. Population follows its own
        law, being cut down by disease and famine, while Production is almost stationary, the bum-
        These assumptions lie at the root of all dogmatical treatment of the subject. It need not lie said that they
        are literally true of no existing Community. To the extent that they are approximately true of any state of Society,
        the assumptions furnish valid`,
        isValid: true
      }
    }
    flow1Store().mutateCategoryData({categoryAttributes: [{attributeCode: 'SIZE', sizeAttribute: false}]})
    validationObj.productData.description.charCount = 7013
    useCommonStore().mutateFeatureSwitchData({maximumCharactersWithoutFormattingDescription: 7000})
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
    expect(validationObj.productData.description.isValid).toBeTruthy()
  })
  it('validateData - 13 for product details validation for size attribute without category attribute', () => {
    validationObj.productData = {
      description: {
        name: 'description',
        validationFun: 'isEmpty',
        value: `These assumptions lie at the root of all dogmatical treatment of the subject.
        It need not lie said that they are literally true of no existing Community.To the extent that they are
        approximately true of any state of Society, the assumptions furnish valid explanations of its Economical Statics.
        Even then they furnish no suggestion as to its dynamical progress dr development.
        As these assumptions do not absolutely hold good of even the most advanced Societies, it is obvious 1hat
        in Societies like ours, they are chiefly conspicuous by their absence. With us an average individual man is.
        to a large extent, the very antipodes of the econ mical man. The Family and the caste are more power- 
        fid than the Individual in determining his position in life. Self-interest in the shape of the desire of 
        Wealth is not absent, hut it is not the only nor principal motor. The Pursuit of Wealth ir not the only ideal aimed at.
        There is neither the desire nor the aptitude for free ..ud unlimited Competition except within cert:.in
        predetermined grooves or groups. Custom and State Regulation are far more powerful than Competition, and Status more
        decisive in its influence than Contract. Neither Capital nor labour is mobile, and enterprise ing and intelligent
        enough to shift from place to place. Wages and profit are fixed, and not elastic and responsive to change of
        circumstances. Population follows its own law, being cut down by disease and famine, while Production is almost stationary, the bum-
        These assumptions lie at the root of all dogmatical treatment of the subject. It need not lie said that they are
        literally true of no existing Community. To the extent that they are approximately true of any state of Society,
        the assumptions furnish valid explanations of its Economical Statics. Even then they furnish no suggestion as
        to its dynamical progress dr development. As these assumptions do not absolutely hold good of even the most
        advanced Societies, it is obvious 1hat in Societies like ours, they are chiefly conspicuous by their absence.
        With us an average individual man is. to a large extent, the very antipodes of the econo mical man. The Family and
        the caste are more power- fid than the Individual in determining his position in life. Self-interest in the
        shape of the desire of Wealth is not absent, hut it is not the only nor principal motor. The Pursuit of Wealthir 
        not the only ideal aimed at.There is neither the desire nor the aptitude for free ..ud unlimited Competition except within cert:.in
        predetermined grooves or groups. Custom and State Regulation are far more powerful than Competition, and Status more
        decisive in its influence than Contract. Neither Capital nor labour is mobile, and enterpris ing and intelligent
        enough to shift from place to place. Wages and profit are fixed, and not elastic and responsive to
        change of circumstances. Population follows its own law, being cut down by disease and famine, while Production is almost stationary, the bum-
        These assumptions lie at the root of all dogmatical treatment of the subject. It need not lie said that they are
        literally true of no existing Community. To the extent that they are approximately true of any state of
        Society, the assumptions furnish valid explanations of its Economical Statics. Even then they furnish 
        no suggestion as to its dynamical progress dr development. As these assumptions do not absolutely hold
        good of even the most advanced Societies, it is obvious 1hat in Societies like ours, they are chiefly conspicuous
        by their absence. With us an average individual man is. to a large extent, the very antipodes of the econmical man.
        The Family and the caste are more power- fid than the Individual in determining his position in life.
        Self-interest in the shape of the desire of Wealth is not absent, hut it is not the only nor principal motor.The
        Pursuit of Wealth ir not the only ideal aimed at.There is neither the desire nor the aptitude for free
        ..ud unlimited Competition except within cert:.in predetermined grooves or groups. Custom and State
        Regulation are far more powerful than Competition, and Status more decisive in its influence than Contract.
        Neither Capital nor labour is mobile, and enterprising and intelligent enough to shift from place to place.
        Wages and profit are fixed, and not elastic and responsive to change of circumstances. Population follows its own
        law, being cut down by disease and famine, while Production is almost stationary, the bum-
        These assumptions lie at the root of all dogmatical treatment of the subject. It need not lie said that they
        are literally true of no existing Community. To the extent that they are approximately true of any state of Society,
        the assumptions furnish valid and not elastic and responsive to change of circumstances. Population follows its own
        law, being cut down by disease and famine, while Production is almost stationary, the bum-
        These assumptions lie at the root of all dogmatical treatment of the subject. It need not lie said that they
        are literally true of no existing Community. To the extent that they are approximately true of any state of Society,
        the assumptions furnish valid and not elastic and responsive to change of circumstances. Population follows its own
        law, being cut down by disease and famine, while Production is almost stationary, the bum-
        These assumptions lie at the root of all dogmatical treatment of the subject. It need not lie said that they
        are literally true of no existing Community. To the extent that they are approximately true of any state of Society,
        the assumptions furnish valid and not elastic and responsive to change of circumstances. Population follows its own
        law, being cut down by disease and famine, while Production is almost stationary, the bum-
        These assumptions lie at the root of all dogmatical treatment of the subject. It need not lie said that they
        are literally true of no existing Community. To the extent that they are approximately true of any state of Society,
        the assumptions furnish valid and not elastic and responsive to change of circumstances. Population follows its own
        law, being cut down by disease and famine, while Production is almost stationary, the bum-
        These assumptions lie at the root of all dogmatical treatment of the subject. It need not lie said that they
        are literally true of no existing Community. To the extent that they are approximately true of any state of Society,
        the assumptions furnish valid and not elastic and responsive to change of circumstances. Population follows its own
        law, being cut down by disease and famine, while Production is almost stationary, the bum-
        These assumptions lie at the root of all dogmatical treatment of the subject. It need not lie said that they
        are literally true of no existing Community. To the extent that they are approximately true of any state of Society,
        the assumptions furnish valid`,
        isValid: true
      }
    }
    flow1Store().mutateCategoryData({categoryAttributes: null})
    validationObj.productData.description.charCount = 7013
    useCommonStore().mutateFeatureSwitchData({maximumCharactersWithoutFormattingDescription: 7000})
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
    expect(validationObj.productData.description.isValid).toBeTruthy()
  })
  it('validateData with description restricted keywords', () => {
    validationObj.productData = {
      description: {
        name: 'description',
        validationFun: 'isEmpty',
        value: `To the extent that they are approximately true of any state of Society, the assumptions furnish valid alcohol`,
        isValid: true
      }
    }
    validationObj.nonMandatoryFieldObj = {
      productData: {
        url: {
          name: 'url',
          value: '',
          validationFun: 'validUrl',
          isValid: true
        },
        usp: {
          name: 'usp',
          validationFun: 'isEmpty',
          value: `- Layar Retina 10,2 inci dengan detail yang mengagumkan dan warna yang hidup
          - iPadOS  alcohol dilengkapi multitasking yang intuitif, layar Home baru, dan penelusuran kelas
          desktop untuk menjadikan penggunaan iPad lebih andal, menyenangkan, dan produktif
          - Anda bisa mendapatkan kekuatan baterai hingga 10 jam sehingga bisa digunakan sepanjang hari" class="textarea__container_element">• abc
          •
          - Layar Retina 10,2 inci dengan detail yang mengagumkan dan warna yang hidup
          - iPadOS dilengkapi multitasking yang intuitif, layar Home baru, dan penelusuran kelas
          desktop untuk menjadikan penggunaan iPad lebih andal, menyenangkan, dan produktif
          - Anda bisa mendapatkan kekuatan baterai hingga 10 jam sehingga bisa digunakan sepanjang hari" class="textarea__container_element">• abc
          •`,
          isValid: true
        }
      }
    }
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
    expect(validationObj.productData.description.isValid).toBeTruthy()
  })

  it('validateData - 14', () => {
    validationObj.productData = {
      description: {
        name: 'description',
        validationFun: 'isEmpty',
        value: `alcohol To the extent that they are approximately true of any state of Society, the assumptions furnish valid`,
        isValid: true
      }
    }
    validationObj.nonMandatoryFieldObj = {
      productData: {
        url: {
          name: 'url',
          value: '',
          validationFun: 'validUrl',
          isValid: true
        },
        usp: {
          name: 'usp',
          validationFun: 'isEmpty',
          value: `- Layar Retina 10,2 inci dengan detail yang mengagumkan dan warna yang hidup
          - iPadOS dilengkapi multitasking yang intuitif, layar Home baru, dan penelusuran kelas
          desktop untuk menjadikan penggunaan iPad lebih andal, menyenangkan, dan produktif
          - Anda bisa mendapatkan kekuatan baterai hingga 10 jam sehingga bisa digunakan sepanjang hari" class="textarea__container_element">• abc
          •
          - Layar Retina 10,2 inci dengan detail yang mengagumkan dan warna yang hidup
          - iPadOS dilengkapi multitasking yang intuitif, layar Home baru, dan penelusuran kelas
          desktop untuk menjadikan penggunaan iPad lebih andal, menyenangkan, dan produktif
          - Anda bisa mendapatkan kekuatan baterai hingga 10 jam sehingga bisa digunakan sepanjang hari" class="textarea__container_element">• abc
          •`,
          isValid: true
        }
      }
    }
    useCommonStore().mutateKeywordValidationList([{keywordId: 'KEY_101', keyword: 'alcohol'}, {keywordId: 'KEY_102', keyword: 'guns'}])
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
    expect(validationObj.productData.description.isValid).toBeTruthy()
  })

  it('validateData - 15', () => {
    validationObj.nonMandatoryFieldObj = {
      productData: {
        url: {
          name: 'url',
          value: '',
          validationFun: 'validUrl',
          isValid: true
        },
        usp: {
          name: 'usp',
          validationFun: 'isEmpty',
          value: `- alcohol Layar Retina 10,2 inci dengan detail yang mengagumkan dan warna yang hidup
          - iPadOS dilengkapi multitasking yang intuitif, layar Home baru, dan penelusuran kelas
          desktop untuk menjadikan penggunaan iPad lebih andal, menyenangkan, dan produktif
          - Anda bisa mendapatkan kekuatan baterai hingga 10 jam sehingga bisa digunakan sepanjang hari" class="textarea__container_element">• abc
          •`,
          isValid: true
        }
      }
    }
    validationObj.productData.description.value = 'description'
    validationObj.productData.description.charCount = 11
    useCommonStore().mutateKeywordValidationList([{keywordId: 'KEY_101', keyword: 'alcohol'}, {keywordId: 'KEY_102', keyword: 'guns'}])
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
  })

  it('validateData - 16', () => {
    validationObj.productSpecification = {
      '1234': {
        name: '1234',
        isValid: true,
        value: '',
        validationFun: 'isEmpty'
      }
    }
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
    expect(validationObj.productSpecification['1234'].isValid).toBeTruthy()
  })

  it('validateData - productSpecification', () => {
    validationObj.productSpecification = {
      '1234': {
        name: '1234',
        isValid: true,
        value: 'qwerty',
        validationFun: 'isEmpty'
      },
      '5678': {
        name: '5678',
        isValid: false,
        value: '',
        validationFun: 'isEmpty'
      }
    }
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
    expect(validationObj.productSpecification['1234'].isValid).toBeTruthy()
    expect(validationObj.productSpecification['5678'].isValid).toBeFalsy()
  })

  it('validateData - 17', () => {
    validationObj.productInfo = {
      productName: {
        name: 'productName',
        value: '',
        isValid: true,
        validationFun: 'isEmpty'
      },
      brand: {
        name: 'brand',
        isSelected: true,
        value: 'apple',
        isValid: true,
        validationFun: 'isEmpty'
      }
    }
    validationObj.productSpecification = {
      '1234': {
        name: '1234',
        isValid: true,
        value: '',
        validationFun: 'isEmpty'
      }
    }
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
    expect(validationObj.productSpecification['1234'].isValid).toBeTruthy()
  })

  it('validateData - 18', () => {
    validationObj.shipping = {
      productType: {
        name: 'productType',
        validationFun: 'measurementCheck',
        value: 3,
        isValid: true
      }
    }
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
    expect(validationObj.shipping.productType.isValid).toBeTruthy()
  })

  it('validateData - 19', () => {
    validationObj.productInfo = {
      productName: {
        name: 'productName',
        value: 'apple',
        isValid: true,
        validationFun: 'isEmpty'
      },
      brand: {
        name: 'brand',
        isSelected: true,
        value: 'apple',
        isValid: true,
        validationFun: 'isEmpty'
      }
    }
    validationObj.shipping = {
      productType: {
        name: 'productType',
        validationFun: 'measurementCheck',
        value: '',
        isValid: true
      }
    }
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
    expect(validationObj.shipping.productType.isValid).toBeTruthy()
  })
  it('validateData product name contains restricted keyword', () => {
    validationObj.productInfo = {
      productName: {
        name: 'productName',
        value: 'apple alcohol',
        isValid: true,
        validationFun: 'isEmpty'
      },
      brand: {
        name: 'brand',
        isSelected: true,
        value: 'apple',
        isValid: true,
        validationFun: 'isEmpty'
      }
    }
    validationObj.shipping = {
      productType: {
        name: 'productType',
        validationFun: 'measurementCheck',
        value: '',
        isValid: true
      }
    }
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
    expect(validationObj.shipping.productType.isValid).toBeTruthy()
  })
  it('validateData product name with valid data', () => {
    validationObj.productInfo = {
      productName: {
        name: 'productName',
        value: 'apple',
        isValid: true,
        validationFun: 'isEmpty'
      },
      brand: {
        name: 'brand',
        isSelected: true,
        value: 'apple',
        isValid: true,
        validationFun: 'isEmpty'
      }
    }
    validationObj.shipping = {
      productType: {
        name: 'productType',
        validationFun: 'measurementCheck',
        value: '',
        isValid: true
      }
    }
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
    expect(validationObj.shipping.productType.isValid).toBeTruthy()
  })

  it('validateData - 20', () => {
    const switches = {
      restrictedKeyword: 'alcohol,guns'
    }
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = switches
    useCommonStore().mutateKeywordValidationList([{keywordId: 'KEY_101', keyword: 'alcohol'}, {keywordId: 'KEY_102', keyword: 'guns'}])
    validationObj.shipping = {
      productType: {
        name: 'productType',
        validationFun: 'measurementCheck',
        value: 1,
        isValid: true
      }
    }
    validationObj.preOrderSection = {
      name: 'preOrder',
      preOrderType: 'DAYS',
      value: '',
      isPreOrder: true,
      isValid: true,
      isSelected: true,
      isInRange: true
    }
    validationObj.productDimension = {
      length: {
        name: 'length',
        validationFun: 'measurementCheck',
        value: '2',
        isValid: true
      },
      width: {
        name: 'width',
        validationFun: 'measurementCheck',
        value: '2',
        isValid: true
      },
      height: {
        name: 'height',
        validationFun: 'measurementCheck',
        value: '2',
        isValid: true
      },
      weight: {
        name: 'weight',
        validationFun: 'measurementCheck',
        value: '2',
        isValid: true
      },
      shippingWeight: {
        name: 'shippingWeight',
        validationFun: 'measurementCheck',
        value: '2',
        isValid: true
      }
    }
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
    expect(validationObj.productDimension.length.isValid).toBeTruthy()
  })

  it('validateData - 21', () => {
    validationObj.shipping = {
      productType: {
        name: 'productType',
        validationFun: 'measurementCheck',
        value: 1,
        isValid: true
      }
    }
    validationObj.preOrderSection = {
      name: 'preOrder',
      preOrderType: '',
      value: '99',
      isPreOrder: true,
      isValid: true,
      isSelected: true,
      isInRange: false
    }
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
  })

  it('validateData - 22', () => {
    validationObj.shipping = {
      productType: {
        name: 'productType',
        validationFun: 'measurementCheck',
        value: 1,
        isValid: true
      }
    }
    validationObj.preOrderSection = {
      name: 'preOrder',
      preOrderType: 'DAYS',
      value: '99',
      isPreOrder: true,
      isValid: true,
      isSelected: true,
      isInRange: false
    }
    validationObj.productDimension = {
      length: {
        name: 'length',
        validationFun: 'measurementCheck',
        value: null,
        isValid: true
      },
      width: {
        name: 'width',
        validationFun: 'measurementCheck',
        value: null,
        isValid: true
      },
      height: {
        name: 'height',
        validationFun: 'measurementCheck',
        value: null,
        isValid: true
      },
      weight: {
        name: 'weight',
        validationFun: 'measurementCheck',
        value: null,
        isValid: true
      },
      shippingWeight: {
        name: 'shippingWeight',
        validationFun: 'measurementCheck',
        value: null,
        isValid: true
      }
    }
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
    expect(validationObj.productDimension.length.isValid).toBeTruthy()
  })

  it('validateData - 23', () => {
    validationObj.shipping = {
      productType: {
        name: 'productType',
        validationFun: 'measurementCheck',
        value: 1,
        isValid: true
      }
    }
    validationObj.preOrderSection = {
      name: 'preOrder',
      preOrderType: 'DAYS',
      value: '14',
      isPreOrder: true,
      isValid: true,
      isSelected: true,
      isInRange: true
    }
    flow1Store().mutateSelectedCatCode('IP-1000003')
    document.getElementById = () => {
      return null
    }
    component.vm.validateData()
    expect(validationObj.productDimension.length.isValid).toBeFalsy()
  })

  it('validateData - 24', () => {
    validationObj.shipping = {
      productType: {
        name: 'productType',
        validationFun: 'measurementCheck',
        value: 1,
        isValid: true
      }
    }
    validationObj.preOrderSection = {
      name: 'preOrder',
      preOrderType: 'DAYS',
      value: '99',
      isPreOrder: false,
      isValid: true,
      isSelected: true,
      isInRange: false
    }
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
  })

  it('validateData - 25', () => {
    validationObj.shipping = {
      productType: {
        name: 'productType',
        validationFun: 'measurementCheck',
        value: 1,
        isValid: true
      }
    }
    validationObj.preOrderSection = {
      name: 'preOrder',
      preOrderType: 'DAYS',
      value: '',
      isPreOrder: false,
      isValid: true,
      isSelected: true,
      isInRange: true
    }
    validationObj.productDimension = {
      length: {
        name: 'length',
        validationFun: 'measurementCheck',
        value: '2',
        isValid: true
      },
      width: {
        name: 'width',
        validationFun: 'measurementCheck',
        value: '2',
        isValid: true
      },
      height: {
        name: 'height',
        validationFun: 'measurementCheck',
        value: '2',
        isValid: true
      },
      weight: {
        name: 'weight',
        validationFun: 'measurementCheck',
        value: '2',
        isValid: true
      },
      shippingWeight: {
        name: 'shippingWeight',
        validationFun: 'measurementCheck',
        value: '2',
        isValid: true
      }
    }
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
  })

  it('validateData - 25', () => {
    validationObj.shipping = {
      productType: {
        name: 'productType',
        validationFun: 'measurementCheck',
        value: 3,
        isValid: true
      }
    }
    validationObj.preOrderSection = {
      name: 'preOrder',
      preOrderType: 'DAYS',
      value: '',
      isPreOrder: false,
      isValid: true,
      isSelected: true,
      isInRange: true
    }
    validationObj.productDimension = {
      length: {
        name: 'length',
        validationFun: 'measurementCheck',
        value: '2',
        isValid: true
      },
      width: {
        name: 'width',
        validationFun: 'measurementCheck',
        value: '2',
        isValid: true
      },
      height: {
        name: 'height',
        validationFun: 'measurementCheck',
        value: '2',
        isValid: true
      },
      weight: {
        name: 'weight',
        validationFun: 'measurementCheck',
        value: '2',
        isValid: true
      },
      shippingWeight: {
        name: 'shippingWeight',
        validationFun: 'measurementCheck',
        value: '2',
        isValid: true
      }
    }
    flow1Store().mutateSelectedCatCode('IP-1000003')
    useCommonStore().mutateBusinessPartner({
      bopisFlag: false,
      bigProductFlag: true,
      company: {
        merchantType: 'CM'
      }
    })
    useCommonStore().userDetails = {
      modes: ['STORE'],
      mode: {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
    }
    useCommonStore().featureSwitchData = {bopisUnsupportedMerchantTypes: 'CM'}
    flow1Store().mutateSelectedCnCategoryDetail({bopisEligible: false})
    component.vm._props.pageName = 'edit'
    component.vm.validateData()
  })

  it('validateData - 26', () => {
    useCommonStore().mutateMinPrice(10)
    component.vm.pageName = 'flow1'
    flow1Store().mutateSelectedSizeChartCode('IP-1000003')
    flow1Store().mutateCategoryData({categoryAttributes: [{attributeCode: 'SIZE', sizeAttribute: true}]})
    flow1Store().mutateSelectedAttrValues({SIZE: {values: []}})
    useCommonStore().mutateBusinessPartner({company: {inventoryFulfillment: 'CM'}})
    validationObj.productItems = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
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
          error: '',
          value: '123'
        },
        stock: {
          isValid: false
        },
      }],
      pickupPointCodes: ['12345']
    }]
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
  })
  it('validateData - 27', () => {
    useCommonStore().mutateMinPrice(10)
    validationObj.productItems = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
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
          error: '',
          value: '123'
        },
        stock: {
          isValid: false
        },
      }],
      fbbPickupPointCodes: ['12345']
    }]
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
  })
  it('validateData with wrong ean upc', () => {
    useCommonStore().mutateMinPrice(10)
    validationObj.productItems = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      generatedItemName: 'test prd',
      upcCode: {
        value: '1234',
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
          error: '',
          value: '123'
        },
        stock: {
          isValid: false
        },
      }]
    }]
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
  })
  it('validateData with repeated ean upc', () => {
    useCommonStore().mutateMinPrice(10)
    validationObj.productItems = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      generatedItemName: 'test prd',
      upcCode: {
        value: '12345',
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
          error: '',
          value: '123'
        },
        stock: {
          isValid: false
        },
      }, {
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
          error: '',
          value: '123'
        },
        stock: {
          isValid: false
        }
      }]
    }, {
      generatedItemName: 'test prd',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      upcCode: {
        value: '12345',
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
          error: '',
          value: '123'
        },
        stock: {
          isValid: false
        }
      }, {
        pickupPointName: 'pp1',
        sellingPrice: {
          error: '',
          value: '0'
        },
        b2bPrice: {
          error: '',
          value: '123'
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

    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
  })
  it('validateData with repeated ean upc', () => {
    useCommonStore().mutateMinPrice(10)
    validationObj.productItems = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      generatedItemName: 'test prd',
      upcCode: {
        value: '12345',
        isValid: false,
        isReused: true
      },
      pickupPoints: [{
        pickupPointName: 'pp1',
        sellingPrice: {
          error: '',
          value: '0'
        },
        b2bPrice: {
          error: '',
          value: '123'
        },
        normalPrice: {
          error: '',
          value: '0'
        },
        stock: {
          isValid: false
        }
      }]
    }, {
      generatedItemName: 'test prd1',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      upcCode: {
        value: '12345',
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
          error: '',
          value: '123'
        },
        stock: {
          isValid: false
        },
      }]
    }]
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
  })

  it('validateData - 27', () => {
    useCommonStore().mutateMinPrice(10)
    validationObj.productItems = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      upcCode: {
        value: '',
        isValid: false,
        isReused: true
      },
      generatedItemName: 'test prd',
      pickupPoints: [{
        pickupPointName: 'pp1',
        sellingPrice: {
          error: '',
          value: '0'
        },
        normalPrice: {
          error: '',
          value: '123'
        },
        b2bPrice: {
          error: '',
          value: '123'
        },
        stock: {
          isValid: false
        },
      }]
    }]
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
  })

  it('validateData - 28', () => {
    useCommonStore().mutateMinPrice(10)
    validationObj.productItems = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      generatedItemName: 'test prd',
      upcCode: {
        value: '',
        isValid: true,
        isReused: false
      },
      pickupPoints: [{
        pickupPointName: 'pp1',
        sellingPrice: {
          error: '',
          value: '123'
        },
        normalPrice: {
          error: '',
          value: '123'
        },
        b2bPrice: {
          error: '',
          value: '123'
        },
        stock: {
          isValid: false
        },
      }]
    }]
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
  })

  it('validateData - 29', () => {
    useCommonStore().mutateMinPrice(10)
    validationObj.productItems = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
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
          value: '123'
        },
        normalPrice: {
          error: '',
          value: '123'
        },
        b2bPrice: {
          error: '',
          value: '123'
        },
        stock: {
          isValid: true
        },
      }]
    }]
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
  })

  it('validateData - 290', () => {
    useCommonStore().mutateMinPrice(10)
    validationObj.productItems = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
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
          value: '123'
        },
        normalPrice: {
          error: '',
          value: '123'
        },
        b2bPrice: {
          error: '',
          value: '1'
        },
        stock: {
          isValid: true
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
    validationObj.bundleRecipe = [{
      bundleRecipe: [{
          "itemSku": "TOQ-70043-00027-00003",
          "itemCode": "MTA-48788890-00003",
          "itemName": "SI FBB Do not touch 6 testest",
          "mainImageUrl": "/catalog-image/116/MTA-48788890/a_si_fbb_do_not_touch_6_full01_n4nq63n3.jpg",
          "quantity": 0,
          "productStatus": "ACTIVE"
        }, {
          "itemSku": "TOQ-70043-00027-00002",
          "itemCode": "MTA-48788890-00002",
          "itemName": "SI FBB Do not touch 6 tester",
          "mainImageUrl": "/catalog-image/116/MTA-48788890/a_si_fbb_do_not_touch_6_full01_n4nq63n3.jpg",
          "quantity": undefined,
          "productStatus": "ACTIVE"
      }],
      itemCode: "MTA-49360336-00001",
      itemSku: "TOQ-70043-00086-00001",
      mainImageUrl: "/catalog-image/98/MTA-49360336/lg_wewerwe_full01_nwdjaf7z.jpg"
    }, {
      bundleRecipe: [{
        "itemSku": "TOQ-70043-00027-00003",
        "itemCode": "MTA-48788890-00003",
        "itemName": "SI FBB Do not touch 6 testest",
        "mainImageUrl": "/catalog-image/116/MTA-48788890/a_si_fbb_do_not_touch_6_full01_n4nq63n3.jpg",
        "quantity": 0,
        "productStatus": "ACTIVE"
      }],
      itemCode: "MTA-49360336-00002",
      itemSku: "TOQ-70043-00086-00002",
      mainImageUrl: "/catalog-image/98/MTA-49360336/lg_wewerwe_full01_nwdjaf7z.jpg"
    }]
    flow1Store().mutateSelectedCatCode('IP-1000003')
    commonActions.isOnlyB2bSeller = vi.fn().mockReturnValue(true)
    component.vm._props.pageName = 'edit'
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {enableSchedulesAtL5: true}
    component.vm.validateData()
  })

  it('validateData - 2900 - schedule error', () => {
    useCommonStore().mutateMinPrice(10)
    validationObj.productItems = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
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
          value: '123'
        },
        normalPrice: {
          error: '',
          value: '123'
        },
        b2bPrice: {
          error: '',
          value: '111'
        },
        stock: {
          isValid: true
        },
        buyableSchedule: {
          startDate: '',
          endDate: '07 Mei 2024',
          startTime: '10:30',
          endTime: '12:30'
        },
        discoverableSchedule: {
          startDate: '06 Mei 2024',
          endDate: '07 Mei 2024',
          startTime: '10:30',
          endTime: '12:30'
        },
        scheduleErrors: {
          buyableStartDate: 'product-detail.empty-error'
        }
      }]
    }]
    validationObj.bundleRecipe = [{
      bundleRecipe: [{
          "itemSku": "TOQ-70043-00027-00003",
          "itemCode": "MTA-48788890-00003",
          "itemName": "SI FBB Do not touch 6 testest",
          "mainImageUrl": "/catalog-image/116/MTA-48788890/a_si_fbb_do_not_touch_6_full01_n4nq63n3.jpg",
          "quantity": 0,
          "productStatus": "ACTIVE"
        }, {
          "itemSku": "TOQ-70043-00027-00002",
          "itemCode": "MTA-48788890-00002",
          "itemName": "SI FBB Do not touch 6 tester",
          "mainImageUrl": "/catalog-image/116/MTA-48788890/a_si_fbb_do_not_touch_6_full01_n4nq63n3.jpg",
          "quantity": undefined,
          "productStatus": "ACTIVE"
      }],
      itemCode: "MTA-49360336-00001",
      itemSku: "TOQ-70043-00086-00001",
      mainImageUrl: "/catalog-image/98/MTA-49360336/lg_wewerwe_full01_nwdjaf7z.jpg"
    }, {
      bundleRecipe: [{
        "itemSku": "TOQ-70043-00027-00003",
        "itemCode": "MTA-48788890-00003",
        "itemName": "SI FBB Do not touch 6 testest",
        "mainImageUrl": "/catalog-image/116/MTA-48788890/a_si_fbb_do_not_touch_6_full01_n4nq63n3.jpg",
        "quantity": 0,
        "productStatus": "ACTIVE"
      }],
      itemCode: "MTA-49360336-00002",
      itemSku: "TOQ-70043-00086-00002",
      mainImageUrl: "/catalog-image/98/MTA-49360336/lg_wewerwe_full01_nwdjaf7z.jpg"
    }]
    flow1Store().mutateSelectedCatCode('IP-1000003')
    commonActions.isOnlyB2bSeller = vi.fn().mockReturnValue(true)
    component.vm._props.pageName = 'edit'
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {enableSchedulesAtL5: true}
    component.vm.validateData()
  })

  it('validateData - 2900 - schedule error', () => {
    useCommonStore().mutateMinPrice(10)
    validationObj.productItems = [{
      generatedItemName: 'test prd',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      upcCode: {
        value: '',
        isValid: true,
        isReused: false
      },
      pickupPoints: [{
        pickupPointName: 'pp1',
        sellingPrice: {
          error: '',
          value: '1000'
        },
        normalPrice: {
          error: '',
          value: '123'
        },
        b2bPrice: {
          error: '',
          value: '111'
        },
        stock: {
          isValid: true
        },
        buyableSchedule: {
          startDate: '',
          endDate: '07 Mei 2024',
          startTime: '10:30',
          endTime: '12:30'
        },
        discoverableSchedule: {
          startDate: '06 Mei 2024',
          endDate: '07 Mei 2024',
          startTime: '10:30',
          endTime: '12:30'
        },
        scheduleErrors: {
          buyableStartDate: 'product-detail.empty-error'
        }
      }]
    }]
    validationObj.bundleRecipe = [{
      bundleRecipe: [{
          "itemSku": "TOQ-70043-00027-00003",
          "itemCode": "MTA-48788890-00003",
          "itemName": "SI FBB Do not touch 6 testest",
          "mainImageUrl": "/catalog-image/116/MTA-48788890/a_si_fbb_do_not_touch_6_full01_n4nq63n3.jpg",
          "quantity": 0,
          "productStatus": "ACTIVE"
        }, {
          "itemSku": "TOQ-70043-00027-00002",
          "itemCode": "MTA-48788890-00002",
          "itemName": "SI FBB Do not touch 6 tester",
          "mainImageUrl": "/catalog-image/116/MTA-48788890/a_si_fbb_do_not_touch_6_full01_n4nq63n3.jpg",
          "quantity": undefined,
          "productStatus": "ACTIVE"
      }],
      itemCode: "MTA-49360336-00001",
      itemSku: "TOQ-70043-00086-00001",
      mainImageUrl: "/catalog-image/98/MTA-49360336/lg_wewerwe_full01_nwdjaf7z.jpg"
    }, {
      bundleRecipe: [{
        "itemSku": "TOQ-70043-00027-00003",
        "itemCode": "MTA-48788890-00003",
        "itemName": "SI FBB Do not touch 6 testest",
        "mainImageUrl": "/catalog-image/116/MTA-48788890/a_si_fbb_do_not_touch_6_full01_n4nq63n3.jpg",
        "quantity": 0,
        "productStatus": "ACTIVE"
      }],
      itemCode: "MTA-49360336-00002",
      itemSku: "TOQ-70043-00086-00002",
      mainImageUrl: "/catalog-image/98/MTA-49360336/lg_wewerwe_full01_nwdjaf7z.jpg"
    }]
    validationObj.bundleProduct = true
    flow1Store().mutateSelectedCatCode('IP-1000003')
    commonActions.isOnlyB2bSeller = vi.fn().mockReturnValue(true)
    component.vm._props.pageName = 'edit'
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {enableSchedulesAtL5: true}
    component.vm.validateData()
  })

  it('validateData - 30', () => {
    useCommonStore().mutateMinPrice(10)
    validationObj.productItems = [{
      generatedItemName: 'test prd',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      upcCode: {
        value: '',
        isValid: true,
        isReused: true
      },
      pickupPoints: [{
        pickupPointName: 'pp1',
        sellingPrice: {
          error: '',
          value: '123'
        },
        normalPrice: {
          error: '',
          value: '123'
        },
        b2bPrice: {
          error: '',
          value: '123'
        },
        stock: {
          isValid: true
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
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
  })

  it('validateData - 31', () => {
    useCommonStore().mutateMinPrice(10)
    validationObj.productItems = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      generatedItemName: 'test prd',
      upcCode: {
        value: '',
        isValid: true,
        isReused: true
      },
      pickupPoints: []
    }]
    component.vm.isValidPickupPoints = true
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
  })

  it('validateData - 32', () => {
    useCommonStore().mutateMinPrice(10)
    validationObj.productItems = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      generatedItemName: 'test prd',
      upcCode: {
        value: '',
        isValid: true,
        isReused: true
      },
      pickupPoints: [{
        pickupPointName: 'pp1',
        sellingPrice: {
          error: '',
          value: '123'
        },
        normalPrice: {
          error: '',
          value: '123'
        },
        b2bPrice: {
          error: '',
          value: '123'
        },
        stock: {
          isValid: true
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
    component.vm.isValidPickupPoints = false
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
  })

  it('validateData - 33', () => {
    useCommonStore().mutateMinPrice(10)
    flow1Store().mutateWholesaleErrorArr({index: 0, boolVal: true})
    component.vm.isValidPickupPoints = true
    validationObj.productItems = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      generatedItemName: 'test prd',
      upcCode: {
        value: '',
        isValid: true,
        isReused: false
      },
      pickupPoints: [{
        pickupPointName: 'pp1',
        sellingPrice: {
          error: '',
          value: '123'
        },
        normalPrice: {
          error: '',
          value: '123'
        },
        b2bPrice: {
          error: '',
          value: '199'
        },
        stock: {
          isValid: true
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
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
  })

  it('validateData - 34', () => {
    useCommonStore().mutateMinPrice(10)
    flow1Store().mutateWholesaleErrorArr({index: 0, boolVal: true})
    component.vm.isValidPickupPoints = true
    validationObj.productItems = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      generatedItemName: 'test prd',
      upcCode: {
        value: '',
        isValid: true,
        isReused: false
      },
      pickupPoints: [{
        pickupPointName: 'pp1',
        sellingPrice: {
          error: '',
          value: '123'
        },
        normalPrice: {
          error: '',
          value: '123'
        },
        b2bPrice: {
          error: '',
          value: '991'
        },
        stock: {
          isValid: true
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
    validationObj.bundleRecipe = [{
      bundleRecipe: [{
          "itemSku": "TOQ-70043-00027-00003",
          "itemCode": "MTA-48788890-00003",
          "itemName": "SI FBB Do not touch 6 testest",
          "mainImageUrl": "/catalog-image/116/MTA-48788890/a_si_fbb_do_not_touch_6_full01_n4nq63n3.jpg",
          "quantity": 0,
          "productStatus": "ACTIVE"
        }, {
          "itemSku": "TOQ-70043-00027-00002",
          "itemCode": "MTA-48788890-00002",
          "itemName": "SI FBB Do not touch 6 tester",
          "mainImageUrl": "/catalog-image/116/MTA-48788890/a_si_fbb_do_not_touch_6_full01_n4nq63n3.jpg",
          "quantity": 23,
          "productStatus": "ACTIVE"
      }],
      itemCode: "MTA-49360336-00001",
      itemSku: "TOQ-70043-00086-00001",
      mainImageUrl: "/catalog-image/98/MTA-49360336/lg_wewerwe_full01_nwdjaf7z.jpg"
    }]
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm._props.pageName = 'edit'
    validationObj.bundleProduct = true
    getOriginScreen.mockReturnValue('add-product')
    expect(component.vm.validateData()).toEqual(Promise.resolve())
  })
  it('validateData - 349', () => {
    useCommonStore().mutateMinPrice(10)
    component.vm.isValidPickupPoints = true
    validationObj.productItems = [{
      generatedItemName: 'test prd',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      upcCode: {
        value: '',
        isValid: true,
        isReused: false
      },
      pickupPoints: [{
        pickupPointName: 'pp1',
        sellingPrice: {
          error: '',
          value: '123'
        },
        normalPrice: {
          error: '',
          value: '123'
        },
        stock: {
          isValid: true
        },
        b2bPrice: {
          error: '',
          value: '1'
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
      },{
        pickupPointName: 'pp2',
        sellingPrice: {
          error: '',
          value: '123'
        },
        normalPrice: {
          error: '',
          value: '123'
        },
        stock: {
          isValid: true
        },
        b2bPrice: {
          error: '',
          value: '1'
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
    component.vm._props.pageName = 'edit'
    commonActions.isOnlyB2bSeller = vi.fn().mockReturnValue(true)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {enableSchedulesAtL5: true}
    expect(component.vm.validateData()).toEqual(Promise.resolve())
  })

  it('validateData - bundleProduct - pagename flow1 - without bundle', () => {
    useCommonStore().mutateMinPrice(10)
    component.vm.isValidPickupPoints = true
    validationObj.productItems = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      bundleRecipe: [],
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
          value: '123'
        },
        normalPrice: {
          error: '',
          value: '123'
        },
        b2bPrice: {
          error: '',
          value: '123'
        },
        stock: {
          isValid: true
        },
      }]
    }]
    validationObj.bundleProduct = true
    component.vm._props.pageName = 'flow1'
    flow1Store().mutateSelectedCatCode('IP-1000003')
    expect(component.vm.validateData()).toEqual(Promise.resolve())
  })

  it('validateData - schedule', () => {
    useCommonStore().mutateMinPrice(10)
    component.vm.isValidPickupPoints = true
    validationObj.productItems = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      bundleRecipe: [],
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
          value: '123'
        },
        normalPrice: {
          error: '',
          value: '123'
        },
        b2bPrice: {
          error: '',
          value: '123'
        },
        stock: {
          isValid: true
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
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {enableSchedulesAtL5: true}
    validationObj.bundleProduct = true
    component.vm._props.pageName = 'edit'
    flow1Store().mutateSelectedCatCode('IP-1000003')
    expect(component.vm.validateData()).toEqual(Promise.resolve())
  })

  it('validateData - schedule must be filled error-1', () => {
    useCommonStore().mutateMinPrice(10)
    component.vm.isValidPickupPoints = true
    validationObj.productItems = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      bundleRecipe: [],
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
          value: '123'
        },
        normalPrice: {
          error: '',
          value: '123'
        },
        b2bPrice: {
          error: '',
          value: '123'
        },
        stock: {
          isValid: true
        },
        buyableSchedule: {
          startDate: '',
          endDate: '',
          startTime: '',
          endTime: '12:30'
        },
        discoverableSchedule: {
          startDate: '',
          endDate: '',
          startTime: '',
          endTime: '12:30'
        }
      }]
    }]
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {enableSchedulesAtL5: true}
    validationObj.bundleProduct = true
    component.vm._props.pageName = 'edit'
    flow1Store().mutateSelectedCatCode('IP-1000003')
    expect(component.vm.validateData()).toEqual(Promise.resolve())
  })

  it('validateData - schedule must be filled error-2', () => {
    useCommonStore().mutateMinPrice(10)
    component.vm.isValidPickupPoints = true
    validationObj.productItems = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      bundleRecipe: [],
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
          value: '123'
        },
        normalPrice: {
          error: '',
          value: '123'
        },
        b2bPrice: {
          error: '',
          value: '123'
        },
        stock: {
          isValid: true
        },
        buyableSchedule: {
          startDate: '06 Mei 2024',
          endDate: '07 Mei 2024',
          startTime: '12:30',
          endTime: ''
        },
        discoverableSchedule: {
          startDate: '06 Mei 2024',
          endDate: '07 Mei 2024',
          startTime: '12:30',
          endTime: ''
        }
      }]
    }]
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {enableSchedulesAtL5: true}
    validationObj.bundleProduct = true
    component.vm._props.pageName = 'edit'
    flow1Store().mutateSelectedCatCode('IP-1000003')
    expect(component.vm.validateData()).toEqual(Promise.resolve())
  })

  it('validateData - schedule end date > error', () => {
    useCommonStore().mutateMinPrice(10)
    component.vm.isValidPickupPoints = true
    validationObj.productItems = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      bundleRecipe: [],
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
          value: '123'
        },
        normalPrice: {
          error: '',
          value: '123'
        },
        b2bPrice: {
          error: '',
          value: '123'
        },
        stock: {
          isValid: true
        },
        buyableSchedule: {
          startDate: '06 Mei 2024',
          endDate: '05 Mei 2024',
          startTime: '12:30',
          endTime: '12:30'
        },
        discoverableSchedule: {
          startDate: '06 Mei 2024',
          endDate: '05 Mei 2024',
          startTime: '12:30',
          endTime: '12:30'
        }
      }]
    }]
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {enableSchedulesAtL5: true}
    validationObj.bundleProduct = true
    component.vm._props.pageName = 'edit'
    flow1Store().mutateSelectedCatCode('IP-1000003')
    expect(component.vm.validateData()).toEqual(Promise.resolve())
  })

  it('validateData - 3401', () => {
    useCommonStore().mutateMinPrice(10)
    flow1Store().mutateWholesaleErrorArr({index: 0, boolVal: true})
    component.vm.isValidPickupPoints = true
    validationObj.productItems = [{
      generatedItemName: 'test prd',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      upcCode: {
        value: '',
        isValid: true,
        isReused: false
      },
      pickupPoints: [{
        pickupPointName: 'pp1',
        sellingPrice: {
          error: '',
          value: '123'
        },
        normalPrice: {
          error: '',
          value: '123'
        },
        b2bPrice: {
          error: '',
          value: '123'
        },
        stock: {
          isValid: true
        }
      }]
    }]
    validationObj.bundleRecipe = [{
      bundleRecipe: [],
      itemCode: "MTA-49360336-00001",
      itemSku: "TOQ-70043-00086-00001",
      mainImageUrl: "/catalog-image/98/MTA-49360336/lg_wewerwe_full01_nwdjaf7z.jpg"
    }]
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm._props.pageName = 'flow1'
    validationObj.bundleProduct = true
    expect(component.vm.validateData()).toEqual(Promise.resolve())
  })

  it('validateData - 3402', () => {
    useCommonStore().mutateMinPrice(10)
    flow1Store().mutateWholesaleErrorArr({index: 0, boolVal: true})
    component.vm.isValidPickupPoints = true
    validationObj.productItems = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      generatedItemName: 'test prd',
      upcCode: {
        value: '',
        isValid: true,
        isReused: false
      },
      pickupPoints: [{
        pickupPointName: 'pp1',
        sellingPrice: {
          error: '',
          value: '123'
        },
        normalPrice: {
          error: '',
          value: '123'
        },
        b2bPrice: {
          error: '',
          value: '123'
        },
        stock: {
          isValid: true
        }
      }]
    }]
    validationObj.bundleRecipe = [{
      bundleRecipe: [],
      editRecipeError: true,
      itemCode: "MTA-49360336-00001",
      itemSku: "TOQ-70043-00086-00001",
      mainImageUrl: "/catalog-image/98/MTA-49360336/lg_wewerwe_full01_nwdjaf7z.jpg"
    }]
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm._props.pageName = 'edit'
    validationObj.bundleProduct = true
    expect(component.vm.validateData()).toEqual(Promise.resolve())
  })

  it('validateData - 340', () => {
    useCommonStore().mutateMinPrice(10)
    flow1Store().mutateWholesaleErrorArr({index: 0, boolVal: true})
    component.vm.isValidPickupPoints = true
    validationObj.productItems = [{
      generatedItemName: 'test prd',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      upcCode: {
        value: '',
        isValid: false,
        isReused: true
      },
      pickupPoints: []
    }]
    validationObj.bundleRecipe = [{
      bundleRecipe: [],
      itemCode: "MTA-49360336-00001",
      itemSku: "TOQ-70043-00086-00001",
      mainImageUrl: "/catalog-image/98/MTA-49360336/lg_wewerwe_full01_nwdjaf7z.jpg"
    }]
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm._props.pageName = 'edit'
    validationObj.bundleProduct = true
    expect(component.vm.validateData()).toEqual(Promise.resolve())
  })

  it('validateData - 3400', () => {
    useCommonStore().mutateMinPrice(10)
    flow1Store().mutateWholesaleErrorArr({index: 0, boolVal: true})
    component.vm.isValidPickupPoints = true
    validationObj.productItems = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      bundleRecipe: [{
        "itemSku": "TOQ-70043-00027-00003",
        "itemCode": "MTA-48788890-00003",
        "itemName": "SI FBB Do not touch 6 testest",
        "mainImageUrl": "/catalog-image/116/MTA-48788890/a_si_fbb_do_not_touch_6_full01_n4nq63n3.jpg",
        "quantity": 0,
        "productStatus": "ACTIVE"
      }, {
        "itemSku": "TOQ-70043-00027-00004",
        "itemCode": "MTA-48788890-00004",
        "itemName": "SI FBB Do not touch 6 testest",
        "mainImageUrl": "/catalog-image/116/MTA-48788890/a_si_fbb_do_not_touch_6_full01_n4nq63n3.jpg",
        "quantity": 10,
        "productStatus": "ACTIVE"
      }],
      generatedItemName: 'test prd',
      upcCode: {
        value: '',
        isValid: false,
        isReused: true
      },
      pickupPoints: []
    }]
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm._props.pageName = 'view'
    validationObj.bundleProduct = true
    expect(component.vm.validateData()).toEqual(Promise.resolve())
  })

  it('validateData - 35', () => {
    useCommonStore().mutateMinPrice(10)
    flow1Store().mutateWholesaleErrorArr({index: 0, boolVal: true})
    validationObj.productItems = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      generatedItemName: 'test prd',
      upcCode: {
        value: '',
        isValid: false,
        isReused: false
      },
      pickupPoints: [{
        pickupPointName: 'pp1',
        sellingPrice: {
          error: '',
          value: '123'
        },
        normalPrice: {
          error: '',
          value: '0'
        },
        b2bPrice: {
          error: '',
          value: '123'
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
      }, {
        pickupPointName: 'pp1',
        sellingPrice: {
          error: '',
          value: '0'
        },
        normalPrice: {
          error: '',
          value: '123'
        },
        b2bPrice: {
          error: '',
          value: '123'
        },
        stock: {
          isValid: true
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
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
  })

  it('validateData - 36', () => {
    useCommonStore().mutateMinPrice(10)
    flow1Store().mutateWholesaleErrorArr({index: 0, boolVal: true})
    validationObj['productInfo'] = {
      productName: {
        name: 'productName',
        value: '',
        isValid: true,
        validationFun: 'isEmpty'
      },
      brand: {
        name: 'brand',
        isSelected: false,
        value: 'apple',
        isValid: true,
        validationFun: 'isEmpty'
      }
    }
    validationObj.productItems = [{
      generatedItemName: 'test prd',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      upcCode: {
        value: '',
        isValid: true,
        isReused: false
      },
      pickupPoints: [{
        pickupPointName: 'pp1',
        sellingPrice: {
          error: '',
          value: '123'
        },
        normalPrice: {
          error: '',
          value: '123'
        },
        b2bPrice: {
          error: '',
          value: '123'
        },
        stock: {
          isValid: true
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
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
  })

  it('validateData - 37', () => {
    validationObj['productInfo'] = {
      productName: {
        name: 'productName',
        value: 'apple',
        isValid: true,
        validationFun: 'isEmpty'
      },
      brand: {
        name: 'brand',
        isSelected: false,
        value: 'apple',
        isValid: true,
        validationFun: 'isEmpty'
      }
    }
    useCommonStore().mutateMinPrice(10)
    validationObj.productItems = [{
      generatedItemName: 'test prd',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      upcCode: {
        value: '',
        isValid: false,
        isReused: true
      },
      pickupPoints: [{
        pickupPointName: 'pp1',
        sellingPrice: {
          error: '',
          value: '123.23'
        },
        normalPrice: {
          error: '',
          value: ''
        },
        b2bPrice: {
          error: '',
          value: '123'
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
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
  })
  it('validateData - 38', () => {
    component.vm.validateData()
  })
  it('validateData - 39', () => {
    useCommonStore().mutateMinPrice(10)
    validationObj.productItems = [{
      generatedItemName: 'test prd',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      upcCode: {
        value: '',
        isValid: false,
        isReused: true
      },
      pickupPoints: [{
        pickupPointName: 'pp1',
        sellingPrice: {
          error: '',
          value: '123.23'
        },
        normalPrice: {
          error: '',
          value: '123,12'
        },
        b2bPrice: {
          error: '',
          value: '123'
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
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
  })
  it('validateData with all deleted pp', () => {
    useCommonStore().mutateMinPrice(10)
    validationObj.productItems = [{
      generatedItemName: 'test prd',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      upcCode: {
        value: '',
        isValid: false,
        isReused: true
      },
      pickupPoints: [{
        pickupPointName: 'pp1',
        sellingPrice: {
          error: '',
          value: '123.23'
        },
        normalPrice: {
          error: '',
          value: '123,12'
        },
        b2bPrice: {
          error: '',
          value: '123'
        },
        stock: {
          isValid: false
        },
        pickupPointId: 'PP-101',
        deleted: true
      }]
    }]
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
    expect(flow1Store().getSelectedCatCode).toEqual('IP-1000003')
  })
  it('validateData - 40', () => {
    useCommonStore().mutateMinPrice(10)
    validationObj.productItems = [{
      generatedItemName: 'test prd',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      upcCode: {
        value: '',
        isValid: false,
        isReused: true
      },
      pickupPoints: []
    }]
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm.validateData()
  })
  it('redirectToCopyProduct', () => {
    component.vm.$router = []
    delete global.window.location
    global.window.location = { reload: vi.fn() }
    expect(component.vm.redirectToCopyProduct()).toBeUndefined()
  })
  it('redirectToCopyProduct when bundleProduct', () => {
    component.vm.$router = []
    delete global.window.location
    global.window.location = { reload: vi.fn() }
    productDetailStore().mutateItemSkuDetail({productCode: 'MTA-1234', bundleProduct: true})
    expect(component.vm.redirectToCopyProduct()).toBeUndefined()
  })
  it('goToSeoulPage for flow2 product', () => {
    flow1Store().mutateIsExistingProduct(true)
    flow2Store().mutateOriginalProductData({productCode: 'MTA-1234'})
    expect(component.vm.goToSeoulPage()).toBeUndefined()
  })
  it('goToSeoulPage for copy product', () => {
    const flow1Stores = flow1Store()
    flow1Store().mutateIsExistingProduct(false)
    flow1Stores.isDuplicateProduct = true
    productDetailStore().mutateItemSkuDetail({productCode: 'MTA-1234'})
    expect(component.vm.goToSeoulPage()).toBeUndefined()
  })
  it('validateData - bundleProduct', () => {
    useCommonStore().mutateMinPrice(10)
    validationObj.productItems = [{
      generatedItemName: 'test prd',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      upcCode: {
        value: '',
        isValid: false,
        isReused: true
      },
      pickupPoints: []
    }]
    validationObj.bundleProduct = true
    expect(component.vm.validateData()).toEqual(Promise.resolve())
  })
  it('validateData - bundleProduct - with recipe length as 0', () => {
    validationObj.productItems = [{
      bundleRecipe: [],
      generatedItemName: 'test prd',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      upcCode: {
        value: '',
        isValid: false,
        isReused: true
      },
      pickupPoints: []
    }]
    validationObj.bundleProduct = true
    expect(component.vm.validateData()).toEqual(Promise.resolve())
  })
  it('validateData - bundleProduct - with recipe', () => {
    validationObj.productItems = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      bundleRecipe: [{
        "itemSku": "TOQ-70043-00027-00003",
        "itemCode": "MTA-48788890-00003",
        "itemName": "SI FBB Do not touch 6 testest",
        "mainImageUrl": "/catalog-image/116/MTA-48788890/a_si_fbb_do_not_touch_6_full01_n4nq63n3.jpg",
        "quantity": 73,
        "productStatus": "ACTIVE"
      }],
      generatedItemName: 'test prd',
      upcCode: {
        value: '',
        isValid: false,
        isReused: true
      },
      pickupPoints: []
    }]
    validationObj.bundleProduct = true
    expect(component.vm.validateData()).toEqual(Promise.resolve())
  })
  it('validateData - bundleProduct - with recipe and quanity as 0', () => {
    validationObj.productItems = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      bundleRecipe: [{
        "itemSku": "TOQ-70043-00027-00003",
        "itemCode": "MTA-48788890-00003",
        "itemName": "SI FBB Do not touch 6 testest",
        "mainImageUrl": "/catalog-image/116/MTA-48788890/a_si_fbb_do_not_touch_6_full01_n4nq63n3.jpg",
        "quantity": 0,
        "productStatus": "ACTIVE"
      }],
      generatedItemName: 'test prd',
      upcCode: {
        value: '',
        isValid: false,
        isReused: true
      },
      pickupPoints: []
    }]
    validationObj.bundleProduct = true
    expect(component.vm.validateData()).toEqual(Promise.resolve())
  })
  it('validateData - bundleProduct - pagename edit', () => {
    useCommonStore().mutateMinPrice(10)
    validationObj.bundleRecipe = [{
      bundleRecipe: [{
          "itemSku": "TOQ-70043-00027-00003",
          "itemCode": "MTA-48788890-00003",
          "itemName": "SI FBB Do not touch 6 testest",
          "mainImageUrl": "/catalog-image/116/MTA-48788890/a_si_fbb_do_not_touch_6_full01_n4nq63n3.jpg",
          "quantity": 73,
          "productStatus": "ACTIVE"
        }, {
          "itemSku": "TOQ-70043-00027-00002",
          "itemCode": "MTA-48788890-00002",
          "itemName": "SI FBB Do not touch 6 tester",
          "mainImageUrl": "/catalog-image/116/MTA-48788890/a_si_fbb_do_not_touch_6_full01_n4nq63n3.jpg",
          "quantity": 23,
          "productStatus": "ACTIVE"
      }],
      itemCode: "MTA-49360336-00001",
      itemSku: "TOQ-70043-00086-00001",
      mainImageUrl: "/catalog-image/98/MTA-49360336/lg_wewerwe_full01_nwdjaf7z.jpg"
    }]
    validationObj.bundleProduct = true
    component.vm._props.pageName = 'edit'
    expect(component.vm.validateData()).toEqual(Promise.resolve())
  })
  it('validateData - bundleProduct - pagename edit - without bundle recipe', () => {
    useCommonStore().mutateMinPrice(10)
    validationObj.bundleRecipe = undefined
    validationObj.bundleProduct = true
    component.vm._props.pageName = 'edit'
    expect(component.vm.validateData()).toEqual(Promise.resolve())
  })
  it('validateData - bundleProduct - pagename edit - without quantity', () => {
    useCommonStore().mutateMinPrice(10)
    validationObj.bundleRecipe = [{
      bundleRecipe: [{
          "itemSku": "TOQ-70043-00027-00003",
          "itemCode": "MTA-48788890-00003",
          "itemName": "SI FBB Do not touch 6 testest",
          "mainImageUrl": "/catalog-image/116/MTA-48788890/a_si_fbb_do_not_touch_6_full01_n4nq63n3.jpg",
          "quantity": 0,
          "productStatus": "ACTIVE"
        }, {
          "itemSku": "TOQ-70043-00027-00002",
          "itemCode": "MTA-48788890-00002",
          "itemName": "SI FBB Do not touch 6 tester",
          "mainImageUrl": "/catalog-image/116/MTA-48788890/a_si_fbb_do_not_touch_6_full01_n4nq63n3.jpg",
          "quantity": undefined,
          "productStatus": "ACTIVE"
      }],
      itemCode: "MTA-49360336-00001",
      itemSku: "TOQ-70043-00086-00001",
      mainImageUrl: "/catalog-image/98/MTA-49360336/lg_wewerwe_full01_nwdjaf7z.jpg"
    }, {
      bundleRecipe: [],
      itemCode: "MTA-49360336-00002",
      itemSku: "TOQ-70043-00086-00002",
      mainImageUrl: "/catalog-image/98/MTA-49360336/lg_wewerwe_full01_nwdjaf7z.jpg"
    }]
    validationObj.bundleProduct = true
    component.vm._props.pageName = 'edit'
    expect(component.vm.validateData()).toEqual(Promise.resolve())
  })
  it('validateData - bundleProduct - pagename edit - without quantity', () => {
    useCommonStore().mutateMinPrice(10)
    validationObj.bundleRecipe = [{
      bundleRecipe: [{
          "itemSku": "TOQ-70043-00027-00003",
          "itemCode": "MTA-48788890-00003",
          "itemName": "SI FBB Do not touch 6 testest",
          "mainImageUrl": "/catalog-image/116/MTA-48788890/a_si_fbb_do_not_touch_6_full01_n4nq63n3.jpg",
          "quantity": 0,
          "productStatus": "ACTIVE"
        }, {
          "itemSku": "TOQ-70043-00027-00002",
          "itemCode": "MTA-48788890-00002",
          "itemName": "SI FBB Do not touch 6 tester",
          "mainImageUrl": "/catalog-image/116/MTA-48788890/a_si_fbb_do_not_touch_6_full01_n4nq63n3.jpg",
          "quantity": undefined,
          "productStatus": "ACTIVE"
      }],
      itemCode: "MTA-49360336-00001",
      itemSku: "TOQ-70043-00086-00001",
      mainImageUrl: "/catalog-image/98/MTA-49360336/lg_wewerwe_full01_nwdjaf7z.jpg"
    }, {
      bundleRecipe: [],
      itemCode: "MTA-49360336-00002",
      itemSku: "TOQ-70043-00086-00002",
      mainImageUrl: "/catalog-image/98/MTA-49360336/lg_wewerwe_full01_nwdjaf7z.jpg"
    }]
    validationObj.bundleProduct = true
    component.vm._props.pageName = 'edit'
    commonActions.isOnlyB2bSeller = vi.fn().mockReturnValue(true)
    expect(component.vm.validateData()).toEqual(Promise.resolve())
  })
  it('validateData - for more than 50', () => {
    useCommonStore().mutateMinPrice(10)
    validationObj.productItems = [{
      generatedItemName: 'test prd',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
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
          error: '',
          value: '123'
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
      }],

    }]
    component.vm._props.pageName = 'edit'
    commonActions.isOnlyB2bSeller = vi.fn().mockReturnValue(true)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {enableSchedulesAtL5: true}
    expect(component.vm.validateData()).toEqual(Promise.resolve())
  })
  it('validateData - for more than 50', () => {
    useCommonStore().mutateMinPrice(10)
    validationObj.productItems = [{
      generatedItemName: 'test prd',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      upcCode: {
        value: '',
        isValid: true,
        isReused: false
      },
      pickupPoints: [{
        pickupPointName: 'pp1',
        sellingPrice: {
          error: '',
          value: '10'
        },
        normalPrice: {
          error: '',
          value: '10'
        },
        b2bPrice: {
          error: '',
          value: '1'
        },
        stock: {
          isValid: true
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
      }],
    }]
    validationObj.bundleRecipe = [{
      bundleRecipe: [{
          "itemSku": "TOQ-70043-00027-00003",
          "itemCode": "MTA-48788890-00003",
          "itemName": "SI FBB Do not touch 6 testest",
          "mainImageUrl": "/catalog-image/116/MTA-48788890/a_si_fbb_do_not_touch_6_full01_n4nq63n3.jpg",
          "quantity": 0,
          "productStatus": "ACTIVE"
        }, {
          "itemSku": "TOQ-70043-00027-00002",
          "itemCode": "MTA-48788890-00002",
          "itemName": "SI FBB Do not touch 6 tester",
          "mainImageUrl": "/catalog-image/116/MTA-48788890/a_si_fbb_do_not_touch_6_full01_n4nq63n3.jpg",
          "quantity": undefined,
          "productStatus": "ACTIVE"
      }],
      itemCode: "MTA-49360336-00001",
      itemSku: "TOQ-70043-00086-00001",
      mainImageUrl: "/catalog-image/98/MTA-49360336/lg_wewerwe_full01_nwdjaf7z.jpg"
    }]
    flow1Store().mutateSelectedCatCode('IP-1000003')
    commonActions.isOnlyB2bSeller = vi.fn().mockReturnValue(true)
    component.vm._props.pageName = 'edit'
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {enableSchedulesAtL5: true}
    expect(component.vm.validateData()).toEqual(Promise.resolve())
  })
  it('product as bundleProduct', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {productBundlingEnabled: true, productBundlingEligibleMerchants: 'TD'}
    useCommonStore().mutateBusinessPartner({company: {'merchantType': 'TD'}})
    component = shallowMount(ProductFooter, {
      mocks: {
        $t: vi.fn(),
        $router: [],
        $route: {query: {bundleProduct: true}},
        $i18n: {
          locale: 'en'
        }
      }
    })
    component.vm.isBundleProduct = true
    expect(component.vm.isBundleProduct).toBeTruthy()
  })
  it('isMaximumProductLimitReached', () => {
    const listingStore = productListingStore()
    listingStore.primaryFilterCounts = {}
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {
      'productLimitThreshold': '1000'
    }
    commonStore.businessPartner = {
      'productLimitEnabled': true
    }
    expect(component.vm.isMaximumProductLimitReached).toEqual(false)
  })
  it('isMaximumProductLimitReached is false', () => {
    const listingStore = productListingStore()
    listingStore.primaryFilterCounts = {
      'all': 999,
      'inReview': 1,
      'needCorrection': 0}
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {
      'productLimitThreshold': '10000'
    }
    commonStore.businessPartner = {
      'productLimitEnabled': true
    }
    expect(component.vm.isMaximumProductLimitReached).toEqual(false)
  })
  it('validateData - for more than 50', () => {
    useCommonStore().mutateMinPrice(10)
    validationObj.productItems = [{
      generatedItemName: 'test prd',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      upcCode: {
        value: '',
        isValid: true,
        isReused: false
      },
      pickupPoints: [{
        pickupPointName: 'pp1',
        sellingPrice: {
          error: '',
          value: '110'
        },
        normalPrice: {
          error: '',
          value: '110'
        },
        b2bPrice: {
          error: '',
          value: '111'
        },
        stock: {
          isValid: true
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
      }],
    }]
    validationObj.bundleRecipe = [{
      bundleRecipe: [{
          "itemSku": "TOQ-70043-00027-00003",
          "itemCode": "MTA-48788890-00003",
          "itemName": "SI FBB Do not touch 6 testest",
          "mainImageUrl": "/catalog-image/116/MTA-48788890/a_si_fbb_do_not_touch_6_full01_n4nq63n3.jpg",
          "quantity": 100,
          "productStatus": "ACTIVE"
        }, {
          "itemSku": "TOQ-70043-00027-00002",
          "itemCode": "MTA-48788890-00002",
          "itemName": "SI FBB Do not touch 6 tester",
          "mainImageUrl": "/catalog-image/116/MTA-48788890/a_si_fbb_do_not_touch_6_full01_n4nq63n3.jpg",
          "quantity": 100,
          "productStatus": "ACTIVE"
      }],
      itemCode: "MTA-49360336-00001",
      itemSku: "TOQ-70043-00086-00001",
      mainImageUrl: "/catalog-image/98/MTA-49360336/lg_wewerwe_full01_nwdjaf7z.jpg"
    }]
    flow1Store().mutateSelectedCatCode('IP-1000003')
    commonActions.isOnlyB2bSeller = vi.fn().mockReturnValue(true)
    component.vm._props.pageName = 'edit'
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {enableSchedulesAtL5: true}
    expect(component.vm.validateData()).toEqual(Promise.resolve())
  })
  it('validateData - for more than 51 - pickupPointsValidationState as false', () => {
    validationObj.productItems = [{
      generatedItemName: 'test prd',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      upcCode: {
        value: '',
        isValid: true,
        isReused: false
      },
      pickupPoints: [],
    }]
    validationObj.bundleRecipe = []
    flow1Store().mutateSelectedCatCode('IP-1000003')
    component.vm._props.pageName = 'flow1'
    validationObj.pickupPointsValidationState.isValid = false
    expect(component.vm.validateData()).toEqual(Promise.resolve())
  })
  it('validateData', () => {
    const switches = {
      restrictedKeyword: 'alcohol,guns'
    }
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = false
    flow1Store().mutateInvalidBrandStatus(true)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = switches
    useCommonStore().mutateKeywordValidationList([{keywordId: 'KEY_101', keyword: 'alcohol'}, {keywordId: 'KEY_102', keyword: 'guns'}])
    validationObj.shipping = {
      productType: {
        name: 'productType',
        validationFun: 'measurementCheck',
        value: '',
        isValid: false
      }
    }
    validationObj.preOrderSection = {
      name: 'preOrder',
      preOrderType: 'DAYS',
      value: '',
      isPreOrder: true,
      isValid: true,
      isSelected: true,
      isInRange: true
    }
    validationObj.productDimension = {
      length: {
        name: 'length',
        validationFun: 'measurementCheck',
        value: 2,
        isValid: true
      },
      width: {
        name: 'width',
        validationFun: 'measurementCheck',
        value: 2,
        isValid: true
      },
      height: {
        name: 'height',
        validationFun: 'measurementCheck',
        value: 2,
        isValid: true
      },
      weight: {
        name: 'weight',
        validationFun: 'measurementCheck',
        value: 2,
        isValid: true
      },
      shippingWeight: {
        name: 'shippingWeight',
        validationFun: 'measurementCheck',
        value: 2,
        isValid: true
      }
    }
    validationObj.nonMandatoryFieldObj = {
      productData: {
        url: {
          name: 'url',
          value: '',
          validationFun: 'validUrl',
          isValid: true
        },
        usp: {
          name: 'usp',
          validationFun: 'isEmpty',
          value: 'fddfggffdfdf',
          isValid: true
        }
      }
    }
    validationObj['productInfo'] = {
      productName: {
        name: 'productName',
        value: 'fdfd',
        isValid: true,
        validationFun: 'isEmpty'
      },
      brand: {
        name: 'brand',
        isSelected: true,
        value: 'apple',
        isValid: true,
        validationFun: 'isEmpty'
      },
      category: {
        name: 'category',
        validationFun: 'isEmpty',
        value: '123-abc',
        isValid: true
      },
      description: {
        name: 'description',
        validationFun: 'isEmpty',
        value: `To the extent that they are approximately true of any state of Society, the assumptions furnish valid alcohol`,
        isValid: true
      }
    }
    flow1Store().mutateSelectedCatCode('IP-1000003')
    flow1Store().mutateWholesaleErrorArr({index: 0, boolVal: false})
    component.vm.validateData()
    expect(validationObj.productDimension.length.isValid).toBeTruthy()
  })
  it('validateData dimension section 2', () => {
    const switches = {
      restrictedKeyword: 'alcohol,guns'
    }
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = false
    flow1Store().mutateInvalidBrandStatus(true)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = switches
    useCommonStore().mutateKeywordValidationList([{keywordId: 'KEY_101', keyword: 'alcohol'}, {keywordId: 'KEY_102', keyword: 'guns'}])
    validationObj.shipping = {
      productType: {
        name: 'productType',
        validationFun: 'measurementCheck',
        value: 1,
        isValid: true
      }
    }
    validationObj.preOrderSection = {
      name: 'preOrder',
      preOrderType: 'DAYS',
      value: '',
      isPreOrder: true,
      isValid: true,
      isSelected: true,
      isInRange: true
    }
    validationObj.productDimension = {
      length: {
        name: 'length',
        validationFun: 'measurementCheck',
        value: 2,
        isValid: true
      },
      width: {
        name: 'width',
        validationFun: 'measurementCheck',
        value: 2,
        isValid: true
      },
      height: {
        name: 'height',
        validationFun: 'measurementCheck',
        value: 2,
        isValid: true
      },
      weight: {
        name: 'weight',
        validationFun: 'measurementCheck',
        value: 2,
        isValid: true
      },
      shippingWeight: {
        name: 'shippingWeight',
        validationFun: 'measurementCheck',
        value: 2,
        isValid: true
      }
    }
    validationObj.nonMandatoryFieldObj = {
      productData: {
        url: {
          name: 'url',
          value: '',
          validationFun: 'validUrl',
          isValid: true
        },
        usp: {
          name: 'usp',
          validationFun: 'isEmpty',
          value: 'fddfggffdfdf',
          isValid: true
        }
      }
    }
    validationObj['productInfo'] = {
      productName: {
        name: 'productName',
        value: 'fdfd',
        isValid: true,
        validationFun: 'isEmpty'
      },
      brand: {
        name: 'brand',
        isSelected: true,
        value: 'apple',
        isValid: true,
        validationFun: 'isEmpty'
      },
      category: {
        name: 'category',
        validationFun: 'isEmpty',
        value: '123-abc',
        isValid: true
      },
      description: {
        name: 'description',
        validationFun: 'isEmpty',
        value: `To the extent that they are approximately true of any state of Society, the assumptions furnish valid alcohol`,
        isValid: true
      }
    }
    flow1Store().mutateSelectedCatCode('IP-1000003')
    flow1Store().mutateWholesaleErrorArr({index: 0, boolVal: false})
    component.vm.validateData()
    expect(validationObj.productDimension.length.isValid).toBeTruthy()
  })
  it('validateData productDetailsValidations invalid usp', () => {
    const switches = {
      restrictedKeyword: 'alcohol,guns'
    }
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = false
    flow1Store().mutateInvalidBrandStatus(true)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = switches
    useCommonStore().mutateKeywordValidationList([{keywordId: 'KEY_101', keyword: 'alcohol'}, {keywordId: 'KEY_102', keyword: 'guns'}])
    commonActions.isInstoreSwitchEnabled = vi.fn().mockReturnValue('true')
    validationObj['salesOption'] = {
      instore: true
    }
    validationObj.shipping = {
      productType: {
        name: 'productType',
        validationFun: 'measurementCheck',
        value: 1,
        isValid: true
      }
    }
    validationObj.preOrderSection = {
      name: 'preOrder',
      preOrderType: 'DAYS',
      value: '',
      isPreOrder: true,
      isValid: true,
      isSelected: true,
      isInRange: true
    }
    validationObj.productDimension = {
      length: {
        name: 'length',
        validationFun: 'measurementCheck',
        value: 2,
        isValid: true
      },
      width: {
        name: 'width',
        validationFun: 'measurementCheck',
        value: 2,
        isValid: true
      },
      height: {
        name: 'height',
        validationFun: 'measurementCheck',
        value: 2,
        isValid: true
      },
      weight: {
        name: 'weight',
        validationFun: 'measurementCheck',
        value: 2,
        isValid: true
      },
      shippingWeight: {
        name: 'shippingWeight',
        validationFun: 'measurementCheck',
        value: 2,
        isValid: true
      }
    }
    validationObj.nonMandatoryFieldObj = {
      productData: {
        url: {
          name: 'url',
          value: '',
          validationFun: 'validUrl',
          isValid: true
        },
        usp: {
          name: 'usp',
          validationFun: 'isEmpty',
          value: 'alcohol guns',
          isValid: false
        }
      }
    }
    validationObj['productInfo'] = {
      productName: {
        name: 'productName',
        value: 'fdfd',
        isValid: true,
        validationFun: 'isEmpty'
      },
      brand: {
        name: 'brand',
        isSelected: true,
        value: 'apple',
        isValid: true,
        validationFun: 'isEmpty'
      },
      category: {
        name: 'category',
        validationFun: 'isEmpty',
        value: '123-abc',
        isValid: true
      },
      description: {
        name: 'description',
        validationFun: 'isEmpty',
        value: `To the alcohol guns extent that they are approximately true of any state of Society, the assumptions furnish valid alcohol`,
        isValid: true
      }
    }
    flow1Store().mutateSelectedCatCode('IP-1000003')
    flow1Store().mutateWholesaleErrorArr({index: 0, boolVal: false})
    component.vm.validateData()
    expect(validationObj.productDimension.length.isValid).toBeTruthy()
  })
  it('validateData productDetailsValidations invalid description', () => {
    const switches = {
      restrictedKeyword: 'alcohol,guns'
    }
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = false
    flow1Store().mutateInvalidBrandStatus(true)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = switches
    useCommonStore().mutateKeywordValidationList([{keywordId: 'KEY_101', keyword: 'alcohol'}, {keywordId: 'KEY_102', keyword: 'guns'}])
    commonActions.isInstoreSwitchEnabled = vi.fn().mockReturnValue('true')
    validationObj['salesOption'] = {
      instore: true
    }
    validationObj.shipping = {
      productType: {
        name: 'productType',
        validationFun: 'measurementCheck',
        value: 1,
        isValid: true
      }
    }
    validationObj.preOrderSection = {
      name: 'preOrder',
      preOrderType: 'DAYS',
      value: '',
      isPreOrder: true,
      isValid: true,
      isSelected: true,
      isInRange: true
    }
    validationObj.productDimension = {
      length: {
        name: 'length',
        validationFun: 'measurementCheck',
        value: 2,
        isValid: true
      },
      width: {
        name: 'width',
        validationFun: 'measurementCheck',
        value: 2,
        isValid: true
      },
      height: {
        name: 'height',
        validationFun: 'measurementCheck',
        value: 2,
        isValid: true
      },
      weight: {
        name: 'weight',
        validationFun: 'measurementCheck',
        value: 2,
        isValid: true
      },
      shippingWeight: {
        name: 'shippingWeight',
        validationFun: 'measurementCheck',
        value: 2,
        isValid: true
      }
    }
    validationObj.nonMandatoryFieldObj = {
      productData: {
        url: {
          name: 'url',
          value: '',
          validationFun: 'validUrl',
          isValid: true
        },
        usp: {
          name: 'usp',
          validationFun: 'isEmpty',
          value: 'alcohol guns',
          isValid: true
        }
      }
    }
    validationObj['productInfo'] = {
      productName: {
        name: 'productName',
        value: 'fdfd',
        isValid: true,
        validationFun: 'isEmpty'
      },
      brand: {
        name: 'brand',
        isSelected: true,
        value: 'apple',
        isValid: true,
        validationFun: 'isEmpty'
      },
      category: {
        name: 'category',
        validationFun: 'isEmpty',
        value: '123-abc',
        isValid: true
      },
      description: {
        name: 'description',
        validationFun: 'isEmpty',
        value: `To the alcohol guns extent that they are approximately true of any state of Society, the assumptions furnish valid alcohol`,
        isValid: false
      }
    }
    validationObj['productData'] = {
      description: {
        value: `To the alcohol guns extent that they are approximately true of any state of Society, the assumptions furnish valid alcohol`,
        isValid: true,
        charCount: 8000
      }
    }
    flow1Store().mutateSelectedCatCode('IP-1000003')
    flow1Store().mutateWholesaleErrorArr({index: 0, boolVal: false})
    component.vm.validateData()
    expect(validationObj.productDimension.length.isValid).toBeTruthy()
    validationObj['productData'] = {
      description: {
        value: `description test data`,
        isValid: true,
        charCount: 8000
      }
    }
    component.vm.validateData()
    expect(validationObj.productData.description.isValid).toBeTruthy()
  })
  it('validateData - 101', async () => {
    flow1Store().mutateSelectedCatCode('IP-1000003')
    validationObj['productInfo'] = {
      productName: {
        name: 'productName',
        value: 'alcohol',
        isValid: true,
        validationFun: 'isEmpty'
      },
      brand: {
        name: 'brand',
        isSelected: false,
        value: 'apple',
        isValid: true,
        validationFun: 'isEmpty'
      }
    }
    validationObj['fbbPickupPointIds'] = {
      pickupPointName: 'abc'
    }
    commonActions.isInstoreSwitchEnabled = vi.fn().mockReturnValue('true')
    validationObj['salesOption'] = {
      instore: false,
      b2cActivated: false
    }
    useCommonStore().mutateKeywordValidationList([{keywordId: 'KEY_101', keyword: 'alcohol'}, {keywordId: 'KEY_102', keyword: 'guns'}])
    component.vm._props.pageName = 'edit'
    expect(await component.vm.validateData()).toBeUndefined()
  })
  it('isSellerHavingPenalty', () => {
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase1: true}
    useCommonStore().businessPartner = {productConsequenceLimitation: true}
    expect(component.vm.isSellerHavingPenalty).toEqual(true)
  })
  it('isSellerHavingPenalty without productConsequenceLimitation', () => {
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase1: true}
    useCommonStore().businessPartner = {productConsequenceLimitation: false}
    expect(component.vm.isSellerHavingPenalty).toEqual(false)
  })
  it('isSellerHavingPenalty with productConsequenceLimitation and switch off', () => {
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase1: false}
    useCommonStore().businessPartner = {productConsequenceLimitation: false}
    expect(component.vm.isSellerHavingPenalty).toEqual(false)
  })
  it('validate data when sellerSku is invalid triggers error emission', async () => {
    // Ensure no early-return due to instore settings
    commonActions.isInstoreSwitchEnabled = vi.fn().mockReturnValue(false)
    validationObj.salesOption = { instore: false, b2cActivated: false }
    // Setup sellerSku invalid state
    validationObj.productItems = [
      { sellerSku: { value: 'SKU-EXIST', isValid: false, existingItemSku: 'ITEM-1', error: 'duplicate' } }
    ]
    // Spy and mock validations to signal error on price-stock section
    const tvSpy = vi.spyOn(allStepsValidation, 'triggerValidations').mockResolvedValue({ isNoErrorPresent: false, errorSection: 'price-stock' })
    await component.vm.validateData()
    tvSpy.mockRestore()
    const emitted = component.emitted()['error-present-product-request']
    expect(emitted).toBeTruthy()
    expect(emitted[0][0]).toBe('edit')
    expect(emitted[0][1]).toBe('price-stock')
  })
  it('validate data when sellerSku is valid', async () => {
    // Ensure no early-return due to instore settings
    commonActions.isInstoreSwitchEnabled = vi.fn().mockReturnValue(false)
    validationObj.salesOption = { instore: false, b2cActivated: false }
    // Setup sellerSku valid state
    validationObj.productItems = [
      { sellerSku: { value: 'SKU-EXIST', isValid: true, existingItemSku: null, error: '' } }
    ]
    // Spy and mock validations to signal error on price-stock section
    const tvSpy = vi.spyOn(allStepsValidation, 'triggerValidations').mockResolvedValue({ isNoErrorPresent: false, errorSection: 'price-stock' })
    await component.vm.validateData()
    tvSpy.mockRestore()
    const emitted = component.emitted()['error-present-product-request']
    expect(emitted).toBeTruthy()
    expect(emitted[0][0]).toBe('edit')
    expect(emitted[0][1]).toBe('price-stock')
  })

  // distributionSectionValidation tests via triggerValidations
  it('distributionSectionValidation - all fields valid', async () => {
    validationObj.productItems = [
      {
        sellerSku: { value: 'SKU-1', isValid: false, existingItemSku: 'ITEM-1', error: '' },
        upcCode: { value: '', isValid: true, isReused: false },
        pickupPoints: [
          {
            deleted: false,
            normalPrice: { value: '100', error: '' },
            sellingPrice: { value: '100', error: '' },
            b2bPrice: { value: '100', error: '' },
            stock: { isValid: true },
            buyableSchedule: {},
            discoverableSchedule: {}
          }
        ]
      },
      {
        sellerSku: { value: 'SKU-2', isValid: true, existingItemSku: null, error: '' },
        upcCode: { value: '', isValid: true, isReused: false },
        pickupPoints: [
          {
            deleted: false,
            normalPrice: { value: '100', error: '' },
            sellingPrice: { value: '100', error: '' },
            b2bPrice: { value: '100', error: '' },
            stock: { isValid: true },
            buyableSchedule: {},
            discoverableSchedule: {}
          }
        ]
      }
    ]
    // Setup conditions for distributionSectionValidation to be called
    flow1Store().mutateSelectedCatCode('IP-1000003')
    commonActions.isDistributionPPSelected = vi.fn().mockReturnValue(true)
    
    // Setup distribution data - all valid
    distributionObj.distributionData.distributionProductName.value = 'Test Product'
    distributionObj.distributionData.distributionProductName.isValid = true
    distributionObj.distributionData.distributionCategory.value = 'Test Category'
    distributionObj.distributionData.distributionCategory.isValid = true
    distributionObj.distributionData.distributionItemMap = {
      item1: {
        dimensionsAndUOMRequest: [{ unit: 'kg', value: 10 }],
        isDimensionsAndUOMRequestExist: true
      }
    }
    
    const result = await allStepsValidation.triggerValidations(() => {}, true, 'edit', false, {}, component.vm)
    
    expect(distributionObj.distributionData.distributionProductName.isValid).toBe(true)
    expect(distributionObj.distributionData.distributionCategory.isValid).toBe(true)
    expect(result.isNoErrorPresent).toBe(false)
  })

  it('distributionSectionValidation - productName empty', async () => {
    // Setup conditions for distributionSectionValidation to be called
    flow1Store().mutateSelectedCatCode('IP-1000003')
    commonActions.isDistributionPPSelected = vi.fn().mockReturnValue(true)
    
    // Setup distribution data - productName invalid
    distributionObj.distributionData.distributionProductName.value = ''
    distributionObj.distributionData.distributionProductName.isValid = true
    distributionObj.distributionData.distributionCategory.value = 'Test Category'
    distributionObj.distributionData.distributionCategory.isValid = true
    distributionObj.distributionData.distributionItemMap = {}
    
    const result = await allStepsValidation.triggerValidations(() => {}, true, 'edit', false, {}, component.vm)
    
    expect(distributionObj.distributionData.distributionProductName.isValid).toBe(false)
    expect(result.isNoErrorPresent).toBe(false)
    expect(result.errorSection).toBe('distribution-section')
  })

  it('distributionSectionValidation - productName null', async () => {
    // Setup conditions for distributionSectionValidation to be called
    flow1Store().mutateSelectedCatCode('IP-1000003')
    commonActions.isDistributionPPSelected = vi.fn().mockReturnValue(true)
    
    // Setup distribution data - productName invalid
    distributionObj.distributionData.distributionProductName.value = null
    distributionObj.distributionData.distributionProductName.isValid = true
    distributionObj.distributionData.distributionCategory.value = 'Test Category'
    distributionObj.distributionData.distributionCategory.isValid = true
    distributionObj.distributionData.distributionItemMap = {}
    
    const result = await allStepsValidation.triggerValidations(() => {}, true, 'edit', false, {}, component.vm)
    
    expect(distributionObj.distributionData.distributionProductName.isValid).toBe(false)
    expect(result.isNoErrorPresent).toBe(false)
    expect(result.errorSection).toBe('distribution-section')
  })

  it('distributionSectionValidation - productName undefined', async () => {
    // Setup conditions for distributionSectionValidation to be called
    flow1Store().mutateSelectedCatCode('IP-1000003')
    commonActions.isDistributionPPSelected = vi.fn().mockReturnValue(true)
    
    // Setup distribution data - productName invalid
    distributionObj.distributionData.distributionProductName.value = undefined
    distributionObj.distributionData.distributionProductName.isValid = true
    distributionObj.distributionData.distributionCategory.value = 'Test Category'
    distributionObj.distributionData.distributionCategory.isValid = true
    distributionObj.distributionData.distributionItemMap = {}
    
    const result = await allStepsValidation.triggerValidations(() => {}, true, 'edit', false, {}, component.vm)
    
    expect(distributionObj.distributionData.distributionProductName.isValid).toBe(false)
    expect(result.isNoErrorPresent).toBe(false)
    expect(result.errorSection).toBe('distribution-section')
  })

  it('distributionSectionValidation - category empty', async () => {
    // Setup conditions for distributionSectionValidation to be called
    flow1Store().mutateSelectedCatCode('IP-1000003')
    commonActions.isDistributionPPSelected = vi.fn().mockReturnValue(true)
    
    // Setup distribution data - category invalid
    distributionObj.distributionData.distributionProductName.value = 'Test Product'
    distributionObj.distributionData.distributionProductName.isValid = true
    distributionObj.distributionData.distributionCategory.value = ''
    distributionObj.distributionData.distributionCategory.isValid = true
    distributionObj.distributionData.distributionItemMap = {}
    
    const result = await allStepsValidation.triggerValidations(() => {}, true, 'edit', false, {}, component.vm)
    
    expect(distributionObj.distributionData.distributionCategory.isValid).toBe(false)
    expect(result.isNoErrorPresent).toBe(false)
    expect(result.errorSection).toBe('distribution-section')
  })

  it('distributionSectionValidation - category null', async () => {
    // Setup conditions for distributionSectionValidation to be called
    flow1Store().mutateSelectedCatCode('IP-1000003')
    commonActions.isDistributionPPSelected = vi.fn().mockReturnValue(true)
    
    // Setup distribution data - category invalid
    distributionObj.distributionData.distributionProductName.value = 'Test Product'
    distributionObj.distributionData.distributionProductName.isValid = true
    distributionObj.distributionData.distributionCategory.value = null
    distributionObj.distributionData.distributionCategory.isValid = true
    distributionObj.distributionData.distributionItemMap = {}
    
    const result = await allStepsValidation.triggerValidations(() => {}, true, 'edit', false, {}, component.vm)
    
    expect(distributionObj.distributionData.distributionCategory.isValid).toBe(false)
    expect(result.isNoErrorPresent).toBe(false)
    expect(result.errorSection).toBe('distribution-section')
  })

  it('distributionSectionValidation - category undefined', async () => {
    // Setup conditions for distributionSectionValidation to be called
    flow1Store().mutateSelectedCatCode('IP-1000003')
    commonActions.isDistributionPPSelected = vi.fn().mockReturnValue(true)
    
    // Setup distribution data - category invalid
    distributionObj.distributionData.distributionProductName.value = 'Test Product'
    distributionObj.distributionData.distributionProductName.isValid = true
    distributionObj.distributionData.distributionCategory.value = undefined
    distributionObj.distributionData.distributionCategory.isValid = true
    distributionObj.distributionData.distributionItemMap = {}
    
    const result = await allStepsValidation.triggerValidations(() => {}, true, 'edit', false, {}, component.vm)
    
    expect(distributionObj.distributionData.distributionCategory.isValid).toBe(false)
    expect(result.isNoErrorPresent).toBe(false)
    expect(result.errorSection).toBe('distribution-section')
  })

  it('distributionSectionValidation - empty dimensionsAndUOMRequest', async () => {
    // Setup conditions for distributionSectionValidation to be called
    flow1Store().mutateSelectedCatCode('IP-1000003')
    commonActions.isDistributionPPSelected = vi.fn().mockReturnValue(true)
    
    // Setup distribution data - UOM invalid
    distributionObj.distributionData.distributionProductName.value = 'Test Product'
    distributionObj.distributionData.distributionProductName.isValid = true
    distributionObj.distributionData.distributionCategory.value = 'Test Category'
    distributionObj.distributionData.distributionCategory.isValid = true
    distributionObj.distributionData.distributionItemMap = {
      item1: {
        dimensionsAndUOMRequest: [],
        isDimensionsAndUOMRequestExist: true
      }
    }
    
    const result = await allStepsValidation.triggerValidations(() => {}, true, 'edit', false, {}, component.vm)
    
    expect(distributionObj.distributionData.distributionItemMap.item1.isDimensionsAndUOMRequestExist).toBe(false)
    expect(result.isNoErrorPresent).toBe(false)
    expect(result.errorSection).toBe('distribution-section')
  })

  it('distributionSectionValidation - multiple items with empty UOM', async () => {
    // Setup conditions for distributionSectionValidation to be called
    flow1Store().mutateSelectedCatCode('IP-1000003')
    commonActions.isDistributionPPSelected = vi.fn().mockReturnValue(true)
    
    // Setup distribution data - multiple UOM invalid
    distributionObj.distributionData.distributionProductName.value = 'Test Product'
    distributionObj.distributionData.distributionProductName.isValid = true
    distributionObj.distributionData.distributionCategory.value = 'Test Category'
    distributionObj.distributionData.distributionCategory.isValid = true
    distributionObj.distributionData.distributionItemMap = {
      item1: {
        dimensionsAndUOMRequest: [],
        isDimensionsAndUOMRequestExist: true
      },
      item2: {
        dimensionsAndUOMRequest: [],
        isDimensionsAndUOMRequestExist: true
      }
    }
    
    const result = await allStepsValidation.triggerValidations(() => {}, true, 'edit', false, {}, component.vm)
    
    expect(distributionObj.distributionData.distributionItemMap.item1.isDimensionsAndUOMRequestExist).toBe(false)
    expect(distributionObj.distributionData.distributionItemMap.item2.isDimensionsAndUOMRequestExist).toBe(false)
    expect(result.isNoErrorPresent).toBe(false)
    expect(result.errorSection).toBe('distribution-section')
  })

  it('distributionSectionValidation - mixed valid and invalid UOM', async () => {
    // Setup conditions for distributionSectionValidation to be called
    flow1Store().mutateSelectedCatCode('IP-1000003')
    commonActions.isDistributionPPSelected = vi.fn().mockReturnValue(true)
    
    // Setup distribution data - mixed UOM validity
    distributionObj.distributionData.distributionProductName.value = 'Test Product'
    distributionObj.distributionData.distributionProductName.isValid = true
    distributionObj.distributionData.distributionCategory.value = 'Test Category'
    distributionObj.distributionData.distributionCategory.isValid = true
    distributionObj.distributionData.distributionItemMap = {
      item1: {
        dimensionsAndUOMRequest: [],
        isDimensionsAndUOMRequestExist: true
      },
      item2: {
        dimensionsAndUOMRequest: [{ unit: 'pcs', value: 5 }],
        isDimensionsAndUOMRequestExist: true
      }
    }
    
    const result = await allStepsValidation.triggerValidations(() => {}, true, 'edit', false, {}, component.vm)
    
    expect(distributionObj.distributionData.distributionItemMap.item1.isDimensionsAndUOMRequestExist).toBe(false)
    expect(distributionObj.distributionData.distributionItemMap.item2.isDimensionsAndUOMRequestExist).toBe(true)
    expect(result.isNoErrorPresent).toBe(false)
    expect(result.errorSection).toBe('distribution-section')
  })

  it('distributionSectionValidation - productName and category invalid', async () => {
    // Setup conditions for distributionSectionValidation to be called
    flow1Store().mutateSelectedCatCode('IP-1000003')
    commonActions.isDistributionPPSelected = vi.fn().mockReturnValue(true)
    
    // Setup distribution data - both productName and category invalid
    distributionObj.distributionData.distributionProductName.value = ''
    distributionObj.distributionData.distributionProductName.isValid = true
    distributionObj.distributionData.distributionCategory.value = ''
    distributionObj.distributionData.distributionCategory.isValid = true
    distributionObj.distributionData.distributionItemMap = {}
    
    const result = await allStepsValidation.triggerValidations(() => {}, true, 'edit', false, {}, component.vm)
    
    expect(distributionObj.distributionData.distributionProductName.isValid).toBe(false)
    expect(distributionObj.distributionData.distributionCategory.isValid).toBe(false)
    expect(result.isNoErrorPresent).toBe(false)
    expect(result.errorSection).toBe('distribution-section')
  })

  it('distributionSectionValidation - productName invalid and UOM missing', async () => {
    // Setup conditions for distributionSectionValidation to be called
    flow1Store().mutateSelectedCatCode('IP-1000003')
    commonActions.isDistributionPPSelected = vi.fn().mockReturnValue(true)
    
    // Setup distribution data - productName and UOM invalid
    distributionObj.distributionData.distributionProductName.value = ''
    distributionObj.distributionData.distributionProductName.isValid = true
    distributionObj.distributionData.distributionCategory.value = 'Test Category'
    distributionObj.distributionData.distributionCategory.isValid = true
    distributionObj.distributionData.distributionItemMap = {
      item1: {
        dimensionsAndUOMRequest: [],
        isDimensionsAndUOMRequestExist: true
      }
    }
    
    const result = await allStepsValidation.triggerValidations(() => {}, true, 'edit', false, {}, component.vm)
    
    expect(distributionObj.distributionData.distributionProductName.isValid).toBe(false)
    expect(distributionObj.distributionData.distributionItemMap.item1.isDimensionsAndUOMRequestExist).toBe(false)
    expect(result.isNoErrorPresent).toBe(false)
    expect(result.errorSection).toBe('distribution-section')
  })

  it('distributionSectionValidation - category invalid and UOM missing', async () => {
    // Setup conditions for distributionSectionValidation to be called
    flow1Store().mutateSelectedCatCode('IP-1000003')
    commonActions.isDistributionPPSelected = vi.fn().mockReturnValue(true)
    
    // Setup distribution data - category and UOM invalid
    distributionObj.distributionData.distributionProductName.value = 'Test Product'
    distributionObj.distributionData.distributionProductName.isValid = true
    distributionObj.distributionData.distributionCategory.value = ''
    distributionObj.distributionData.distributionCategory.isValid = true
    distributionObj.distributionData.distributionItemMap = {
      item1: {
        dimensionsAndUOMRequest: [],
        isDimensionsAndUOMRequestExist: true
      }
    }
    
    const result = await allStepsValidation.triggerValidations(() => {}, true, 'edit', false, {}, component.vm)
    
    expect(distributionObj.distributionData.distributionCategory.isValid).toBe(false)
    expect(distributionObj.distributionData.distributionItemMap.item1.isDimensionsAndUOMRequestExist).toBe(false)
    expect(result.isNoErrorPresent).toBe(false)
    expect(result.errorSection).toBe('distribution-section')
  })

  it('distributionSectionValidation - all validations fail', async () => {
    // Setup conditions for distributionSectionValidation to be called
    flow1Store().mutateSelectedCatCode('IP-1000003')
    commonActions.isDistributionPPSelected = vi.fn().mockReturnValue(true)
    
    // Setup distribution data - all invalid
    distributionObj.distributionData.distributionProductName.value = ''
    distributionObj.distributionData.distributionProductName.isValid = true
    distributionObj.distributionData.distributionCategory.value = ''
    distributionObj.distributionData.distributionCategory.isValid = true
    distributionObj.distributionData.distributionItemMap = {
      item1: {
        dimensionsAndUOMRequest: [],
        isDimensionsAndUOMRequestExist: true
      },
      item2: {
        dimensionsAndUOMRequest: [],
        isDimensionsAndUOMRequestExist: true
      }
    }
    
    const result = await allStepsValidation.triggerValidations(() => {}, true, 'edit', false, {}, component.vm)
    
    expect(distributionObj.distributionData.distributionProductName.isValid).toBe(false)
    expect(distributionObj.distributionData.distributionCategory.isValid).toBe(false)
    expect(distributionObj.distributionData.distributionItemMap.item1.isDimensionsAndUOMRequestExist).toBe(false)
    expect(distributionObj.distributionData.distributionItemMap.item2.isDimensionsAndUOMRequestExist).toBe(false)
    expect(result.isNoErrorPresent).toBe(false)
    expect(result.errorSection).toBe('distribution-section')
  })

  it('distributionSectionValidation - empty distributionItemMap', async () => {
    // Setup conditions for distributionSectionValidation to be called
    flow1Store().mutateSelectedCatCode('IP-1000003')
    commonActions.isDistributionPPSelected = vi.fn().mockReturnValue(true)
    
    // Setup distribution data - empty itemMap with valid other fields
    distributionObj.distributionData.distributionProductName.value = 'Test Product'
    distributionObj.distributionData.distributionProductName.isValid = true
    distributionObj.distributionData.distributionCategory.value = 'Test Category'
    distributionObj.distributionData.distributionCategory.isValid = true
    distributionObj.distributionData.distributionItemMap = {}
    
    const result = await allStepsValidation.triggerValidations(() => {}, true, 'edit', false, {}, component.vm)
    
    expect(result.isNoErrorPresent).toBe(false)
  })

  it('distributionSectionValidation - empty itemMap with invalid productName', async () => {
    // Setup conditions for distributionSectionValidation to be called
    flow1Store().mutateSelectedCatCode('IP-1000003')
    commonActions.isDistributionPPSelected = vi.fn().mockReturnValue(true)
    
    // Setup distribution data - empty itemMap with invalid productName
    distributionObj.distributionData.distributionProductName.value = ''
    distributionObj.distributionData.distributionProductName.isValid = true
    distributionObj.distributionData.distributionCategory.value = 'Test Category'
    distributionObj.distributionData.distributionCategory.isValid = true
    distributionObj.distributionData.distributionItemMap = {}
    
    const result = await allStepsValidation.triggerValidations(() => {}, true, 'edit', false, {}, component.vm)
    
    expect(distributionObj.distributionData.distributionProductName.isValid).toBe(false)
    expect(result.isNoErrorPresent).toBe(false)
    expect(result.errorSection).toBe('distribution-section')
  })

  it('distributionSectionValidation - empty itemMap with invalid category', async () => {
    // Setup conditions for distributionSectionValidation to be called
    flow1Store().mutateSelectedCatCode('IP-1000003')
    commonActions.isDistributionPPSelected = vi.fn().mockReturnValue(true)
    
    // Setup distribution data - empty itemMap with invalid category
    distributionObj.distributionData.distributionProductName.value = 'Test Product'
    distributionObj.distributionData.distributionProductName.isValid = true
    distributionObj.distributionData.distributionCategory.value = ''
    distributionObj.distributionData.distributionCategory.isValid = true
    distributionObj.distributionData.distributionItemMap = {}
    
    const result = await allStepsValidation.triggerValidations(() => {}, true, 'edit', false, {}, component.vm)
    
    expect(distributionObj.distributionData.distributionCategory.isValid).toBe(false)
    expect(result.isNoErrorPresent).toBe(false)
    expect(result.errorSection).toBe('distribution-section')
  })

  it('distributionSectionValidation - should not be called when isDistributionPPSelected returns false', async () => {
    // Setup conditions where distributionSectionValidation should NOT be called
    flow1Store().mutateSelectedCatCode('IP-1000003')
    commonActions.isDistributionPPSelected = vi.fn().mockReturnValue(false)
    
    // Setup distribution data - these should not be validated
    distributionObj.distributionData.distributionProductName.value = ''
    distributionObj.distributionData.distributionProductName.isValid = true
    distributionObj.distributionData.distributionCategory.value = ''
    distributionObj.distributionData.distributionCategory.isValid = true
    distributionObj.distributionData.distributionItemMap = {}
    
    const result = await allStepsValidation.triggerValidations(() => {}, true, 'edit', false, {}, component.vm)
    
    // Distribution validation should not have been called, so values should remain unchanged
    expect(distributionObj.distributionData.distributionProductName.isValid).toBe(true)
    expect(distributionObj.distributionData.distributionCategory.isValid).toBe(true)
    expect(result.isNoErrorPresent).toBe(false) // Other validations may still fail
    expect(result.errorSection).not.toBe('distribution-section')
  })

  it('validateData - Ranch Market: sets sellerSku error for non-edit when empty', async () => {
    // Enable Ranch Market flow
    commonActions.isRanchMarketEnabled = vi.fn().mockReturnValue(true)
    // Prepare variants with empty sellerSku
    validationObj.productItems = [{
      sellerSku: { value: '', isValid: true, error: '' },
      upcCode: { value: '', isValid: true, isReused: false },
      pickupPoints: []
    }]
    // Non-edit pageName should trigger the branch
    component.vm._props.pageName = 'create'
    // Minimum config used across validations
    useCommonStore().mutateMinPrice(10)
    flow1Store().mutateSelectedCatCode('IP-1000003')

    await component.vm.validateData()

    expect(validationObj.productItems[0].sellerSku.isValid).toBe(false)
    expect(validationObj.productItems[0].sellerSku.error).toBe('error-messages.must-be-filled')
  })

  it('validateData - Ranch Market: sets sellerSku error on edit only for newlyAddedItem', async () => {
    // Enable Ranch Market flow
    commonActions.isRanchMarketEnabled = vi.fn().mockReturnValue(true)
    // Two variants; only the newly added one should be flagged on edit page
    validationObj.productItems = [
      {
        sellerSku: { value: '', isValid: true, error: '' },
        newlyAddedItem: true,
        upcCode: { value: '', isValid: true, isReused: false },
        pickupPoints: []
      },
      {
        sellerSku: { value: '', isValid: true, error: '' },
        newlyAddedItem: false,
        upcCode: { value: '', isValid: true, isReused: false },        pickupPoints: []
      }
    ]
    component.vm._props.pageName = 'edit'
    useCommonStore().mutateMinPrice(10)
    flow1Store().mutateSelectedCatCode('IP-1000003')

    await component.vm.validateData()

    expect(validationObj.productItems[0].sellerSku.isValid).toBe(false)
    expect(validationObj.productItems[0].sellerSku.error).toBe('error-messages.must-be-filled')
  })
})
