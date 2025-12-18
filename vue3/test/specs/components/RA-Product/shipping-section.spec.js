import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import ShippingSection from '@vue3/components/RA-Product/js/shipping-section.js'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import commonMock from '@vue3/api-mock/common-mock.js'
import commonActions from '@vue3/utils/common-actions'
import validationObj from '@vue3/app-constants/validation-object'
import allStepsValidation from '@vue3/utils/all-steps-validations-service'
import commonConstants from '@vue3/app-constants/common-constants'
import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {flow2Store} from '@vue3/store/module/flow2-store'
import productFieldTracker from '@vue3/utils/product-field-tracker.js'

vi.mock('@vue3/utils/product-field-tracker.js', () => ({
  default: {
    trackFieldBlur: vi.fn()
  }
}))

setActivePinia(createPinia())

const logistics = [{
  logisticProductCode: 'BES_TMS_TRADE_IN',
  selected: false,
  logisticOptionCode: null,
  logisticOptionName: null,
  requiredLongLat: false,
  additionalInformation: null,
  logisticProductName: 'BES TMS TRADE IN',
  highlightedInformation: '<p>asdasdasd</p>',
  downloadInformation: null,
  downloadable: false,
  historyAvailable: false
}]
let productDetail = {
  'id': '6038f58de4b0d186aeee444c',
  'productSku': 'TOQ-15120-00623',
  'productCode': 'MTA-0517665',
  'businessPartnerCode': 'TOQ-15779',
  'synchronize': true,
  'productName': 'testUSP22212',
  'productType': 2,
  'categoryCode': 'AS-1000019',
  'categoryName': 'Ashok 31',
  'categoryHierarchy': 'Ashok 1 > Ashok 2 > Ashok 31',
  'brand': 'Samson',
  'description': '<p>bvjdxbcz</p>',
  'specificationDetail': '<ul><li>Brand<ul><li>Samson</li></ul></li><li>Aksesoris<ul><li>3</li></ul></li></ul>',
  'uniqueSellingPoint': '• Case Premium Bagian Belakang Dove Transparan , Kelebihan :~Bagian belakang dove.~Ada crack / Anti jatuh.~Bagian belakang transparan tampil elegant~Anti Pecah / Sobek karena pakai bahan lentur.~Penuh warna glosy di List sekelilingnya~Slim dan pas di gengam di tangan~Anti lecet karena menggunakan Kualitas bahan terbaik~Lepas pasang sangat mudah , tidak keras / kasar.',
  'productStory': null,
  'disableUnSync': true,
  'length': 20.0,
  'width': 20.0,
  'height': 20.0,
  'weight': 0.2,
  'promoLabels': [],
  'shippingWeight': 1.333,
  'dangerousGoodsLevel': 0,
  'productLevel3Logistics': [{
    'logisticProductCode': 'GOSEND',
    'logisticProductName': 'GOSEND Instant',
    'requiredLongLat': true,
    'highlightedInformation': 'high',
    'selected': false
  },
  {
    'logisticProductCode': 'GOSEND_INSTANT_HD',
    'logisticProductName': 'GOSEND_INSTANT_HD',
    'requiredLongLat': true,
    'highlightedInformation': null,
    'selected': false
  },
  {
    'logisticProductCode': 'GOSEND_SAMEDAY',
    'logisticProductName': 'GOSEND Sameday',
    'requiredLongLat': true,
    'highlightedInformation': null,
    'selected': true
  },
  {
    'logisticProductCode': 'GRAB_INSTANT_HD',
    'logisticProductName': 'GRAB_INSTANT_HD',
    'requiredLongLat': true,
    'highlightedInformation': null,
    'selected': false
  },
  {
    'logisticProductCode': 'GRAB_SAMEDAY',
    'logisticProductName': 'GRAB Sameday',
    'requiredLongLat': true,
    'highlightedInformation': '<p>Batas autocancel<span> </span><strong>1 hari kerja</strong>. Fulfillment hanya dapat dilakukan pukul 08.00 - 15.30.</p>',
    'selected': false
  },
  {
    'logisticProductCode': 'JNE',
    'logisticProductName': 'JNE Regular',
    'requiredLongLat': false,
    'highlightedInformation': null,
    'selected': true
  },
  {
    'logisticProductCode': 'RPX_COD',
    'logisticProductName': 'RPX COD (ERP)',
    'requiredLongLat': false,
    'highlightedInformation': null,
    'selected': true
  }
  ],
  'attributes': [{
    'id': null,
    'attributeCode': 'GA-M000174',
    'attributeType': 'PREDEFINED_ATTRIBUTE',
    'values': [
      'Garansi 2 Tahun'
    ],
    'skuValue': true,
    'attributeName': 'Garansi Komponen',
    'itemSku': null,
    'variantCreation': false,
    'mandatory': true,
    'basicView': true
  },
  {
    'id': null,
    'attributeCode': 'BR-M036969',
    'attributeType': 'PREDEFINED_ATTRIBUTE',
    'values': [
      'Samson'
    ],
    'skuValue': false,
    'attributeName': 'Brand',
    'itemSku': null,
    'variantCreation': false,
    'mandatory': false,
    'basicView': true
  },
  {
    'id': null,
    'attributeCode': 'AK-0036815',
    'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
    'values': [
      '3'
    ],
    'skuValue': false,
    'attributeName': 'Aksesoris',
    'itemSku': null,
    'variantCreation': false,
    'mandatory': false,
    'basicView': false
  }
  ],
  'images': [{
    'id': null,
    'mainImage': true,
    'sequence': 0,
    'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg'
  },
  {
    'id': null,
    'mainImage': false,
    'sequence': 0,
    'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg'
  }],
  'url': '',
  'installationRequired': false,
  'categoryId': '8866289d-0abe-436b-a719-5163330d2a3b',
  'enableEdit': true,
  'version': null,
  'wholesalePriceConfigEnabled': false,
  'productScore': {
    'MANDATORY_INFO_RULE': 15.0,
    'PRODUCT_TITLE_RULE': 0.0,
    'DESCRIPTION_RULE': 0.0,
    'USP_RULE': 5.0,
    'RECOMMENDED_ATTRIBUTE_RULE': 20.0,
    'REMAINING_ATTRIBUTE_RULE': 9.0,
    'VIDEO_URL_RULE': 0.0,
    'IMAGE_RULE': 0.0,
    'VARIANT_CREATING_RULE': 5.0,
    'EAN_UPC_RULE': 1.0,
    'TOTAL_SCORE': 55.0
  },
  'productEditable': true,
  'isSuspended': false,
  'isRejected': false,
  'isArchived': false,
  'postlive': true,
  'distinctPickUpPoints': [{
    'pickupPointCode': null,
    'pickupPointName': null
  }],
  'cogsViewable': false,
  'pristineSupportedCategory': false,
  'pickupPointCodes': ['PP-3000222'],
  'preOrder': {
    'isPreOrder': true,
    'preOrderType': 'Day',
    'preOrderValue': 10,
    'preOrderDate': null
  }
}
var businessPartnerDetail = global.matchApiMockPath('/backend/product-external/api/productBusinessPartners/getBusinessPartnerProfileById', commonMock).value
useCommonStore().mutateBusinessPartner(businessPartnerDetail)
productDetailStore().mutateItemSkuDetail(productDetail)
useCommonStore().mutateLogisticProducts(logistics)
vi.mock('@vue3/api/external-service', () => {
  return {
    default: {
      getUserDetails: vi.fn((success, errorHandler) =>
        success({
          body: {
            'errorMessage': null,
            'errorCode': null,
            'success': true,
            'requestId': '1',
            'value': {
              'username': 'swathi.salipalli@gdn-commerce.com',
              'name': 'Swathi Salipalli',
              'customFields': {
                'commissionType': 'TD'
              },
              'mode': {
                'code': 'TOQ-60003',
                'type': 'STORE',
                'name': 'Toko Qa AGR'
              },
              'userId': 'cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb',
              'accessibilities': [{
                'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PICKUP-POINT',
                'privilege': null
              }, {
                'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE',
                'privilege': null
              }, {
                'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-AVAILABLE-STOCK',
                'privilege': null
              }, {
                'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE',
                'privilege': null
              }, {
                'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE',
                'privilege': null
              }, {
                'code': 'MAINTAIN_PRODUK_SKU_O2O',
                'privilege': null
              }]
            }
          }
        })
      )
    }
  }
})
vi.mock('@vue3/api/flow1-api-service', () => {
  return {
    default: {
      getBusinessPartner: vi.fn((success, errorHandler) => {
        success({
          body: {
            'success': false,
            'requestId': 'jasicka.i.kusuma@gdn-commerce.com--5724676969936169875',
            'value': {
              'businessPartnerCode': 'TOQ-15120',
              'businessPartnerType': '1',
              'businessPartnerName': 'Toko Seoul Delay - CM 1',
              'id': '581ae487d912711904dd0b8a',
              'cncActivated': false,
              'company': {
                'merchantType': 'CM'
              },
              'productSettings': {
                'regular': false,
                'fbb': false,
                'offlineToOnline': false,
                'cnc': false
              },
              'multiDefaultAddressFlag': true,
              'bigProductFlag': true,
              'bopisFlag': true
            }
          }
        })
        errorHandler({body: {errorMessage: 'something went wrong'}})
      }),
      generateShippingWeight: vi.fn((categoryCode, params, success, errorHandler) => {
        success({
          body: {
            'success': true,
            value: 0.167
          }
        })
        errorHandler({body: {errorMessage: 'something wrong'}})
      })
    }
  }
})
commonActions.isInstoreSwitchEnabled= vi.fn().mockReturnValue(true);
describe('ShippingSection', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ShippingSection, {
      i18n,
      mocks: {
        $t: vi.fn(),
        $i18n: {
          locale: 'en'
        }
      },
      propsData: {
        freeSampleFlag: false,
        logisticsData: logistics,
        isNeedCorrection: true,
        vendorNeedCorrectionData: {
          vendorErrorFields: ['packageDimension'],
          merchantModifiedFields: []
        },
        toggleShippingBopis: false,
        updateShippingHeading: 0,
        selectedPickupPoints: [{'geolocation': {
          'id': null,
          'storeId': null,
          'createdDate': null,
          'createdBy': null,
          'updatedDate': null,
          'updatedBy': null,
          'version': null,
          'placeId': 'somevalue',
          'latitude': -6.9968352,
          'longitude': 107.6181912,
          'streetAddress': null
        }}]
      }
    })
    vitest.resetModules()
    // vitest.clearAllMocks()
  })
  
  afterEach(() => {
    vi.useRealTimers()
  })

  it('validateDimensions', () => {
    const logistics = [{
      logisticProductCode: 'BES_TMS_TRADE_IN',
      selected: false,
      logisticOptionCode: null,
      logisticOptionName: null,
      requiredLongLat: false,
      additionalInformation: null,
      logisticProductName: 'BES TMS TRADE IN',
      highlightedInformation: '<p>asdasdasd</p>',
      downloadInformation: null,
      downloadable: false,
      historyAvailable: false
    }, {
      logisticProductCode: 'BES_TMS_TRADE_IN',
      selected: false,
      logisticOptionCode: null,
      logisticOptionName: null,
      requiredLongLat: false,
      additionalInformation: null,
      logisticProductName: 'BES TMS TRADE IN',
      highlightedInformation: '<p>asdasdasd</p>',
      downloadInformation: null,
      downloadable: false,
      historyAvailable: false
    }]
    useCommonStore().mutateLogisticProducts(logistics)
    component.vm.validationObj['length'].value = 0
    component.vm._props.toggleShippingBopis = true
    component.vm._props.updateShippingHeading = 1
    component.vm.validateDimensions('length')
    expect(component.vm.validationObj['length'].isValid).toBeFalsy()
  })
  it('validateDimensions', () => {
    const logistics = [{
      logisticProductCode: 'BES_TMS_TRADE_IN',
      selected: false,
      logisticOptionCode: null,
      logisticOptionName: null,
      requiredLongLat: false,
      additionalInformation: null,
      logisticProductName: 'BES TMS TRADE IN',
      highlightedInformation: '<p>asdasdasd</p>',
      downloadInformation: null,
      downloadable: false,
      historyAvailable: false
    }, {
      logisticProductCode: 'BES_TMS_TRADE_IN',
      selected: false,
      logisticOptionCode: null,
      logisticOptionName: null,
      requiredLongLat: false,
      additionalInformation: null,
      logisticProductName: 'BES TMS TRADE IN',
      highlightedInformation: '<p>asdasdasd</p>',
      downloadInformation: null,
      downloadable: false,
      historyAvailable: false
    }]
    useCommonStore().mutateLogisticProducts(logistics)
    component.vm.validationObj['length'].value = 1000001
    component.vm.validateDimensions('length')
    expect(component.vm.validationObj['length'].isValid).toBeFalsy()
  })
  it('validateDimensions', () => {
    const logistics = [{
      logisticProductCode: 'BES_TMS_TRADE_IN',
      selected: false,
      logisticOptionCode: null,
      logisticOptionName: null,
      requiredLongLat: false,
      additionalInformation: null,
      logisticProductName: 'BES TMS TRADE IN',
      highlightedInformation: '<p>asdasdasd</p>',
      downloadInformation: null,
      downloadable: false,
      historyAvailable: false
    }, {
      logisticProductCode: 'BES_TMS_TRADE_IN',
      selected: false,
      logisticOptionCode: null,
      logisticOptionName: null,
      requiredLongLat: false,
      additionalInformation: null,
      logisticProductName: 'BES TMS TRADE IN',
      highlightedInformation: '<p>asdasdasd</p>',
      downloadInformation: null,
      downloadable: false,
      historyAvailable: false
    }]
    useCommonStore().mutateLogisticProducts(logistics)
    component.vm.validationObj['weight'].value = 1000000001
    component.vm.validateDimensions('weight')
    expect(component.vm.validationObj['weight'].isValid).toBeFalsy()
  })
  it('validateDimensions for shipping weight', () => {
    productDetail.productEditable = false
    productDetailStore().mutateItemSkuDetail(productDetail)
    useCommonStore().mutateLogisticProducts([])
    component.vm.validationObj['shippingWeight'].value = 20
    component.vm.validateDimensions('shippingWeight')
    expect(component.vm.validationObj['shippingWeight'].isValid).toBeTruthy()
  })
  it('validateDimensions for shipping weight if case', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['MTAAndroid']
    })
    useCommonStore().mutateLogisticProducts([])
    component.vm.validationObj['shippingWeight'].value = 20
    component.vm.validateDimensions('shippingWeight')
    expect(component.vm.validationObj['shippingWeight'].isValid).toBeTruthy()
  })
  it('calculateShippingWeight if no value is present dont call api', () => {
    expect(component.vm.calculateShippingWeight()).toBeUndefined()
  })
  it('validateDimensions if case', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['MTAAndroid']
    })
    component.vm.validationObj['length'].value = 12
    component.vm.validationObj['width'].value = 14
    component.vm.validationObj['height'].value = 14
    component.vm.validationObj['weight'].value = 14
    component.vm.validateDimensions('length')
    expect(component.vm.validationObj['length'].isValid).toBe(true)
  })
  it('validateDimensions', () => {
    component.vm.validationObj['length'].value = 12
    component.vm.validationObj['width'].value = 14
    component.vm.validationObj['height'].value = 14
    component.vm.validationObj['weight'].value = 14
    component.vm.validateDimensions('length')
    expect(component.vm.validationObj['length'].isValid).toBeTruthy()
  })
  it('calculateShippingWeight', () => {
    expect(component.vm.calculateShippingWeight()).toBeUndefined()
  })
  it('generateShippingWeightSuccess for > 50 kg shipping weight for TD merchant', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['Web']
    })
    const userDetails = {
      customFields: {
        commissionType: 'TD'
      }
    }
    useCommonStore().mutateUserDetails(userDetails)
    component.vm.generateShippingWeightSuccess(56)
    expect(component.vm.validationObj['shippingWeight'].value).toEqual(56)
  })
  it('generateShippingWeightSuccess for > 50 kg shipping weight for CM merchant', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['Web']
    })
    const userDetails = {
      customFields: {
        commissionType: 'CM'
      }
    }
    useCommonStore().mutateUserDetails(userDetails)
    component.vm.generateShippingWeightSuccess(56)
    expect(component.vm.validationObj['shippingWeight'].value).toEqual(56)
  })
  it('updateLogistics ', () => {
    component.vm.updateLogistics()
    expect(component.vm.logistics).toEqual([{'additionalInformation': null, 'downloadInformation': null, 'downloadable': false, 'highlightedInformation': '<p>asdasdasd</p>', 'historyAvailable': false, 'logisticOptionCode': null, 'logisticOptionName': null, 'logisticProductCode': 'BES_TMS_TRADE_IN', 'logisticProductName': 'BES TMS TRADE IN', 'requiredLongLat': false, 'selected': false}])
  })
  it('updateLogistics else case', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['MTAAndroid']
    })
    component.vm.updateLogistics()
    expect(component.vm.logistics).toEqual([{'additionalInformation': null, 'downloadInformation': null, 'downloadable': false, 'highlightedInformation': '<p>asdasdasd</p>', 'historyAvailable': false, 'logisticOptionCode': null, 'logisticOptionName': null, 'logisticProductCode': 'BES_TMS_TRADE_IN', 'logisticProductName': 'BES TMS TRADE IN', 'requiredLongLat': false, 'selected': false}])
  })
  it('updateLogistics else case', () => {
    commonActions.getDeviceType = vi.fn().mockReturnValue('Mweb')
    component.vm.updateLogistics()
    expect(component.vm.logistics).toEqual([{'additionalInformation': null, 'downloadInformation': null, 'downloadable': false, 'highlightedInformation': '<p>asdasdasd</p>', 'historyAvailable': false, 'logisticOptionCode': null, 'logisticOptionName': null, 'logisticProductCode': 'BES_TMS_TRADE_IN', 'logisticProductName': 'BES TMS TRADE IN', 'requiredLongLat': false, 'selected': false}])
  })
  it('updatePreOrderValidationObj', () => {
    component.vm.updatePreOrderValidationObj({
      name: 'preOrder',
      preOrderType: '',
      value: '',
      isPreOrder: true,
      isValid: true,
      isSelected: true,
      isInRange: true
    })
    expect(component.vm.preOrderData).toEqual({
      name: 'preOrder',
      preOrderType: '',
      value: '',
      isPreOrder: true,
      isValid: true,
      isSelected: true,
      isInRange: true
    })
  })

  it('updatePreOrderValidationObj - showPreorderQuota true when not in edit page', () => {
    const mockMutateShowPreorderQuota = vi.spyOn(useCommonStore(), 'mutateShowPreorderQuota')
    component.vm._props.pageName = 'flow1'
    component.vm.updatePreOrderValidationObj({
      name: 'preOrder',
      preOrderType: 'DATE',
      value: '2024-12-31',
      isPreOrder: true,
      isValid: true,
      isSelected: true,
      isInRange: true
    })
    expect(mockMutateShowPreorderQuota).toHaveBeenCalledWith(true)
  })

  it('updatePreOrderValidationObj - showPreorderQuota true when in edit page with future date', () => {
    const mockMutateShowPreorderQuota = vi.spyOn(useCommonStore(), 'mutateShowPreorderQuota')
    const mockCurrentDate = new Date('2024-01-15T00:00:00.000Z')
    vi.setSystemTime(mockCurrentDate)
    
    component.vm._props.pageName = 'edit'
    const futureDate = new Date('2024-01-25T00:00:00.000Z') // 10 days in the future
    
    component.vm.updatePreOrderValidationObj({
      name: 'preOrder',
      preOrderType: 'DATE',
      value: futureDate.toISOString(),
      isPreOrder: true,
      isValid: true,
      isSelected: true,
      isInRange: true
    })
    expect(mockMutateShowPreorderQuota).toHaveBeenCalledWith(true)
  })

  it('updatePreOrderValidationObj - showPreorderQuota false when in edit page with past date', () => {
    const mockMutateShowPreorderQuota = vi.spyOn(useCommonStore(), 'mutateShowPreorderQuota')
    // Mock current date to 2024-01-15
    const mockCurrentDate = new Date('2024-01-15T00:00:00.000Z')
    vi.setSystemTime(mockCurrentDate)
    
    component.vm._props.pageName = 'edit'
    const pastDate = new Date('2024-01-05T00:00:00.000Z') // 10 days in the past
    
    component.vm.updatePreOrderValidationObj({
      name: 'preOrder',
      preOrderType: 'DATE',
      value: pastDate.toISOString(),
      isPreOrder: true,
      isValid: true,
      isSelected: true,
      isInRange: true
    })
    expect(mockMutateShowPreorderQuota).toHaveBeenCalledWith(false)
  })

  it('updatePreOrderValidationObj - showPreorderQuota false when in edit page with current date', () => {
    const mockMutateShowPreorderQuota = vi.spyOn(useCommonStore(), 'mutateShowPreorderQuota')
    // Mock current date to 2024-01-15
    const mockCurrentDate = new Date('2024-01-15T00:00:00.000Z')
    vi.setSystemTime(mockCurrentDate)
    
    component.vm._props.pageName = 'edit'
    const currentDate = new Date('2024-01-15T00:00:00.000Z') // Same as current date
    
    component.vm.updatePreOrderValidationObj({
      name: 'preOrder',
      preOrderType: 'DATE',
      value: currentDate.toISOString(),
      isPreOrder: true,
      isValid: true,
      isSelected: true,
      isInRange: true
    })
    expect(mockMutateShowPreorderQuota).toHaveBeenCalledWith(false)
  })

  it('updatePreOrderValidationObj - showPreorderQuota false when in edit page without value', () => {
    const mockMutateShowPreorderQuota = vi.spyOn(useCommonStore(), 'mutateShowPreorderQuota')
    component.vm._props.pageName = 'edit'
    
    component.vm.updatePreOrderValidationObj({
      name: 'preOrder',
      preOrderType: 'DATE',
      value: '',
      isPreOrder: true,
      isValid: true,
      isSelected: true,
      isInRange: true
    })
    expect(mockMutateShowPreorderQuota).toHaveBeenCalledWith(false)
  })

  it('updatePreOrderValidationObj - showPreorderQuota false when isPreOrder is false', () => {
    const mockMutateShowPreorderQuota = vi.spyOn(useCommonStore(), 'mutateShowPreorderQuota')
    component.vm._props.pageName = 'flow1'
    
    component.vm.updatePreOrderValidationObj({
      name: 'preOrder',
      preOrderType: 'DATE',
      value: '2024-12-31',
      isPreOrder: false,
      isValid: true,
      isSelected: true,
      isInRange: true
    })
    expect(mockMutateShowPreorderQuota).toHaveBeenCalledWith(false)
  })

  it('updatePreOrderValidationObj - showPreorderQuota false when preOrderType is null', () => {
    const mockMutateShowPreorderQuota = vi.spyOn(useCommonStore(), 'mutateShowPreorderQuota')
    component.vm._props.pageName = 'flow1'
    
    component.vm.updatePreOrderValidationObj({
      name: 'preOrder',
      preOrderType: null,
      value: '2024-12-31',
      isPreOrder: true,
      isValid: true,
      isSelected: true,
      isInRange: true
    })
    expect(mockMutateShowPreorderQuota).toHaveBeenCalledWith(false)
  })

  it('updatePreOrderValidationObj - showPreorderQuota false when preOrderType is undefined', () => {
    const mockMutateShowPreorderQuota = vi.spyOn(useCommonStore(), 'mutateShowPreorderQuota')
    component.vm._props.pageName = 'flow1'
    component.vm.updatePreOrderValidationObj({
      name: 'preOrder',
      preOrderType: undefined,
      value: '2024-12-31',
      isPreOrder: true,
      isValid: true,
      isSelected: true,
      isInRange: true
    })
    expect(mockMutateShowPreorderQuota).toHaveBeenCalledWith(false)
  })
  it('getNeedRevisionPrdOrNot', () => {
    component.vm._props.selectedPickupPoints = [{'geolocation': {
      'id': null,
      'storeId': null,
      'createdDate': null,
      'createdBy': null,
      'updatedDate': null,
      'updatedBy': null,
      'version': null,
      'placeId': 'somevalue',
      'latitude': -6.9968352,
      'longitude': 107.6181912,
      'streetAddress': null
    }}, {'geolocation': {
      'id': null,
      'storeId': null,
      'createdDate': null,
      'createdBy': null,
      'updatedDate': null,
      'updatedBy': null,
      'version': null,
      'placeId': null,
      'latitude': -6.9968352,
      'longitude': 107.6181912,
      'streetAddress': null
    }}]
    component.vm._props.freeSampleFlag = true
    flow1Store().mutateIsExistingProduct(true)
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = false
    flow2Store().mutateOriginalProductData(null)
    expect(component.vm.getNeedRevisionPrdOrNot()).toBeTruthy()
  })
  it('getNeedRevisionPrdOrNot', () => {
    component.vm._props.selectedPickupPoints = [{'geolocation': {
      'id': null,
      'storeId': null,
      'createdDate': null,
      'createdBy': null,
      'updatedDate': null,
      'updatedBy': null,
      'version': null,
      'placeId': 'somevalue',
      'latitude': -6.9968352,
      'longitude': 107.6181912,
      'streetAddress': null
    }}, {'geolocation': {
      'id': null,
      'storeId': null,
      'createdDate': null,
      'createdBy': null,
      'updatedDate': null,
      'updatedBy': null,
      'version': null,
      'placeId': null,
      'latitude': -6.9968352,
      'longitude': 107.6181912,
      'streetAddress': null
    }}]
    component.vm._props.freeSampleFlag = false
    flow1Store().mutateIsExistingProduct(true)
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = false
    flow2Store().mutateOriginalProductData(null)
    expect(component.vm.getNeedRevisionPrdOrNot()).toBeTruthy()
  })

  it('getNeedRevisionPrdOrNot', () => {
    flow1Store().mutateIsExistingProduct(true)
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = true
    flow2Store().mutateOriginalProductData(null)
    component.vm._props.freeSampleFlag = false
    expect(component.vm.getNeedRevisionPrdOrNot()).toBeFalsy()
  })

  it('getNeedRevisionPrdOrNot', () => {
    flow1Store().mutateIsExistingProduct(true)
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = false
    flow2Store().mutateOriginalProductData(true)
    expect(component.vm.getNeedRevisionPrdOrNot()).toBeFalsy()
  })

  it('getNeedRevisionPrdOrNot', () => {
    flow1Store().mutateIsExistingProduct(false)
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = false
    flow2Store().mutateOriginalProductData(true)
    expect(component.vm.getNeedRevisionPrdOrNot()).toBeFalsy()
  })
  it('checkAllowedKeys with not allowed key', () => {
    component.vm.validationObj = {
      length: {
        value: 'asd'
      },
      width: {
        value: 'asd'
      },
      height: {
        value: 'asd'
      },
      shippingWeight: {
        value: 'asd'
      }
    }
    expect(component.vm.checkAllowedKeys({}, 'length')).toBeFalsy()
  })
  it('checkAllowedKeys with allowed key', () => {
    component.vm.validationObj = {
      length: {
        value: '122'
      },
      width: {
        value: '122'
      },
      height: {
        value: '122'
      },
      shippingWeight: {
        value: '122'
      }
    }
    expect(component.vm.checkAllowedKeys({}, 'length')).toBeUndefined()
  })
  it('resetPreOrderData', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['Web']
    })
    component.vm.preOrderData.isPreOrder = true
    component.vm.resetPreOrderData()
    expect(component.vm.preOrderData.preOrderType).toEqual('')
  })
  it('resetPreOrderData', () => {
    commonActions.getDeviceType = vi.fn().mockReturnValue('Web')
    component.vm.preOrderData.isPreOrder = true
    component.vm.resetPreOrderData()
    expect(component.vm.preOrderData.preOrderType).toEqual('')
  })
  it('resetPreOrderData', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['Web']
    })
    component.vm.preOrderData.isPreOrder = false
    component.vm.resetPreOrderData()
    expect(component.vm.preOrderData.preOrderType).toEqual('')
  })
  it('resetPreOrderData', () => {
    commonActions.getDeviceType = vi.fn().mockReturnValue('Mweb')
    component.vm.preOrderData.isPreOrder = false
    component.vm.resetPreOrderData()
    expect(component.vm.preOrderData.preOrderType).toEqual('')
  })
  it('isNeedRevision', () => {
    expect(component.vm.isNeedRevision('packageDimension')).toBeTruthy()
  })
  it('isRevised', () => {
    expect(component.vm.isRevised('packageDimension')).toBeFalsy()
  })
  it('madeCorrectionToFields with isNeedCorrection as false', () => {
    component = shallowMount(ShippingSection, {
      propsData: {
        logisticsData: logistics,
        isNeedCorrection: false,
        freeSampleFlag: true,
        vendorNeedCorrectionData: {
          vendorErrorFields: ['packageDimension'],
          merchantModifiedFields: []
        },
        selectedPickupPoints: [{geoLocationWebResponse: null}]
      }
    })
    expect(component.vm.madeCorrectionToFields('packageDimension')).toBeUndefined()
  })
  it('madeCorrectionToFields with isNeedCorrection as true', () => {
    expect(component.vm.madeCorrectionToFields('packageDimension')).toBeUndefined()
  })
  it('checkLatLong for valid pickpoint with requiredLongLat to true', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    useCommonStore().mutateBusinessPartner({
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': false,
        'merchantType': 'CM'
      },
      'productSettings': {
        'regular': false,
        'fbb': false,
        'offlineToOnline': false,
        'cnc': false
      },
      multiDefaultAddressFlag: true
    })
    component.vm.isValidPickupPoint = true
    expect(component.vm.checkLatLong(true)).toBeFalsy()
  })
  it('checkLatLong for valid pickpoint with requiredLongLat to true with valid pp false', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    useCommonStore().mutateBusinessPartner({
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': false,
        'merchantType': 'CM'
      },
      'productSettings': {
        'regular': false,
        'fbb': false,
        'offlineToOnline': false,
        'cnc': false
      },
      multiDefaultAddressFlag: true
    })
    component.vm.isValidPickupPoint = false
    component.vm._props.noPinPointPickupPoint = true
    expect(component.vm.checkLatLong(true)).toBeTruthy()
  })
  it('checkLatLong for valid pickpoint with requiredLongLat to true', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: false}
    component.vm._props.noPinPointPickupPoint = true
    component.vm.isValidPickupPoint = true
    expect(component.vm.checkLatLong(true)).toBeTruthy()
  })
  it('checkLatLong for valid pickpoint with requiredLongLat to true', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: false}
    component.vm._props.noPinPointPickupPoint = false
    component.vm.isValidPickupPoint = true
    expect(component.vm.checkLatLong(true)).toBeFalsy()
  })
  it('checkLatLong for invalid pickpoint with requiredLongLat to true', () => {
    component.vm._props.noPinPointPickupPoint = true
    component.vm.isValidPickupPoint = false
    expect(component.vm.checkLatLong(true)).toBeTruthy()
  })
  it('checkLatLong for valid pickpoint with requiredLongLat to false', () => {
    component.vm.isValidPickupPoint = true
    expect(component.vm.checkLatLong(false)).toBeFalsy()
  })
  it('checkPinPoints for invalid case', () => {
    useCommonStore().mutateBusinessPartner({'pickupPoints': [{'code': 'JKT-123',
      'name': 'Jakarta',
      'geolocation': {
        'placeId': '1234'
      }}, {'code': 'JKT-123',
      'name': 'Jakarta',
      'geolocation': {
        'placeId': null
      }}]})
    component.vm.checkPinPoints()
    expect(component.vm.isValidPickupPoint).toBeTruthy()
  })
  it('checkPinPoints for invalid case without geolocation', () => {
    useCommonStore().mutateBusinessPartner({'pickupPoints': [{'code': 'JKT-123',
      'name': 'Jakarta'}, {'code': 'JKT-123',
      'name': 'Jakarta'}]})
    component.vm.checkPinPoints()
    expect(component.vm.isValidPickupPoint).toBeTruthy()
  })
  it('checkPinPoints for valid case', () => {
    useCommonStore().mutateBusinessPartner({'pickupPoints': [{'code': 'JKT-123',
      'name': 'Jakarta',
      'geolocation': {
        'placeId': '1234'
      }}, {'code': 'JKT-123',
      'name': 'Jakarta',
      'geolocation': {
        'placeId': '123456'
      }}]})
    component.vm._props.selectedPickupPoints = [{geoLocationWebResponse: {placeId: null}}]
    component.vm.checkPinPoints()
    expect(component.vm.isValidPickupPoint).toBeFalsy()
  })
  it('checkPinPoints for valid case', () => {
    useCommonStore().mutateBusinessPartner({'pickupPoints': [{'code': 'JKT-123',
      'name': 'Jakarta',
      'geolocation': {
        'placeId': '1234'
      }}, {'code': 'JKT-123',
      'name': 'Jakarta',
      'geolocation': {
        'placeId': '123456'
      }}]})
    component.vm._props.selectedPickupPoints = [{geoLocationWebResponse: {placeId: 'some value'}}]
    component.vm.checkPinPoints()
    expect(component.vm.isValidPickupPoint).toBeTruthy()
  })
  it('showLogistics with skuExclusionFeatureSwitch true', () => {
    const businessPartner = {company: {cncActivated: true}}
    navigator.__defineGetter__('userAgent', function () {
      return ['Web']
    })
    component.vm.shippingType.value = 1
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm._props.defaultShippingConfig = {
      regular: {
        key: 'ra_product.shipping_label',
        value: true,
        isShown: false,
        tooltipMsg: 'ra_product.shipping_tooltip'
      },
      cnc: {
        key: 'ra_product.cnc_label',
        value: true,
        isShown: false,
        tooltipMsg: 'ra_product.cnc_tooltip'
      },
      fbb: {
        key: 'ra_product.fbb_label',
        value: false,
        isShown: false,
        tooltipMsg: 'ra_product.fbb_tooltip'
      },
      instore: {
        key: 'ra_product.instore_label',
        value: false,
        isShown: false,
        tooltipMsg: 'ra_product.instore_tooltip'
      }
    }
    const userDetails = {
      customFields: {
        commissionType: 'CC'
      }
    }
    useCommonStore().mutateUserDetails(userDetails)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {skuExclusionFeatureSwitch: true, multiPickupPointEnabled: true}
    expect(component.vm.showLogistics()).toBeTruthy()
  })
  it('showLogistics with skuExclusionFeatureSwitch true', () => {
    const businessPartner = {company: {cncActivated: true}}
    navigator.__defineGetter__('userAgent', function () {
      return ['Web']
    })
    component.vm.shippingType.value = 1
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm._props.defaultShippingConfig = {
      regular: {
        key: 'ra_product.shipping_label',
        value: false,
        isShown: false,
        tooltipMsg: 'ra_product.shipping_tooltip'
      },
      cnc: {
        key: 'ra_product.cnc_label',
        value: true,
        isShown: false,
        tooltipMsg: 'ra_product.cnc_tooltip'
      },
      fbb: {
        key: 'ra_product.fbb_label',
        value: false,
        isShown: false,
        tooltipMsg: 'ra_product.fbb_tooltip'
      },
      instore: {
        key: 'ra_product.instore_label',
        value: false,
        isShown: false,
        tooltipMsg: 'ra_product.instore_tooltip'
      }
    }
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {skuExclusionFeatureSwitch: true, multiPickupPointEnabled: true}
    expect(component.vm.showLogistics()).toBeFalsy()
  })
  it('showLogistics with skuExclusionFeatureSwitch true', () => {
    const businessPartner = {company: {cncActivated: true}}
    navigator.__defineGetter__('userAgent', function () {
      return ['Web']
    })
    component.vm.shippingType.value = 1
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm._props.defaultShippingConfig = {
      regular: {
        key: 'ra_product.shipping_label',
        value: false,
        isShown: false,
        tooltipMsg: 'ra_product.shipping_tooltip'
      },
      cnc: {
        key: 'ra_product.cnc_label',
        value: false,
        isShown: false,
        tooltipMsg: 'ra_product.cnc_tooltip'
      },
      fbb: {
        key: 'ra_product.fbb_label',
        value: false,
        isShown: false,
        tooltipMsg: 'ra_product.fbb_tooltip'
      },
      instore: {
        key: 'ra_product.instore_label',
        value: false,
        isShown: false,
        tooltipMsg: 'ra_product.instore_tooltip'
      }
    }
    const userDetails = {
      customFields: {
        commissionType: 'CC'
      }
    }
    useCommonStore().mutateUserDetails(userDetails)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {skuExclusionFeatureSwitch: true, multiPickupPointEnabled: true}
    expect(component.vm.showLogistics()).toBeTruthy()
  })
  it('showLogistics with skuExclusionFeatureSwitch true', () => {
    const businessPartner = {company: {cncActivated: true}}
    commonActions.getDeviceType = vi.fn().mockReturnValue('Mweb')
    component.vm.shippingType.value = 1
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm._props.defaultShippingConfig = {
      regular: {
        key: 'ra_product.shipping_label',
        value: false,
        isShown: false,
        tooltipMsg: 'ra_product.shipping_tooltip'
      },
      cnc: {
        key: 'ra_product.cnc_label',
        value: false,
        isShown: false,
        tooltipMsg: 'ra_product.cnc_tooltip'
      },
      fbb: {
        key: 'ra_product.fbb_label',
        value: false,
        isShown: false,
        tooltipMsg: 'ra_product.fbb_tooltip'
      },
      instore: {
        key: 'ra_product.instore_label',
        value: false,
        isShown: false,
        tooltipMsg: 'ra_product.instore_tooltip'
      }
    }
    const userDetails = {
      customFields: {
        commissionType: 'CC'
      }
    }
    useCommonStore().mutateUserDetails(userDetails)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {skuExclusionFeatureSwitch: true, multiPickupPointEnabled: true}
    expect(component.vm.showLogistics()).toBeTruthy()
  })

  it('showLogistics with skuExclusionFeatureSwitch false', () => {
    component.vm._props.defaultShippingConfig = {
      regular: {
        key: 'ra_product.shipping_label',
        value: false,
        isShown: false,
        tooltipMsg: 'ra_product.shipping_tooltip'
      },
      cnc: {
        key: 'ra_product.cnc_label',
        value: true,
        isShown: false,
        tooltipMsg: 'ra_product.cnc_tooltip'
      },
      fbb: {
        key: 'ra_product.fbb_label',
        value: false,
        isShown: false,
        tooltipMsg: 'ra_product.fbb_tooltip'
      },
      instore: {
        key: 'ra_product.instore_label',
        value: false,
        isShown: false,
        tooltipMsg: 'ra_product.instore_tooltip'
      }
    }
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {skuExclusionFeatureSwitch: false}
    expect(component.vm.showLogistics()).toBeFalsy()
  })
  it('saveProductShipping', () => {
    component.vm.validationObj = {
      'length': {
        'name': 'length',
        'validationFun': 'measurementCheck',
        'value': '2',
        'isValid': true
      },
      'width': {
        'name': 'width',
        'validationFun': 'measurementCheck',
        'value': '2',
        'isValid': true
      },
      'height': {
        'name': 'height',
        'validationFun': 'measurementCheck',
        'value': '2',
        'isValid': true
      },
      'weight': {
        'name': 'weight',
        'validationFun': 'measurementCheck',
        'value': '2',
        'isValid': true
      },
      'shippingWeight': {
        'name': 'shippingWeight',
        'validationFun': 'measurementCheck',
        'value': '24',
        'isValid': true
      }
    }
    expect(component.vm.saveProductShipping()).toBeUndefined()
  })
  it('saveProductShipping else case', () => {
    component.vm.validationObj = {
      'length': {
        'name': 'length',
        'validationFun': 'measurementCheck',
        'value': '',
        'isValid': false
      },
      'width': {
        'name': 'width',
        'validationFun': 'measurementCheck',
        'value': null,
        'isValid': false
      },
      'height': {
        'name': 'height',
        'validationFun': 'measurementCheck',
        'value': null,
        'isValid': false
      },
      'weight': {
        'name': 'weight',
        'validationFun': 'measurementCheck',
        'value': null,
        'isValid': false
      },
      'shippingWeight': {
        'name': 'shippingWeight',
        'validationFun': 'measurementCheck',
        'value': null,
        'isValid': false
      }
    }
    expect(component.vm.saveProductShipping()).toBeUndefined()
  })
  it('saveProductShipping else case', () => {
    commonConstants.dimensionUpperLimit = 100000
    commonConstants.weightUpperLimt = 100000000
    component.vm.shippingType = 1
    validationObj.productDimension = {
      length: {
        'name': 'length',
        'validationFun': 'measurementCheck',
        'value': 1000001,
        'isValid': true
      },
      width: {
        'name': 'width',
        'validationFun': 'measurementCheck',
        'value': 100000,
        'isValid': true
      },
      height: {
        'name': 'height',
        'validationFun': 'measurementCheck',
        'value': 100000,
        'isValid': true
      },
      weight: {
        'name': 'weight',
        'validationFun': 'measurementCheck',
        'value': 100000000,
        'isValid': true
      }
    }
    expect(allStepsValidation.dimensionSectionValidations(component.vm.pageName, component.vm)).toBe('shipping')
  })

  it('Valid floating number should return the number itself', () => {
    const event = {}
    const dimension = '3.141'
    expect(component.vm.validateFloatingNumber(event, dimension)).toBe('3.141')
  })

  it('Invalid floating number should return null', () => {
    const event = {}
    const dimension = '3.14159'
    expect(component.vm.validateFloatingNumber(event, dimension)).toBe(3.142)
  })

  it('Invalid input with disallowed key should remove the invalid key', () => {
    const event = { key: 'a', keyCode: 65 }
    const dimension = '2.5a'
    expect(component.vm.validateFloatingNumber(event, dimension)).toBe(0)
  })
  it('Invalid input with disallowed key should remove the invalid key', () => {
    const event = { key: '!', keyCode: 33 }
    const dimension = '7.89'
    expect(component.vm.validateFloatingNumberAllowedKeys(event, dimension)).toBe('7.8')
  })

  it('Valid input with allowed key should return the rounded number', () => {
    const event = { key: '3', keyCode: 51 }
    const dimension = '4.567'
    expect(component.vm.validateFloatingNumber(event, dimension)).toBe('4.567')
  })
  it('Valid input with allowed key should return the rounded number', () => {
    const event = { key: 'a', keyCode: 65 }
    const dimension = 'null'
    expect(component.vm.validateFloatingNumber(event, dimension)).toBe(0)
  })

  it('Round off number should return the rounded number', () => {
    component.vm.validationObj = {
      length: {
        value: 3.14159
      }
    }
    component.vm.roundOfNumber('length')
    expect(component.vm.validationObj['length'].value).toBe(3.142)
  })

  it('roundOfNumber should call tracker when pageName is flow1 for length', () => {
    vi.clearAllMocks()
    component.vm.pageName = 'flow1'
    useCommonStore().pagesNames = 'flow1'
    component.vm.validationObj = { length: { value: 5.5 } }
    component.vm.roundOfNumber('length')
    expect(productFieldTracker.trackFieldBlur).toHaveBeenCalledWith('length', 5.5)
  })

  it('roundOfNumber should call tracker when pageName is flow1 for height', () => {
    vi.clearAllMocks()
    component.vm.pageName = 'flow1'
    useCommonStore().pagesNames = 'flow1'
    component.vm.validationObj = { height: { value: 10.5 } }
    component.vm.roundOfNumber('height')
    expect(productFieldTracker.trackFieldBlur).toHaveBeenCalledWith('height', 10.5)
  })

  it('roundOfNumber should call tracker when pageName is flow1 for width', () => {
    vi.clearAllMocks()
    component.vm.pageName = 'flow1'
    useCommonStore().pagesNames = 'flow1'
    component.vm.validationObj = { width: { value: 8.3 } }
    component.vm.roundOfNumber('width')
    expect(productFieldTracker.trackFieldBlur).toHaveBeenCalledWith('width', 8.3)
  })

  it('roundOfNumber should call tracker when pageName is flow1 for weight', () => {
    vi.clearAllMocks()
    component.vm.pageName = 'flow1'
    useCommonStore().pagesNames = 'flow1'
    component.vm.validationObj = { weight: { value: 2.7 } }
    component.vm.roundOfNumber('weight')
    expect(productFieldTracker.trackFieldBlur).toHaveBeenCalledWith('weight', 2.7)
  })

  it('updateShippingType', () => {
    component.vm.shippingTypeHeading = [
      {
        productType: 1,
        shippingTypeTitle: 'product-detail.shipping-data-1-title',
        shippingTypeData: 'product-detail.shipping-data-1-value'
      },
      {
        productType: 2,
        shippingTypeTitle: 'product-detail.shipping-data-2-title',
        shippingTypeData: 'product-detail.shipping-data-2-value'
      },
      {
        productType: 3,
        shippingTypeTitle: 'product-detail.shipping-data-3-title',
        shippingTypeData: 'product-detail.shipping-data-3-value'
      }
    ]
    component.vm._props.pageName = 'edit'
    component.vm.shippingType.value = 2
    expect(component.vm.updateShippingType()).toBeUndefined()
  })
  it('updateShippingTypeHeading for Bp true Bopis false', () => {
    component.vm.shippingTypeHeading = [
      {
        index: 1,
        shippingTypeTitle: 'product-detail.shipping-data-1-title',
        shippingTypeData: 'product-detail.shipping-data-1-value'
      },
      {
        index: 3,
        shippingTypeTitle: 'product-detail.shipping-data-3-title',
        shippingTypeData: 'product-detail.shipping-data-3-value'
      }
    ]
    businessPartnerDetail.bigProductFlag = false
    businessPartnerDetail.bopisFlag = true
    useCommonStore().mutateBusinessPartner(businessPartnerDetail)
    expect(component.vm.updateShippingTypeHeading()).toBeUndefined()
  })
  it('updateShippingTypeHeading for Bp false Bopis true', () => {
    component.vm.shippingTypeHeading = [
      {
        index: 1,
        shippingTypeTitle: 'product-detail.shipping-data-1-title',
        shippingTypeData: 'product-detail.shipping-data-1-value'
      },
      {
        index: 2,
        shippingTypeTitle: 'product-detail.shipping-data-2-title',
        shippingTypeData: 'product-detail.shipping-data-2-value'
      }
    ]
    businessPartnerDetail.bigProductFlag = true
    businessPartnerDetail.bopisFlag = false
    useCommonStore().mutateBusinessPartner(businessPartnerDetail)
    expect(component.vm.updateShippingTypeHeading()).toBeUndefined()
  })
  it('updateShippingTypeHeading for Bp and Bopis true', () => {
    component.vm.shippingTypeHeading = [
      {
        index: 1,
        shippingTypeTitle: 'product-detail.shipping-data-1-title',
        shippingTypeData: 'product-detail.shipping-data-1-value'
      }
    ]
    businessPartnerDetail.bigProductFlag = false
    businessPartnerDetail.bopisFlag = false
    useCommonStore().mutateBusinessPartner(businessPartnerDetail)
    expect(component.vm.updateShippingTypeHeading()).toBeUndefined()
  })

  it('updateShippingTypeHeading', () => {
    component.vm.shippingTypeHeading = [
      {
        productType: 1,
        shippingTypeTitle: 'product-detail.shipping-data-1-title',
        shippingTypeData: 'product-detail.shipping-data-1-value'
      },
      {
        productType: 2,
        shippingTypeTitle: 'product-detail.shipping-data-2-title',
        shippingTypeData: 'product-detail.shipping-data-2-value'
      },
      {
        productType: 3,
        shippingTypeTitle: 'product-detail.shipping-data-3-title',
        shippingTypeData: 'product-detail.shipping-data-3-value'
      }
    ]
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
    expect(component.vm.updateShippingTypeHeading()).toBeUndefined()
  })

  it('selectShippingType seller bopis inelligible', () => {
    productDetail.productType = 3
    component.vm.previouslySelectedShippingType.value = 3
    component.vm._props.pageName = 'edit'
    productDetailStore().mutateItemSkuDetail(productDetail)
    expect(component.vm.selectShippingType()).toBeUndefined()
  })

  it('selectShippingType seller bopis inelligible', () => {
    productDetail.productType = 3
    component.vm.previouslySelectedShippingType.value = 3
    component.vm._props.pageName = 'flow1'
    productDetailStore().mutateItemSkuDetail(productDetail)
    useCommonStore().mutateFeatureSwitchData({bopisCNCRestrictionFeatureSwitch: true})
    expect(component.vm.selectShippingType()).toBeUndefined()
  })

  it('closeDialogBox confirm action', () => {
    component.vm.previouslySelectedShippingType.value = 3
    validationObj.shipping.productType.value = 2
    component.vm.closeDialogBox({type: 'confirm'})
    expect(component.vm.previouslySelectedShippingType.value).toBe(2)
  })
  it('closeDialogBox cancel action', () => {
    component.vm.previouslySelectedShippingType.value = 3
    validationObj.shipping.productType.value = 2
    component.vm.closeDialogBox({type: 'cancel'})
    expect(validationObj.shipping.productType.value).toBe(3)
  })
  it('isSellerBopisEligible', () => {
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
      'pickupPoints': ['ABC-123'],
      'userPicPickupPointCodeThreshold': 10
    }
    useCommonStore().userDetails = userDetails
    const businessPartner = {
      activated: true,
      activationDate: null,
      businessPartnerCode: 'TOQ-15120',
      businessPartnerName: 'Toko QA TD',
      businessPartnerType: '1',
      bopisFlag: false,
      id: '56931bd2e4b04e69cd0759a7',
      markForDelete: false,
      merchantStatus: 'ACTIVE',
      company: {
        merchantDeliveryType: 'PICKUP',
        merchantType: 'CM'
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    useCommonStore().businessPartner = businessPartner
    useCommonStore().featureSwitchData = {'bopisUnsupportedMerchantTypes': 'CM'}
    expect(component.vm.isSellerBopisEligible).toBeTruthy()
  })
  it('collapseShippingDetails true for instore seller', () => {
    commonActions.isInstoreSwitchEnabled = vi.fn().mockReturnValue(true);
    validationObj.salesOption.instore = true
    validationObj.salesOption.b2cActivated = false
    validationObj.productDimension = {length: { value: '' }, width: { value: '' },  height: { value: '' }, weight: { value: '' }}
    component.vm.collapseShippingDetails()
    expect(component.vm.isShippingSectionCollapse).toBe(true)
  })
  it('collapseShippingDetails false if b2cActivated is true', () => {
    commonActions.isInstoreSwitchEnabled = vi.fn().mockReturnValue(true)
    validationObj.salesOption.instore = false
    validationObj.salesOption.b2cActivated = true
    validationObj.productDimension = { length: { value: '' }, width: { value: '' }, height: { value: '' }, weight: { value: '' } }
    component.vm.isShippingSectionCollapse = false
    component.vm.collapseShippingDetails()
    expect(component.vm.isShippingSectionCollapse).toBe(false)
  })  
  it('collapseShippingDetails false if isInstoreSwitchEnabled is false', () => {
    commonActions.isInstoreSwitchEnabled = vi.fn().mockReturnValue(false)
    validationObj.salesOption.instore = false
    validationObj.salesOption.b2cActivated = true
    validationObj.productDimension = {length: { value: '' }, width: { value: '' }, height: { value: '' }, weight: { value: '' }}
    component.vm.collapseShippingDetails()
    expect(component.vm.isShippingSectionCollapse).toBe(false)
  })
  it('collapseShippingDetails false any product dimension is filled', () => {
    commonActions.isInstoreSwitchEnabled = vi.fn().mockReturnValue(true)
    validationObj.salesOption.instore = true
    validationObj.salesOption.b2cActivated = false
    validationObj.productDimension = {length: { value: '10' }, width: { value: '' }, height: { value: '' }, weight: { value: '' }}
    component.vm.collapseShippingDetails()
    expect(component.vm.isShippingSectionCollapse).toBe(false)
  })
  it('toggleShippingSection', () => {
    component.vm.isShippingSectionCollapse = false
    component.vm.toggleShippingSection()
    expect(component.vm.isShippingSectionCollapse).toBeTruthy()
  })
  it('isShowErrorOnDimensions - when partial value filled', () => {
    commonActions.isInstoreSwitchEnabled = vi.fn().mockReturnValue(true)
    validationObj.productDimension = {length: { value: '10' }, width: { value: '' }, height: { value: '' }, weight: { value: '' }}
    expect(component.vm.isShowErrorOnDimensions()).toBeTruthy()
  })
  it('isShowErrorOnDimensions - when all value filled and isInstoreSwitchEnabled is false', () => {
    commonActions.isInstoreSwitchEnabled = vi.fn().mockReturnValue(false)
    validationObj.productDimension = {length: { value: '10' }, width: { value: '10' }, height: { value: '10' }, weight: { value: '10' }}
    expect(component.vm.isShowErrorOnDimensions()).toBeTruthy()
  })
  it('isShowErrorOnDimensions - when no value filled', () => {
    commonActions.isInstoreSwitchEnabled = vi.fn().mockReturnValue(true)
    validationObj.productDimension = {length: { value: '' }, width: { value: '' }, height: { value: '' }, weight: { value: '' }}
    expect(component.vm.isShowErrorOnDimensions()).toBeFalsy()
  })
  it('viewDetails emits scrollToPriceStockForPoStock', () => {
    const emitSpy = vi.spyOn(component.vm, '$emit')
    component.vm.scrollToPriceStockForPoStock()
    expect(emitSpy).toHaveBeenCalledWith('scrollToPriceStockForPoStock')
  })
  it('resetPreOrderData with isPreOrder true', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['Web']
    })
    component.vm.preOrderData.isPreOrder = false
    useCommonStore().mutateFeatureSwitchData({ preOrderSwitch: true })
    useCommonStore().mutateUserDetails({ customFields: { isBlibliOMG: true } })
    useCommonStore().mutateBusinessPartner({ company: { merchantType: 'CM' } })
    component.vm.resetPreOrderData()
    expect(component.vm.preOrderData.preOrderType).toEqual('DATE')
  })

  it('resetPreOrderData with isPreOrder false', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['Web']
    })
    component.vm.preOrderData.isPreOrder = false
    useCommonStore().mutateFeatureSwitchData({ preOrderSwitch: true })
    useCommonStore().mutateUserDetails({ customFields: { isBlibliOMG: false } })
    component.vm.resetPreOrderData()
    expect(component.vm.preOrderData.preOrderType).toEqual('')
  })
})
