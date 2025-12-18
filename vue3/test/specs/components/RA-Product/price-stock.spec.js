import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import i18n from '@vue3/i18n'
import PriceStock from '@vue3/components/RA-Product/js/price-stock.js'
import { setActivePinia, createPinia } from 'pinia'
import validationObj from '@vue3/app-constants/validation-object'
import distributionObj from '@vue3/app-constants/distribution-object'
import commonActions from '@vue3/utils/common-actions.js'
import apiMock from '@vue3/api-mock/product-detail-mock.js'
import allStepsValidation from '@vue3/utils/all-steps-validations-service'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {flow2Store} from '@vue3/store/module/flow2-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'

setActivePinia(createPinia())

validationObj['productItems'] = [{generatedItemName: 'test', pickupPoints: []}]
validationObj['pickupPointIds'] = [{
  pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'
}]

const accessibilities = [{
  code: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA',
  privilege: 'READ'
}]
let accessibilityMap = new Map()
for (let i = 0; i < accessibilities.length; i++) {
  accessibilityMap.set(accessibilities[i].code, accessibilities[i].privilege)
}
const productDetailStores = productDetailStore()

// productDetailStores.mutateItemBasicDetailsByProductSkuItemsMap({'SKU-101': {itemSku: 'SKU-101', itemName: '', itemAttributes: [{attributeCode: 'FA-2000060', value: 'Merah'}, {attributeCode: 'WA-2000001', value: 'red', attributeName: 'Warna'}]}})
productDetailStores.itemBasicDetailsByProductSkuItemsMap = {'SKU-101': {itemSku: 'SKU-101', itemName: '', itemAttributes: [{attributeCode: 'FA-2000060', value: 'Merah'}, {attributeCode: 'WA-2000001', value: 'red', attributeName: 'Warna'}]}}
const useCommonStores = useCommonStore()
// useCommonStores.mutateUserAccessibilities(accessibilityMap)
useCommonStores.accessibilities = accessibilityMap
useCommonStores.featureSwitchData = {productBundlingEnabled: true, productBundlingEligibleMerchants: 'TD', enableSchedulesAtL5: false}
// useCommonStores.mutateBusinessPartner({company: {'merchantType': 'TD'}})
useCommonStores.businessPartner = {company: {'merchantType': 'TD'}}
productDetailStores.productItemPickupPoint = {
  'success': true,
  'requestId': '1653383852467',
  'content': [
    {
      'productCode': 'MTA-0879013',
      'itemSku': 'TOS-16005-02595-00001',
      'skuCode': 'MTA-0879013-00001',
      'productSku': 'TOS-16005-02595',
      'merchantSku': '',
      'merchantCode': 'TOS-16005',
      'itemName': 'GNC prod 1',
      'productType': 2,
      'lateFulfillment': true,
      'categoryCode': 'KA-1000133',
      'categoryId': '740f43b6-da08-4833-9e05-baf1a5f2226b',
      'categoryName': 'Kaos Kaki Wudhu',
      'categoryHierarchy': 'Fashion Muslim > Aksesoris Muslim > Kaos Kaki Wudhu',
      'images': [
        {
          'mainImage': true,
          'sequence': 0,
          'locationPath': '/93/MTA-0879013/apple_gnc-prod-1_full01.jpg',
          'markForDelete': false,
          'reviewType': null,
          'activeLocation': false,
          'commonImage': true
        },
        {
          'mainImage': false,
          'sequence': 1,
          'locationPath': '/93/MTA-0879013/apple_gnc-prod-1_full02.jpg',
          'markForDelete': false,
          'reviewType': null,
          'activeLocation': false,
          'commonImage': false
        }
      ],
      'isArchived': false,
      'cogs': null,
      'cogsErrorCode': null,
      'productScore': 58.0,
      'upcCode': '',
      'itemNumber': null,
      'freeSample': false,
      'suspended': false,
      'rejected': false,
      'availableStockLevel1': 0,
      'reservedStockLevel1': 0,
      'availableStockLevel2': 10,
      'reservedStockLevel2': 0,
      'minimumStockLevel2': 0,
      'synchronizeStock': false,
      'prices': [
        {
          'id': null,
          'channelId': 'DEFAULT',
          'price': 800.0,
          'salePrice': 800.0,
          'discountAmount': null,
          'discountStartDate': null,
          'discountEndDate': null,
          'promotionName': null,
          'discountPercentage': 0.0
        }
      ],
      'viewConfigs': [
        {
          'id': null,
          'channelId': 'DEFAULT',
          'display': true,
          'buyable': true
        }
      ],
      'off2OnActiveFlag': false,
      'promoBundling': true,
      'merchantPromoDiscount': false,
      'merchantPromoDiscountActivated': false,
      'priceEditDisabled': false,
      'priceEditDisabledReason': '',
      'itemCampaignMapped': false,
      'itemCampaignActivated': false,
      'campaignMaxPrice': 0.0,
      'campaignMinPrice': 0.0,
      'campaignCurrentPrice': null,
      'productSyncStatus': null,
      'nonDistributionAvailable': 0,
      'nonDistributionReserved': 0,
      'promoTypes': [
        'PROMO_BUNDLING'
      ],
      'enableEdit': true,
      'wholesalePriceActivated': null,
      'version': 0,
      'activePromoBundlings': [

      ],
      'productItemWholesalePrices': [

      ],
      'wholesalePromoActivated': false,
      'wholesalePriceConfigEnabled': false,
      'flashSaleActive': false,
      'cncActive': true,
      'pickUpPointCode': 'PE-12344',
      'pickUpPointName': 'name'
    },
    {
      'productCode': 'MTA-0879013',
      'itemSku': 'TOS-16005-02595-00001',
      'skuCode': 'MTA-0879013-00001',
      'productSku': 'TOS-16005-02595',
      'merchantSku': '',
      'merchantCode': 'TOS-16005',
      'itemName': 'GNC prod 1',
      'productType': 2,
      'lateFulfillment': true,
      'categoryCode': 'KA-1000133',
      'categoryId': '740f43b6-da08-4833-9e05-baf1a5f2226b',
      'categoryName': 'Kaos Kaki Wudhu',
      'categoryHierarchy': 'Fashion Muslim > Aksesoris Muslim > Kaos Kaki Wudhu',
      'images': [
        {
          'mainImage': true,
          'sequence': 0,
          'locationPath': '/93/MTA-0879013/apple_gnc-prod-1_full01.jpg',
          'markForDelete': false,
          'reviewType': null,
          'activeLocation': false,
          'commonImage': true
        },
        {
          'mainImage': false,
          'sequence': 1,
          'locationPath': '/93/MTA-0879013/apple_gnc-prod-1_full02.jpg',
          'markForDelete': false,
          'reviewType': null,
          'activeLocation': false,
          'commonImage': false
        }
      ],
      'isArchived': false,
      'cogs': null,
      'cogsErrorCode': null,
      'productScore': 58.0,
      'upcCode': '',
      'itemNumber': null,
      'freeSample': false,
      'suspended': false,
      'rejected': false,
      'availableStockLevel1': 0,
      'reservedStockLevel1': 0,
      'availableStockLevel2': 10,
      'reservedStockLevel2': 0,
      'minimumStockLevel2': 0,
      'synchronizeStock': false,
      'prices': [
        {
          'id': null,
          'channelId': 'DEFAULT',
          'price': 800.0,
          'salePrice': 800.0,
          'discountAmount': null,
          'discountStartDate': null,
          'discountEndDate': null,
          'promotionName': null,
          'discountPercentage': 0.0
        }
      ],
      'viewConfigs': [
        {
          'id': null,
          'channelId': 'DEFAULT',
          'display': true,
          'buyable': true
        }
      ],
      'off2OnActiveFlag': false,
      'promoBundling': true,
      'merchantPromoDiscount': false,
      'merchantPromoDiscountActivated': false,
      'priceEditDisabled': false,
      'priceEditDisabledReason': '',
      'itemCampaignMapped': false,
      'itemCampaignActivated': false,
      'campaignMaxPrice': 0.0,
      'campaignMinPrice': 0.0,
      'campaignCurrentPrice': null,
      'productSyncStatus': null,
      'nonDistributionAvailable': 0,
      'nonDistributionReserved': 0,
      'promoTypes': [
        'PROMO_BUNDLING'
      ],
      'enableEdit': true,
      'wholesalePriceActivated': null,
      'version': 0,
      'activePromoBundlings': [

      ],
      'productItemWholesalePrices': [

      ],
      'wholesalePromoActivated': false,
      'wholesalePriceConfigEnabled': false,
      'flashSaleActive': false,
      'cncActive': true,
      'pickUpPointCode': 'PE-12345',
      'pickUpPointName': 'name1'
    }
  ],
  'metadata': {
    'page': 0,
    'size': 50,
    'totalItems': 2
  }
}
const businessPartner = {
  activated: true,
  activationDate: null,
  businessPartnerCode: 'TOQ-15120',
  businessPartnerName: 'Toko QA TD',
  businessPartnerType: '1',
  id: '56931bd2e4b04e69cd0759a7',
  markForDelete: false,
  merchantStatus: 'ACTIVE',
  company: {
    merchantDeliveryType: 'PICKUP',
    merchantType: 'CM',
    salesChannel: ['BLIBLI FOR BUSINESS', 'BLIBLI']
  },
  viewable: false,
  multiDefaultAddressFlag: true
}
// useCommonStores.mutateBusinessPartner(businessPartner)
useCommonStores.businessPartner = businessPartner
useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, b2bWorkflowEnabled: true, productBundlingEnabled: false, enableSchedulesAtL5: true}

const userDetails = {
  mode: {
    code: 'TOQ-15120'
  },
  pickupPoints: ['ABC-123'],
  userPicPickupPointCodeThreshold: 10
}
// useCommonStores.mutateUserDetails(userDetails)
useCommonStores.userDetails = userDetails

// const productDetailStores = productDetailStore()
// productDetailStores.mutateItemSkuDetail({itemCount: 5, pickupPointCodes: ['pp-101', 'pp-102'], fbbPickupPointCodes: ['PP-1234']})
productDetailStores.itemSkuDetail = {itemCount: 5, pickupPointCodes: ['pp-101', 'pp-102'], fbbPickupPointCodes: ['pp-1345']}
// productDetailStores.mutateItemSkuDetail({itemCount: 5, pickupPointCodes: ['pp-101', 'pp-102'], fbbPickupPointCodes: ['pp-1345']})
global.window.dataLayer = []

vi.mock('@vue3/utils/common-actions', () => {
  return {
    default: {
      getDeviceType: vi.fn().mockReturnValue('Web'),
      debounce: vi.fn().mockReturnValue(vi.fn()),
      cartesianProduct: vi.fn().mockReturnValue([]),
      isFbbSeller: vi.fn().mockReturnValue(true),
      isBfbSeller: vi.fn().mockReturnValue(true),
      isOnlyB2bSeller: vi.fn().mockReturnValue(true),
      checkBundlingEligible: vi.fn().mockReturnValue(true),
      isMppForWHEnabled: vi.fn().mockReturnValue(true),
      checkAccessiblityBasedOnPageName: vi.fn().mockReturnValue(true),
      isDistributionPPSelected: vi.fn().mockReturnValue(true),
      apiFailureDLSToaster: vi.fn(),
      isDistributionL5: vi.fn().mockReturnValue(true),
      getEanUpcAllowedCharactersLimit: vi.fn().mockReturnValue([0, 5, 8, 12, 13, 14, 15])
    }
  }
})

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
                'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA',
                'privilege': 'WRITE'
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

commonActions.isPPAccessFeatureAndMultiPickupEnabled = vi.fn().mockReturnValue(true)
commonActions.isL5Accessible = vi.fn().mockReturnValue(true)
commonActions.isRanchMarketEnabled = vi.fn().mockReturnValue(false)
commonActions.generateRandomUniqueId = vi.fn().mockReturnValue('mock-unique-id-12345')
if (!window.crypto) {
  window.crypto = {};
}
if (!window.crypto.getRandomValues) {
  window.crypto.getRandomValues = vi.fn((arr) => {
    arr[0] = Math.floor(Math.random() * 16); // Provide a mock random value
  });
} else {
  vi.spyOn(window.crypto, 'getRandomValues').mockImplementation((arr) => {
    arr[0] = Math.floor(Math.random() * 16); // Provide a mock random value
  });
}
commonActions.showPreOrderInfo = vi.fn().mockReturnValue(true)
describe('PriceStock', () => {
  let component
  beforeEach(() => {
    component = shallowMount(PriceStock, {
      propsData: {
        errPageTabData: {
          currentPage: 1,
          currentTab: 0
        },
        pageName: 'edit',
        defaultShippingConfig: {
          regular: {value: true},
          cnc: {value: true},
          fbb: {value: false, isShown: true}
        },
        initialDefaultAddress: [],
        updateFbbPickupPoint: 0,
        itemFbbPickupPointDetail: {content: [{
          pickupPointCode: 'PP-1234'
        }, {
          pickupPointCode: 'PP-1235'
        }]
        },
        familyColourGroupMapData: {}
      },
      i18n,
      mocks: {
        $route: {query: {bundleProduct: 'true'}},
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        },
        $refs: {
          "tabsRef": {
            "tabContainer": ''
          }
        },
        $i18n: {
          locale: 'en'
        }
      },
    })
    vitest.resetModules()
    vitest.clearAllMocks()
    component.vm.currentPage = 1
    component.vm.pageSize = 50
    component.vm.searchText = ''
    component.vm.variantList = [{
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
    }]
  })

  it('setStockToVariant', () => {
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = {itemCount: 5, pickupPointCodes: ['pp-101', 'pp-102'], fbbPickupPointCodes: ['pp-1345']}
    const businessPartner = {
      activated: true,
      activationDate: null,
      businessPartnerCode: 'TOQ-15120',
      businessPartnerName: 'Toko QA TD',
      businessPartnerType: '1',
      id: '56931bd2e4b04e69cd0759a7',
      markForDelete: false,
      merchantStatus: 'ACTIVE',
      company: {
        merchantDeliveryType: 'PICKUP',
        salesChannel: ['BLIBLI FOR BUSINESS'],
        merchantType: 'CC',
        cncActivated: true
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    const useCommonStores = useCommonStore()
    useCommonStores.businessPartner = businessPartner
    useCommonStores.mutateBusinessPartner(businessPartner)
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, productBundlingEnabled: false, enableSchedulesAtL5: true}
    component.vm._props.defaultShippingConfig = {fbb: {value: false}, regular: {value: false, isShown: false}}
    component.vm.validator = [
      {
        pickupPoints: [
          {
            fbbActivated: true,
            stock: {
              value: ''
            }
          },
          {
            fbbActivated: true,
            stock: {
              value: ''
            }
          }
        ]
      }
    ]
    const sourceData = {
      fbbActivated: true, stock: {value: 10}
    }
    component.vm._props.pageName = 'edit'
    component.vm._props.isNeedCorrection = false
    commonActions.isPureB2bSeller = vi.fn().mockReturnValue(true)
    component.vm.isScheduleTabDisable
    expect(component.vm.setStockToVariant(0, sourceData, 1)).toBeUndefined()
  })
  it('setStockToVariant', () => {
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = {itemCount: 5, pickupPointCodes: ['pp-101', 'pp-102'], fbbPickupPointCodes: ['pp-1345']}
    const businessPartner = {
      activated: true,
      activationDate: null,
      businessPartnerCode: 'TOQ-15120',
      businessPartnerName: 'Toko QA TD',
      businessPartnerType: '1',
      id: '56931bd2e4b04e69cd0759a7',
      markForDelete: false,
      merchantStatus: 'ACTIVE',
      company: {
        merchantDeliveryType: 'PICKUP',
        salesChannel: ['BLIBLI FOR BUSINESS'],
        merchantType: 'CC',
        cncActivated: true
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    const useCommonStores = useCommonStore()
    useCommonStores.businessPartner = businessPartner
    useCommonStores.mutateBusinessPartner(businessPartner)
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, productBundlingEnabled: false, enableSchedulesAtL5: true}
    component.vm._props.defaultShippingConfig = {fbb: {value: false}, regular: {value: false, isShown: true}}
    component.vm.validator = [
      {
        pickupPoints: [
          {
            fbbActivated: true,
            stock: {
              value: ''
            }
          },
          {
            fbbActivated: true,
            stock: {
              value: ''
            }
          }
        ]
      }
    ]
    const sourceData = {
      fbbActivated: true, stock: {value: 10}
    }
    component.vm._props.pageName = 'edit'
    component.vm._props.isNeedCorrection = false
    component.vm.isScheduleTabDisable
    expect(component.vm.setStockToVariant(0, sourceData, 1)).toBeUndefined()
  })

  it('data of bread crumb object', () => {
    component.vm._props.pageName = 'edit'
    expect(typeof PriceStock.data).toBe('function')
  })

  it('updateFamilyColorGroup else case ', () => {
    component.vm._props.pageName = 'edit'
    component.vm.familyColorGroupMap = {}
    component.vm.updateFamilyColorGroup()
    const productDetailStores = productDetailStore()
    productDetailStores.mutateItemBasicDetailsByProductSkuItemsMap({'SKU-101': {itemSku: 'SKU-101', itemName: '', itemAttributes: []}, 'SKU-102': {itemSku: 'SKU-102', itemName: '', itemAttributes: []}})
    expect(component.vm.updateFamilyColorGroup()).toBeUndefined()
  })
  it('updateFamilyColorGroup else case of 1st if', () => {
    component.vm._props.pageName = 'edit'
    component.vm.familyColorGroupMap = {'Merah': ['red', 'blue'], 'Warna': ['green']}
    component.vm.updateFamilyColorGroup({'Merah': ['red']})
    const productDetailStores = productDetailStore()
    productDetailStores.mutateItemBasicDetailsByProductSkuItemsMap({'SKU-101': {itemSku: 'SKU-101', itemName: '', itemAttributes: [{attributeCode: 'FA-2000060', value: 'Merah'}, {attributeCode: 'WA-2000001', value: 'red', attributeName: 'Warna'}]}, 'SKU-102': {itemSku: 'SKU-102', itemName: '', itemAttributes: [{attributeCode: 'FA-2000060', value: 'Merah'}, {attributeCode: 'WA-2000001', value: 'blue', attributeName: 'Warna'}]}})
    expect(component.vm.updateFamilyColorGroup({'Merah': ['red']})).toBeUndefined()
  })

  it('updateFamilyColorGroup else case 2nd if', () => {
    component.vm._props.pageName = 'edit'
    component.vm.$options.watch.familyColourGroupMapData.call(component.vm, {'Merah': ['red', 'blue'], 'Warna': ['green']})
    component.vm.familyColorGroupMap = {'Merah': ['red', 'blue'], 'Warna': ['green']}
    component.vm.updateFamilyColorGroup({'Merah': ['red']})
    const productDetailStores = productDetailStore()
    productDetailStores.mutateItemBasicDetailsByProductSkuItemsMap({'SKU-101': {itemSku: 'SKU-101', itemName: '', itemAttributes: [{attributeCode: 'FA-2000060', value: 'Merah'}, {attributeCode: 'WA-2000001', value: 'red', attributeName: 'Warna'}]}, 'SKU-102': {itemSku: 'SKU-102', itemName: '', itemAttributes: [{attributeCode: 'FA-2000060', value: 'Merah'}, {attributeCode: 'WA-2000001', value: 'red', attributeName: 'Warna'}]}})
    expect(component.vm.updateFamilyColorGroup({'Merah': ['red']})).toBeUndefined()
  })

  it('openVariantDialog', () => {
    commonActions.checkMultiPickupEnabled = vi.fn().mockReturnValue(true)
    component = shallowMount(PriceStock, {
      propsData: {
        errPageTabData: {
          currentPage: 1,
          currentTab: 0
        },
        pageName: 'flow2',
        searchKeyword: '',
        initialDefaultAddress: [{pickupPointId: 'pp_101', pickupPointName: 'pickup point 1'}],
        defaultShippingConfig: {
          regular: {value: true},
          cnc: {value: true},
          fbb: {value: false}
        },
        updateFbbPickupPoint: 2,
        itemFbbPickupPointDetail: {
          content: [{
            pickupPointCode: 'PP-1234'
          }, {
            pickupPointCode: 'PP-1235'
          }, {
            pickupPointCode: 'PP-1237'
          }]
        }
      },
      mocks: {
        $router: {go: vi.fn()},
        $route: {query: {bundleProduct: 'true'}},
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      i18n
    })
    component.vm._props.pageName = 'flow2'
    component.vm.pageSize = 10
    component.vm.currentPage = 1
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      pickupPoints: [{
        stock: {
          value: 999,
          isValid: true
        }
      }]
    }]
    validationObj.pickupPointIds = [{pickupPointName: null, pickupPointId: null}]
    component.vm.variantList = [{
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
    }]
    const flow1Stores = flow1Store()
    flow1Stores.definingObj = {'UL-M000064': {isValid: true, value: ['1-2'], name: 'UL-M000064'}}
    component.vm.openVariantDialog()
    expect(component.vm.showVariantDialog).toBeTruthy()
  })
  it('setDefaultVariant', () => {
    const attrObj = [{
      attributeCode: 'WA-0000002',
      attributeType: 'DESCRIPTIVE_ATTRIBUTE',
      basicView: true,
      description: 'V2FybmEgKGRlZmluaW5nKSAoT2xkIEF0dHJpYnV0ZSB1bnR1ayBLYXRlZ29yaSBNYXN0ZXIgMTEpIGVu',
      descriptionEnglish: 'Q29sb3IgZGVmaW5pbmcgb2xkbg==',
      id: 'fc372f30-daab-11e4-b9d6-1681e6b88ec1',
      mainAttributeFlag: true,
      mainDefiningAttribute: false,
      name: 'Warna',
      nameEnglish: 'Warna english english',
      screeningMandatory: false,
      searchAble: false,
      sequence: 2,
      skuValue: false,
      usp: false,
      variantCreatingUI: false,
      mandatory: false
    }, {
      attributeCode: 'UL-M000064',
      attributeType: 'DEFINING_ATTRIBUTE',
      basicView: true,
      description: 'VWt1cmFuIExvbmcgRHJlc3MgV2FuaXRhIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
      descriptionEnglish: 'c2l6ZSBsb25nIGRyZXNz',
      id: '2d4451a5-9e68-4949-bbba-d9f608e826b6',
      mainAttributeFlag: false,
      mainDefiningAttribute: false,
      name: 'Ukuran',
      nameEnglish: 'Ukuran ENGLISH',
      screeningMandatory: false,
      searchAble: true,
      sequence: 3,
      skuValue: false,
      usp: false,
      variantCreatingUI: false,
      mandatory: true
    }, {
      attributeCode: 'FA-2000033',
      attributeType: 'PREDEFINED_ATTRIBUTE',
      basicView: false,
      description: 'Rm9yIGFkZGluZyBjb2xvdXItZmFtaWx5IGNvcnJlc3BvbmRpbmcgdG8gdGhlIGNvbG91ciBhdHRyaWJ1',
      descriptionEnglish: 'Rm9yIGFkZGluZyBjb2xvdXItZmFtaWx5IGNvcnJlc3BvbmRpbmcgdG8gdGhlIGNvbG91ciBhdHRyaWJ1',
      id: '7b026b61-6421-4d79-95a9-914fc59fcd05',
      mainAttributeFlag: false,
      mainDefiningAttribute: true,
      name: 'Family Colour',
      nameEnglish: 'Family Colour',
      screeningMandatory: true,
      searchAble: false,
      sequence: 1,
      skuValue: false,
      usp: false,
      variantCreatingUI: true,
      mandatory: true
    }]
    flow1Store().mutateProductItemAttrData(attrObj)
    validationObj.productItems.length = 0
    expect(component.vm.setDefaultVariant()).toBeUndefined()
  })
  it('setDefaultVariant', () => {
    validationObj.productItems.length = 1
    validationObj.pickupPointIds = [{
      distribution: true
    }]
    commonActions.isDistributionPPSelected = vi.fn().mockReturnValue(true)
    expect(component.vm.setDefaultVariant()).toBeUndefined()
  })
  it('setDefaultVariant else cases', () => {
    flow1Store().createNewProduct.productItemAttributes = [{name: 'Ukran'}]
    validationObj.productItems.length = 0
    expect(component.vm.setDefaultVariant()).toBeUndefined()
  })
  it('setDefaultVariant nested else cases', () => {
    flow1Store().mutateSelectedAttrValues([])
    validationObj.productItems.length = 0
    expect(component.vm.setDefaultVariant()).toBeUndefined()
  })
  it('closeVariantDialog', () => {
    component.vm.closeVariantDialog()
    expect(component.vm.showVariantDialog).toBeFalsy()
  })
  it('closeVariantDialog from save', () => {
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    validationObj.fbbPickupPointIds = {pickupPointName: 'fbb pickup', pickupPointId: 'P_1012', fbbActivated: true}
    const varaintList = [{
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
    }]
    component.vm.searchText = ''
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = {itemCount: 5, pickupPointCodes: ['P_101'], fbbPickupPointCodes: ['PP-1234']}
    component.vm.closeVariantDialog(varaintList)
    expect(component.vm.showVariantDialog).toBeFalsy()
  })
  it('closeVariantDialog from save with isVariantRegenerate', () => {
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    validationObj.fbbPickupPointIds = {pickupPointName: 'fbb pickup', pickupPointId: 'P_1012', fbbActivated: true}
    const varaintList = [{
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
    }]
    component.vm.searchText = ''
    const productDetailStores = productDetailStore()

    productDetailStores.itemSkuDetail = {itemCount: 5, pickupPointCodes: ['P_101'], fbbPickupPointCodes: ['PP-1234']}
    component.vm.closeVariantDialog(varaintList, true, undefined, 'cancel')
    component.vm.closeVariantDialog(varaintList, true, true, 'cancel')
    expect(component.vm.showVariantDialog).toBeFalsy()
  })


  it('closeCalculator', () => {
    component.vm.closeCalculator()
    expect(component.vm.isCalculatorPopupOpen).toBeFalsy()
  })
  it('showCalculator', () => {
    expect(component.vm.showCalculator()).toBeUndefined()
  })
  it('showCalculator', () => {
    const catAttributes = {
      body: {
        'success': true,
        value: {
          catalog: {
            catalogCode: '10001',
            catalogType: 'MASTER_CATALOG',
            id: '41591a5a-daad-11e4-b9d6-1681e6b88ec1',
            name: 'MASTER CATALOG'
          },
          b2bExclusive: true,
          categoryAttributes: [{
            attributeCode: 'BR-M036969',
            attributeType: 'PREDEFINED_ATTRIBUTE',
            basicView: true,
            description: 'QnJhbmQgKFByZWRlZmluZWQp',
            descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
            id: '176cff65-5e57-4458-920d-2d120d471d22',
            mainAttributeFlag: false,
            mainDefiningAttribute: false,
            name: 'Brand',
            nameEnglish: 'Brand ENGLISH 3',
            screeningMandatory: false,
            searchAble: true,
            sequence: 0,
            skuValue: false,
            usp: true,
            variantCreatingUI: false,
            variantCreation: false,
            mandatory: true
          }, {
            attributeCode: 'TI-00001',
            attributeType: 'PREDEFINED_ATTRIBUTE',
            basicView: true,
            description: 'QnJhbmQgKFByZWRlZmluZWQp',
            descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
            id: '176cff65-5e57-4458-920d-2d120d471d22',
            mainAttributeFlag: false,
            mainDefiningAttribute: false,
            name: 'Tipe Garansi',
            nameEnglish: 'Tipe Garansi ENGLISH',
            screeningMandatory: false,
            searchAble: true,
            sequence: 0,
            skuValue: false,
            usp: true,
            variantCreatingUI: false,
            variantCreation: false,
            mandatory: true
          }, {
            attributeCode: 'LA-00002',
            attributeType: 'PREDEFINED_ATTRIBUTE',
            basicView: true,
            description: 'QnJhbmQgKFByZWRlZmluZWQp',
            descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
            id: '176cff65-5e57-4458-920d-2d120d471d22',
            mainAttributeFlag: false,
            mainDefiningAttribute: false,
            name: 'Lama Garansi',
            nameEnglish: 'Lama Garansi ENGLISH',
            screeningMandatory: false,
            searchAble: true,
            sequence: 0,
            skuValue: false,
            usp: true,
            variantCreatingUI: false,
            variantCreation: false,
            mandatory: true
          }, {
            attributeCode: 'BR-M0369691',
            attributeType: 'DESCRIPTIVE_ATTRIBUTE',
            basicView: true,
            description: 'QnJhbmQgKFByZWRlZmluZWQp',
            descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
            id: '176cff65-5e57-4458-920d-2d120d471d22',
            mainAttributeFlag: false,
            mainDefiningAttribute: false,
            name: 'some descriptive attribute',
            nameEnglish: 'some random attribute en',
            screeningMandatory: false,
            searchAble: true,
            sequence: 0,
            skuValue: false,
            usp: true,
            variantCreatingUI: false,
            variantCreation: true,
            mandatory: true
          }, {
            attributeCode: 'RA-00001',
            attributeType: 'DESCRIPTIVE_ATTRIBUTE',
            basicView: true,
            description: 'QnJhbmQgKFByZWRlZmluZWQp',
            descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
            id: '176cff65-5e57-4458-920d-2d120d471d22',
            mainAttributeFlag: false,
            mainDefiningAttribute: false,
            name: 'random attribute',
            nameEnglish: 'random attribute name',
            screeningMandatory: false,
            searchAble: true,
            sequence: 0,
            skuValue: false,
            usp: true,
            variantCreatingUI: false,
            variantCreation: false,
            mandatory: true
          }, {
            attributeCode: 'SM-M0369691',
            attributeType: 'PREDEFINED_ATTRIBUTE',
            basicView: true,
            description: 'QnJhbmQgKFByZWRlZmluZWQp',
            descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
            id: '176cff65-5e57-4458-920d-2d120d471d22',
            mainAttributeFlag: false,
            mainDefiningAttribute: false,
            name: 'some descriptive attribute',
            nameEnglish: 'some random attribute en',
            screeningMandatory: false,
            searchAble: true,
            sequence: 0,
            skuValue: false,
            usp: true,
            variantCreatingUI: false,
            variantCreation: false,
            mandatory: true
          }, {
            attributeCode: 'MA-0000006',
            attributeType: 'DESCRIPTIVE_ATTRIBUTE',
            basicView: false,
            description: 'SmVuaXMgUmVtIG9uaW9u',
            descriptionEnglish: null,
            id: '56e6fe24-8bb3-4161-a1dc-46d678368a7c',
            mainAttributeFlag: false,
            mainDefiningAttribute: false,
            name: 'material',
            nameEnglish: null,
            screeningMandatory: false,
            searchAble: false,
            sequence: 0,
            skuValue: false,
            usp: true,
            variantCreatingUI: false,
            variantCreation: false,
            mandatory: true
          }],
          categoryCode: 'AP-1000005',
          childCount: 0,
          defaultDescription: 'PHA+dGVzdGluZ2IgOTg0OTM4OTQ8L3A+',
          description: null,
          descriptionEnglish: 'bnVsbA==',
          display: false,
          id: '1c76df0b-8439-409b-a834-af58c36bdb4b',
          internalActivationInterval: null,
          logisticAdjustment: 1,
          masterCategoryReference: null,
          name: 'apple',
          nameEnglish: null,
          needIdentity: true,
          parentCategoryId: '2d12d31f-dcf5-41e6-981b-f7cf35a2c0dc',
          salesCategoryReference: null,
          sequence: 1,
          shippingResponses: [{
            ageLimit: null,
            deliveredByMerchant: false,
            directFlight: false,
            id: '2894bb19-9306-4911-8858-41e283b2fd94',
            specialHandling: true
          }],
          shortDescription: 'abcd',
          state: null,
          viewable: false,
          warranty: false
        },
        metadata: {
          page: 0,
          size: 5,
          totalItems: 5
        }
      }
    }
    flow1Store().mutateCategoryData(catAttributes.body.value)
    expect(component.vm.showCalculator()).toBeUndefined()
  })
  it('showCalculator else case with price', () => {
    const catAttributes = {
      body: {
        'success': true,
        value: {
          catalog: {
            catalogCode: '10001',
            catalogType: 'MASTER_CATALOG',
            id: '41591a5a-daad-11e4-b9d6-1681e6b88ec1',
            name: 'MASTER CATALOG'
          },
          b2bExclusive: false,
          categoryAttributes: [{
            attributeCode: 'BR-M036969',
            attributeType: 'PREDEFINED_ATTRIBUTE',
            basicView: true,
            description: 'QnJhbmQgKFByZWRlZmluZWQp',
            descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
            id: '176cff65-5e57-4458-920d-2d120d471d22',
            mainAttributeFlag: false,
            mainDefiningAttribute: false,
            name: 'Brand',
            nameEnglish: 'Brand ENGLISH 3',
            screeningMandatory: false,
            searchAble: true,
            sequence: 0,
            skuValue: false,
            usp: true,
            variantCreatingUI: false,
            variantCreation: false,
            mandatory: true
          }, {
            attributeCode: 'TI-00001',
            attributeType: 'PREDEFINED_ATTRIBUTE',
            basicView: true,
            description: 'QnJhbmQgKFByZWRlZmluZWQp',
            descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
            id: '176cff65-5e57-4458-920d-2d120d471d22',
            mainAttributeFlag: false,
            mainDefiningAttribute: false,
            name: 'Tipe Garansi',
            nameEnglish: 'Tipe Garansi ENGLISH',
            screeningMandatory: false,
            searchAble: true,
            sequence: 0,
            skuValue: false,
            usp: true,
            variantCreatingUI: false,
            variantCreation: false,
            mandatory: true
          }, {
            attributeCode: 'LA-00002',
            attributeType: 'PREDEFINED_ATTRIBUTE',
            basicView: true,
            description: 'QnJhbmQgKFByZWRlZmluZWQp',
            descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
            id: '176cff65-5e57-4458-920d-2d120d471d22',
            mainAttributeFlag: false,
            mainDefiningAttribute: false,
            name: 'Lama Garansi',
            nameEnglish: 'Lama Garansi ENGLISH',
            screeningMandatory: false,
            searchAble: true,
            sequence: 0,
            skuValue: false,
            usp: true,
            variantCreatingUI: false,
            variantCreation: false,
            mandatory: true
          }, {
            attributeCode: 'BR-M0369691',
            attributeType: 'DESCRIPTIVE_ATTRIBUTE',
            basicView: true,
            description: 'QnJhbmQgKFByZWRlZmluZWQp',
            descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
            id: '176cff65-5e57-4458-920d-2d120d471d22',
            mainAttributeFlag: false,
            mainDefiningAttribute: false,
            name: 'some descriptive attribute',
            nameEnglish: 'some random attribute en',
            screeningMandatory: false,
            searchAble: true,
            sequence: 0,
            skuValue: false,
            usp: true,
            variantCreatingUI: false,
            variantCreation: true,
            mandatory: true
          }, {
            attributeCode: 'RA-00001',
            attributeType: 'DESCRIPTIVE_ATTRIBUTE',
            basicView: true,
            description: 'QnJhbmQgKFByZWRlZmluZWQp',
            descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
            id: '176cff65-5e57-4458-920d-2d120d471d22',
            mainAttributeFlag: false,
            mainDefiningAttribute: false,
            name: 'random attribute',
            nameEnglish: 'random attribute name',
            screeningMandatory: false,
            searchAble: true,
            sequence: 0,
            skuValue: false,
            usp: true,
            variantCreatingUI: false,
            variantCreation: false,
            mandatory: true
          }, {
            attributeCode: 'SM-M0369691',
            attributeType: 'PREDEFINED_ATTRIBUTE',
            basicView: true,
            description: 'QnJhbmQgKFByZWRlZmluZWQp',
            descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
            id: '176cff65-5e57-4458-920d-2d120d471d22',
            mainAttributeFlag: false,
            mainDefiningAttribute: false,
            name: 'some descriptive attribute',
            nameEnglish: 'some random attribute en',
            screeningMandatory: false,
            searchAble: true,
            sequence: 0,
            skuValue: false,
            usp: true,
            variantCreatingUI: false,
            variantCreation: false,
            mandatory: true
          }, {
            attributeCode: 'MA-0000006',
            attributeType: 'DESCRIPTIVE_ATTRIBUTE',
            basicView: false,
            description: 'SmVuaXMgUmVtIG9uaW9u',
            descriptionEnglish: null,
            id: '56e6fe24-8bb3-4161-a1dc-46d678368a7c',
            mainAttributeFlag: false,
            mainDefiningAttribute: false,
            name: 'material',
            nameEnglish: null,
            screeningMandatory: false,
            searchAble: false,
            sequence: 0,
            skuValue: false,
            usp: true,
            variantCreatingUI: false,
            variantCreation: false,
            mandatory: true
          }],
          categoryCode: 'AP-1000005',
          childCount: 0,
          defaultDescription: 'PHA+dGVzdGluZ2IgOTg0OTM4OTQ8L3A+',
          description: null,
          descriptionEnglish: 'bnVsbA==',
          display: false,
          id: '1c76df0b-8439-409b-a834-af58c36bdb4b',
          internalActivationInterval: null,
          logisticAdjustment: 1,
          masterCategoryReference: null,
          name: 'apple',
          nameEnglish: null,
          needIdentity: true,
          parentCategoryId: '2d12d31f-dcf5-41e6-981b-f7cf35a2c0dc',
          salesCategoryReference: null,
          sequence: 1,
          shippingResponses: [{
            ageLimit: null,
            deliveredByMerchant: false,
            directFlight: false,
            id: '2894bb19-9306-4911-8858-41e283b2fd94',
            specialHandling: true
          }],
          shortDescription: 'abcd',
          state: null,
          viewable: false,
          warranty: false
        },
        metadata: {
          page: 0,
          size: 5,
          totalItems: 5
        }
      }
    }
    flow1Store().mutateCategoryData(catAttributes.body.value)
    component.vm.profitMarginRequest = {
      basicProductPrice: 23456,
      sellingPrice: 6789
    }
    expect(component.vm.showCalculator()).toBeUndefined()
  })
  it('action getPriceMarginDetailsSuccess', () => {
    let response = {
      body: {
        value: ''
      }
    }
    expect(component.vm.getPriceMarginDetailsSuccess(response))
  })
  it('setProductPickupPointData', () => {
    component.vm.getL5Variants.content = [{
      'productCode': 'MTA-0879013',
      'itemSku': 'TOS-16005-02595-00001',
      'skuCode': 'MTA-0879013-00001',
      'productSku': 'TOS-16005-02595',
      'merchantSku': '',
      'merchantCode': 'TOS-16005',
      'itemName': 'GNC prod 1',
      'productType': 2,
      'lateFulfillment': true,
      'categoryCode': 'KA-1000133',
      'categoryId': '740f43b6-da08-4833-9e05-baf1a5f2226b',
      'categoryName': 'Kaos Kaki Wudhu',
      'categoryHierarchy': 'Fashion Muslim > Aksesoris Muslim > Kaos Kaki Wudhu' }]
    expect(component.vm.setProductPickupPointData()).toBeUndefined()
  })
  it('setProductPickupPointData', () => {
    // component.vm.getL5Variants.content = false
    expect(component.vm.setProductPickupPointData()).toBeUndefined()
  })
  it('openUploadImagePopup', () => {
    component.vm.openUploadImagePopup()
    expect(component.emitted('open-upload-image-popup')).toBeTruthy()
  })
  it('updateVariantListData', () => {
    component.vm._props.pageName = 'flow1'
    component.vm._props.defaultShippingConfig = {
      regular: {value: true},
      cnc: {value: true},
      fbb: {value: false}
    }
    component.vm._props.isArchived = true
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      pickupPoints: [{
        stock: {
          value: 999,
          isValid: true
        },
        deleted: true
      }]
    }]
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    component.vm.variantList = [{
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
    }]
    component.vm.searchText = 'test'
    expect(component.vm.updateVariantListData()).toBeUndefined()
  })
  it('updateVariantListData for fbb pp', () => {
    component.vm._props.pageName = 'flow1'
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      pickupPoints: [{
        stock: {
          value: 999,
          isValid: true
        }
      }]
    }]
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    validationObj.fbbPickupPointIds = {pickupPointName: 'fbb pikcup', pickupPointId: 'P_101123', fbbActivated: true}
    component.vm.variantList = [{
      pickupPoints: [{
        normalPrice: {
          value: ''
        },
        sellingPrice: {
          value: ''
        },
        discount: 400,
        fbbActivated: true
      }],
      upcCode: {
        value: '12345',
        isValid: true,
        isReused: false
      },
      generatedItemName: 'test'
    }]
    component.vm.searchText = 'test'
    expect(component.vm.updateVariantListData(true)).toBeUndefined()
  })
  it('updateVariantListData', () => {
    component.vm._props.pageName = 'flow1'
    component.vm.pageSize = 2
    component.vm.currentPage = 1

    validationObj['productItems'] = [{
      generatedItemName: 'test',
      pickupPoints: [{
        stock: {
          value: 999,
          isValid: true
        }
      }]
    }]
    component.vm.variantList = [{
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
    }]
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'},
      {pickupPointName: 'Pickup Point 2', pickupPointId: 'P_102', fbbActivated: true},
      {pickupPointName: 'Pickup Point 3', pickupPointId: 'P_103'}]
    component.vm.searchText = 'test'
    component.vm._props.defaultShippingConfig = {cnc: {value: false}, fbb: {value: false}}
    expect(component.vm.updateVariantListData()).toBeUndefined()
  })
  it('updateVariantListData if no item', () => {
    component.vm._props.pageName = 'flow1'
    validationObj['productItems'] = []
    component.vm.variantList = []
    expect(component.vm.updateVariantListData()).toBeUndefined()
  })
  it('updateVariantListData if no pickup points in validator\'s some item', () => {
    component.vm.pageSize = 10
    component.vm.currentPage = 1
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    component.vm._props.pageName = 'flow1'
    validationObj['productItems'] = [
      {
        generatedItemName: 'test',
        pickupPoints: [{
          stock: {
            value: 999,
            isValid: true
          }
        }]
      }, {
        generatedItemName: 'test1',
        pickupPoints: []
      }
    ]
    component.vm.variantList = [{
      pickupPoints: [{
        normalPrice: {
          value: ''
        },
        sellingPrice: {
          value: ''
        },
        discount: 400
      }],
      generatedItemName: 'test'
    }, {
      pickupPoints: [],
      generatedItemName: 'test1'
    }]
    component.vm._props.defaultShippingConfig = {cnc: {value: false}, fbb: {value: false}}
    expect(component.vm.updateVariantListData()).toBeUndefined()
  })
  it('updateVariantListData if new pickup points added', () => {
    component.vm._props.defaultShippingConfig = {cnc: {value: true}, fbb: {value: false}}
    component.vm._props.pageName = 'flow1'
    component.vm.pageSize = 10
    component.vm.currentPage = 1
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    component.vm.variantList = [{
      pickupPoints: [{
        normalPrice: {
          value: ''
        },
        sellingPrice: {
          value: ''
        },
        discount: 400
      }],
      generatedItemName: 'test'
    }, {
      pickupPoints: [],
      generatedItemName: 'test1'
    }]
    component.vm._props.defaultShippingConfig = {cnc: {value: false}, fbb: {value: false}}
    expect(component.vm.updateVariantListData()).toBeUndefined()
  })
  it('updateVariantListData if new pickup points added', () => {
    component.vm._props.defaultShippingConfig = {cnc: {value: true}, fbb: {value: false}}
    component.vm._props.pageName = 'edit'
    component.vm.pageSize = 10
    component.vm.currentPage = 1
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101', deleted: true, newlyAdded: true}]
    component.vm.variantList = [{
      pickupPoints: [{
        normalPrice: {
          value: ''
        },
        sellingPrice: {
          value: ''
        },
        discount: 400
      }],
      generatedItemName: 'test'
    }, {
      pickupPoints: [],
      generatedItemName: 'test1'
    }]
    component.vm._props.defaultShippingConfig = {cnc: {value: false}, fbb: {value: false}}
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = {itemCount: 5, pickupPointCodes: ['P_101'], fbbPickupPointCodes: ['PP-1234']}
    expect(component.vm.updateVariantListData()).toBeUndefined()
  })
  it('updateVariantListData if new pickup points added', () => {
    component.vm._props.defaultShippingConfig = {cnc: {value: true}, fbb: {value: false}}
    component.vm._props.pageName = 'edit'
    component.vm.pageSize = 10
    component.vm.currentPage = 1
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101', deleted: true, newlyAdded: true}]
    component.vm.variantList = [{
      pickupPoints: [{
        normalPrice: {
          value: ''
        },
        sellingPrice: {
          value: ''
        },
        discount: 400
      }],
      generatedItemName: 'test'
    }, {
      pickupPoints: [],
      generatedItemName: 'test1'
    }]
    component.vm._props.defaultShippingConfig = {cnc: {value: false}, fbb: {value: false}}
    const productDetailStores = productDetailStore()
    productDetailStores.mutateItemSkuDetail({itemCount: 5, pickupPointCodes: ['P_101'], fbbPickupPointCodes: ['PP-1234']})
    productDetailStores.itemSkuDetail = {itemCount: 5, pickupPointCodes: ['P_101'], fbbPickupPointCodes: ['PP-1234']}
    expect(component.vm.updateVariantListData()).toBeUndefined()
  })
  it('updateVariantListData if new pickup points added', () => {
    component.vm._props.pageName = 'edit'
    component.vm.pageSize = 10
    component.vm.currentPage = 1
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101', deleted: true, newlyAdded: true}]
    component.vm.variantList = [{
      pickupPoints: [{
        normalPrice: {
          value: ''
        },
        sellingPrice: {
          value: ''
        },
        discount: 400
      }],
      generatedItemName: 'test'
    }, {
      pickupPoints: [],
      generatedItemName: 'test1'
    }]
    component.vm._props.defaultShippingConfig = {cnc: {value: false}, fbb: {value: false}}
    const productDetailStores = productDetailStore()
    productDetailStores.mutateItemSkuDetail({itemCount: 5, pickupPointCodes: ['P_101'], fbbPickupPointCodes: ['PP-1234']})
    productDetailStores.itemSkuDetail = {itemCount: 5, pickupPointCodes: ['P_101'], fbbPickupPointCodes: ['PP-1234']}
    component.vm.validator[0].newlyAddedItem = true
    expect(component.vm.updateVariantListData()).toBeUndefined()
  })
  it('updateVariantListData if new pickup points added for page name flow1', () => {
    component.vm.isNotInitalState = true
    component.vm._props.pageName = 'flow1'
    component.vm.pageSize = 10
    component.vm.currentPage = 1
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101', deleted: true, newlyAdded: true}]
    component.vm.variantList = [{
      pickupPoints: [{
        normalPrice: {
          value: ''
        },
        sellingPrice: {
          value: ''
        },
        discount: 400
      }],
      generatedItemName: 'test'
    }, {
      pickupPoints: [],
      generatedItemName: 'test1'
    }]
    component.vm._props.defaultShippingConfig = {cnc: {value: false}, fbb: {value: false}}
    const productDetailStores = productDetailStore()
    productDetailStores.mutateItemSkuDetail({itemCount: 5, pickupPointCodes: ['P_101'], fbbPickupPointCodes: ['PP-1234']})
    productDetailStores.itemSkuDetail = {itemCount: 5, pickupPointCodes: ['P_101'], fbbPickupPointCodes: ['PP-1234']}
    expect(component.vm.updateVariantListData()).toBeUndefined()
  })
  it('updateVariantListData if no pickup points added', () => {
    component.vm._props.pageName = 'flow1'
    component.vm.pageSize = 10
    component.vm.currentPage = 1
    validationObj['productItems'] = [
      {
        generatedItemName: 'test',
        pickupPoints: [{
          stock: {
            value: 999,
            isValid: true
          }
        }]
      }, {
        generatedItemName: 'test1',
        pickupPoints: []
      }
    ]
    validationObj.pickupPointIds = []
    component.vm.variantList = [{
      pickupPoints: [],
      generatedItemName: 'test'
    }, {
      pickupPoints: [],
      generatedItemName: 'test1'
    }]
    component.vm._props.initialDefaultAddress = [{pickupPointId: 'pp_101', pickupPointName: 'pickup point 1'}]
    component.vm._props.defaultShippingConfig = {cnc: {value: false}, fbb: {value: false}}
    expect(component.vm.updateVariantListData()).toBeUndefined()
  })
  it('updateVariantListData if no pickup points added', () => {
    component.vm._props.pageName = 'flow1'
    component.vm.pageSize = 10
    component.vm.currentPage = 1
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}, {pickupPointName: 'Pickup Point 2', pickupPointId: 'P_102'}]
    component.vm.variantList = [{
      pickupPoints: [],
      generatedItemName: 'test'
    }, {
      pickupPoints: [],
      generatedItemName: 'test1'
    }]
    expect(component.vm.updateVariantListData()).toBeUndefined()
  })
  it('updateVariantListData if no pickup points added', () => {
    component.vm._props.pageName = 'flow1'
    component.vm.pageSize = 10
    component.vm.currentPage = 1
    component.vm.variantList = [{
      pickupPoints: [],
      generatedItemName: 'test'
    }, {
      pickupPoints: [],
      generatedItemName: 'test1'
    }]
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    expect(component.vm.updateVariantListData()).toBeUndefined()
  })
  it('updateVariantListData if no default pickup points selected', () => {
    component.vm._props.pageName = 'flow1'
    component.vm.pageSize = 10
    component.vm.currentPage = 1
    validationObj.pickupPointIds = []
    component.vm.variantList = [{
      pickupPoints: [],
      generatedItemName: 'test'
    }, {
      pickupPoints: [],
      generatedItemName: 'test1'
    }]
    expect(component.vm.updateVariantListData()).toBeUndefined()
  })
  it('setPageDataForMultiPP if no remaining pickup point', () => {
    component.vm._props.pageName = 'flow1'
    component.vm.pageSize = 10
    component.vm.currentPage = 1
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}, {pickupPointName: 'Pickup Point 2', pickupPointId: 'P_102'}]
    component.vm.variantList = [{
      pickupPoints: [{
        normalPrice: {
          value: ''
        },
        sellingPrice: {
          value: ''
        },
        discount: 400
      }],
      generatedItemName: 'test'
    }, {
      pickupPoints: [],
      generatedItemName: 'test1'
    }]
    expect(component.vm.setPageDataForMultiPP()).toBeUndefined()
  })
  it('setPageDataForMultiPP if no remaining pickup point', () => {
    component.vm._props.pageName = 'flow1'
    component.vm.pageSize = 5
    component.vm.currentPage = 2
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}, {pickupPointName: 'Pickup Point 2', pickupPointId: 'P_102'}]
    component.vm.variantListData = [{
      pickupPoints: [{
        normalPrice: {
          value: ''
        },
        sellingPrice: {
          value: ''
        },
        discount: 400
      }],
      generatedItemName: 'test'
    }, {
      pickupPoints: [{
        normalPrice: {
          value: ''
        },
        sellingPrice: {
          value: ''
        },
        discount: 400
      }],
      generatedItemName: 'test1'
    }, {
      pickupPoints: [{
        normalPrice: {
          value: ''
        },
        sellingPrice: {
          value: ''
        },
        discount: 400
      }],
      generatedItemName: 'test2'
    }]
    expect(component.vm.setPageDataForMultiPP()).toBeUndefined()
  })
  it('gotoPage in flow1', () => {
    component.vm.updatePriceStockSection = 0
    component.vm._props.pageName = 'flow1'
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      pickupPoints: [{
        stock: {
          value: 999,
          isValid: true
        }
      }]
    }]
    component.vm.variantList = [{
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
    }]
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'},
      {pickupPointName: 'Pickup Point 2', pickupPointId: 'P_102'}]
    component.vm.searchText = 'test'
    component.vm.gotoPage(1)
    expect(component.vm.updatePriceStockSection).toBe(0)
    expect(component.vm.currentPage).toBe(1)
  })
  it('gotoPage in flow1', () => {
    component.vm.updatePriceStockSection = 0
    component.vm._props.pageName = 'flow1'
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      pickupPoints: [{
        stock: {
          value: 999,
          isValid: true
        }
      }]
    }]
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    component.vm.searchText = 'test'
    component.vm.gotoPage(1)
    expect(component.vm.updatePriceStockSection).toBe(0)
    expect(component.vm.currentPage).toBe(1)
  })
  it('gotoPage in flow1 if no item', () => {
    component.vm.updatePriceStockSection = 0
    component.vm._props.pageName = 'flow1'
    validationObj['productItems'] = []
    component.vm.variantList = []
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    component.vm.gotoPage(1)
    expect(component.vm.updatePriceStockSection).toBe(0)
    expect(component.vm.currentPage).toBe(1)
  })
  it('gotoPage in edit', () => {
    component.vm.updatePriceStockSection = 0
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      pickupPoints: [{
        stock: {
          value: 999,
          isValid: true
        }
      }]
    }]
    component.vm.variantList = [{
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
    }]
    component.vm._props.pageName = 'edit'
    expect(component.vm.gotoPage(1)).toBeUndefined()
  })
  it('getL5Details', () => {
    expect(component.vm.getL5Details()).toBeUndefined()
  })
  it('filterVariants for flow1', () => {
    component.vm.updatePriceStockSection = 0
    component.vm._props.pageName = 'flow1'
    validationObj['productItems'] = []
    component.vm.variantList = []
    component.vm.filterVariants()
    expect(component.vm.updatePriceStockSection).toBe(1)
  })
  it('filterVariants for edit', () => {
    component.vm.updatePriceStockSection = 0
    component.vm._props.pageName = 'edit'
    expect(component.vm.filterVariants()).toBeUndefined()
  })

  it('maxStockValueValidation', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {maxStockLimit: 10000000, enableSchedulesAtL5: true}
    component.vm.validator = [{
      pickupPoints: [{
        stock: {
          value: 999,
          isValid: true
        }
      }]
    }]
    component.vm.maxStockValueValidation(0, 0)
    expect(component.vm.validator[0]['pickupPoints'][0]['stock'].isValid).toBeTruthy()
  })

  it('maxStockValueValidation', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {maxStockLimit: 10}
    component.vm.validator = [{
      pickupPoints: [{
        stock: {
          value: 999,
          isValid: true
        }
      }]
    }]
    component.vm.maxStockValueValidation(0, 0)
    expect(component.vm.validator[0]['pickupPoints'][0]['stock'].isValid).toBeTruthy()
  })

  it('checkPriceValidation with sellingPrice > normalPrice', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(false)
    flow1Store().mutateProductName('apple new')
    flow1Store().mutateVariantList([{generatedItemName: 'apple', upcCode: ['12345']}])
    flow1Store().mutateProductItemAttrData([])
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: '1000',
          error: ''
        },
        sellingPrice: {
          value: '2000',
          error: ''
        },
        b2bPrice: {
          value: '2000',
          error: ''
        }
      }]
    }]
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      pickupPoints: [{
        stock: {
          value: 999,
          isValid: true
        }
      }]
    }]
    component.vm.checkPriceValidation(0, 0)
    expect(component.vm.validator[0]['pickupPoints'][0].normalPrice.error).toEqual('add-new-product.normal-price-error')
  })

  it('checkPriceValidation with normalPrice < minimumPrice', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(false)
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: '0',
          error: ''
        },
        sellingPrice: {
          value: '0',
          error: ''
        },
        b2bPrice: {
          value: '0',
          error: ''
        }
      }]
    }]
    const commonStore = useCommonStore()
    commonStore.minimumPrice = 1
    component.vm.checkPriceValidation(0, 0)
    expect(component.vm.validator[0]['pickupPoints'][0].normalPrice.error).toEqual('wholesale-section.min-price-error')
  })

  it('checkPriceValidation with sellingPrice < minimumPrice', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(false)
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: '10299',
          error: ''
        },
        sellingPrice: {
          value: '0',
          error: ''
        },
        b2bPrice: {
          value: '0',
          error: ''
        }
      }]
    }]
    const commonStore = useCommonStore()
    commonStore.minimumPrice = 1
    component.vm.checkPriceValidation(0, 0)
    expect(component.vm.validator[0]['pickupPoints'][0].sellingPrice.error).toEqual('wholesale-section.min-price-error')
  })

  it('checkWholesaleAccess 1', () => {
    const accessibilities = [{
      code: 'STORE_PRODUCT_MANAGE-PRODUCT_UPLOAD-IMAGE',
      privilege: 'WRITE'
    }, {
      code: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_VIEW-ONLY',
      privilege: 'WRITE'
    }, {
      code: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA',
      privilege: 'READ'
    }]
    let accessibilityMap = new Map()
    for (let i = 0; i < accessibilities.length; i++) {
      accessibilityMap.set(accessibilities[i].code, accessibilities[i].privilege)
    }
    const useCommonStores = useCommonStore()
    useCommonStores.mutateUserAccessibilities(accessibilityMap)
    useCommonStores.accessibilities = accessibilityMap
    expect(component.vm.checkWholesaleAccess()).toEqual('READ')
  })

  it('checkWholesaleAccess 2', () => {
    const accessibilities = [{
      code: 'STORE_PRODUCT_MANAGE-PRODUCT_UPLOAD-IMAGE',
      privilege: 'WRITE'
    }, {
      code: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_VIEW-ONLY',
      privilege: 'WRITE'
    }, {
      code: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA',
      privilege: 'WRITE'
    }]
    let accessibilityMap = new Map()
    for (let i = 0; i < accessibilities.length; i++) {
      accessibilityMap.set(accessibilities[i].code, accessibilities[i].privilege)
    }
    const useCommonStores = useCommonStore()
    useCommonStores.mutateUserAccessibilities(accessibilityMap)
    useCommonStores.accessibilities = accessibilityMap
    expect(component.vm.checkWholesaleAccess()).toEqual('WRITE')
  })

  it('checkWholesaleAccess 3', () => {
    const accessibilityMap = new Map()
    const useCommonStores = useCommonStore()
    useCommonStores.mutateUserAccessibilities(accessibilityMap)
    useCommonStores.accessibilities = accessibilityMap
    expect(component.vm.checkWholesaleAccess()).toBeUndefined()
  })

  it('copyPrice', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {maxStockLimit: 10000000, enableSchedulesAtL5: true}
    component.vm.validator = [{
      pickupPoints: [{
        wholesaleObj: [{value: 20}]
      }]
    }]
    component.vm.isFbbPickupPointPresent({
      pickupPoints: [{
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        }
      }, {
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        }
      }]
    }, {
      pickupPoints: [{
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        }
      }, {
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        }
      }]
    })
    expect(component.vm.copyPrice({type: 'variant', isWholesale: false})).toBeUndefined()
  })

  it('copyPrice - pickup points', () => {
    component.vm.validator = [{
      pickupPoints: [{
        wholesaleObj: [{value: 20}]
      }]
    }]
    expect(component.vm.copyPrice({type: 'pickupPoint', isWholesale: false})).toBeUndefined()
  })
  it('copyPrice - pickup points', () => {
    component.vm._props.isNeedCorrection = true
    component.vm.validator = [{
      pickupPoints: [{
        wholesaleObj: [{value: 20}]
      }]
    }]
    component.vm._props.pageName = 'flow1'
    component.vm._props.pageName = 'edit'
    expect(component.vm.copyPrice({type: 'pickupPoint', isWholesale: false})).toBeUndefined()
  })

  it('copyPrice - pickup points', () => {
    component.vm.validator = [{
      pickupPoints: [{
        wholesaleObj: [{value: 20}]
      }]
    }]
    component.vm._props.pageName = 'flow1'
    expect(component.vm.copyPrice({type: 'pickupPoint', isWholesale: false})).toBeUndefined()
  })

  it('getProductItemAttributes', () => {
    component.vm.validator = [{
      variantList: []
    }]
    component.vm._props.pageName = 'flow1'
    flow1Store().mutateProductItemAttrData([{size: '2', mandatory: true}])
    expect(component.vm.isMandatoryAttribute).toBeFalsy()
  })

  it('getProductItemAttributes for product name', () => {
    component.vm.validator = [{
      variantList: []
    }]
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {mppForWhEnabled: true}
    useCommonStores.mutateBusinessPartner({
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': false,
        merchantType: 'TD'
      },
      'productSettings': {
        'regular': false,
        'fbb': false,
        'offlineToOnline': false,
        'cnc': false
      },
      multiDefaultAddressFlag: true
    })
    component.vm._props.pageName = 'flow1'
    flow1Store().mutateProductItemAttrData([{size: '2', mandatory: true}])
    flow1Store().mutateProductName('Test name change')
    expect(component.vm.isMandatoryAttribute).toBeFalsy()
  })

  it('getProductItemAttributes', () => {
    validationObj['productItems'] = []

    component.vm._props.pageName = 'flow1'
    flow1Store().mutateProductItemAttrData([{size: '2', mandatory: false}])
    expect(component.vm.isMandatoryAttribute).toBeFalsy()
  })

  it('getProductItemAttributes - edit mode with mandatory defining attribute', () => {
    component.vm.isMandatoryAttribute = false
    component.vm.$emit = vi.fn()
    component.vm.getProductItemAttributesForFlow1 = vi.fn()
    component.vm._props.pageName = 'edit'
    const attributes = [
      {
        attributeType: 'DEFINING_ATTRIBUTE',
        mandatory: true,
        attributeCode: 'SIZE'
      }
    ]
    component.vm.$options.watch.getProductItemAttributes.call(component.vm, attributes)
    expect(component.vm.isMandatoryAttribute).toBe(true)
    expect(component.vm.getProductItemAttributesForFlow1).not.toHaveBeenCalled()
  })

  it('getProductItemAttributes - edit mode with mandatory descriptive attribute with variantCreation', () => {
    component.vm.isMandatoryAttribute = false
    component.vm.$emit = vi.fn()
    component.vm.getProductItemAttributesForFlow1 = vi.fn()
    component.vm._props.pageName = 'edit'
    const attributes = [
      {
        attributeType: 'DESCRIPTIVE_ATTRIBUTE',
        variantCreation: true,
        mandatory: true,
        attributeCode: 'COLOR'
      }
    ]
    component.vm.$options.watch.getProductItemAttributes.call(component.vm, attributes)
    expect(component.vm.isMandatoryAttribute).toBe(true)
    expect(component.vm.getProductItemAttributesForFlow1).not.toHaveBeenCalled()
  })

  it('getProductItemAttributes - edit mode with non-mandatory defining attribute', () => {
    component.vm.isMandatoryAttribute = false
    component.vm.$emit = vi.fn()
    component.vm.getProductItemAttributesForFlow1 = vi.fn()
    component.vm._props.pageName = 'edit'
    const attributes = [
      {
        attributeType: 'DEFINING_ATTRIBUTE',
        mandatory: false,
        attributeCode: 'SIZE'
      }
    ]
    component.vm.$options.watch.getProductItemAttributes.call(component.vm, attributes)
    expect(component.vm.isMandatoryAttribute).toBe(false)
    expect(component.vm.getProductItemAttributesForFlow1).not.toHaveBeenCalled()
  })

  it('getProductItemAttributes - edit mode with descriptive attribute without variantCreation', () => {
    component.vm.isMandatoryAttribute = false
    component.vm.$emit = vi.fn()
    component.vm.getProductItemAttributesForFlow1 = vi.fn()
    component.vm._props.pageName = 'edit'
    const attributes = [
      {
        attributeType: 'DESCRIPTIVE_ATTRIBUTE',
        variantCreation: false,
        mandatory: true,
        attributeCode: 'BRAND'
      }
    ]
    component.vm.$options.watch.getProductItemAttributes.call(component.vm, attributes)
    expect(component.vm.isMandatoryAttribute).toBe(false)
    expect(component.vm.getProductItemAttributesForFlow1).not.toHaveBeenCalled()
  })

  it('getProductItemAttributes - edit mode with empty attributes array', () => {
    component.vm.isMandatoryAttribute = false
    component.vm.$emit = vi.fn()
    component.vm.getProductItemAttributesForFlow1 = vi.fn()
    component.vm._props.pageName = 'edit'
    const attributes = []
    component.vm.$options.watch.getProductItemAttributes.call(component.vm, attributes)
    expect(component.vm.isMandatoryAttribute).toBe(false)
    expect(component.vm.getProductItemAttributesForFlow1).not.toHaveBeenCalled()
  })

  it('getProductItemAttributes - edit mode with null attributes', () => {
    component.vm.isMandatoryAttribute = false
    component.vm.$emit = vi.fn()
    component.vm.getProductItemAttributesForFlow1 = vi.fn()
    component.vm._props.pageName = 'edit'
    component.vm.$options.watch.getProductItemAttributes.call(component.vm, null)
    expect(component.vm.isMandatoryAttribute).toBe(false)
    expect(component.vm.getProductItemAttributesForFlow1).not.toHaveBeenCalled()
  })

  it('getProductItemAttributes - edit mode with undefined attributes', () => {
    component.vm.isMandatoryAttribute = false
    component.vm.$emit = vi.fn()
    component.vm.getProductItemAttributesForFlow1 = vi.fn()
    component.vm._props.pageName = 'edit'
    component.vm.$options.watch.getProductItemAttributes.call(component.vm, undefined)
    expect(component.vm.isMandatoryAttribute).toBe(false)
    expect(component.vm.getProductItemAttributesForFlow1).not.toHaveBeenCalled()
  })

  it('getProductItemAttributes - edit mode emit event when isRanchMarketEnabled is true with mandatory attribute', () => {
    component.vm.isMandatoryAttribute = false
    component.vm.$emit = vi.fn()
    component.vm.getProductItemAttributesForFlow1 = vi.fn()
    component.vm._props.pageName = 'edit'
    Object.defineProperty(component.vm, 'isRanchMarketEnabled', {
      get: () => true,
      configurable: true
    })
    const attributes = [
      {
        attributeType: 'DEFINING_ATTRIBUTE',
        mandatory: true,
        attributeCode: 'SIZE'
      }
    ]
    component.vm.$options.watch.getProductItemAttributes.call(component.vm, attributes)
    expect(component.vm.$emit).toHaveBeenCalledWith('is-mandatory-attribute', true)
    expect(component.vm.getProductItemAttributesForFlow1).not.toHaveBeenCalled()
  })

  it('getProductItemAttributes - edit mode emit event when isRanchMarketEnabled is true with empty attributes', () => {
    component.vm.isMandatoryAttribute = false
    component.vm.$emit = vi.fn()
    component.vm.getProductItemAttributesForFlow1 = vi.fn()
    component.vm._props.pageName = 'edit'
    Object.defineProperty(component.vm, 'isRanchMarketEnabled', {
      get: () => true,
      configurable: true
    })
    const attributes = []
    component.vm.$options.watch.getProductItemAttributes.call(component.vm, attributes)
    expect(component.vm.$emit).toHaveBeenCalledWith('is-mandatory-attribute', false)
    expect(component.vm.getProductItemAttributesForFlow1).not.toHaveBeenCalled()
  })

  it('getProductItemAttributes - edit mode not emit event when isRanchMarketEnabled is false', () => {
    component.vm.isMandatoryAttribute = false
    component.vm.$emit = vi.fn()
    component.vm.getProductItemAttributesForFlow1 = vi.fn()
    component.vm._props.pageName = 'edit'
    Object.defineProperty(component.vm, 'isRanchMarketEnabled', {
      get: () => false,
      configurable: true
    })
    component.vm.$emit.mockClear()
    const attributes = [
      {
        attributeType: 'DEFINING_ATTRIBUTE',
        mandatory: true,
        attributeCode: 'SIZE'
      }
    ]
    component.vm.$options.watch.getProductItemAttributes.call(component.vm, attributes)
    expect(component.vm.$emit).not.toHaveBeenCalled()
    expect(component.vm.getProductItemAttributesForFlow1).not.toHaveBeenCalled()
  })

  it('getProductItemAttributes - edit mode with mixed mandatory and non-mandatory attributes', () => {
    component.vm.isMandatoryAttribute = false
    component.vm.$emit = vi.fn()
    component.vm.getProductItemAttributesForFlow1 = vi.fn()
    component.vm._props.pageName = 'edit'
    const attributes = [
      {
        attributeType: 'DEFINING_ATTRIBUTE',
        mandatory: false,
        attributeCode: 'SIZE'
      },
      {
        attributeType: 'DESCRIPTIVE_ATTRIBUTE',
        variantCreation: true,
        mandatory: true,
        attributeCode: 'COLOR'
      }
    ]
    component.vm.$options.watch.getProductItemAttributes.call(component.vm, attributes)
    expect(component.vm.isMandatoryAttribute).toBe(true)
    expect(component.vm.getProductItemAttributesForFlow1).not.toHaveBeenCalled()
  })

  it('getProductItemAttributes - flow1 mode calls getProductItemAttributesForFlow1', () => {
    component.vm.isMandatoryAttribute = false
    component.vm.$emit = vi.fn()
    component.vm.getProductItemAttributesForFlow1 = vi.fn()
    component.vm._props.pageName = 'flow1'
    const attributes = [
      {
        attributeType: 'DEFINING_ATTRIBUTE',
        mandatory: true,
        attributeCode: 'SIZE'
      }
    ]
    component.vm.$options.watch.getProductItemAttributes.call(component.vm, attributes)
    expect(component.vm.getProductItemAttributesForFlow1).toHaveBeenCalledWith(attributes, false)
    expect(component.vm.$emit).not.toHaveBeenCalled()
  })

  it('getProductItemAttributes - flow2 mode calls getProductItemAttributesForFlow1', () => {
    component.vm.isMandatoryAttribute = false
    component.vm.$emit = vi.fn()
    component.vm.getProductItemAttributesForFlow1 = vi.fn()
    component.vm._props.pageName = 'flow2'
    const attributes = [
      {
        attributeType: 'DESCRIPTIVE_ATTRIBUTE',
        variantCreation: true,
        mandatory: true,
        attributeCode: 'COLOR'
      }
    ]
    component.vm.$options.watch.getProductItemAttributes.call(component.vm, attributes)
    expect(component.vm.getProductItemAttributesForFlow1).toHaveBeenCalledWith(attributes, false)
    expect(component.vm.$emit).not.toHaveBeenCalled()
  })

  it('getProductItemAttributes - copyProduct mode calls getProductItemAttributesForFlow1', () => {
    component.vm.isMandatoryAttribute = false
    component.vm.$emit = vi.fn()
    component.vm.getProductItemAttributesForFlow1 = vi.fn()
    component.vm._props.pageName = 'copyProduct'
    const attributes = [
      {
        attributeType: 'DEFINING_ATTRIBUTE',
        mandatory: false,
        attributeCode: 'SIZE'
      }
    ]
    component.vm.$options.watch.getProductItemAttributes.call(component.vm, attributes)
    expect(component.vm.getProductItemAttributesForFlow1).toHaveBeenCalledWith(attributes, false)
    expect(component.vm.$emit).not.toHaveBeenCalled()
  })

  it('getProductItemAttributes - view mode calls getProductItemAttributesForFlow1', () => {
    component.vm.isMandatoryAttribute = false
    component.vm.$emit = vi.fn()
    component.vm.getProductItemAttributesForFlow1 = vi.fn()
    component.vm._props.pageName = 'view'
    const attributes = []
    component.vm.$options.watch.getProductItemAttributes.call(component.vm, attributes)
    expect(component.vm.getProductItemAttributesForFlow1).toHaveBeenCalledWith(attributes, false)
    expect(component.vm.$emit).not.toHaveBeenCalled()
  })

  it('getProductItemAttributes - flow1 mode with null attributes', () => {
    component.vm.isMandatoryAttribute = false
    component.vm.$emit = vi.fn()
    component.vm.getProductItemAttributesForFlow1 = vi.fn()
    component.vm._props.pageName = 'flow1'
    component.vm.$options.watch.getProductItemAttributes.call(component.vm, null)
    expect(component.vm.getProductItemAttributesForFlow1).toHaveBeenCalledWith(null, false)
    expect(component.vm.$emit).not.toHaveBeenCalled()
  })

  it('getProductItemAttributes - flow2 mode with undefined attributes', () => {
    component.vm.isMandatoryAttribute = false
    component.vm.$emit = vi.fn()
    component.vm.getProductItemAttributesForFlow1 = vi.fn()
    component.vm._props.pageName = 'flow2'
    component.vm.$options.watch.getProductItemAttributes.call(component.vm, undefined)
    expect(component.vm.getProductItemAttributesForFlow1).toHaveBeenCalledWith(undefined, false)
    expect(component.vm.$emit).not.toHaveBeenCalled()
  })

  it('copyPrice with wholesale', () => {
    component.vm.validator = [{
      pickupPoints: [{
        wholesaleObj: [{value: 20}]
      }]
    }]
    const accessibilityMap = new Map()
    accessibilityMap.set('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA', 'WRITE')
    const commonStore = useCommonStore()
    commonStore.mutateUserAccessibilities(accessibilityMap)
    commonStore.accessibilities = accessibilityMap
    const productDetailStores = productDetailStore()
    productDetailStores.mutateItemBasicDetailsByProductSkuItemsMap({'SKU-101': {itemSku: 'SKU-101', itemName: '', itemAttributes: [{attributeCode: 'FA-2000060', value: ''}, {attributeCode: 'WA-2000001', value: 'red', attributeName: 'Warna'}]}})
    component.vm.copyPrice({type: 'all-variants', isWholesale: true, variantIndex: 0, pickupPointIndex: 0})
  })

  it('copyToAll', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(false)
    component.vm.validator = [{
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'stock': {
          value: '',
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        'discount': 10,
        wholesaleObj: [{value: 20}],
        buyableSchedule: {},
        discoverableSchedule: {}
      }],
      'upcCode': ''
    }]
    expect(component.vm.copyToAll({type: 'all-variants', isWholesale: false, variantIndex: 0, pickupPointIndex: 0})).toBeUndefined()
  })

  it('copyToAll with wholesale', () => {
    component.vm.validator = [{
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'stock': {
          value: '',
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        'discount': 10,
        wholesaleObj: [{value: 20}]
      }],
      'upcCode': ''
    }]
    const accessibilityMap = new Map()
    accessibilityMap.set('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA', 'WRITE')
    const useCommonStores = useCommonStore()
    useCommonStores.mutateUserAccessibilities(accessibilityMap)
    useCommonStores.accessibilities = accessibilityMap
    expect(component.vm.copyToAll({type: 'variant', isWholesale: true, variantIndex: 0, pickupPointIndex: 0})).toBeUndefined()
  })

  it('wholesaleCopyConfirmAction on confirm', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(false)
    component.vm.validator = [{
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'stock': {
          value: '',
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        'discount': 10,
        'wholesaleObj': [{price: 1000}],
        buyableSchedule: {},
        discoverableSchedule: {}
      }],
      'upcCode': ''
    }, {
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'stock': {
          value: '',
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        'discount': 10,
        'wholesaleObj': [],
        buyableSchedule: {},
        discoverableSchedule: {}
      }],
      'upcCode': ''
    }]
    commonActions.checkAccessiblityBasedOnPageName = vi.fn().mockReturnValue(false)
    component.vm.wholesaleCopyConfirmAction({type: 'confirm', data: {type: 'all-variants', variantIndex: 0, pickupPointIndex: 0, activeTabName: 'discount-wholesale'}})
    expect(component.vm.validator[1]['pickupPoints'][0].wholesaleObj).toEqual([{price: 1000}])
  })

  it('wholesaleCopyConfirmAction on cancel', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(false)
    commonActions.checkAccessiblityBasedOnPageName = vi.fn().mockReturnValue(true)
    component.vm.validator = [{
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'stock': {
          value: '',
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        'discount': 10,
        'wholesaleObj': [{price: 1000}],
        buyableSchedule: {},
        discoverableSchedule: {}
      }],
      'upcCode': ''
    }, {
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'stock': {
          value: '',
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        'discount': 10,
        'wholesaleObj': [],
        buyableSchedule: {},
        discoverableSchedule: {}
      }],
      'upcCode': ''
    }]
    component.vm.wholesaleCopyConfirmAction({type: 'cancel', data: {type: 'all-variants', variantIndex: 0, pickupPointIndex: 0}})
    expect(component.vm.validator[1]['pickupPoints'][0].wholesaleObj).toEqual([])
  })

  it('wholesaleCopyConfirmAction on close', () => {
    expect(component.vm.wholesaleCopyConfirmAction({data: {type: 'all-variants', variantIndex: 0, pickupPointIndex: 0}})).toBeUndefined()
  })
  it('confirmAction for basic info sellerPenaltyEnabledPhase2 false', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(false)
    component.vm.validator = [{
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'stock': {
          value: 70,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        'discount': 10,
        'wholesaleObj': [{price: 1000}],
        buyableSchedule: {},
        discoverableSchedule: {}
      }],
      'upcCode': ''
    }, {
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'stock': {
          value: 80,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        'discount': 10,
        'wholesaleObj': [],
        buyableSchedule: {},
        discoverableSchedule: {}
      }],
      'upcCode': ''
    }]
    const accessibilityMap = new Map()
    accessibilityMap.set('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_CHANGE-DATA', 'WRITE')
    commonActions.showPreOrderInfo = vi.fn().mockReturnValue(true)
    commonActions.isSellerHavingPenaltyPhase2 = vi.fn().mockReturnValue(false)
    component.vm._props.pageName = 'edit'
    const useCommonStores = useCommonStore()
    useCommonStores.mutateFeatureSwitchData({sellerPenaltyEnabledPhase2: false})
    useCommonStores.mutateUserAccessibilities(accessibilityMap)
    useCommonStores.accessibilities = accessibilityMap
    useCommonStore().businessPartner = {productConsequenceLimitation: false}
    component.vm.confirmAction({type: 'confirm', checkboxSelected: true, data: {type: 'variant', variantIndex: 0, pickupPointIndex: 0, activeTabName: 'basic-info'}})
    expect(component.vm.validator[1]['pickupPoints'][0].stock.value).toEqual(70)
  })

  it('confirmAction for basic info sellerPenaltyEnabledPhase2 false', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(false)
    component.vm.validator = [{
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'stock': {
          value: 0,
          isValid: true
        },
        preOrderQuota: {
          initial: 10,
          pending: 0,
          oldPending: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        'discount': 10,
        'wholesaleObj': [{price: 1000}],
        buyableSchedule: {},
        discoverableSchedule: {}
      }],
      'upcCode': ''
    }, {
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'stock': {
          value: 0,
          isValid: true
        },
        preOrderQuota: {
          initial: 10,
          pending: 0,
          oldPending: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        'discount': 10,
        'wholesaleObj': [],
        buyableSchedule: {},
        discoverableSchedule: {}
      }],
      'upcCode': ''
    }]
    const accessibilityMap = new Map()
    accessibilityMap.set('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_CHANGE-DATA', 'WRITE')
    commonActions.showPreOrderInfo = vi.fn().mockReturnValue(true)
    commonActions.isSellerHavingPenaltyPhase2 = vi.fn().mockReturnValue(false)
    component.vm._props.pageName = 'edit'
    const useCommonStores = useCommonStore()
    useCommonStores.mutateShowPreorderQuota(true)
    useCommonStores.mutateFeatureSwitchData({sellerPenaltyEnabledPhase2: false})
    useCommonStores.mutateUserAccessibilities(accessibilityMap)
    useCommonStores.accessibilities = accessibilityMap
    useCommonStore().businessPartner = {productConsequenceLimitation: false}
    component.vm.confirmAction({type: 'confirm', checkboxSelected: false, data: {type: 'variant', variantIndex: 0, pickupPointIndex: 0, activeTabName: 'basic-info'}})
    expect(component.vm.validator[1]['pickupPoints'][0].stock.value).toEqual(0)
  })

  it('confirmAction for basic info sellerPenaltyEnabledPhase2  non zero false', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(false)
    component.vm.validator = [{
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'stock': {
          value: 10,
          isValid: true
        },
        preOrderQuota: {
          initial: 10,
          pending: 10,
          oldPending: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        'discount': 10,
        'wholesaleObj': [{price: 1000}],
        buyableSchedule: {},
        discoverableSchedule: {}
      }],
      'upcCode': ''
    }, {
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'stock': {
          value: 10,
          isValid: true
        },
        preOrderQuota: {
          initial: 10,
          pending: 10,
          oldPending: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        'discount': 10,
        'wholesaleObj': [],
        buyableSchedule: {},
        discoverableSchedule: {}
      }],
      'upcCode': ''
    }]
    const accessibilityMap = new Map()
    accessibilityMap.set('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_CHANGE-DATA', 'WRITE')
    commonActions.showPreOrderInfo = vi.fn().mockReturnValue(true)
    commonActions.isSellerHavingPenaltyPhase2 = vi.fn().mockReturnValue(false)
    component.vm._props.pageName = 'edit'
    const useCommonStores = useCommonStore()
    useCommonStores.mutateShowPreorderQuota(true)
    useCommonStores.mutateFeatureSwitchData({sellerPenaltyEnabledPhase2: false})
    useCommonStores.mutateUserAccessibilities(accessibilityMap)
    useCommonStores.accessibilities = accessibilityMap
    useCommonStore().businessPartner = {productConsequenceLimitation: false}
    component.vm.confirmAction({type: 'confirm', checkboxSelected: true, data: {type: 'variant', variantIndex: 0, pickupPointIndex: 0, activeTabName: 'basic-info'}})
    expect(component.vm.validator[1]['pickupPoints'][0].stock.value).toEqual(10)
  })

  it('confirmAction for basic info without WRITE access does not update stock', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(false)
    const originalCheckAccess = commonActions.checkAccessiblityBasedOnPageName
    commonActions.checkAccessiblityBasedOnPageName = vi.fn().mockReturnValue(false)
    commonActions.isSellerHavingPenaltyPhase2 = vi.fn().mockReturnValue(false)
    component.vm.validator = [{
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'stock': {
          value: 70,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        'discount': 10,
        'wholesaleObj': [{price: 1000}],
        buyableSchedule: {},
        discoverableSchedule: {}
      }],
      'upcCode': ''
    }, {
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'stock': {
          value: 80,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        'discount': 10,
        'wholesaleObj': [],
        buyableSchedule: {},
        discoverableSchedule: {}
      }],
      'upcCode': ''
    }]
    component.vm._props.pageName = 'edit'
    const useCommonStores = useCommonStore()
    useCommonStores.mutateFeatureSwitchData({sellerPenaltyEnabledPhase2: false})
    // Intentionally NOT granting WRITE access for stock change
    const accessibilityMap = new Map()
    useCommonStores.mutateUserAccessibilities(accessibilityMap)
    useCommonStores.accessibilities = accessibilityMap
    useCommonStore().businessPartner = {productConsequenceLimitation: false}
    component.vm.confirmAction({type: 'confirm', checkboxSelected: true, data: {type: 'variant', variantIndex: 0, pickupPointIndex: 0, activeTabName: 'basic-info'}})
    expect(component.vm.validator[1]['pickupPoints'][0].stock.value).toEqual(80)
  })

  it('confirmAction for basic info sellerPenaltyEnabledPhase2 true', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(false)
    component.vm.validator = [{
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'stock': {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        'discount': 10,
        'wholesaleObj': [{price: 1000}],
        buyableSchedule: {},
        discoverableSchedule: {}
      }],
      'upcCode': ''
    }, {
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'stock': {
          value: 50,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        'discount': 10,
        'wholesaleObj': [],
        buyableSchedule: {},
        discoverableSchedule: {}
      }],
      'upcCode': ''
    }]
    const accessibilityMap = new Map()
    accessibilityMap.set('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_CHANGE-DATA', 'WRITE')
    commonActions.showPreOrderInfo = vi.fn().mockReturnValue(true)
    commonActions.isSellerHavingPenaltyPhase2 = vi.fn().mockReturnValue(true)
    component.vm._props.pageName = 'edit'
    const useCommonStores = useCommonStore()
    useCommonStores.mutateFeatureSwitchData({sellerPenaltyEnabledPhase2: true})
    useCommonStores.mutateUserAccessibilities(accessibilityMap)
    useCommonStores.accessibilities = accessibilityMap
    useCommonStore().businessPartner = {productConsequenceLimitation: true}
    component.vm.confirmAction({type: 'confirm', checkboxSelected: true, data: {type: 'variant', variantIndex: 0, pickupPointIndex: 0, activeTabName: 'basic-info'}})
    expect(component.vm.validator[1]['pickupPoints'][0].stock.value).toEqual(50)
  })
  it('confirmAction for basic info sellerPenaltyEnabledPhase2 true for page flow1', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(false)
    component.vm.validator = [{
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'stock': {
          value: 100,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        'discount': 10,
        'wholesaleObj': [{price: 1000}],
        buyableSchedule: {},
        discoverableSchedule: {}
      }],
      'upcCode': ''
    }, {
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'stock': {
          value: 50,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        'discount': 10,
        'wholesaleObj': [],
        buyableSchedule: {},
        discoverableSchedule: {}
      }],
      'upcCode': ''
    }]
    const accessibilityMap = new Map()
    accessibilityMap.set('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_CHANGE-DATA', 'WRITE')
    commonActions.isSellerHavingPenaltyPhase2 = vi.fn().mockReturnValue(true)
    component.vm._props.pageName = 'flow1'
    const useCommonStores = useCommonStore()
    useCommonStores.mutateFeatureSwitchData({sellerPenaltyEnabledPhase2: true})
    useCommonStores.mutateUserAccessibilities(accessibilityMap)
    useCommonStores.accessibilities = accessibilityMap
    useCommonStores.businessPartner = {productConsequenceLimitation: true}
    component.vm.confirmAction({type: 'confirm', checkboxSelected: true, data: {type: 'variant', variantIndex: 0, pickupPointIndex: 0, activeTabName: 'basic-info'}})
    expect(component.vm.validator[1]['pickupPoints'][0].stock.value).toEqual(50)
  })
  it('confirmAction', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(false)
    component.vm.validator = [{
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'stock': {
          value: '',
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        'discount': 10,
        'wholesaleObj': [{price: 1000}],
        buyableSchedule: {},
        discoverableSchedule: {}
      }],
      'upcCode': ''
    }, {
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'stock': {
          value: '',
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        'discount': 10,
        'wholesaleObj': [],
        buyableSchedule: {},
        discoverableSchedule: {}
      }],
      'upcCode': ''
    }]
    const accessibilityMap = new Map()
    accessibilityMap.set('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA', 'WRITE')
    const useCommonStores = useCommonStore()
    useCommonStores.mutateUserAccessibilities(accessibilityMap)
    useCommonStores.accessibilities = accessibilityMap
    component.vm.confirmAction({type: 'cancel', checkboxSelected: true, data: {type: 'variant', variantIndex: 0, pickupPointIndex: 0, activeTabName: 'discount-wholesale'}})
    expect(component.vm.validator[1]['pickupPoints'][0].wholesaleObj).toEqual([{price: 1000}])
  })

  it('confirmAction', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(false)
    component.vm.validator = [{
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'stock': {
          value: '',
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        'discount': 10,
        'wholesaleObj': [{price: 1000}],
        buyableSchedule: {},
        discoverableSchedule: {}
      }],
      'upcCode': ''
    }, {
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'stock': {
          value: '',
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        'discount': 10,
        'wholesaleObj': [],
        buyableSchedule: {},
        discoverableSchedule: {}
      }],
      'upcCode': ''
    }]
    component.vm.confirmAction({type: 'confirm', copyWholesale: false, data: {type: 'variant', variantIndex: 0, pickupPointIndex: 0, activeTabName: 'discount-wholesale'}})
    expect(component.vm.validator[1]['pickupPoints'][0].wholesaleObj).toEqual([])
  })
  it('confirmAction else case', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(false)
    component.vm.validator = [{
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'stock': {
          value: '',
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        'discount': 10,
        'wholesaleObj': [{price: 1000}],
        buyableSchedule: {},
        discoverableSchedule: {}
      }],
      'upcCode': ''
    }, {
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'stock': {
          value: '',
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        'discount': 10,
        'wholesaleObj': [],
        buyableSchedule: {},
        discoverableSchedule: {}
      }],
      'upcCode': ''
    }]
    const accessibilityMap = new Map()
    accessibilityMap.set('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATAA', 'WRITE')
    const useCommonStores = useCommonStore()
    useCommonStores.mutateUserAccessibilities(accessibilityMap)
    component.vm.confirmAction({type: 'confirm', copyWholesale: false, data: {type: 'variant', variantIndex: 0, pickupPointIndex: 0, activeTabName: 'discount-wholesale'}})
    expect(component.vm.validator[1]['pickupPoints'][0].wholesaleObj).toEqual([])
  })

  it('confirmAction', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(false)
    component.vm.validator = [{
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'stock': {
          value: '',
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        'discount': 10,
        'wholesaleObj': [{price: 1000}]
      }],
      'upcCode': ''
    }, {
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'stock': {
          value: '',
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        'discount': 10,
        'wholesaleObj': []
      }],
      'upcCode': ''
    }]
    component.vm.confirmAction({type: '', copyWholesale: false, data: 'variant'})
    expect(component.vm.validator[1]['pickupPoints'][0].wholesaleObj).toEqual([])
  })

  it('confirmAction', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(false)
    component.vm.validator = [{
      pickupPoints: [{
        normalPrice: {
          value: '100'
        },
        sellingPrice: {
          value: '100'
        },
        stock: {
          value: '100',
          isValid: true
        },
        'b2bPrice': {
          value: '100'
        },
        minimumStock: 100,
        discount: 10,
        wholesaleObj: [{price: 1000}],
        buyableSchedule: {startTime: ''},
        discoverableSchedule: {startTime: ''}
      }],
      sellerSku: {
        value: 'abc',
        isValid: true,
        existingItemSku: null,
        error: ''
      },
      upcCode: ''
    }, {
      pickupPoints: [{
        normalPrice: {
          value: '100'
        },
        sellingPrice: {
          value: '100'
        },
        'b2bPrice': {
          value: '100'
        },
        stock: {
          value: '100',
          isValid: true
        },
        minimumStock: 100,
        discount: 10,
        wholesaleObj: [],
        buyableSchedule: {},
        discoverableSchedule: {}
      }],
      sellerSku: {
        value: 'xyz',
        isValid: true,
        existingItemSku: null,
        error: ''
      },
      upcCode: ''
    }]
    component.vm.confirmAction({type: 'cancel', copyWholesale: false, data: {type: 'variant', variantIndex: 0, pickupPointIndex: 0}})
    expect(component.vm.validator[1]['pickupPoints'][0].wholesaleObj).toEqual([])
    component.vm.confirmAction({type: 'cancel', copyWholesale: false, data: {type: 'pickupPoint', variantIndex: 0, pickupPointIndex: 0}})
  })

  it('action pastePriceToAllVariants', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(false)
    component.vm.validator = [{
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'b2bPrice': {
          'value': ''
        },
        'discount': 10
      },{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'b2bPrice': {
          'value': ''
        },
        'discount': 10,
        'pickupPointId': 'ABC-124'
      }],
      'upcCode': ''
    }]
    expect(component.vm.pastePriceToAllVariants('2600'))
  })

  it('action pastePriceToAllVariants l5 disabled', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(true)
    component.vm.validator = [{
      pickupPoints: [{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'b2bPrice': {
          'value': ''
        },
        'discount': 10
      },{
        'normalPrice': {
          'value': ''
        },
        'sellingPrice': {
          'value': ''
        },
        'b2bPrice': {
          'value': ''
        },
        'discount': 10,
        'pickupPointId': 'ABC-124'
      }],
      'upcCode': ''
    }]
    expect(component.vm.pastePriceToAllVariants('2600'))
  })

  it('action getPrice 1', () => {
    expect(component.vm.getPrice('2600'))
  })

  it('action getPrice 2', () => {
    i18n.global.locale.value = 'id'
    expect(component.vm.getPrice('2600'))
  })

  it('action getPrice 3', () => {
    i18n.global.locale.value = 'en'
    expect(component.vm.getPrice('2600'))
  })

  it('action getNumericPrice', () => {
    expect(component.vm.getNumericPrice('2500'))
  })

  it('action getNumericPrice', () => {
    expect(component.vm.getNumericPrice(0))
  })

  it('action getNumericPrice', () => {
    expect(component.vm.getNumericPrice('2,500'))
  })
  it('getAttributesData', () => {
    component.vm.getItemSkuInfo.attributes = [
      {
        'id': '5e74a455e4b002a8e4574ed3',
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': null,
        'attributeCode': 'BR-M036968',
        'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
        'values': ['Samsung'],
        'skuValue': false,
        'attributeName': 'Brand',
        'itemSku': null,
        'variantCreation': false,
        'mandatory': false
      }
    ]
    expect(component.vm.getAttributesData()).toBeUndefined()
  })
  it('getAttributesData', () => {
    component.vm.getItemSkuInfo.attributes = [
      {
        'id': '5e74a455e4b002a8e4574ed3',
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': null,
        'attributeCode': 'BR-M036969',
        'attributeType': 'DEFINING_ATTRIBUTE',
        'values': ['Samsung'],
        'skuValue': false,
        'attributeName': 'Brand',
        'itemSku': null,
        'mandatory': false
      },
      {
        'id': '5e74a455e4b002a8e4574ed3',
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': null,
        'attributeCode': 'BR-M036968',
        'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
        'values': ['Samsung'],
        'skuValue': false,
        'attributeName': 'Brand',
        'itemSku': null,
        'variantCreation': true,
        'mandatory': false
      },
      {
        'id': '5e74a455e4b002a8e4574ed3',
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': null,
        'attributeCode': 'BR-M036968',
        'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
        'values': ['Samsung'],
        'skuValue': false,
        'attributeName': 'Brand',
        'itemSku': null,
        'variantCreation': true,
        'mandatory': false
      }
    ]
    expect(component.vm.getAttributesData()).toBeUndefined()
  })

  it('watch errPageTabData', () => {
    component.vm.$route.query = {bundleProduct: 'true'}
    component.vm._props.errPageTabData = {currentPage: 1, currentTab: 0}
    expect(component.vm.currentPage).toBe(1)
  })

  it('watch errPageTabData', () => {
    component.vm.$route.query = {bundleProduct: 'true'}
    component.vm._props.errPageTabData = {currentPage: 2, currentTab: 1}
    expect(component.vm.selectedTab).toBe(1)
  })

  it('watch errPageTabData - else case', () => {
    component.vm._props.errPageTabData = null
    expect(component.vm.selectedTab).toBe(1)
  })

  it('watch errPageTabData', () => {
    const productDetailStores = productDetailStore()
    productDetailStores.mutateItemBasicDetailsByProductSkuItemsMap({'SKU-101': {itemSku: 'SKU-101', itemName: '', itemAttributes: [{attributeCode: 'FA-200000', value: 'Merah'}, {attributeCode: 'WA-2000001', value: 'red', attributeName: 'Warna'}]}})
    component = shallowMount(PriceStock, {
      propsData: {
        errPageTabData: {
          currentPage: 1,
          currentTab: 0
        },
        pageName: 'flow1',
        searchKeyword: '',
        defaultShippingConfig: {
          regular: {value: true},
          cnc: {value: true},
          fbb: {value: false}
        },
        updateFbbPickupPoint: 1,
        itemFbbPickupPointDetail: {
          content: [{
            pickupPointCode: 'PP-1234'
          }, {
            pickupPointCode: 'PP-1235'
          }]
        }
      },
      mocks: {
        $router: {go: vi.fn()},
        $route: {query: {bundleProduct: 'true'}},
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      i18n
    })
    vi.mock('@vue3/utils/common-actions', () => {
      return {
        default: {
          cartesianProduct: vi.fn().mockReturnValue([]),
          apiFailureDLSToaster: vi.fn(),
          debounce: vi.fn().mockReturnValue(vi.fn()),
          isMppForWHEnabled: vi.fn().mockReturnValue(true),
          checkBundlingEligible: vi.fn().mockReturnValue(true),
          getDeviceType: vi.fn().mockReturnValue('MTA Android'),
          isDistributionPPSelected: vi.fn().mockReturnValue(true),
          isDistributionL5: vi.fn().mockReturnValue(false),
          getEanUpcAllowedCharactersLimit: vi.fn().mockReturnValue([0, 5, 8, 12, 13, 14, 15])
        }
      }
    })
    component.vm._props.errPageTabData = {currentPage: 2, currentTab: 1}
    expect(component.vm.selectedTab).toBe(1)
  })

  it('initialDefaultAddress', () => {
    component = shallowMount(PriceStock, {
      propsData: {
        errPageTabData: {
          currentPage: 1,
          currentTab: 0
        },
        pageName: 'flow1',
        searchKeyword: '',
        initialDefaultAddress: [{pickupPointId: 'pp_101', pickupPointName: 'pickup point 1'}],
        defaultShippingConfig: {
          regular: {value: true},
          cnc: {value: true},
          fbb: {value: false}
        },
        updateFbbPickupPoint: 2,
        itemFbbPickupPointDetail: {
          content: [{
            pickupPointCode: 'PP-1234'
          }, {
            pickupPointCode: 'PP-1235'
          }, {
            pickupPointCode: 'PP-1237'
          }]
        }
      },
      mocks: {
        $router: {go: vi.fn()},
        $route: {query: {bundleProduct: 'true'}},
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      i18n
    })
    component.vm._props.pageName = 'flow1'
    component.vm.pageSize = 10
    component.vm.currentPage = 1
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      pickupPoints: [{
        stock: {
          value: 999,
          isValid: true
        }
      }]
    }]
    validationObj.pickupPointIds = [{pickupPointName: null, pickupPointId: null}]
    component.vm.variantList = [{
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
    }]
    const productDetailStores = productDetailStore()
    productDetailStores.mutateItemBasicDetailsByProductSkuItemsMap({'SKU-101': {itemSku: 'SKU-101', itemName: '', itemAttributes: [{attributeCode: 'FA-2000060', value: 'Merah'}, {attributeCode: 'WA-2000001', value: 'red', attributeName: 'Warna'}]}})
    component.vm.familyColorGroupMap = {'Merah': ['red']}
    expect(component.vm.updateVariantListData()).toBeUndefined()
  })

  it('gotoPage', () => {
    component.vm.currentPage = 1
    component.vm._props.pageName = 'flow1'
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      sellerSku: {value: '', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        normalPrice: {
          error: '',
          value: '123,12'
        },
        sellingPrice: {
          error: '',
          value: '123,12'
        },
        b2bPrice: {
          value: '123,12',
          error: ''
        },
        stock: {
          value: 999,
          isValid: true
        }
      }],
      upcCode: {
        value: '12345',
        isValid: true,
        isReused: false
      }
    }]
    component.vm._props.updateFbbPickupPoint = 1
    validationObj.fbbPickupPointIds = {isDifferentLocations: true}
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    component.vm.variantList = [{
      sellerSku: {value: '', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        normalPrice: {
          value: '',
          error: ''
        },
        sellingPrice: {
          value: '',
          error: ''
        },
        b2bPrice: {
          value: '',
          error: ''
        },
        discount: 400
      }],
      upcCode: {
        value: '12345',
        isValid: true,
        isReused: false
      },
      generatedItemName: 'test'
    }]
    component.vm.gotoPage(2)
    expect(component.vm.currentPage).toBe(2)
  })
  it('gotoPage', () => {
    component.vm.currentPage = 1
    component.vm._props.pageName = 'flow1'
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        normalPrice: {
          error: '',
          value: '123,12'
        },
        sellingPrice: {
          error: '',
          value: '123,12'
        },
        b2bPrice: {
          value: '123,12',
          error: ''
        },
        stock: {
          value: 999,
          isValid: true
        },
        newlyAdded: true,
        deleted: false
      }],
      upcCode: {
        value: '12345',
        isValid: true,
        isReused: false
      }
    }]
    component.vm._props.updateFbbPickupPoint = 1
    validationObj.fbbPickupPointIds = {pickupPointCode: '1234', pickUpPointName: 'fbb'}
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    component.vm.variantList = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        normalPrice: {
          value: '',
          error: ''
        },
        sellingPrice: {
          value: '',
          error: ''
        },
        b2bPrice: {
          value: '',
          error: ''
        },
        discount: 400
      }],
      upcCode: {
        value: '12345',
        isValid: true,
        isReused: false
      },
      generatedItemName: 'test'
    }]
    component.vm.gotoPage(2)
    expect(component.vm.currentPage).toBe(2)
  })
  it('gotoPage', () => {
    component.vm.currentPage = 1
    component.vm._props.pageName = 'flow1'
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        normalPrice: {
          error: '',
          value: '123,12'
        },
        sellingPrice: {
          error: '',
          value: '123,12'
        },
        b2bPrice: {
          value: '123,12',
          error: ''
        },
        stock: {
          value: 999,
          isValid: true
        },
        newlyAdded: true,
        deleted: false
      }],
      upcCode: {
        value: '12345',
        isValid: true,
        isReused: false
      }
    }]
    component.vm._props.updateFbbPickupPoint = 1
    validationObj.fbbPickupPointIds = {pickupPointCode: '1234', pickUpPointName: 'fbb'}
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    component.vm.variantList = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        normalPrice: {
          value: '',
          error: ''
        },
        sellingPrice: {
          value: '',
          error: ''
        },
        b2bPrice: {
          value: '',
          error: ''
        },
        discount: 400
      }],
      upcCode: {
        value: '12345',
        isValid: true,
        isReused: false
      },
      generatedItemName: 'test'
    }]
    component.vm.gotoPage(2)
    expect(component.vm.currentPage).toBe(2)
  })

  it('gotoPage for edit', () => {
    let productDetail = global.matchApiMockPath('/backend/product-external/api/products/TOQ-15779-07778/get-product-details', apiMock).value
    productDetail.fbbActivated = true
    const productDetailStores = productDetailStore()
    productDetailStores.mutateItemSkuDetail(productDetail)
    productDetailStores.itemSkuDetail = productDetail
    component.vm.currentPage = 1
    component.vm._props.pageName = 'edit'
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        campaignMaxPrice: 1,
        priceUpdateCriteria: ['ALLOWED'],
        itemCampaignMapped: true,
        normalPrice: {
          error: '',
          value: '123,12'
        },
        sellingPrice: {
          error: '',
          value: 12
        },
        b2bPrice: {
          value: 12,
          error: ''
        },
        stock: {
          value: 999,
          isValid: true
        }
      }],
      upcCode: {
        value: '12345',
        isValid: true,
        isReused: false
      }
    }]
    component.vm._props.updateFbbPickupPoint = 2
    component.vm._props.defaultShippingConfig = {cnc: {value: false}, fbb: {value: true}}
    validationObj.fbbPickupPointIds = {pickupPointName: 'fbb pickup'}
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    component.vm.variantList = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        normalPrice: {
          value: '',
          error: ''
        },
        sellingPrice: {
          value: '',
          error: ''
        },
        b2bPrice: {
          value: '',
          error: ''
        },
        discount: 400
      }],
      upcCode: {
        value: '12345',
        isValid: true,
        isReused: false
      },
      generatedItemName: 'test'
    }]
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: true}]}
    component.vm.gotoPage(2)
    expect(component.vm.currentPage).toBe(1)
  })
  it('gotoPage for edit fbb different location true', () => {
    let productDetail = global.matchApiMockPath('/backend/product-external/api/products/TOQ-15779-07778/get-product-details', apiMock).value
    productDetail.fbbActivated = true
    const productDetailStores = productDetailStore()
    productDetailStores.mutateItemSkuDetail(productDetail)
    productDetailStores.itemSkuDetail = productDetail
    component.vm.currentPage = 1
    component.vm._props.pageName = 'edit'
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        campaignMaxPrice: 1,
        priceUpdateCriteria: ['ALLOWED'],
        itemCampaignMapped: true,
        normalPrice: {
          error: '',
          value: '123,12'
        },
        sellingPrice: {
          error: '',
          value: 12
        },
        b2bPrice: {
          value: 12,
          error: ''
        },
        stock: {
          value: 999,
          isValid: true
        }
      }],
      upcCode: {
        value: '12345',
        isValid: true,
        isReused: false
      }
    }]
    component.vm._props.updateFbbPickupPoint = 2
    component.vm._props.defaultShippingConfig = {cnc: {value: false}, fbb: {value: true}}
    validationObj.fbbPickupPointIds = {isDifferentLocations: true}
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    component.vm.variantList = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        normalPrice: {
          value: '',
          error: ''
        },
        sellingPrice: {
          value: '',
          error: ''
        },
        b2bPrice: {
          value: '',
          error: ''
        },
        discount: 400
      }],
      upcCode: {
        value: '12345',
        isValid: true,
        isReused: false
      },
      generatedItemName: 'test'
    }]
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: true}]}
    component.vm.gotoPage(2)
    expect(component.vm.currentPage).toBe(1)
  })
  it('gotoPage for edit else for ticker', () => {
    component.vm.currentPage = 1
    component.vm._props.pageName = 'edit'
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        campaignMaxPrice: 123,
        itemCampaignMapped: true,
        priceUpdateCriteria: ['ALLOWED'],
        normalPrice: {
          error: '',
          value: '123,12'
        },
        sellingPrice: {
          error: '',
          value: 12
        },
        b2bPrice: {
          value: 12,
          error: ''
        },
        stock: {
          value: 999,
          isValid: true
        }
      }],
      upcCode: {
        value: '12345',
        isValid: true,
        isReused: false
      }
    }]
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    component.vm.variantList = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        normalPrice: {
          value: '',
          error: ''
        },
        sellingPrice: {
          value: '',
          error: ''
        },
        b2bPrice: {
          value: '',
          error: ''
        },
        discount: 400
      }],
      upcCode: {
        value: '12345',
        isValid: true,
        isReused: false
      },
      generatedItemName: 'test'
    }]
    const productDetailStores = productDetailStore()
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: true}]}
    component.vm.gotoPage(2)
    expect(component.vm.currentPage).toBe(1)
  })

  it('gotoPage', () => {
    component.vm.currentPage = 1
    component.vm._props.pageName = 'flow1'
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        normalPrice: {
          error: '',
          value: '0'
        },
        sellingPrice: {
          error: '',
          value: '0'
        },
        b2bPrice: {
          value: '0',
          error: ''
        },
        stock: {
          value: 999,
          isValid: false
        }
      }],
      upcCode: {
        value: '12345',
        isValid: true,
        isReused: false
      }
    }]
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    component.vm.variantList = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        normalPrice: {
          value: '',
          error: ''
        },
        sellingPrice: {
          value: '',
          error: ''
        },
        b2bPrice: {
          value: '',
          error: ''
        },
        discount: 400
      }],
      upcCode: {
        value: '12345',
        isValid: true,
        isReused: false
      },
      generatedItemName: 'test'
    }]
    component.vm.startVariantIndex = 0
    component.vm.endVariantIndex = 1
    component.vm.gotoPage(2)
    expect(component.vm.currentPage).toBe(1)
  })
  it('gotoPage for edit else for ticker', () => {
    component.vm.currentPage = 1
    component.vm._props.pageName = 'edit'
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        campaignMaxPrice: 123,
        itemCampaignMapped: true,
        priceUpdateCriteria: ['ALLOWED'],
        normalPrice: {
          error: '',
          value: '123,12'
        },
        sellingPrice: {
          error: '',
          value: 12
        },
        b2bPrice: {
          value: 12,
          error: ''
        },
        stock: {
          value: 999,
          isValid: true
        }
      }],
      upcCode: {
        value: '12345',
        isValid: true,
        isReused: false
      }
    }]
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    component.vm.variantList = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        normalPrice: {
          value: '',
          error: ''
        },
        sellingPrice: {
          value: '',
          error: ''
        },
        b2bPrice: {
          value: '',
          error: ''
        },
        discount: 400
      }],
      upcCode: {
        value: '12345',
        isValid: true,
        isReused: false
      },
      generatedItemName: 'test'
    }]
    const productDetailStores = productDetailStore()
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: false}]}
    component.vm.gotoPage(2)
    expect(component.vm.currentPage).toBe(1)
  })

  it('gotoPage', () => {
    component.vm.currentPage = 1
    component.vm._props.pageName = 'edit'
    component.vm.gotoPage(2)
    expect(component.vm.currentPage).toBe(1)
  })

  it('tabClick', () => {
    component.vm.tabClick(0)
    expect(component.vm.selectedTab).toBe(0)
  })

  it('isNewPickupPointsAdded if non pdp page', () => {
    component.vm._props.pageName = 'flow1'
    expect(component.vm.isNewPickupPointsAdded).toBeFalsy()
  })

  it('isPickupPointRemoved if non pdp page', () => {
    component.vm._props.pageName = 'flow1'
    expect(component.vm.isPickupPointRemoved).toBeFalsy()
  })

  it('gotoPage for pdp view page', () => {
    component.vm._props.pageName = 'view'
    expect(component.vm.gotoPage(1)).toBeUndefined()
  })

  it('savePickupPointsAndGotoNextPage on click of confirm', () => {
    expect(component.vm.savePickupPointsAndGotoNextPage({type: 'confirm', data: 0})).toBeUndefined()
    expect(component.vm.isDLSDialogBoxOpen).toBeFalsy()
  })

  it('savePickupPointsAndGotoNextPage on click of cancel', () => {
    expect(component.vm.savePickupPointsAndGotoNextPage({type: 'cancel', data: 0})).toBeUndefined()
    expect(component.vm.isDLSDialogBoxOpen).toBeFalsy()
  })

  it('isNewPickupPointsAdded if pdp page', () => {
    component.vm._props.pageName = 'edit'
    component.vm.variantListData = [{
      pickupPoints: [{
        pickupPointId: 'P_101',
        pickupPointName: 'Pickup Point 1',
        newlyAdded: true
      }]
    }]
    expect(component.vm.isNewPickupPointsAdded).toBeTruthy()
  })

  it('isPickupPointRemoved if pdp page', () => {
    component.vm._props.pageName = 'edit'
    component.vm.variantListData = [{
      pickupPoints: [{
        pickupPointId: 'P_101',
        pickupPointName: 'Pickup Point 1',
        deleted: true
      }]
    }]
    expect(component.vm.isPickupPointRemoved).toBeTruthy()
  })

  it('getDefaultPickupPointList selected pickupPointIds as []', () => {
    validationObj.pickupPointIds = []
    validationObj.fbbPickupPointIds = {}
    expect(component.vm.getDefaultPickupPointList().length).toBe(1)
  })

  it('getDefaultPickupPointList selected pickupPointIds as null', () => {
    validationObj.pickupPointIds = []
    expect(component.vm.getDefaultPickupPointList().length).toBe(1)
  })

  it('getProductItemAttributesForFlow1', () => {
    const attributes = [{
      attributeType: 'DEFINING_ATTRIBUTE',
      mandatory: true
    }, {
      attributeType: 'DESCRIPTIVE_ATTRIBUTE',
      variantCreation: true,
      mandatory: true
    }]
    component.vm._props.pageName = 'flow1'
    expect(component.vm.getProductItemAttributesForFlow1(attributes)).toBeUndefined()
  })

  it('getProductItemAttributesForFlow1', () => {
    const attributes = [{
      attributeType: 'DESCRIPTIVE_ATTRIBUTE',
      variantCreation: true,
      mandatory: true
    }]
    component.vm._props.pageName = 'flow1'
    commonActions.isDistributionPPSelected = vi.fn().mockReturnValue(true)
    expect(component.vm.getProductItemAttributesForFlow1(attributes)).toBeUndefined()
  })
  it('getProductItemAttributesForFlow1 isDistributionPPSelected else', () => {
    const attributes = [{
      attributeType: 'DESCRIPTIVE_ATTRIBUTE',
      variantCreation: true,
      mandatory: true
    }]
    component.vm._props.pageName = 'flow1'
    commonActions.isDistributionPPSelected = vi.fn().mockReturnValue(false)
    expect(component.vm.getProductItemAttributesForFlow1(attributes)).toBeUndefined()
  })

  it('getProductItemAttributesForFlow2', () => {
    const attributes = [{
      attributeType: 'DEFINING_ATTRIBUTE',
      mandatory: true
    }, {
      attributeType: 'DESCRIPTIVE_ATTRIBUTE',
      variantCreation: true,
      mandatory: true
    }]
    component.vm._props.pageName = 'flow2'
    expect(component.vm.getProductItemAttributesForFlow1(attributes)).toBeUndefined()
  })

  it('getProductItemAttributesForFlow2', () => {
    const attributes = [{
      attributeType: 'DEFINING_ATTRIBUTE',
      mandatory: true
    }, {
      attributeType: 'DESCRIPTIVE_ATTRIBUTE',
      variantCreation: true,
      mandatory: true
    }]
    component.vm._props.pageName = 'flow2'
    expect(component.vm.getProductItemAttributesForFlow1(attributes, true)).toBeUndefined()
  })

  it('getProductItemAttributesForFlow2', () => {
    const attributes = [{
      attributeType: 'DESCRIPTIVE_ATTRIBUTE',
      variantCreation: true,
      mandatory: false
    }]
    component.vm._props.pageName = 'flow2'
    expect(component.vm.getProductItemAttributesForFlow1(attributes)).toBeUndefined()
  })

  it('defaultShippingConfig regular value changed', () => {
    component.vm.validator = [{
      generatedItemName: 'test',
      pickupPoints: [{
        buyable: true,
        display: true,
        cncActive: true,
        stock: {
          value: 999,
          isValid: true
        }
      }]
    }]
    component.vm._props.defaultShippingConfig = {
      regular: {value: false},
      cnc: {value: true},
      fbb: {value: false}
    }
    expect(component.vm.updatePriceStockSection).toEqual(1)
  })

  it('defaultShippingConfig regular value to true changed', () => {
    component = shallowMount(PriceStock, {
      propsData: {
        errPageTabData: {
          currentPage: 1,
          currentTab: 0
        },
        pageName: 'edit',
        defaultShippingConfig: {
          regular: {value: false},
          cnc: {value: false},
          fbb: {value: false}
        },
        initialDefaultAddress: [],
        updateFbbPickupPoint: 0,
        itemFbbPickupPointDetail: {content: [{
          pickupPointCode: 'PP-1234'
        }, {
          pickupPointCode: 'PP-1235'
        }]
        },
        familyColourGroupMapData: {}
      },
      i18n,
      mocks: {
        $route: {query: {bundleProduct: 'true'}},
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        },
        $refs: {
          "tabsRef": {
            "tabContainer": ''
          }
        }
      },
    })
    component.vm.validator = [{
      generatedItemName: 'test',
      pickupPoints: [{
        buyable: false,
        display: false,
        cncBuyable: false,
        cncDisplay: true,
        cncActive: true,
        stock: {
          value: 999,
          isValid: true
        }
      }]
    }]
    commonActions.isAmphiUser = vi.fn().mockReturnValue(false)
    commonActions.isAnyChannelBuyableOrTeaser = vi.fn().mockReturnValue(true)
    component.vm._props.defaultShippingConfig = {
      regular: {value: true},
      cnc: {value: true},
      fbb: {value: false}
    }
    expect(component.vm.updatePriceStockSection).toEqual(1)
  })

  it('defaultShippingConfig regular value to true default changed', () => {
    component = shallowMount(PriceStock, {
      propsData: {
        errPageTabData: {
          currentPage: 1,
          currentTab: 0
        },
        pageName: 'edit',
        defaultShippingConfig: {
          regular: {value: false},
          cnc: {value: false},
          fbb: {value: false}
        },
        initialDefaultAddress: [],
        updateFbbPickupPoint: 0,
        itemFbbPickupPointDetail: {content: [{
          pickupPointCode: 'PP-1234'
        }, {
          pickupPointCode: 'PP-1235'
        }]
        },
        familyColourGroupMapData: {}
      },
      i18n,
      mocks: {
        $route: {query: {bundleProduct: 'true'}},
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        },
        $refs: {
          "tabsRef": {
            "tabContainer": ''
          }
        }
      },
    })
    component.vm.validator = [{
      generatedItemName: 'test',
      pickupPoints: [{
        buyable: true,
        display: true,
        cncActive: true,
        stock: {
          value: 999,
          isValid: true
        }
      }]
    }]
    commonActions.isAmphiUser = vi.fn().mockReturnValue(false)
    commonActions.isAnyChannelBuyableOrTeaser = vi.fn().mockReturnValue(false)
    component.vm._props.defaultShippingConfig = {
      regular: {value: true},
      cnc: {value: true},
      fbb: {value: false}
    }
    expect(component.vm.updatePriceStockSection).toEqual(1)
  })

  it('defaultShippingConfig regular value changed and if validator length is 0', () => {
    component.vm.validator = []
    component.vm._props.defaultShippingConfig = {
      regular: {value: false},
      cnc: {value: true},
      fbb: {value: false}
    }
    expect(component.vm.updatePriceStockSection).toEqual(1)
  })

  it('defaultShippingConfig cnc value changed', () => {
    component.vm.validator = [{
      generatedItemName: 'test',
      pickupPoints: [{
        buyable: true,
        display: true,
        cncActive: true,
        stock: {
          value: 999,
          isValid: true
        }
      }]
    }]
    component.vm._props.defaultShippingConfig = {
      regular: {value: true},
      cnc: {value: false},
      fbb: {value: false}
    }
    expect(component.vm.updatePriceStockSection).toEqual(1)
  })

  it('defaultShippingConfig cnc value changed and cncActivated', () => {
    component.vm.validator = [{
      generatedItemName: 'test',
      pickupPoints: [{
        buyable: true,
        display: true,
        cncActive: true,
        cncActivated: true,
        stock: {
          value: 999,
          isValid: true
        }
      }]
    }]
    component.vm._props.defaultShippingConfig = {
      regular: {value: true},
      cnc: {value: false},
      fbb: {value: false}
    }
    expect(component.vm.updatePriceStockSection).toEqual(1)
  })

  it('defaultShippingConfig cnc value changed to true and cncActivated', () => {
    component = shallowMount(PriceStock, {
      propsData: {
        errPageTabData: {
          currentPage: 1,
          currentTab: 0
        },
        pageName: 'edit',
        defaultShippingConfig: {
          regular: {value: true},
          cnc: {value: false},
          fbb: {value: false}
        },
        initialDefaultAddress: [],
        updateFbbPickupPoint: 0,
        itemFbbPickupPointDetail: {content: [{
          pickupPointCode: 'PP-1234'
        }, {
          pickupPointCode: 'PP-1235'
        }]
        },
        familyColourGroupMapData: {}
      },
      i18n,
      mocks: {
        $route: {query: {bundleProduct: 'true'}},
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        },
        $refs: {
          "tabsRef": {
            "tabContainer": ''
          }
        }
      },
    })
    commonActions.isAmphiUser = vi.fn().mockReturnValue(false)
    commonActions.isAnyChannelBuyableOrTeaser = vi.fn().mockReturnValue(true)
    component.vm.validator = [{
      generatedItemName: 'test',
      pickupPoints: [{
        buyable: true,
        display: true,
        cncDisplay: true,
        cncBuyable: false,
        cncActive: true,
        cncActivated: true,
        stock: {
          value: 999,
          isValid: true
        }
      }]
    }]
    component.vm._props.defaultShippingConfig = {
      regular: {value: true},
      cnc: {value: true},
      fbb: {value: false}
    }
    expect(component.vm.updatePriceStockSection).toEqual(1)
  })

  it('defaultShippingConfig cnc value changed to true default and cncActivated', () => {
    component = shallowMount(PriceStock, {
      propsData: {
        errPageTabData: {
          currentPage: 1,
          currentTab: 0
        },
        pageName: 'edit',
        defaultShippingConfig: {
          regular: {value: true},
          cnc: {value: false},
          fbb: {value: false}
        },
        initialDefaultAddress: [],
        updateFbbPickupPoint: 0,
        itemFbbPickupPointDetail: {content: [{
          pickupPointCode: 'PP-1234'
        }, {
          pickupPointCode: 'PP-1235'
        }]
        },
        familyColourGroupMapData: {}
      },
      i18n,
      mocks: {
        $route: {query: {bundleProduct: 'true'}},
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        },
        $refs: {
          "tabsRef": {
            "tabContainer": ''
          }
        }
      },
    })
    commonActions.isAmphiUser = vi.fn().mockReturnValue(false)
    commonActions.isAnyChannelBuyableOrTeaser = vi.fn().mockReturnValue(false)
    component.vm.validator = [{
      generatedItemName: 'test',
      pickupPoints: [{
        buyable: true,
        display: true,
        cncDisplay: true,
        cncBuyable: false,
        cncActive: true,
        cncActivated: true,
        stock: {
          value: 999,
          isValid: true
        }
      }]
    }]
    component.vm._props.defaultShippingConfig = {
      regular: {value: true},
      cnc: {value: true},
      fbb: {value: false}
    }
    expect(component.vm.updatePriceStockSection).toEqual(1)
  })

  it('defaultShippingConfig cnc value changed and if validator length is 0', () => {
    component.vm.validator = []
    component.vm._props.defaultShippingConfig = {
      regular: {value: true},
      cnc: {value: false},
      fbb: {value: false}
    }
    expect(component.vm.updatePriceStockSection).toEqual(1)
  })

  it('defaultShippingConfig nothing changed', () => {
    component.vm._props.defaultShippingConfig = {
      regular: {value: true},
      cnc: {value: true},
      fbb: {value: false}
    }
    expect(component.vm.updatePriceStockSection).toEqual(1)
  })

  it('freeSampleValue with value as true', () => {
    component.vm._props.freeSampleValue = true
    expect(component.vm.updatePriceStockSection).toEqual(1)
  })

  it('freeSampleValue with value as true', () => {
    component.vm.validator = [{
      generatedItemName: 'test',
      pickupPoints: [{
        buyable: true,
        display: true,
        cncActive: true,
        stock: {
          value: 999,
          isValid: true
        }
      }]
    }]
    component.vm._props.freeSampleValue = true
    expect(component.vm.updatePriceStockSection).toEqual(1)
  })

  it('freeSampleValue with value as false', () => {
    component.vm._props.freeSampleValue = false
    expect(component.vm.updatePriceStockSection).toEqual(1)
  })

  it('getCategoryChangeFlag with value as false', () => {
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.categoryChangeFlag = false
    expect(component.vm.getCategoryChangeFlag).toBeFalsy()
  })

  it('getCategoryChangeFlag with value as true', () => {
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.categoryChangeFlag = true
    expect(flow1Stores.getCategoryChangeFlag).toBeTruthy()
  })

  it('checkVariantCreationAttribute', () => {
    expect(component.vm.checkVariantCreationAttribute).toBeFalsy()
  })

  it('checkVariantCreationAttribute if variantCreation is false', () => {
    flow1Store().mutateProductItemAttrData([{size: '2', mandatory: true, attributeType: 'DESCRIPTIVE_ATTRIBUTE', variantCreation: false}])
    expect(component.vm.checkVariantCreationAttribute).toBeFalsy()
  })

  it('checkVariantCreationAttribute if variantCreation is false', () => {
    flow1Store().mutateProductItemAttrData([{size: '2', mandatory: true, attributeType: 'DESCRIPTIVE_ATTRIBUTE', variantCreation: false}])
    expect(component.vm.checkVariantCreationAttribute).toBeFalsy()
  })

  it('checkVariantCreationAttribute if variantCreation is true', () => {
    flow1Store().mutateProductItemAttrData([{size: '2', mandatory: true, attributeType: 'DESCRIPTIVE_ATTRIBUTE', variantCreation: true}])
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.productItemAttributes = [{size: '2', mandatory: true, attributeType: 'DESCRIPTIVE_ATTRIBUTE', variantCreation: true}]
    expect(component.vm.checkVariantCreationAttribute).toBeTruthy()
  })

  it('pickupPointIdsUpdate', () => {
    validationObj.pickupPointIds = ['PP_101']
    component.vm._props.pickupPointIdsUpdate = 1
    expect(validationObj.pickupPointIds.length).toBe(1)
  })

  it('updateMultiPickupAtVariantSection', () => {
    component.vm._props.updateMultiPickupAtVariantSection = 1
    expect(component.vm.isDLSDialogBoxOpen).toBeFalsy()
  })

  it('updateMultiPickupAtVariantSection', () => {
    component.vm._props.updateMultiPickupAtVariantSection = 1
    commonActions.getDeviceType = vi.fn().mockReturnValue('MWeb')
    expect(component.vm.isDLSDialogBoxOpen).toBeFalsy()
  })

  it('updateMultiPickupAtVariantSection', () => {
    vi.mock('@vue3/utils/common-actions', () => {
      return {
        default: {
          cartesianProduct: vi.fn().mockReturnValue([]),
          debounce: vi.fn().mockReturnValue(vi.fn()),
          apiFailureDLSToaster: vi.fn(),
          isMppForWHEnabled: vi.fn().mockReturnValue(true),
          checkBundlingEligible: vi.fn().mockReturnValue(true),
          getDeviceType: vi.fn().mockReturnValue('Web'),
          isDistributionPPSelected: vi.fn().mockReturnValue(true),
          isDistributionL5: vi.fn().mockReturnValue(false),
          getEanUpcAllowedCharactersLimit: vi.fn().mockReturnValue([0, 5, 8, 12, 13, 14, 15])
        }
      }
    })
    component.vm._props.updateMultiPickupAtVariantSection = 1
    expect(component.vm.isDLSDialogBoxOpen).toBeFalsy()
  })

  it('updateMultiPickupAtVariantSection', () => {
    vi.mock('@vue3/utils/common-actions', () => {
      return {
        default: {
          cartesianProduct: vi.fn().mockReturnValue([]),
          debounce: vi.fn().mockReturnValue(vi.fn()),
          apiFailureDLSToaster: vi.fn(),
          isMppForWHEnabled: vi.fn().mockReturnValue(true),
          checkBundlingEligible: vi.fn().mockReturnValue(true),
          getDeviceType: vi.fn().mockReturnValue('Web'),
          isDistributionPPSelected: vi.fn().mockReturnValue(true),
          isDistributionL5: vi.fn().mockReturnValue(false),
          getEanUpcAllowedCharactersLimit: vi.fn().mockReturnValue([0, 5, 8, 12, 13, 14, 15])
        }
      }
    })
    component.vm._props.pageName = 'flow1'
    component.vm._props.updateMultiPickupAtVariantSection = 1
    expect(component.vm.isDLSDialogBoxOpen).toBeFalsy()
  })

  it('updateMultiPickupAtVariantSection', () => {
    vi.mock('@vue3/utils/common-actions', () => {
      return {
        default: {
          cartesianProduct: vi.fn().mockReturnValue([]),
          debounce: vi.fn().mockReturnValue(vi.fn()),
          apiFailureDLSToaster: vi.fn(),
          isMppForWHEnabled: vi.fn().mockReturnValue(true),
          checkBundlingEligible: vi.fn().mockReturnValue(true),
          getDeviceType: vi.fn().mockReturnValue('MTA Android'),
          isDistributionPPSelected: vi.fn().mockReturnValue(true),
          isDistributionL5: vi.fn().mockReturnValue(false),
          getEanUpcAllowedCharactersLimit: vi.fn().mockReturnValue([0, 5, 8, 12, 13, 14, 15])
        }
      }
    })
    flow1Store().mutateProductName('apple new')
    expect(component.vm.isDLSDialogBoxOpen).toBeFalsy()
  })

  it('goToPreviousPage', () => {
    component.vm.goToPreviousPage()
    expect(component.vm.isDLSDialogBoxOpen).toBeTruthy()
  })

  it('closeDialogBox on confirm', () => {
    component.vm.closeDialogBox({type: 'confirm'})
    expect(component.vm.isDLSDialogBoxOpen).toBeFalsy()
  })

  it('closeDialogBox on cancel', () => {
    component.vm.closeDialogBox({type: 'cancel'})
    expect(component.vm.isDLSDialogBoxOpen).toBeFalsy()
  })

  it('saveMobilePriceStockData', () => {
    component.vm.saveMobilePriceStockData()
    expect(component.vm.isDLSDialogBoxOpen).toBeFalsy()
  })

  it('closeValidationInfo', () => {
    component.vm.closeValidationInfo({data: 2})
    expect(component.vm.isDLSDialogBoxOpen).toBeFalsy()
  })

  it('closeValidationInfo', () => {
    component.vm._props.pageName = 'flow1'
    component.vm.closeValidationInfo({data: 2})
    expect(component.vm.isDLSDialogBoxOpen).toBeFalsy()
  })

  it('showTooltip statusTooltip', () => {
    component.vm.showTooltip('statusTooltip')
    expect(component.vm.showTooltipInfo).toBe(true)
  })

  it('showTooltip statusTooltip', () => {
    component.vm.showTooltip('not matched')
    expect(component.vm.showTooltipInfo).toBe(true)
  })

  it('isMoreThan50PdpL5', () => {
    component.vm.pageSize = 50
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = {itemCount: 5, pickupPointCodes: ['pp-101', 'pp-102'], fbbPickupPointCodes: ['pp-1345']}
    expect(component.vm.isMoreThan50PdpL5()).toBe(false)
  })

  it('showTooltip variantInfo', () => {
    component.vm.showTooltip('variantInfo')
    expect(component.vm.showTooltipInfo).toBe(true)
  })
  it('updateValidatorObject for fbb', () => {
    component.vm.validator = [{
      pickupPoints: [{
        pickupPointId: '1234'
      }]
    }]
    component.vm.variantListData = [{
      pickupPoints: [{
        normalPrice: {
          value: ''
        },
        sellingPrice: {
          value: ''
        },
        discount: 400
      }],
      generatedItemName: 'test'
    }, {
      pickupPoints: [{
        normalPrice: {
          value: ''
        },
        sellingPrice: {
          value: ''
        },
        discount: 400
      }],
      generatedItemName: 'test1'
    }, {
      pickupPoints: [{
        normalPrice: {
          value: ''
        },
        sellingPrice: {
          value: ''
        },
        discount: 400
      }],
      generatedItemName: 'test2'
    }]
    validationObj.fbbPickupPointIds = {pickupPointId: '123456', pickUpPointName: 'fbb pickup', fbbActivated: true}
    component.vm._props.pageName = 'flow1'
    expect(component.vm.updateValidatorObject(true)).toBeUndefined()
  })
  it('updateValidatorObject for fbb', () => {
    component.vm.validator = [{
      pickupPoints: [{
        pickupPointId: '1234'
      }]
    }]
    component.vm.variantListData = [{
      pickupPoints: [{
        normalPrice: {
          value: ''
        },
        sellingPrice: {
          value: ''
        },
        discount: 400
      }],
      generatedItemName: 'test'
    }, {
      pickupPoints: [{
        normalPrice: {
          value: ''
        },
        sellingPrice: {
          value: ''
        },
        discount: 400
      }],
      generatedItemName: 'test1'
    }, {
      pickupPoints: [{
        normalPrice: {
          value: ''
        },
        sellingPrice: {
          value: ''
        },
        discount: 400
      }],
      generatedItemName: 'test2'
    }]
    validationObj.fbbPickupPointIds = {isDifferentLocations: true}
    component.vm._props.pageName = 'flow1'
    expect(component.vm.updateValidatorObject(true)).toBeUndefined()
  })
  it('updateValidatorObject for non fbb', () => {
    component.vm.validator = [{
      pickupPoints: [{
        pickupPointId: '1234'
      }]
    }]
    component.vm.variantListData = [{
      pickupPoints: [{
        normalPrice: {
          value: ''
        },
        sellingPrice: {
          value: ''
        },
        discount: 400
      }],
      generatedItemName: 'test'
    }, {
      pickupPoints: [{
        normalPrice: {
          value: ''
        },
        sellingPrice: {
          value: ''
        },
        discount: 400
      }],
      generatedItemName: 'test1'
    }, {
      pickupPoints: [{
        normalPrice: {
          value: ''
        },
        sellingPrice: {
          value: ''
        },
        discount: 400
      }],
      generatedItemName: 'test2'
    }]
    validationObj.fbbPickupPointIds = {pickupPointId: '123456', pickUpPointName: 'fbb pickup', fbbActivated: true}
    component.vm._props.pageName = 'flow1'
    vi.mock('@vue3/utils/common-actions', () => {
      return {
        default: {
          cartesianProduct: vi.fn().mockReturnValue([]),
          debounce: vi.fn().mockReturnValue(vi.fn()),
          apiFailureDLSToaster: vi.fn(),
          getDeviceType: vi.fn().mockReturnValue('Web'),
          isMppForWHEnabled: vi.fn().mockReturnValue(true),
          checkBundlingEligible: vi.fn().mockReturnValue(true),
          isFbbSeller: vi.fn().mockReturnValue(false),
          isDistributionPPSelected: vi.fn().mockReturnValue(true),
          isDistributionL5: vi.fn().mockReturnValue(false),
          getEanUpcAllowedCharactersLimit: vi.fn().mockReturnValue([0, 5, 8, 12, 13, 14, 15])
        }
      }
    })
    const businessPartnerData = {
      activated: true,
      activationDate: null,
      businessPartnerCode: 'TOQ-15120',
      businessPartnerName: 'Toko QA TD',
      businessPartnerType: '1',
      id: '56931bd2e4b04e69cd0759a7',
      markForDelete: false,
      merchantStatus: 'ACTIVE',
      company: {
        merchantDeliveryType: 'PICKUP',
        merchantType: 'CM',
        salesChannel: []
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    const useCommonStores = useCommonStore()
    useCommonStores.businessPartner = businessPartnerData
    commonActions.isOnlyB2bSeller = vi.fn().mockReturnValue(false)
    useCommonStores.businessPartner.company.salesChannel = null
    expect(component.vm.updateValidatorObject(true)).toBeUndefined()
    component.vm.validator[0].newlyAddedItem = true
    component.vm._props.pageName = 'edit'
    expect(component.vm.updateValidatorObject()).toBeUndefined()
  })
  it('updateValidatorObject for non fbb if case', () => {
    component.vm.validator = [{
      pickupPoints: [{
        pickupPointId: '1234'
      }]
    }]
    component.vm.variantListData = []
    validationObj.fbbPickupPointIds = {pickupPointId: '123456', pickUpPointName: 'fbb pickup', fbbActivated: true}
    component.vm._props.pageName = 'flow1'
    vi.mock('@vue3/utils/common-actions', () => {
      return {
        default: {
          cartesianProduct: vi.fn().mockReturnValue([]),
          debounce: vi.fn().mockReturnValue(vi.fn()),
          apiFailureDLSToaster: vi.fn(),
          isMppForWHEnabled: vi.fn().mockReturnValue(true),
          getDeviceType: vi.fn().mockReturnValue('Web'),
          checkBundlingEligible: vi.fn().mockReturnValue(true),
          isFbbSeller: vi.fn().mockReturnValue(false),
          isOnlyB2bSeller: vi.fn().mockReturnValue(false),
          isDistributionPPSelected: vi.fn().mockReturnValue(true),
          isDistributionL5: vi.fn().mockReturnValue(false),
          getEanUpcAllowedCharactersLimit: vi.fn().mockReturnValue([0, 5, 8, 12, 13, 14, 15])
        }
      }
    })
    expect(component.vm.updateValidatorObject(true)).toBeUndefined()
    component.vm.validator[0].newlyAddedItem = true
    component.vm._props.pageName = 'edit'
    expect(component.vm.updateValidatorObject()).toBeUndefined()
  })
  it('validPickupPoints', () => {
    component.vm.validPickupPoints(true)
    expect(component.emitted('valid-pickup-points')).toBeTruthy()
  })

  it('validPickupPoints', () => {
    component.vm.validPickupPoints(false)
    expect(validationObj.pickupPointsValidationState.isValid).toBeTruthy()
  })
  it('isFbbPickupPointPresent', () => {
    component.vm.validator = [{
      pickupPoints: [{
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        }
      }, {
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        }
      }]
    }, {
      pickupPoints: [{
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        }
      }, {
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        }
      }]
    }]
    expect(component.vm.isFbbPickupPointPresent({
      pickupPoints: [{
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        }
      }, {
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        }
      }]
    }, {
      pickupPoints: [{
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        }
      }, {
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        }
      }]
    })).toBe(true)
  })
  it('isFbbPickupPointPresent else case', () => {
    component.vm.validator = []
    expect(component.vm.isFbbPickupPointPresent({
      pickupPoints: [{
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        }
      }, {
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        }
      }]
    }, {
      pickupPoints: [{
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        }
      }, {
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        }
      }]
    })).toBe(true)
  })
  it('updateWholesaleData else case', () => {
    component.vm.validator = [{
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        }
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        }
      }]
    }]
    expect(component.vm.updateWholesaleData(0, {
      wholesaleObj: [{value: 20}],
      fbbActivated: true,
      stock: {
        value: 0,
        isValid: true
      }
    }, true, 0)).toBeUndefined()
  })
  it('updatePriceAndWholesaleData else case', () => {
    component.vm.validator = [{
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        b2bPrice: {},
        discount: 0,
        normalPrice: {},
        sellingPrice: {}
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        b2bPrice: {},
        discount: 0,
        normalPrice: {},
        sellingPrice: {}
      }]
    }]
    commonActions.isOnlyB2bSeller = vi.fn().mockReturnValue(false)
    expect(component.vm.updatePriceData(0, {
      wholesaleObj: [{value: 20}],
      fbbActivated: true,
      stock: {
        value: 0,
        isValid: true
      },
      b2bPrice: {},
      discount: 0,
      normalPrice: {},
      sellingPrice: {}
    }, true, 0)).toBeUndefined()
  })
  it('updatePriceAndWholesaleData else case', () => {
    vi.mock('@vue3/utils/common-actions', () => {
      return {
        default: {
          cartesianProduct: vi.fn().mockReturnValue([]),
          debounce: vi.fn().mockReturnValue(vi.fn()),
          apiFailureDLSToaster: vi.fn(),
          isMppForWHEnabled: vi.fn().mockReturnValue(true),
          getDeviceType: vi.fn().mockReturnValue('Web'),
          checkBundlingEligible: vi.fn().mockReturnValue(true),
          isOnlyB2bSeller: vi.fn().mockReturnValue(true),
          isDistributionPPSelected: vi.fn().mockReturnValue(true),
          isDistributionL5: vi.fn().mockReturnValue(false),
          getEanUpcAllowedCharactersLimit: vi.fn().mockReturnValue([0, 5, 8, 12, 13, 14, 15])
        }
      }
    })
    component.vm.validator = [{
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        b2bPrice: {},
        discount: 0,
        normalPrice: {},
        sellingPrice: {}
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        b2bPrice: {},
        discount: 0,
        normalPrice: {},
        sellingPrice: {}
      }]
    }]
    expect(component.vm.updatePriceData(0, {
      wholesaleObj: [{value: 20}],
      fbbActivated: true,
      stock: {
        value: 0,
        isValid: true
      },
      b2bPrice: {},
      discount: 0,
      normalPrice: {},
      sellingPrice: {}
    }, true, 0)).toBeUndefined()
  })
  it('updateVariantData b2b-section isDataOverwrite false, seller is not b2b', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(true)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, enableSchedulesAtL5: true}
    productListingStore().mutateSyncStockAndProductPermission(true)
    component = shallowMount(PriceStock, {
      mocks: {
        $router: {go: vi.fn()},
        $route: {query: {bundleProduct: 'true'}},
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      propsData: {
        defaultShippingConfig: {
          regular: {value: true},
          cnc: {value: true},
          fbb: {value: false}
        },
        isNeedCorrection: false,
        itemFbbPickupPointDetail: {
          content: [{
            pickupPointCode: 'PP-1234'
          }, {
            pickupPointCode: 'PP-1235'
          }],
          metadata: {
            page: 0
          }
        }
      }
    })
    component.vm.validator = [{
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {startDate: ''},
        discoverableSchedule: {startDate: ''},
        scheduleErrors: {}
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {}
      }]
    }]
    expect(component.vm.updateVariantData(0, {
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        b2bPrice: {},
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
      }]
    }, true, false, 0, 'b2b-info')).toBeUndefined()
  })
  it('updateVariantData other-info isDataOverwrite false checkAccessiblityBasedOnPageName false', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(true)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, enableSchedulesAtL5: true}
    productListingStore().mutateSyncStockAndProductPermission(true)
    component = shallowMount(PriceStock, {
      mocks: {
        $router: {go: vi.fn()},
        $route: {query: {bundleProduct: 'true'}},
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      propsData: {
        defaultShippingConfig: {
          regular: {value: true},
          cnc: {value: true},
          fbb: {value: false}
        },
        isNeedCorrection: false,
        itemFbbPickupPointDetail: {
          content: [{
            pickupPointCode: 'PP-1234'
          }, {
            pickupPointCode: 'PP-1235'
          }],
          metadata: {
            page: 0
          }
        }
      }
    })
    component.vm.validator = [{
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {startDate: ''},
        discoverableSchedule: {startDate: ''},
        scheduleErrors: {}
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {}
      }]
    }]
    commonActions.checkAccessiblityBasedOnPageName = vi.fn().mockReturnValue(false)
    expect(component.vm.updateVariantData(0, {
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        b2bPrice: {},
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
      }]
    }, true, false, 0, 'other-info')).toBeUndefined()
  })
  it('updateVariantData other-info isDataOverwrite false checkAccessiblityBasedOnPageName true', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(true)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, enableSchedulesAtL5: true}
    productListingStore().mutateSyncStockAndProductPermission(true)
    component = shallowMount(PriceStock, {
      mocks: {
        $router: {go: vi.fn()},
        $route: {query: {bundleProduct: 'true'}},
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      propsData: {
        defaultShippingConfig: {
          regular: {value: true},
          cnc: {value: true},
          fbb: {value: false}
        },
        isNeedCorrection: false,
        itemFbbPickupPointDetail: {
          content: [{
            pickupPointCode: 'PP-1234'
          }, {
            pickupPointCode: 'PP-1235'
          }],
          metadata: {
            page: 0
          }
        }
      }
    })
    component.vm.validator = [{
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        wholesalePriceActivated: true,
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {startDate: ''},
        discoverableSchedule: {startDate: ''},
        scheduleErrors: {}
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {}
      }]
    }]
    commonActions.checkAccessiblityBasedOnPageName = vi.fn().mockReturnValue(true)
    expect(component.vm.updateVariantData(0, {
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        wholesalePriceActivated: false,
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        b2bPrice: {},
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
      }]
    }, true, false, 0, 'other-info')).toBeUndefined()
  })
  it('updateVariantData other-info isDataOverwrite true', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(false)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, enableSchedulesAtL5: true}
    productListingStore().mutateSyncStockAndProductPermission(true)
    component = shallowMount(PriceStock, {
      mocks: {
        $router: {go: vi.fn()},
        $route: {query: {bundleProduct: 'true'}},
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      propsData: {
        defaultShippingConfig: {
          regular: {value: true},
          cnc: {value: true},
          fbb: {value: false}
        },
        itemFbbPickupPointDetail: {
          content: [{
            pickupPointCode: 'PP-1234'
          }, {
            pickupPointCode: 'PP-1235'
          }],
          metadata: {
            page: 0
          }
        }
      }
    })
    component.vm.validator = [{
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {},
        delivery: true,
        cncActivated: true
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {}
      }]
    }]
    expect(component.vm.updateVariantData(0, {
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {}
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        b2bPrice: {},
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {}
      }]
    }, true, true, 0, 'other-info')).toBeUndefined()
  })
  it('updateVariantData other-info isDataOverwrite false and destination has min stock value', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(false)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, enableSchedulesAtL5: true}
    productListingStore().mutateSyncStockAndProductPermission(true)
    component = shallowMount(PriceStock, {
      mocks: {
        $router: {go: vi.fn()},
        $route: {query: {bundleProduct: 'true'}},
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      propsData: {
        defaultShippingConfig: {
          regular: {value: true},
          cnc: {value: true},
          fbb: {value: false}
        },
        itemFbbPickupPointDetail: {
          content: [{
            pickupPointCode: 'PP-1234'
          }, {
            pickupPointCode: 'PP-1235'
          }],
          metadata: {
            page: 0
          }
        }
      }
    })
    component.vm.validator = [{
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {},
        delivery: true,
        cncActivated: true
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 10,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {}
      }]
    }]
    expect(component.vm.updateVariantData(0, {
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {}
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        b2bPrice: {},
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {}
      }]
    }, true, false, 0, 'other-info')).toBeUndefined()
  })
  it('updateVariantData basic-info isDataOverwrite true checkAccessiblityBasedOnPageName false', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(false)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, enableSchedulesAtL5: true}
    productListingStore().mutateSyncStockAndProductPermission(true)
    component = shallowMount(PriceStock, {
      mocks: {
        $router: {go: vi.fn()},
        $route: {query: {bundleProduct: 'true'}},
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      propsData: {
        defaultShippingConfig: {
          regular: {value: true},
          cnc: {value: true},
          fbb: {value: false}
        },
        itemFbbPickupPointDetail: {
          content: [{
            pickupPointCode: 'PP-1234'
          }, {
            pickupPointCode: 'PP-1235'
          }],
          metadata: {
            page: 0
          }
        }
      }
    })
    component.vm.validator = [{
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        preOrderQuota: {
          pending: 100,
          isValid: true
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {},
        delivery: true,
        cncActivated: true
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        preOrderQuota: {
          pending: 100,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {}
      }]
    }]
    commonActions.checkAccessiblityBasedOnPageName = vi.fn().mockReturnValue(false)
    expect(component.vm.updateVariantData(0, {
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {}
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        b2bPrice: {},
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {}
      }]
    }, true, true, 0, 'basic-info')).toBeUndefined()
  })
  it('updateVariantData basic-info isDataOverwrite true checkAccessiblityBasedOnPageName true', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(false)
    commonActions.showPreOrderInfo = vi.fn().mockReturnValue(true)
    commonActions.isSellerHavingPenaltyPhase2 = vi.fn().mockReturnValue(false)
    component.vm.getItemSkuInfo.preOrder = {
      isPreOrder : true
    } 
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, enableSchedulesAtL5: true}
    productListingStore().mutateSyncStockAndProductPermission(true)
    component = shallowMount(PriceStock, {
      mocks: {
        $router: {go: vi.fn()},
        $route: {query: {bundleProduct: 'true'}},
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      propsData: {
        defaultShippingConfig: {
          regular: {value: true},
          cnc: {value: true},
          fbb: {value: false}
        },
        itemFbbPickupPointDetail: {
          content: [{
            pickupPointCode: 'PP-1234'
          }, {
            pickupPointCode: 'PP-1235'
          }],
          metadata: {
            page: 0
          }
        }
      }
    })
    component.vm.validator = [{
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        preOrderQuota: {
          pending: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {},
        delivery: true,
        cncActivated: true
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        preOrderQuota: {
          pending: 100,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {}
      }]
    }]
    commonActions.checkAccessiblityBasedOnPageName = vi.fn().mockReturnValue(true)
    expect(component.vm.updateVariantData(0, {
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        preOrderQuota: {
          pending: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {}
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        preOrderQuota: {
          pending: 100,
          isValid: true
        },
        b2bPrice: {},
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {}
      }]
    }, true, true, 0, 'basic-info')).toBeUndefined()
  })

  it('showPreOrderColumn - when showPreOrderInfo returns true and getShowPreorderQuota is true', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.mutateShowPreorderQuota(true)    
    expect(component.vm.showPreOrderColumn).toBe(true)
  })

  it('updateVariantData basic-info isDataOverwrite false and destination has stock value', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(false)
    commonActions.showPreOrderInfo = vi.fn().mockReturnValue(true)
    commonActions.isSellerHavingPenaltyPhase2 = vi.fn().mockReturnValue(false)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, enableSchedulesAtL5: true}
    productListingStore().mutateSyncStockAndProductPermission(true)
    component = shallowMount(PriceStock, {
      mocks: {
        $router: {go: vi.fn()},
        $route: {query: {bundleProduct: 'true'}},
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      propsData: {
        defaultShippingConfig: {
          regular: {value: true},
          cnc: {value: true},
          fbb: {value: false}
        },
        itemFbbPickupPointDetail: {
          content: [{
            pickupPointCode: 'PP-1234'
          }, {
            pickupPointCode: 'PP-1235'
          }],
          metadata: {
            page: 0
          }
        }
      }
    })
    component.vm.validator = [{
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 10,
          isValid: true
        },
        preOrderQuota: {
          pending: 100,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {},
        delivery: true,
        cncActivated: true
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        preOrderQuota: {
          pending: 100,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {}
      }]
    }]
    expect(component.vm.updateVariantData(0, {
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        preOrderQuota: {
          pending: 100,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {}
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        preOrderQuota: {
          pending: 100,
          isValid: true
        },
        b2bPrice: {},
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {}
      }]
    }, true, false, 0, 'basic-info')).toBeUndefined()
  })
  it('updateVariantData basic-info isDataOverwrite false and destination has no stock value', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(false)
    commonActions.showPreOrderInfo = vi.fn().mockReturnValue(true)
    commonActions.isSellerHavingPenaltyPhase2 = vi.fn().mockReturnValue(false)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, enableSchedulesAtL5: true}
    productListingStore().mutateSyncStockAndProductPermission(true)
    const accessibilityMap = new Map()
    accessibilityMap.set('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_CHANGE-DATA', 'WRITE')
    useCommonStores.mutateUserAccessibilities(accessibilityMap)
    useCommonStores.accessibilities = accessibilityMap
    component = shallowMount(PriceStock, {
      mocks: {
        $router: {go: vi.fn()},
        $route: {query: {bundleProduct: 'true'}},
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      propsData: {
        defaultShippingConfig: {
          regular: {value: true},
          cnc: {value: true},
          fbb: {value: false}
        },
        itemFbbPickupPointDetail: {
          content: [{
            pickupPointCode: 'PP-1234'
          }, {
            pickupPointCode: 'PP-1235'
          }],
          metadata: {
            page: 0
          }
        }
      }
    })
    component.vm._props.pageName = 'edit'
    component.vm.validator = [{
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        preOrderQuota: {
          pending: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {},
        delivery: true,
        cncActivated: true
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        preOrderQuota: {
          pending: 100,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {}
      }]
    }]
    expect(component.vm.updateVariantData(0, {
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        preOrderQuota: {
          pending: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {}
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 0,
          isValid: true
        },
        preOrderQuota: {
          pending: 0,
          isValid: true
        },
        b2bPrice: {},
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {}
      }]
    }, true, false, 0, 'basic-info')).toBeUndefined()
  })
  it('updateVariantData basic-info isDataOverwrite false and destination has no stock value non po', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(false)
    commonActions.showPreOrderInfo = vi.fn().mockReturnValue(false)
    commonActions.isSellerHavingPenaltyPhase2 = vi.fn().mockReturnValue(false)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, enableSchedulesAtL5: true}
    productListingStore().mutateSyncStockAndProductPermission(true)
    const accessibilityMap = new Map()
    accessibilityMap.set('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_CHANGE-DATA', 'WRITE')
    useCommonStores.mutateUserAccessibilities(accessibilityMap)
    useCommonStores.accessibilities = accessibilityMap
    component = shallowMount(PriceStock, {
      mocks: {
        $router: {go: vi.fn()},
        $route: {query: {bundleProduct: 'true'}},
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      propsData: {
        defaultShippingConfig: {
          regular: {value: true},
          cnc: {value: true},
          fbb: {value: false}
        },
        itemFbbPickupPointDetail: {
          content: [{
            pickupPointCode: 'PP-1234'
          }, {
            pickupPointCode: 'PP-1235'
          }],
          metadata: {
            page: 0
          }
        }
      }
    })
    component.vm._props.pageName = 'edit'
    component.vm.validator = [{
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        preOrderQuota: {
          pending: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {},
        delivery: true,
        cncActivated: true
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        preOrderQuota: {
          pending: 100,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {}
      }]
    }]
    expect(component.vm.updateVariantData(0, {
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        preOrderQuota: {
          pending: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {}
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 0,
          isValid: true
        },
        preOrderQuota: {
          pending: 0,
          isValid: true
        },
        b2bPrice: {},
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {}
      }]
    }, true, false, 0, 'basic-info')).toBeUndefined()
  })
  it('updateVariantData basic-info isDataOverwrite false', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(true)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, enableSchedulesAtL5: true}
    productListingStore().mutateSyncStockAndProductPermission(true)
    component = shallowMount(PriceStock, {
      mocks: {
        $router: {go: vi.fn()},
        $route: {query: {bundleProduct: 'true'}},
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      propsData: {
        defaultShippingConfig: {
          regular: {value: true},
          cnc: {value: true},
          fbb: {value: false}
        },
        isNeedCorrection: false,
        itemFbbPickupPointDetail: {
          content: [{
            pickupPointCode: 'PP-1234'
          }, {
            pickupPointCode: 'PP-1235'
          }],
          metadata: {
            page: 0
          }
        }
      }
    })
    component.vm.validator = [{
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {startDate: ''},
        discoverableSchedule: {startDate: ''},
        scheduleErrors: {}
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {}
      }]
    }]
    expect(component.vm.updateVariantData(0, {
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        b2bPrice: {},
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
      }]
    }, true, false, 0, 'basic-info')).toBeUndefined()
  })
  it('updateVariantData basic-info isDataOverwrite false', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(true)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, enableSchedulesAtL5: true}
    productListingStore().mutateSyncStockAndProductPermission(true)
    component = shallowMount(PriceStock, {
      mocks: {
        $router: {go: vi.fn()},
        $route: {query: {bundleProduct: 'true'}},
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      propsData: {
        defaultShippingConfig: {
          regular: {value: true},
          cnc: {value: true},
          fbb: {value: false}
        },
        isNeedCorrection: false,
        itemFbbPickupPointDetail: {
          content: [{
            pickupPointCode: 'PP-1234'
          }, {
            pickupPointCode: 'PP-1235'
          }],
          metadata: {
            page: 0
          }
        }
      }
    })
    component.vm.validator = [{
      pickupPoints: [{
        pickupPointId: 'P_101',
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 10,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {startDate: ''},
        discoverableSchedule: {startDate: ''},
        scheduleErrors: {}
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {
          value: 100
        },
        sellingPrice: {
          value: 100
        },
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {}
      }]
    }]
    expect(component.vm.updateVariantData(0, {
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        b2bPrice: {},
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
      }]
    }, true, false, 0, 'basic-info')).toBeUndefined()
  })
  it('copyPrice isFbbPickupPointPresent else case', () => {
    component.vm.validator = [{
      pickupPoints: [{
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        wholesaleObj: [{value: 20}]
      }, {
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        }
      }]
    }]
    component.vm.isFbbPickupPointPresent({
      pickupPoints: [{
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        }
      }, {
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        }
      }]
    })
    const accessibilityMap = new Map()
    accessibilityMap.set('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA', 'WRITE')
    const useCommonStores = useCommonStore()
    useCommonStores.mutateUserAccessibilities(accessibilityMap)
    component.vm.copyPrice({type: 'all-variants', isWholesale: false})
  })
  it('copyPrice isFbbPickupPointPresent else case', () => {
    component.vm.validator = [{
      pickupPoints: [{
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        wholesaleObj: [{value: 20}]
      }, {
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        }
      }]
    }]
    component.vm.isFbbPickupPointPresent({
      pickupPoints: [{
        fbbActivated: false,
        stock: {
          value: 0,
          isValid: true
        }
      }, {
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        }
      }]
    })
    const accessibilityMap = new Map()
    accessibilityMap.set('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA', 'WRITE')
    const useCommonStores = useCommonStore()
    useCommonStores.mutateUserAccessibilities(accessibilityMap)
    component.vm.copyPrice({type: 'all-variants', isWholesale: false})
  })
  it('updateVariantData schedules isDataOverwrite false and when schedule is enabled', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(false)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, enableSchedulesAtL5: true}
    productListingStore().mutateSyncStockAndProductPermission(true)
    component = shallowMount(PriceStock, {
      mocks: {
        $router: {go: vi.fn()},
        $route: {query: {bundleProduct: 'true'}},
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      propsData: {
        defaultShippingConfig: {
          regular: {value: true},
          cnc: {value: true},
          fbb: {value: false}
        },
        isNeedCorrection: false,
        itemFbbPickupPointDetail: {
          content: [{
            pickupPointCode: 'PP-1234'
          }, {
            pickupPointCode: 'PP-1235'
          }],
          metadata: {
            page: 0
          }
        }
      }
    })
    component.vm._props.pageName = 'edit'
    component.vm.validator = [{
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {startDate: '06-08-2024'},
        discoverableSchedule: {startDate: '06-08-2024'},
        scheduleErrors: {}
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {}
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {}
      }]
    }]
    commonActions.isL5Disabled = vi.fn().mockReturnValue(true)
    expect(component.vm.updateVariantData(0, {
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: false,
        buyable: true,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {startDate: ''},
        discoverableSchedule: {},
      }]
    }, true, false, 0, 'schedule-info')).toBeUndefined()
    expect(component.vm.updateVariantData(0, {
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: false,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
      }]
    }, true, false, 0, 'schedule-info')).toBeUndefined()
    component.vm.validator[0].pickupPoints[0] = {
      wholesaleObj: [{value: 20}],
      fbbActivated: true,
      stock: {
        value: 0,
        isValid: true
      },
      'b2bPrice': {
        value: ''
      },
      minimumStock: 0,
      display: true,
      buyable: false,
      discount: 0,
      normalPrice: {},
      sellingPrice: {},
      buyableSchedule: {startDate: ''},
      discoverableSchedule: {startDate: '06-08-2024'},
      scheduleErrors: {}
    }
    expect(component.vm.updateVariantData(0, {
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: false,
        buyable: true,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
      }]
    }, true, false, 0, 'schedule-info')).toBeUndefined()
  })

  it('updateVariantData schedules isDataOverwrite false and when schedule is enabled', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(false)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, enableSchedulesAtL5: true}
    productListingStore().mutateSyncStockAndProductPermission(true)
    component = shallowMount(PriceStock, {
      mocks: {
        $router: {go: vi.fn()},
        $route: {query: {bundleProduct: 'true'}},
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      propsData: {
        defaultShippingConfig: {
          regular: {value: true},
          cnc: {value: true},
          fbb: {value: false}
        },
        isNeedCorrection: false,
        itemFbbPickupPointDetail: {
          content: [{
            pickupPointCode: 'PP-1234'
          }, {
            pickupPointCode: 'PP-1235'
          }],
          metadata: {
            page: 0
          }
        }
      }
    })
    component.vm._props.pageName = 'edit'
    component.vm.validator = [{
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: false,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {startDate: '06-08-2024'},
        discoverableSchedule: {startDate: '06-08-2024'},
        scheduleErrors: {}
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {}
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {}
      }]
    }]
    expect(component.vm.updateVariantData(0, {
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: false,
        buyable: true,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {startDate: ''},
        discoverableSchedule: {},
      }]
    }, true, false, 0, 'schedule-info')).toBeUndefined()
    expect(component.vm.updateVariantData(0, {
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: false,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
      }]
    }, true, false, 0, 'schedule-info')).toBeUndefined()
    component.vm.validator[0].pickupPoints[0] = {
      wholesaleObj: [{value: 20}],
      fbbActivated: true,
      stock: {
        value: 0,
        isValid: true
      },
      'b2bPrice': {
        value: ''
      },
      minimumStock: 0,
      display: true,
      buyable: false,
      discount: 0,
      normalPrice: {},
      sellingPrice: {},
      buyableSchedule: {startDate: ''},
      discoverableSchedule: {startDate: '06-08-2024'},
      scheduleErrors: {}
    }
    expect(component.vm.updateVariantData(0, {
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: false,
        buyable: true,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
      }]
    }, true, true, 0, 'schedule-info')).toBeUndefined()
  })
  
  it('getSelectedPickupPoints', () => {
    validationObj.fbbPickupPointIds = {isDifferentLocations: true}
    component.vm._props.itemFbbPickupPointDetail = []
    validationObj.productItems = [{pickupPoints: [{fbbActivated: true, newlyAdded: true, deleted: false}]}]
    component.vm.getSelectedPickupPoints(0)
  })
  it('getSelectedPickupPoints for page name view', () => {
    component.vm._props.pageName = 'view'
    validationObj.fbbPickupPointIds = {isDifferentLocations: true}
    component.vm._props.itemFbbPickupPointDetail = []
    validationObj.productItems = [{pickupPoints: [{fbbActivated: true, newlyAdded: true, deleted: false}]}]
    component.vm.getSelectedPickupPoints(0)
  })
  it('getSelectedPickupPoints for page name view or edit', () => {
    component.vm._props.pageName = 'view'
    validationObj.fbbPickupPointIds = {isDifferentLocations: true}
    component.vm._props.itemFbbPickupPointDetail = []
    validationObj.productItems = [{pickupPoints: [{fbbActivated: false, newlyAdded: true, deleted: true}]}]
    component.vm.getSelectedPickupPoints(0)
  })
  it('getSelectedPickupPoints for page name flow1', () => {
    component.vm._props.pageName = 'flow1'
    validationObj.fbbPickupPointIds = {isDifferentLocations: true}
    component.vm._props.itemFbbPickupPointDetail = []
    validationObj.productItems = [{pickupPoints: [{fbbActivated: true, newlyAdded: true}]}]
    component.vm.getSelectedPickupPoints(0)
  })
  it('updateFbbL5 - 1', () => {
    component.vm._props.defaultShippingConfig['fbb'].value = false
    validationObj.productItems = [{pickupPoints: [{fbbActivated: true, newlyAdded: true}]}]
    expect(component.vm.updateFbbL5()).toBeUndefined()
  })
  it('updateFbbL5 - 2', () => {
    component.vm._props.defaultShippingConfig['fbb'].value = false
    validationObj.productItems = [{pickupPoints: [{fbbActivated: true, newlyAdded: true}, {fbbActivated: true, newlyAdded: false}]}]
    expect(component.vm.updateFbbL5()).toBeUndefined()
  })
  it('updateFbbL5 - 3', () => {
    component.vm._props.defaultShippingConfig['fbb'].value = false
    validationObj.productItems = [{pickupPoints: [{fbbActivated: false, newlyAdded: true}, {fbbActivated: false, newlyAdded: false}]}]
    expect(component.vm.updateFbbL5()).toBeUndefined()
  })
  it('updateFbbL5 with fbb true', () => {
    component.vm._props.defaultShippingConfig['fbb'].value = true
    validationObj.productItems = [{pickupPoints: [{fbbActivated: true, newlyAdded: true}]}]
    expect(component.vm.updateFbbL5()).toBeUndefined()
  })
  it('isCncMerchant', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, mppForWhEnabled: true}
    useCommonStores.mutateBusinessPartner({
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': true,
        merchantType: 'TC'
      },
      'productSettings': {
        'regular': false,
        'fbb': false,
        'offlineToOnline': false,
        'cnc': false
      },
      multiDefaultAddressFlag: true
    })
    expect(component.vm.isCncMerchant()).toBeTruthy()
  })
  it('updatePickupPointData 1', () => {
    component.vm.$route.query = {bundleProduct: 'true'}
    const flow1Stores = flow1Store()
    flow1Stores.definingObj = {'UL-M000064': {isValid: true, value: ['1-2'], name: 'UL-M000064'}}
    component.vm.updatePickupPointData({pickupPointId: 'pp-1234', deleted: true})
  })
  it('updatePickupPointData 2', () => {
    component = shallowMount(PriceStock, {
      propsData: {
        isArchived: true,
        errPageTabData: {
          currentPage: 1,
          currentTab: 0
        },
        pageName: 'flow2',
        searchKeyword: '',
        initialDefaultAddress: [{pickupPointId: 'pp_101', pickupPointName: 'pickup point 1'}],
        defaultShippingConfig: {
          regular: {value: true},
          cnc: {value: true},
          fbb: {value: false}
        },
        updateFbbPickupPoint: 2,
        itemFbbPickupPointDetail: {
          content: [{
            pickupPointCode: 'PP-1234'
          }, {
            pickupPointCode: 'PP-1235'
          }, {
            pickupPointCode: 'PP-1237'
          }]
        }
      },
      mocks: {
        $router: {go: vi.fn()},
        $route: {query: {bundleProduct: 'true'}},
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      i18n
    })
    validationObj.pickupPointIds = [
      {
        'pickupPointId': 'PP-3403677',
        'pickupPointName': 'fbb pickup',
        'fbbActivated': true
      },
      {
        'pickupPointId': 'PP-3410275',
        'pickupPointName': 'Test PP Regular123',
        'cncActivated': true,
        'newlyAdded': true,
        'fbbActivated': false
      }
    ]
    const flow1Stores = flow1Store()
    flow1Stores.definingObj = {'UL-M000064': {isValid: true, value: ['1-2'], name: 'UL-M000064'}}
    expect(component.vm.updatePickupPointData({pickupPointId: '', deleted: true})).toEqual({'cncActivated': undefined, 'cncActive': undefined, 'deleted': undefined, 'newlyAdded': undefined, 'pickupPointId': 'PP-3403677', 'pickupPointName': 'fbb pickup'})
  })
  it('updatePickupPointData 3', () => {
    component = shallowMount(PriceStock, {
      propsData: {
        isArchived: false,
        errPageTabData: {
          currentPage: 1,
          currentTab: 0
        },
        pageName: 'flow2',
        searchKeyword: '',
        initialDefaultAddress: [{pickupPointId: 'pp_101', pickupPointName: 'pickup point 1'}],
        defaultShippingConfig: {
          regular: {value: true},
          cnc: {value: true},
          fbb: {value: false}
        },
        updateFbbPickupPoint: 2,
        itemFbbPickupPointDetail: {
          content: [{
            pickupPointCode: 'PP-1234'
          }, {
            pickupPointCode: 'PP-1235'
          }, {
            pickupPointCode: 'PP-1237'
          }]
        }
      },
      mocks: {
        $router: {go: vi.fn()},
        $route: {query: {bundleProduct: 'true'}},
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      i18n
    })
    validationObj.pickupPointIds = [
      {
        'pickupPointId': 'PP-3403677',
        'pickupPointName': 'fbb pickup',
        'fbbActivated': true
      },
      {
        'pickupPointId': 'PP-3410275',
        'pickupPointName': 'Test PP Regular123',
        'cncActivated': true,
        'newlyAdded': true,
        'fbbActivated': false
      }
    ]
    const flow1Stores = flow1Store()
    flow1Stores.definingObj = {'UL-M000064': {isValid: true, value: ['1-2'], name: 'UL-M000064'}}
    expect(component.vm.updatePickupPointData({pickupPointId: '', deleted: true})).toEqual({'cncActivated': undefined, 'cncActive': undefined, 'deleted': true, 'pickupPointId': 'PP-3403677', 'pickupPointName': 'fbb pickup'})
  })
  it('updatePickupPointData 4', () => {
    component = shallowMount(PriceStock, {
      propsData: {
        errPageTabData: {
          currentPage: 1,
          currentTab: 0
        },
        pageName: 'flow2',
        searchKeyword: '',
        initialDefaultAddress: [{pickupPointId: 'pp_101', pickupPointName: 'pickup point 1'}],
        defaultShippingConfig: {
          regular: {value: true},
          cnc: {value: true},
          fbb: {value: false}
        },
        updateFbbPickupPoint: 2,
        itemFbbPickupPointDetail: {
          content: [{
            pickupPointCode: 'PP-1234'
          }, {
            pickupPointCode: 'PP-1235'
          }, {
            pickupPointCode: 'PP-1237'
          }]
        }
      },
      mocks: {
        $router: {go: vi.fn()},
        $route: {query: {bundleProduct: 'true'}},
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      i18n
    })
    validationObj.pickupPointIds = [
      {
        'pickupPointId': '',
        'pickupPointName': 'fbb pickup',
        'fbbActivated': true
      },
      {
        'pickupPointId': 'PP-3410275',
        'pickupPointName': 'Test PP Regular123',
        'cncActivated': true,
        'newlyAdded': true,
        'fbbActivated': false
      }
    ]
    expect(component.vm.updatePickupPointData({pickupPointId: '', deleted: true})).toEqual({'cncActivated': undefined, 'cncActive': undefined, 'deleted': true, 'pickupPointId': 'pp_101', 'pickupPointName': 'pickup point 1'})
  })
  it('updatePickupPointData 5', () => {
    component = shallowMount(PriceStock, {
      propsData: {
        errPageTabData: {
          currentPage: 1,
          currentTab: 0
        },
        pageName: 'flow2',
        searchKeyword: '',
        initialDefaultAddress: [],
        defaultShippingConfig: {
          regular: {value: true},
          cnc: {value: true},
          fbb: {value: false}
        },
        updateFbbPickupPoint: 2,
        itemFbbPickupPointDetail: {
          content: [{
            pickupPointCode: 'PP-1234'
          }, {
            pickupPointCode: 'PP-1235'
          }, {
            pickupPointCode: 'PP-1237'
          }]
        }
      },
      mocks: {
        $router: {go: vi.fn()},
        $route: {query: {bundleProduct: 'true'}},
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      i18n
    })
    validationObj.pickupPointIds = [
      {
        'pickupPointId': '',
        'pickupPointName': 'fbb pickup',
        'fbbActivated': true
      },
      {
        'pickupPointId': 'PP-3410275',
        'pickupPointName': 'Test PP Regular123',
        'cncActivated': true,
        'newlyAdded': true,
        'fbbActivated': false
      }
    ]
    expect(component.vm.updatePickupPointData({pickupPointId: '', deleted: true})).toEqual({'cncActivated': undefined, 'cncActive': undefined, 'deleted': true, 'pickupPointId': ''})
  })
  it('isPresentInEditVariantMerchantList if editVariantMerchantList not present', () => {
    expect(component.vm.isPresentInEditVariantMerchantList).toBeTruthy()
  })
  it('isPresentInEditVariantMerchantList if editVariantMerchantList present but empty string', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {editVariantSwitch: true, editVariantMerchantList: ''}
    expect(component.vm.isPresentInEditVariantMerchantList).toBeTruthy()
  })
  it('isPresentInEditVariantMerchantList if editVariantMerchantList present', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.mutateBusinessPartner({
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': true,
        merchantType: 'TC'
      },
      businessPartnerCode: 'DR6-44662',
      'productSettings': {
        'regular': false,
        'fbb': false,
        'offlineToOnline': false,
        'cnc': false
      },
      multiDefaultAddressFlag: true
    })
    useCommonStores.mutateFeatureSwitchData({editVariantSwitch: true, editVariantMerchantList: '["DR6-44662"]'})
    expect(component.vm.isPresentInEditVariantMerchantList).toBe(true)
  })
  it('newlyAddedVariantsInEditForWarehouseMerchant', () => {
    expect(component.vm.newlyAddedVariantsInEditForWarehouseMerchant({warna: {'values': ['red']}})).toBeUndefined()
  })
  it('updateFamilyColorGroup', () => {
    const productDetailStores = productDetailStore()
    productDetailStores.mutateItemBasicDetailsByProductSkuItemsMap({'SKU-101': {itemSku: 'SKU-101', itemName: '', itemAttributes: [{attributeCode: 'FA-200000', value: 'Merah'}, {attributeCode: 'WA-2000001', value: 'red', attributeName: 'Warna'}]}})
    expect(component.vm.updateFamilyColorGroup()).toBeUndefined()
  })

  it('setStockToVariant', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    useCommonStores.mutateBusinessPartner({
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': false,
        'merchantType': 'CC'
      },
      'productSettings': {
        'regular': false,
        'fbb': false,
        'offlineToOnline': false,
        'cnc': false
      },
      multiDefaultAddressFlag: true
    })
    component.vm.validator = [{
      pickupPoints: [
        {
          fbbActivated: false,
          stock: {
            value: ''
          }
        }
      ]
    }]
    expect(component.vm.setStockToVariant(0, {fbbActivated: false, stock: {value: 10}}, 0)).toBeUndefined()
  })
  it('openSavePopup', () => {
    component.vm.variantListData = [{
      pickupPoints: [{
        normalPrice: {
          value: ''
        },
        sellingPrice: {
          value: ''
        },
        discount: 400
      }],
      generatedItemName: 'test'
    }, {
      pickupPoints: [{
        normalPrice: {
          value: ''
        },
        sellingPrice: {
          value: ''
        },
        discount: 400
      }],
      generatedItemName: 'test1',
      newlyAddedItem: true
    }, {
      pickupPoints: [{
        normalPrice: {
          value: ''
        },
        sellingPrice: {
          value: ''
        },
        discount: 400
      }],
      generatedItemName: 'test2',
      newlyAddedItem: true
    }]
    expect(component.vm.openSavePopup()).toBeUndefined()
  })
  it('isBfbSeller', () => {
    vi.mock('@vue3/utils/common-actions', () => {
      return {
        default: {
          cartesianProduct: vi.fn().mockReturnValue([]),
          debounce: vi.fn().mockReturnValue(vi.fn()),
          apiFailureDLSToaster: vi.fn(),
          isMppForWHEnabled: vi.fn().mockReturnValue(true),
          getDeviceType: vi.fn().mockReturnValue('Web'),
          checkBundlingEligible: vi.fn().mockReturnValue(true),
          isOnlyB2bSeller: vi.fn().mockReturnValue(true),
          isDistributionPPSelected: vi.fn().mockReturnValue(true),
          isDistributionL5: vi.fn().mockReturnValue(false),
          getEanUpcAllowedCharactersLimit: vi.fn().mockReturnValue([0, 5, 8, 12, 13, 14, 15])
        }
      }
    })
    commonActions.isOnlyB2bSeller = vi.fn().mockReturnValue(true)
    const businessPartners = {
      activated: true,
      activationDate: null,
      businessPartnerCode: 'TOQ-15120',
      businessPartnerName: 'Toko QA TD',
      businessPartnerType: '1',
      id: '56931bd2e4b04e69cd0759a7',
      markForDelete: false,
      merchantStatus: 'ACTIVE',
      company: {
        merchantDeliveryType: 'PICKUP',
        merchantType: 'CC',
        salesChannel: ['BLIBLI FOR BUSINESS', 'hello']
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    const useCommonStores = useCommonStore()
    useCommonStores.businessPartner = businessPartners
    // expect(component.vm.isOnlyB2bSeller).toBe(true)
    expect(commonActions.isOnlyB2bSeller()).toBe(true)
  })
  it('updateVariantData b2b-section isDataOverwrite false', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(true)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, enableSchedulesAtL5: true}
    productListingStore().mutateSyncStockAndProductPermission(true)
    component = shallowMount(PriceStock, {
      mocks: {
        $router: {go: vi.fn()},
        $route: {query: {bundleProduct: 'true'}},
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      propsData: {
        defaultShippingConfig: {
          regular: {value: true},
          cnc: {value: true},
          fbb: {value: false}
        },
        isNeedCorrection: false,
        itemFbbPickupPointDetail: {
          content: [{
            pickupPointCode: 'PP-1234'
          }, {
            pickupPointCode: 'PP-1235'
          }],
          metadata: {
            page: 0
          }
        }
      }
    })
    component.vm.validator = [{
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {startDate: ''},
        discoverableSchedule: {startDate: ''},
        scheduleErrors: {}
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {},
        b2bDisplay: false,
        b2bBuyable: false,
        b2bManaged: false
      }]
    }]
    expect(component.vm.updateVariantData(0, {
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        b2bPrice: {},
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        b2bDisplay: false,
        b2bBuyable: false,
        b2bManaged: false
      }]
    }, true, false, 0, 'b2b-info')).toBeUndefined()
  })
  it('updateVariantData b2b-section isDataOverwrite true', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(true)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, enableSchedulesAtL5: true}
    productListingStore().mutateSyncStockAndProductPermission(true)
    component = shallowMount(PriceStock, {
      mocks: {
        $router: {go: vi.fn()},
        $route: {query: {bundleProduct: 'true'}},
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      propsData: {
        defaultShippingConfig: {
          regular: {value: true},
          cnc: {value: true},
          fbb: {value: false}
        },
        isNeedCorrection: false,
        itemFbbPickupPointDetail: {
          content: [{
            pickupPointCode: 'PP-1234'
          }, {
            pickupPointCode: 'PP-1235'
          }],
          metadata: {
            page: 0
          }
        }
      }
    })
    component.vm.validator = [{
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {startDate: ''},
        discoverableSchedule: {startDate: ''},
        scheduleErrors: {}
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {},
        b2bDisplay: false,
        b2bBuyable: false,
        b2bManaged: false
      }]
    }]
    expect(component.vm.updateVariantData(0, {
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        b2bPrice: {},
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        b2bDisplay: false,
        b2bBuyable: false,
        b2bManaged: false
      }]
    }, true, true, 0, 'b2b-info')).toBeUndefined()
  })

  it('updateVariantData b2b-section isDataOverwrite true, isL5Disabled else case', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(false)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, enableSchedulesAtL5: true}
    productListingStore().mutateSyncStockAndProductPermission(true)
    component = shallowMount(PriceStock, {
      mocks: {
        $router: {go: vi.fn()},
        $route: {query: {bundleProduct: 'true'}},
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      propsData: {
        defaultShippingConfig: {
          regular: {value: true},
          cnc: {value: true},
          fbb: {value: false}
        },
        isNeedCorrection: false,
        itemFbbPickupPointDetail: {
          content: [{
            pickupPointCode: 'PP-1234'
          }, {
            pickupPointCode: 'PP-1235'
          }],
          metadata: {
            page: 0
          }
        }
      }
    })
    component.vm.validator = [{
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {startDate: ''},
        discoverableSchedule: {startDate: ''},
        scheduleErrors: {}
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {},
        b2bDisplay: false,
        b2bBuyable: false,
        b2bManaged: false
      }]
    }]
    expect(component.vm.updateVariantData(0, {
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        b2bPrice: {},
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        b2bDisplay: false,
        b2bBuyable: false,
        b2bManaged: false
      }]
    }, true, true, 0, 'b2b-info')).toBeUndefined()
  })
  it('updateVariantData b2b-section isDataOverwrite false and b2b price value exists in destination', () => {
    commonActions.isL5Disabled = vi.fn().mockReturnValue(true)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, enableSchedulesAtL5: true}
    productListingStore().mutateSyncStockAndProductPermission(true)
    component = shallowMount(PriceStock, {
      mocks: {
        $router: {go: vi.fn()},
        $route: {query: {bundleProduct: 'true'}},
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      propsData: {
        defaultShippingConfig: {
          regular: {value: true},
          cnc: {value: true},
          fbb: {value: false}
        },
        isNeedCorrection: false,
        itemFbbPickupPointDetail: {
          content: [{
            pickupPointCode: 'PP-1234'
          }, {
            pickupPointCode: 'PP-1235'
          }],
          metadata: {
            page: 0
          }
        }
      }
    })
    component.vm.validator = [{
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {startDate: ''},
        discoverableSchedule: {startDate: ''},
        scheduleErrors: {}
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        'b2bPrice': {
          value: '100'
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        scheduleErrors: {},
        b2bDisplay: false,
        b2bBuyable: false,
        b2bManaged: false
      }]
    }]
    expect(component.vm.updateVariantData(0, {
      pickupPoints: [{
        wholesaleObj: [{value: 20}],
        fbbActivated: true,
        stock: {
          value: 0,
          isValid: true
        },
        'b2bPrice': {
          value: ''
        },
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
      }, {
        wholesaleObj: [{value: 20}],
        fbbActivated: false,
        stock: {
          value: 999,
          isValid: true
        },
        b2bPrice: {},
        minimumStock: 0,
        display: true,
        buyable: false,
        discount: 0,
        normalPrice: {},
        sellingPrice: {},
        buyableSchedule: {},
        discoverableSchedule: {},
        b2bDisplay: false,
        b2bBuyable: false,
        b2bManaged: false
      }]
    }, true, false, 0, 'b2b-info')).toBeUndefined()
  })
  it('isBfbSeller for non fbb', () => {
    vi.mock('@vue3/utils/common-actions', () => {
      return {
        default: {
          cartesianProduct: vi.fn().mockReturnValue([]),
          debounce: vi.fn().mockReturnValue(vi.fn()),
          apiFailureDLSToaster: vi.fn(),
          isMppForWHEnabled: vi.fn().mockReturnValue(true),
          getDeviceType: vi.fn().mockReturnValue('Web'),
          checkBundlingEligible: vi.fn().mockReturnValue(true),
          isOnlyB2bSeller: vi.fn().mockReturnValue(false),
          isDistributionPPSelected: vi.fn().mockReturnValue(true),
          isDistributionL5: vi.fn().mockReturnValue(false),
          getEanUpcAllowedCharactersLimit: vi.fn().mockReturnValue([0, 5, 8, 12, 13, 14, 15])
        }
      }
    })
    commonActions.isOnlyB2bSeller = vi.fn().mockReturnValue(true)
    const businessPartners = {
      activated: true,
      activationDate: null,
      businessPartnerCode: 'TOQ-15120',
      businessPartnerName: 'Toko QA TD',
      businessPartnerType: '1',
      id: '56931bd2e4b04e69cd0759a7',
      markForDelete: false,
      merchantStatus: 'ACTIVE',
      company: {
        merchantDeliveryType: 'PICKUP',
        merchantType: 'CC',
        salesChannel: ['hello']
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    const useCommonStores = useCommonStore()
    useCommonStores.businessPartner = businessPartners
    // expect(component.vm.isOnlyB2bSeller).toBe(true)
    expect(commonActions.isOnlyB2bSeller()).toBe(true)
  })
  it('b2bPrice error all steps validation', () => {
    component.vm.currentPage = 1
    component.vm._props.pageName = 'edit'
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        campaignMaxPrice: 123,
        itemCampaignMapped: true,
        priceUpdateCriteria: ['ALLOWED'],
        normalPrice: {
          error: '',
          value: '12'
        },
        sellingPrice: {
          error: '',
          value: 12
        },
        b2bPrice: {
          value: 0,
          error: ''
        },
        stock: {
          value: 999,
          isValid: true
        }
      }],
      upcCode: {
        value: '12345',
        isValid: true,
        isReused: false
      }
    }]
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    component.vm.variantList = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        normalPrice: {
          value: '',
          error: ''
        },
        sellingPrice: {
          value: '',
          error: ''
        },
        b2bPrice: {
          value: '',
          error: ''
        },
        discount: 400
      }],
      upcCode: {
        value: '12345',
        isValid: true,
        isReused: false
      },
      generatedItemName: 'test'
    }]
    const productDetailStores = productDetailStore()
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: false}]}
    component.vm.gotoPage(2)
    expect(component.vm.currentPage).toBe(1)
  })
  it('sellingPrice error all steps validation', () => {
    component.vm.currentPage = 1
    component.vm._props.pageName = 'edit'
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        campaignMaxPrice: 123,
        itemCampaignMapped: true,
        priceUpdateCriteria: ['ALLOWED'],
        normalPrice: {
          error: '',
          value: '12'
        },
        sellingPrice: {
          error: '',
          value: 0
        },
        b2bPrice: {
          value: 12,
          error: ''
        },
        stock: {
          value: 999,
          isValid: true
        }
      }],
      upcCode: {
        value: '12345',
        isValid: true,
        isReused: false
      }
    }]
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    component.vm.variantList = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        normalPrice: {
          value: '',
          error: ''
        },
        sellingPrice: {
          value: '',
          error: ''
        },
        b2bPrice: {
          value: '',
          error: ''
        },
        discount: 400
      }],
      upcCode: {
        value: '12345',
        isValid: true,
        isReused: false
      },
      generatedItemName: 'test'
    }]
    const productDetailStores = productDetailStore()
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: false}]}
    component.vm.gotoPage(2)
    expect(component.vm.currentPage).toBe(1)
  })
  it('upccode error all steps validation', () => {
    component.vm.currentPage = 1
    component.vm._props.pageName = 'edit'
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        campaignMaxPrice: 123,
        itemCampaignMapped: true,
        priceUpdateCriteria: ['ALLOWED'],
        normalPrice: {
          error: '',
          value: '12'
        },
        sellingPrice: {
          error: '',
          value: 12
        },
        b2bPrice: {
          value: 12,
          error: ''
        },
        stock: {
          value: 999,
          isValid: true
        }
      }],
      upcCode: {
        value: '123456',
        isValid: false,
        isReused: true
      }
    }, {
      generatedItemName: 'test 1',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        campaignMaxPrice: 123,
        itemCampaignMapped: true,
        priceUpdateCriteria: ['ALLOWED'],
        normalPrice: {
          error: '',
          value: '12'
        },
        sellingPrice: {
          error: '',
          value: 12
        },
        b2bPrice: {
          value: 12,
          error: ''
        },
        stock: {
          value: 999,
          isValid: true
        }
      }],
      upcCode: {
        value: '123456',
        isValid: false,
        isReused: true
      }
    }]
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    component.vm.variantList = [{
      pickupPoints: [{
        sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
        normalPrice: {
          value: 12,
          error: ''
        },
        sellingPrice: {
          value: 12,
          error: ''
        },
        b2bPrice: {
          value: 12,
          error: ''
        },
        discount: 400
      }],
      upcCode: {
        value: '123456',
        isValid: false,
        isReused: true
      },
      generatedItemName: 'test'
    }]
    const productDetailStores = productDetailStore()
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: false}]}
    allStepsValidation.priceStockSectionValidations(0, 1, 'section', undefined, undefined, undefined, component.vm)
    expect(component.vm.currentPage).toBe(1)
  })
  it('upccode error all steps validation for non bfb', () => {
    component.vm.currentPage = 1
    component.vm._props.pageName = 'edit'
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        campaignMaxPrice: 123,
        itemCampaignMapped: true,
        priceUpdateCriteria: ['ALLOWED'],
        normalPrice: {
          error: '',
          value: '12'
        },
        sellingPrice: {
          error: '',
          value: 12
        },
        b2bPrice: {
          value: 12,
          error: ''
        },
        stock: {
          value: 999,
          isValid: true
        }
      }],
      upcCode: {
        value: '123456',
        isValid: false,
        isReused: true
      }
    }, {
      generatedItemName: 'test 1',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        campaignMaxPrice: 123,
        itemCampaignMapped: true,
        priceUpdateCriteria: ['ALLOWED'],
        normalPrice: {
          error: '',
          value: '12'
        },
        sellingPrice: {
          error: '',
          value: 12
        },
        b2bPrice: {
          value: 12,
          error: ''
        },
        stock: {
          value: 999,
          isValid: true
        }
      }],
      upcCode: {
        value: '123456',
        isValid: false,
        isReused: true
      }
    }]
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    component.vm.variantList = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        normalPrice: {
          value: 12,
          error: ''
        },
        sellingPrice: {
          value: 12,
          error: ''
        },
        b2bPrice: {
          value: 12,
          error: ''
        },
        discount: 400
      }],
      upcCode: {
        value: '123456',
        isValid: false,
        isReused: true
      },
      generatedItemName: 'test'
    }]
    vi.mock('@vue3/utils/common-actions', () => {
      return {
        default: {
          cartesianProduct: vi.fn().mockReturnValue([]),
          debounce: vi.fn().mockReturnValue(vi.fn()),
          apiFailureDLSToaster: vi.fn(),
          isMppForWHEnabled: vi.fn().mockReturnValue(true),
          getDeviceType: vi.fn().mockReturnValue('Web'),
          checkBundlingEligible: vi.fn().mockReturnValue(true),
          // isOnlyB2bSeller: vi.fn().mockReturnValue(false)
          isDistributionPPSelected: vi.fn().mockReturnValue(true),
          isDistributionL5: vi.fn().mockReturnValue(false),
          getEanUpcAllowedCharactersLimit: vi.fn().mockReturnValue([0, 5, 8, 12, 13, 14, 15])
        }
      }
    })
    const productDetailStores = productDetailStore()
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: false}]}
    allStepsValidation.priceStockSectionValidations(0, 1, 'section', undefined, undefined, undefined, component.vm)
    expect(component.vm.currentPage).toBe(1)
  })
  it('upccode error all steps validation if else case for bfb', () => {
    component.vm.currentPage = 1
    component.vm._props.pageName = 'edit'
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        campaignMaxPrice: 123,
        itemCampaignMapped: true,
        priceUpdateCriteria: ['ALLOWED'],
        normalPrice: {
          error: '',
          value: '12'
        },
        sellingPrice: {
          error: '',
          value: 12
        },
        b2bPrice: {
          value: 12,
          error: ''
        },
        stock: {
          value: 999,
          isValid: true
        }
      }],
      upcCode: {
        value: '123456',
        isValid: false,
        isReused: true
      }
    }, {
      generatedItemName: 'test 1',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        campaignMaxPrice: 123,
        itemCampaignMapped: true,
        priceUpdateCriteria: ['ALLOWED'],
        normalPrice: {
          error: '',
          value: '12'
        },
        sellingPrice: {
          error: '',
          value: 12
        },
        b2bPrice: {
          value: 12,
          error: ''
        },
        stock: {
          value: 999,
          isValid: true
        }
      }],
      upcCode: {
        value: '123456',
        isValid: false,
        isReused: true
      }
    }]
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    component.vm.variantList = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        normalPrice: {
          value: 12,
          error: ''
        },
        sellingPrice: {
          value: 12,
          error: ''
        },
        b2bPrice: {
          value: 12,
          error: ''
        },
        discount: 400
      }],
      upcCode: {
        value: '123456',
        isValid: false,
        isReused: true
      },
      generatedItemName: 'test'
    }]
    const productDetailStores = productDetailStore()
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: false}]}
    vi.mock('@vue3/utils/common-actions', () => {
      return {
        default: {
          cartesianProduct: vi.fn().mockReturnValue([]),
          debounce: vi.fn().mockReturnValue(vi.fn()),
          apiFailureDLSToaster: vi.fn(),
          isMppForWHEnabled: vi.fn().mockReturnValue(true),
          getDeviceType: vi.fn().mockReturnValue('Web'),
          checkBundlingEligible: vi.fn().mockReturnValue(true),
          isOnlyB2bSeller: vi.fn().mockReturnValue(true),
          isDistributionPPSelected: vi.fn().mockReturnValue(true),
          isDistributionL5: vi.fn().mockReturnValue(false),
          getEanUpcAllowedCharactersLimit: vi.fn().mockReturnValue([0, 5, 8, 12, 13, 14, 15])
        }
      }
    })
    commonActions.isOnlyB2bSeller = vi.fn().mockReturnValue(true)
    allStepsValidation.priceStockSectionValidations(0, 1, 'section', undefined, undefined, undefined, component.vm)
    expect(component.vm.currentPage).toBe(1)
  })
  it('upccode error all steps validation if else case', () => {
    component.vm.currentPage = 1
    component.vm._props.pageName = 'edit'
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        campaignMaxPrice: 123,
        itemCampaignMapped: true,
        priceUpdateCriteria: ['ALLOWED'],
        normalPrice: {
          error: '',
          value: '12'
        },
        sellingPrice: {
          error: '',
          value: 12
        },
        b2bPrice: {
          value: 12,
          error: ''
        },
        stock: {
          value: 999,
          isValid: true
        }
      }],
      upcCode: {
        value: '123456',
        isValid: false,
        isReused: true
      }
    }, {
      generatedItemName: 'test 1',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        campaignMaxPrice: 123,
        itemCampaignMapped: true,
        priceUpdateCriteria: ['ALLOWED'],
        normalPrice: {
          error: '',
          value: '12'
        },
        sellingPrice: {
          error: '',
          value: 12
        },
        b2bPrice: {
          value: 12,
          error: ''
        },
        stock: {
          value: 999,
          isValid: true
        }
      }],
      upcCode: {
        value: '123456',
        isValid: false,
        isReused: true
      }
    }]
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    component.vm.variantList = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        normalPrice: {
          value: 12,
          error: ''
        },
        sellingPrice: {
          value: 12,
          error: ''
        },
        b2bPrice: {
          value: 12,
          error: ''
        },
        discount: 400
      }],
      upcCode: {
        value: '123456',
        isValid: false,
        isReused: true
      },
      generatedItemName: 'test'
    }]
    const productDetailStores = productDetailStore()
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: false}]}
    vi.mock('@vue3/utils/common-actions', () => {
      return {
        default: {
          cartesianProduct: vi.fn().mockReturnValue([]),
          debounce: vi.fn().mockReturnValue(vi.fn()),
          apiFailureDLSToaster: vi.fn(),
          isMppForWHEnabled: vi.fn().mockReturnValue(true),
          getDeviceType: vi.fn().mockReturnValue('Web'),
          checkBundlingEligible: vi.fn().mockReturnValue(true),
          isOnlyB2bSeller: vi.fn().mockReturnValue(false),
          isDistributionPPSelected: vi.fn().mockReturnValue(true),
          isDistributionL5: vi.fn().mockReturnValue(false),
          getEanUpcAllowedCharactersLimit: vi.fn().mockReturnValue([0, 5, 8, 12, 13, 14, 15])
        }
      }
    })
    commonActions.isOnlyB2bSeller = vi.fn().mockReturnValue(false)
    allStepsValidation.priceStockSectionValidations(0, 1, 'section', undefined, undefined, undefined, component.vm)
    expect(component.vm.currentPage).toBe(1)
  })
  it('upccode error all steps validation if else case enableSchedulesAtL5: true and flow1', () => {
    component.vm.currentPage = 1
    component.vm._props.pageName = 'edit'
    validationObj['productItems'] = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      generatedItemName: 'test',
      pickupPoints: [{
        campaignMaxPrice: 123,
        itemCampaignMapped: true,
        priceUpdateCriteria: ['ALLOWED'],
        normalPrice: {
          error: '',
          value: '12'
        },
        sellingPrice: {
          error: '',
          value: 12
        },
        b2bPrice: {
          value: 12,
          error: ''
        },
        stock: {
          value: 999,
          isValid: true
        }
      }],
      upcCode: {
        value: '123456',
        isValid: false,
        isReused: true
      }
    }, {
      generatedItemName: 'test 1',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        campaignMaxPrice: 123,
        itemCampaignMapped: true,
        priceUpdateCriteria: ['ALLOWED'],
        normalPrice: {
          error: '',
          value: '12'
        },
        sellingPrice: {
          error: '',
          value: 12
        },
        b2bPrice: {
          value: 12,
          error: ''
        },
        stock: {
          value: 999,
          isValid: true
        }
      }],
      upcCode: {
        value: '123456',
        isValid: false,
        isReused: true
      }
    }]
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    component.vm.variantList = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        normalPrice: {
          value: 12,
          error: ''
        },
        sellingPrice: {
          value: 12,
          error: ''
        },
        b2bPrice: {
          value: 12,
          error: ''
        },
        discount: 400
      }],
      upcCode: {
        value: '123456',
        isValid: false,
        isReused: true
      },
      generatedItemName: 'test'
    }]
    const productDetailStores = productDetailStore()
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: false}]}
    vi.mock('@vue3/utils/common-actions', () => {
      return {
        default: {
          cartesianProduct: vi.fn().mockReturnValue([]),
          debounce: vi.fn().mockReturnValue(vi.fn()),
          apiFailureDLSToaster: vi.fn(),
          isMppForWHEnabled: vi.fn().mockReturnValue(true),
          getDeviceType: vi.fn().mockReturnValue('Web'),
          checkBundlingEligible: vi.fn().mockReturnValue(true),
          isOnlyB2bSeller: vi.fn().mockReturnValue(false),
          isDistributionPPSelected: vi.fn().mockReturnValue(true),
          isDistributionL5: vi.fn().mockReturnValue(false),
          getEanUpcAllowedCharactersLimit: vi.fn().mockReturnValue([0, 5, 8, 12, 13, 14, 15])
        }
      }
    })
    commonActions.isOnlyB2bSeller = vi.fn().mockReturnValue(false)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, productBundlingEnabled: false, enableSchedulesAtL5: true}
    allStepsValidation.priceStockSectionValidations(0, 1, 'section', '', 'flow1', undefined, component.vm)
    expect(component.vm.currentPage).toBe(1)
  })
  it('upccode error all steps validation if else case enableSchedulesAtL5: true and edit', () => {
    component.vm.currentPage = 1
    component.vm._props.pageName = 'edit'
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        campaignMaxPrice: 123,
        itemCampaignMapped: true,
        priceUpdateCriteria: ['ALLOWED'],
        normalPrice: {
          error: '',
          value: '12'
        },
        sellingPrice: {
          error: '',
          value: 12
        },
        b2bPrice: {
          value: 12,
          error: ''
        },
        stock: {
          value: 999,
          isValid: true
        },
        buyableSchedule: {
          startDate: '',
          endDate: '',
          startTime: '',
          endTime: ''
        },
        discoverableSchedule: {
          startDate: '',
          endDate: '',
          startTime: '',
          endTime: ''
        }
      }],
      upcCode: {
        value: '123456',
        isValid: false,
        isReused: true
      }
    }, {
      generatedItemName: 'test 1',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        campaignMaxPrice: 123,
        itemCampaignMapped: true,
        priceUpdateCriteria: ['ALLOWED'],
        normalPrice: {
          error: '',
          value: '12'
        },
        sellingPrice: {
          error: '',
          value: 12
        },
        b2bPrice: {
          value: 12,
          error: ''
        },
        stock: {
          value: 999,
          isValid: true
        }
      }],
      upcCode: {
        value: '123456',
        isValid: false,
        isReused: true
      }
    }]
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    component.vm.variantList = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        normalPrice: {
          value: 12,
          error: ''
        },
        sellingPrice: {
          value: 12,
          error: ''
        },
        b2bPrice: {
          value: 12,
          error: ''
        },
        discount: 400
      }],
      upcCode: {
        value: '123456',
        isValid: false,
        isReused: true
      },
      generatedItemName: 'test'
    }]
    const productDetailStores = productDetailStore()
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: false}]}
    vi.mock('@vue3/utils/common-actions', () => {
      return {
        default: {
          cartesianProduct: vi.fn().mockReturnValue([]),
          debounce: vi.fn().mockReturnValue(vi.fn()),
          apiFailureDLSToaster: vi.fn(),
          isMppForWHEnabled: vi.fn().mockReturnValue(true),
          getDeviceType: vi.fn().mockReturnValue('Web'),
          checkBundlingEligible: vi.fn().mockReturnValue(true),
          isOnlyB2bSeller: vi.fn().mockReturnValue(false),
          isDistributionPPSelected: vi.fn().mockReturnValue(true),
          isDistributionL5: vi.fn().mockReturnValue(false),
          getEanUpcAllowedCharactersLimit: vi.fn().mockReturnValue([0, 5, 8, 12, 13, 14, 15])
        }
      }
    })
    commonActions.isOnlyB2bSeller = vi.fn().mockReturnValue(false)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, productBundlingEnabled: false, enableSchedulesAtL5: true}
    allStepsValidation.priceStockSectionValidations(0, 1, 'section', '', 'edit', undefined, component.vm)
    expect(component.vm.currentPage).toBe(1)
  })
  it('upccode error all steps validation if else case enableSchedulesAtL5: true and edit and isOnlyB2bSeller true', () => {
    component.vm.currentPage = 1
    component.vm._props.pageName = 'edit'
    validationObj['productItems'] = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      generatedItemName: 'test',
      pickupPoints: [{
        campaignMaxPrice: 123,
        itemCampaignMapped: true,
        priceUpdateCriteria: ['ALLOWED'],
        normalPrice: {
          error: '',
          value: '12'
        },
        sellingPrice: {
          error: '',
          value: 12
        },
        b2bPrice: {
          value: 12,
          error: ''
        },
        stock: {
          value: 999,
          isValid: true
        },
        buyableSchedule: {
          startDate: '',
          endDate: '',
          startTime: '',
          endTime: ''
        },
        discoverableSchedule: {
          startDate: '',
          endDate: '',
          startTime: '',
          endTime: ''
        }
      }],
      upcCode: {
        value: '123456',
        isValid: false,
        isReused: true
      }
    }, {
      generatedItemName: 'test 1',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        campaignMaxPrice: 123,
        itemCampaignMapped: true,
        priceUpdateCriteria: ['ALLOWED'],
        normalPrice: {
          error: '',
          value: '12'
        },
        sellingPrice: {
          error: '',
          value: 12
        },
        b2bPrice: {
          value: 12,
          error: ''
        },
        stock: {
          value: 999,
          isValid: true
        }
      }],
      upcCode: {
        value: '123456',
        isValid: false,
        isReused: true
      }
    }]
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    component.vm.variantList = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        normalPrice: {
          value: 12,
          error: ''
        },
        sellingPrice: {
          value: 12,
          error: ''
        },
        b2bPrice: {
          value: 12,
          error: ''
        },
        discount: 400
      }],
      upcCode: {
        value: '123456',
        isValid: false,
        isReused: true
      },
      generatedItemName: 'test'
    }]
    const productDetailStores = productDetailStore()
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: false}]}
    vi.mock('@vue3/utils/common-actions', () => {
      return {
        default: {
          cartesianProduct: vi.fn().mockReturnValue([]),
          debounce: vi.fn().mockReturnValue(vi.fn()),
          apiFailureDLSToaster: vi.fn(),
          isMppForWHEnabled: vi.fn().mockReturnValue(true),
          getDeviceType: vi.fn().mockReturnValue('Web'),
          checkBundlingEligible: vi.fn().mockReturnValue(true),
          isOnlyB2bSeller: vi.fn().mockReturnValue(false),
          isDistributionPPSelected: vi.fn().mockReturnValue(true),
          isDistributionL5: vi.fn().mockReturnValue(false),
          getEanUpcAllowedCharactersLimit: vi.fn().mockReturnValue([0, 5, 8, 12, 13, 14, 15])
        }
      }
    })
    commonActions.isOnlyB2bSeller = vi.fn().mockReturnValue(true)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, productBundlingEnabled: false, enableSchedulesAtL5: true}
    allStepsValidation.priceStockSectionValidations(0, 1, 'section', '', 'edit', undefined, component.vm)
    expect(component.vm.currentPage).toBe(1)
  })
  it('setB2bConfigToPickupPoints', () => {
    component.vm.validator = [
      {
        sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
        pickupPoints: [{
          stock: {
            value: 999,
            isValid: true
          },
          display: true,
          b2bBuyable: false,
          b2bDisplay: true,
          buyable: true
        }]
      }, {
        sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
        pickupPoints: [{
          stock: {
            value: 999,
            isValid: true
          },
          b2bBuyable: false,
          b2bDisplay: true,
          display: true,
          buyable: true
        }]
      }
    ]
    expect(component.vm.setB2bConfigToPickupPoints(false)).toBeUndefined()
  })
  it('setB2bConfigToPickupPoints', () => {
    component.vm.validator = [
      {
        pickupPoints: [{
          stock: {
            value: 999,
            isValid: true
          },
          display: true,
          b2bBuyable: false,
          b2bDisplay: true,
          buyable: true
        }]
      }, {
        pickupPoints: [{
          stock: {
            value: 999,
            isValid: true
          },
          b2bBuyable: false,
          b2bDisplay: true,
          display: true,
          buyable: true
        }]
      }
    ]
    commonActions.isL5Accessible = vi.fn().mockReturnValue(true)
    expect(component.vm.setB2bConfigToPickupPoints(false)).toBeUndefined()
  })
  it('setB2bConfigToPickupPoints else', () => {
    component.vm.validator = []
    expect(component.vm.setB2bConfigToPickupPoints(false)).toBeUndefined()
  })
  it('updateBundleDetailsSectionCount', () => {
    commonActions.checkMultiPickupEnabled = vi.fn().mockReturnValue(true)
    component.vm.$options.watch.isB2cActivated.call(component.vm, true)
    commonActions.checkMultiPickupEnabled = vi.fn().mockReturnValue(false)
    component.vm.$options.watch.isB2cActivated.call(component.vm, false)
    component.vm.$options.watch.isB2bActivated.call(component.vm, true)
    component.vm.$options.watch.isB2bActivated.call(component.vm, false)
    component.vm.$options.watch.viewDetailTabChangeForPoKey.call(component.vm, 1)
    component.vm.$options.watch.getProductItemAttributes.call(component.vm, false)
    commonActions.getDeviceType = vi.fn().mockReturnValue('MTA Android')
    component.vm.$options.watch.getProductName.call(component.vm, false)
    commonActions.getDeviceType = vi.fn().mockReturnValue('Web')
    component.vm.$options.watch.getProductName.call(component.vm, false)
    validationObj.mobileProductItems = [
      {pickupPoints: [{fbbActivated: false, newlyAdded: true, deleted: false}]},
      {pickupPoints: [{fbbActivated: false, newlyAdded: true, deleted: false}], newlyAddedItem: true}
    ]
    component.vm.$options.watch.updateBundleDetailsSectionCount.call(component.vm, false)
    expect(component.vm.bundleDetailsSectionCountKey).toEqual(1)
  })
  it('getSelectedPickupPoints', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.mutateFbbPickupPointsList({
      content: [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096899',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': '',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': true,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096896',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }],
      metadata: {
        'size': 20,
        'page': 1,
        'totalItems': 25
      }
    })
    // validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    validationObj.fbbPickupPointIds = {isDifferentLocations: true}
    component.vm._props.itemFbbPickupPointDetail = {
      content: [{
        pickupPointCode: 'PP-1234'
      }]
    }
    component.vm._props.pageName = 'flow1'
    validationObj.productItems = [
      {pickupPoints: [{fbbActivated: false, newlyAdded: true, deleted: false}]},
      {pickupPoints: [{fbbActivated: false, newlyAdded: true, deleted: false}], newlyAddedItem: true}
    ]
    component.vm.getSelectedPickupPoints(1)
  })
  it('getSelectedPickupPoints', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.mutateFbbPickupPointsList({
      content: [{
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096899',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': '',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': true,
        'archived': false
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096896',
        'name': '345345345',
        'businessPartnerCode': 'TOQ-15126',
        'businessPartnerName': null,
        'activated': true,
        'additionalInfo': null,
        'address1': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunter Jaya, Tj',
        'address2': null,
        'cityCode': 'ID-6-10',
        'cityName': 'Kota Jakarta Utara',
        'cncActivated': false,
        'externalPickupPointCode': '',
        'fax': null,
        'geolocation': {
          'placeId': 'ChIJSRusbxT1aS4RuEtvt6Ytc8k',
          'latitude': -6.1574258,
          'longitude': 106.8836387,
          'streetAddress': 'Jl. Yos Sudarso No.30a, RT.3/RW.11, Sunte, Indonesia'
        },
        'locationId': '10051',
        'originId': 'Origin-Jakarta',
        'provinceCode': 'ID-6',
        'zipCode': '14360',
        'defaultAddress': false,
        'archived': false
      }],
      metadata: {
        'size': 20,
        'page': 1,
        'totalItems': 25
      }
    })
    // validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    validationObj.fbbPickupPointIds = {isDifferentLocations: true}
    component.vm._props.itemFbbPickupPointDetail = {
      content: [{
        pickupPointCode: 'PP-1234'
      }, {
        pickupPointCode: 'No FBB'
      }, {
        pickupPointCode: 'PP-1237'
      }]
    }
    component.vm._props.pageName = 'edit'
    validationObj.productItems = [
      {pickupPoints: [{fbbActivated: false, newlyAdded: true, deleted: false}]},
      {pickupPoints: [{fbbActivated: false, newlyAdded: true, deleted: false}], newlyAddedItem: true}
    ]
    useCommonStores.featureSwitchData = {productBundlingEnabled: false, productBundlingEligibleMerchants: 'TC', enableSchedulesAtL5: false}
    useCommonStores.mutateBusinessPartner({company: {'merchantType': 'TC'}})
    component.vm.getSelectedPickupPoints(1)
  })
  it('gotoPage', () => {
    component.vm.currentPage = 1
    component.vm._props.pageName = 'flow1'
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        normalPrice: {
          error: '',
          value: '123,12'
        },
        sellingPrice: {
          error: '',
          value: '123,12'
        },
        b2bPrice: {
          value: '123,12',
          error: ''
        },
        stock: {
          value: 999,
          isValid: true
        },
        newlyAdded: true,
        deleted: false
      }],
      upcCode: {
        value: '12345',
        isValid: true,
        isReused: false
      }
    }]
    component.vm._props.updateFbbPickupPoint = 3
    validationObj.fbbPickupPointIds = {pickupPointCode: '1234', pickUpPointName: 'fbb'}
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    component.vm.variantList = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        normalPrice: {
          value: '',
          error: ''
        },
        sellingPrice: {
          value: '',
          error: ''
        },
        b2bPrice: {
          value: '',
          error: ''
        },
        discount: 400
      }],
      upcCode: {
        value: '12345',
        isValid: true,
        isReused: false
      },
      generatedItemName: 'test'
    }]
    component.vm._props.defaultShippingConfig = {cnc: {value: false}, fbb: {value: true}}
    component.vm.gotoPage(2)
    expect(component.vm.currentPage).toBe(2)
  })
  it('clearSearchText', () => {
    component.vm.clearSearchText()
  })
  it('getProfitCalculatorMargin', () => {
    const response = {
      basicProductPrice: 23456,
      sellingPrice: 6789
    }
    component.vm.showCalculator()
    expect(component.vm.getProfitCalculatorMargin(response)).toBeUndefined()
  })
  it('stock error all steps validation if else case', () => {
    useCommonStore().mutateMinPrice(10)
    component.vm.currentPage = 1
    component.vm._props.pageName = 'edit'
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        campaignMaxPrice: 123,
        itemCampaignMapped: true,
        priceUpdateCriteria: ['ALLOWED'],
        normalPrice: {
          error: '',
          value: '12'
        },
        sellingPrice: {
          error: '',
          value: 12
        },
        b2bPrice: {
          value: '123',
          error: ''
        },
        stock: {
          value: '',
          isValid: false
        }
      }],
      upcCode: {
        value: '123456',
        isValid: false,
        isReused: true
      }
    }, {
      generatedItemName: 'test 1',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        campaignMaxPrice: 123,
        itemCampaignMapped: true,
        priceUpdateCriteria: ['ALLOWED'],
        normalPrice: {
          error: '',
          value: '12'
        },
        sellingPrice: {
          error: '',
          value: 12
        },
        b2bPrice: {
          value: 12,
          error: ''
        },
        stock: {
          value: 999,
          isValid: true
        }
      }],
      upcCode: {
        value: '123456',
        isValid: false,
        isReused: true
      }
    }]
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    const productDetailStores = productDetailStore()
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: false}]}
    commonActions.isOnlyB2bSeller = vi.fn().mockReturnValue(true)
    allStepsValidation.priceStockSectionValidations(0, 1, 'section', undefined, 'edit', undefined, component.vm)
    expect(component.vm.currentPage).toBe(1)
  })
  it('stock error all steps validation if else case', () => {
    useCommonStore().mutateMinPrice(10)
    component.vm.currentPage = 1
    component.vm._props.pageName = 'edit'
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        campaignMaxPrice: 123,
        itemCampaignMapped: false,
        priceUpdateCriteria: ['ALLOWED'],
        normalPrice: {
          error: '',
          value: '123'
        },
        sellingPrice: {
          error: '',
          value: '123'
        },
        b2bPrice: {
          value: '234',
          error: ''
        },
        stock: {
          value: '1234',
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
      upcCode: {
        value: '12345',
        isValid: true,
        isReused: false
      }
    }]
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {enableSchedulesAtL5: true}
    commonActions.isOnlyB2bSeller = vi.fn().mockReturnValue(true)
    allStepsValidation.priceStockSectionValidations(0, 0, 'section', undefined, 'edit', undefined, component.vm)
    expect(component.vm.currentPage).toBe(1)
  })
  it('b2b stock error all steps validation if else case', () => {
    useCommonStore().mutateMinPrice(10)
    component.vm.currentPage = 1
    component.vm._props.pageName = 'edit'
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        campaignMaxPrice: 123,
        itemCampaignMapped: false,
        priceUpdateCriteria: ['ALLOWED'],
        normalPrice: {
          error: '',
          value: '123'
        },
        sellingPrice: {
          error: '',
          value: '123'
        },
        b2bPrice: {
          value: '',
          error: 'true'
        },
        stock: {
          value: '1234',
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
      upcCode: {
        value: '123456',
        isValid: false,
        isReused: false
      }
    }]
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {enableSchedulesAtL5: true}
    commonActions.isOnlyB2bSeller = vi.fn().mockReturnValue(true)
    allStepsValidation.priceStockSectionValidations(0, 0, 'section', undefined, 'edit', undefined, component.vm)
    expect(component.vm.currentPage).toBe(1)
  })
  it('b2b stock error all steps validation if else case', () => {
    useCommonStore().mutateMinPrice(10)
    component.vm.currentPage = 1
    component.vm._props.pageName = 'edit'
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        campaignMaxPrice: 123,
        itemCampaignMapped: true,
        priceUpdateCriteria: ['ALLOWED'],
        normalPrice: {
          error: '',
          value: '12'
        },
        sellingPrice: {
          error: '',
          value: 12
        },
        b2bPrice: {
          value: '',
          error: 'error'
        },
        stock: {
          value: '233',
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
      upcCode: {
        value: '123456',
        isValid: false,
        isReused: true
      }
    }, {
      generatedItemName: 'test 1',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        campaignMaxPrice: 123,
        itemCampaignMapped: true,
        priceUpdateCriteria: ['ALLOWED'],
        normalPrice: {
          error: '',
          value: '12'
        },
        sellingPrice: {
          error: '',
          value: '12'
        },
        b2bPrice: {
          value: '12',
          error: ''
        },
        stock: {
          value: '999',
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
      upcCode: {
        value: '123456',
        isValid: false,
        isReused: true
      }
    }]
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    const productDetailStores = productDetailStore()
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: false}]}
    commonActions.isOnlyB2bSeller = vi.fn().mockReturnValue(true)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {enableSchedulesAtL5: true}
    allStepsValidation.priceStockSectionValidations(0, 1, 'section', undefined, 'edit', undefined, component.vm)
    expect(component.vm.currentPage).toBe(1)
  })
  it('schedule error all steps validation if else case', () => {
    useCommonStore().mutateMinPrice(10)
    component.vm.currentPage = 1
    component.vm._props.pageName = 'edit'
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        campaignMaxPrice: 123,
        itemCampaignMapped: true,
        priceUpdateCriteria: ['ALLOWED'],
        normalPrice: {
          error: '',
          value: '12'
        },
        sellingPrice: {
          error: '',
          value: 12
        },
        b2bPrice: {
          value: '123',
          error: ''
        },
        stock: {
          value: '233',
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
      }],
      upcCode: {
        value: '123456',
        isValid: false,
        isReused: true
      }
    }, {
      generatedItemName: 'test 1',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        campaignMaxPrice: 123,
        itemCampaignMapped: true,
        priceUpdateCriteria: ['ALLOWED'],
        normalPrice: {
          error: '',
          value: '12'
        },
        sellingPrice: {
          error: '',
          value: '12'
        },
        b2bPrice: {
          value: '12',
          error: ''
        },
        stock: {
          value: '999',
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
      upcCode: {
        value: '123456',
        isValid: false,
        isReused: true
      }
    }]
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    const productDetailStores = productDetailStore()
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: false}]}
    commonActions.isOnlyB2bSeller = vi.fn().mockReturnValue(true)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {enableSchedulesAtL5: true}
    allStepsValidation.priceStockSectionValidations(0, 1, 'section', undefined, 'edit', undefined, component.vm)
    expect(component.vm.currentPage).toBe(1)
  })
  it('gotoPage', () => {
    component.vm.currentPage = 1
    component.vm._props.pageName = 'flow1'
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        normalPrice: {
          error: '',
          value: '123,12'
        },
        sellingPrice: {
          error: '',
          value: '123,12'
        },
        b2bPrice: {
          value: '123,12',
          error: ''
        },
        stock: {
          value: 999,
          isValid: true
        },
        newlyAdded: true,
        deleted: false
      }],
      upcCode: {
        value: '12345',
        isValid: false,
        isReused: false
      }
    }]
    component.vm._props.updateFbbPickupPoint = 1
    validationObj.fbbPickupPointIds = {pickupPointCode: '1234', pickUpPointName: 'fbb'}
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    component.vm.variantList = [{
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        normalPrice: {
          value: '',
          error: ''
        },
        sellingPrice: {
          value: '',
          error: ''
        },
        b2bPrice: {
          value: '',
          error: ''
        },
        discount: 400
      }],
      upcCode: {
        value: '12345',
        isValid: false,
        isReused: false
      },
      generatedItemName: 'test'
    }]
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {enableSchedulesAtL5: true}
    component.vm.gotoPage(2)
    expect(component.vm.currentPage).toBe(2)
  })

  it('updateMultiPickupAtVariantSection', () => {
    component.vm._props.pageName = 'flow1'
    component.vm._props.updateMultiPickupPointsAtVariantSection = 1
    expect(component.vm.isDLSDialogBoxOpen).toBeFalsy()
  })

  it('updateMultiPickupAtVariantSection page name edit else case', () => {
    component.vm._props.updateMultiPickupPointsAtVariantSection = 1
    component.vm._props.pageName = 'edit'
    expect(component.vm.isDLSDialogBoxOpen).toBeFalsy()
  })

  it('updateMultiPickupAtVariantSection page name edit', () => {
    component.vm._props.updateMultiPickupPointsAtVariantSection = 1
    component.vm._props.pageName = 'edit'
    component.vm.validator[0]['pickupPoints'][0].pickupPointId = 'P_102'
    expect(component.vm.isDLSDialogBoxOpen).toBeFalsy()
  })

  it('updateMultiPickupAtVariantSection page name edit - isNextPageItem', () => {
    component.vm._props.updateMultiPickupPointsAtVariantSection = 1
    component.vm._props.pageName = 'edit'
    component.vm.validator[0]['isNextPageItem'] = true
    component.vm.validator[0]['pickupPointCodes'] = ['P_101']
    component.vm.validator[0]['pickupPoints'][0].pickupPointId = 'P_102'
    expect(component.vm.isDLSDialogBoxOpen).toBeFalsy()
  })

  it('updateMultiPickupAtVariantSection page name edit - isNextPageItem fbb', () => {
    component.vm._props.updateMultiPickupPointsAtVariantSection = 1
    component.vm._props.pageName = 'edit'
    component.vm.validator[0]['isNextPageItem'] = true
    component.vm.validator[0]['fbbPickupPointCodes'] = ['P_101']
    component.vm.validator[0]['pickupPoints'][0].pickupPointId = 'P_102'
    expect(component.vm.isDLSDialogBoxOpen).toBeFalsy()
  })

  it('schedule error all steps validation if else case', () => {
    useCommonStore().mutateMinPrice(10)
    component.vm.currentPage = 1
    component.vm._props.pageName = 'edit'
    validationObj['productItems'] = [{
      generatedItemName: 'test',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        campaignMaxPrice: 123,
        itemCampaignMapped: true,
        priceUpdateCriteria: ['ALLOWED'],
        normalPrice: {
          error: '',
          value: '12'
        },
        sellingPrice: {
          error: '',
          value: 12
        },
        b2bPrice: {
          value: '123',
          error: ''
        },
        stock: {
          value: '233',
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
      upcCode: {
        value: '123456',
        isValid: true,
        isReused: false
      }
    }, {
      generatedItemName: 'test 1',
      sellerSku: {value: '12345', isValid: true, existingItemSku: null, error: ''},
      pickupPoints: [{
        campaignMaxPrice: 123,
        itemCampaignMapped: true,
        priceUpdateCriteria: ['ALLOWED'],
        normalPrice: {
          error: '',
          value: '12'
        },
        sellingPrice: {
          error: '',
          value: '12'
        },
        b2bPrice: {
          value: '12',
          error: ''
        },
        stock: {
          value: '999',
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
      upcCode: {
        value: '123456',
        isValid: true,
        isReused: false
      }
    }]
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    const productDetailStores = productDetailStore()
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name', itemCampaignMapped: false}]}
    commonActions.isOnlyB2bSeller = vi.fn().mockReturnValue(true)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {enableSchedulesAtL5: true}
    allStepsValidation.priceStockSectionValidations(0, 1, 'section', undefined, 'edit', undefined, component.vm)
    expect(component.vm.currentPage).toBe(1)
  }),
  it('priceStockSectionValidations - getSizeTypeNotSelectedError', () => {
    flow2Store().mutateSizeTypeNotSelectedError(true)
    allStepsValidation.priceStockSectionValidations(0, 1, 'section', undefined, 'edit', undefined, component.vm)
    expect(component.vm.currentPage).toBe(1)
  })
  it('priceStockSectionValidations - empty productItems and no errorSection', () => {
    validationObj.productItems = []
    allStepsValidation.priceStockSectionValidations(0, 1, 'section', undefined, 'edit', undefined, component.vm)
    expect(component.vm.currentPage).toBe(1)
  })
  it('priceStockSectionValidations - empty productItems with existing errorSection', () => {
    validationObj.productItems = []
    // Set errorSection to a truthy value to test the !errorSection condition
    allStepsValidation.errorSection = 'some-error'
    allStepsValidation.priceStockSectionValidations(0, 1, 'section', undefined, 'edit', undefined, component.vm)
    expect(component.vm.currentPage).toBe(1)
    // Reset errorSection
    allStepsValidation.errorSection = ''
  })
  it('priceStockSectionValidations - non-empty productItems with no errorSection', () => {
    validationObj.productItems = [{generatedItemName: 'test', pickupPoints: []}]
    allStepsValidation.priceStockSectionValidations(0, 1, 'section', undefined, 'edit', undefined, component.vm)
    expect(component.vm.currentPage).toBe(1)
  })
  it('closeOnboardingPpAccess', () => {
    expect(component.vm.closeOnboardingPpAccess()).toBeUndefined()
  })
  it('isAccessToasterVisible', () => {
    expect(component.vm.isAccessToasterVisible).toBe(1)
  })
  it('isRanchMarketEnabled false', () => {
    let userDetail = {modes: ['STORE', 'INTERNAL'], mode: {type: 'STORE'}}
    useCommonStore().userDetails = userDetail
    const businessPartnerDetail = useCommonStore()
    businessPartnerDetail.featureSwitchData = {ranchMarketEnabled: false}
    expect(component.vm.isRanchMarketEnabled).toBe(false)
    commonActions.isRanchMarketEnabled = vi.fn().mockReturnValue(true)
  })
  it('isRanchMarketEnabled true', () => {
    let userDetail = {modes: ['STORE', 'INTERNAL'], mode: {type: 'STORE'}}
    commonActions.isRanchMarketEnabled = vi.fn().mockReturnValue(true)
    useCommonStore().userDetails = userDetail
    const businessPartnerDetail = useCommonStore()
    businessPartnerDetail.featureSwitchData = {ranchMarketEnabled: true}
    const businessPartner = {
      activated: true,
      activationDate: null,
      businessPartnerCode: 'TOQ-15120',
      businessPartnerName: 'Toko QA TD',
      businessPartnerType: '1',
      id: '56931bd2e4b04e69cd0759a7',
      markForDelete: false,
      merchantStatus: 'ACTIVE',
      company: {
        merchantDeliveryType: 'PICKUP',
        salesChannel: ['BLIBLI FOR BUSINESSS', 'BLIBLI'],
        merchantType: 'CC',
        cncActivated: true
      },
      viewable: false,
      multiDefaultAddressFlag: true,
      distributionSeller: true
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    validationObj.pickupPointIds = [{
      distribution: true
    }]
    expect(component.vm.isRanchMarketEnabled).toBe(true)
  })
  it('isOnlyDistributionPPSelected true', () => {
    commonActions.isDistributionPPSelected = vi.fn().mockReturnValue(true)
    validationObj.pickupPointIds = [{
      distribution: true
    }]
    expect(component.vm.isDistributionPPSelected()).toBe(true)
    expect(component.vm.isOnlyDistributionPPSelected).toBe(true)
  })
  it('isOnlyDistributionPPSelected false', () => {
    validationObj.pickupPointIds = [{
      distribution: true
    }, {
      distribution: false
    }]
    useCommonStore().featureSwitchData = {multiPickupPointEnabled: true, productBundlingEnabled: false, enableSchedulesAtL5: true}
    expect(component.vm.isOnlyDistributionPPSelected).toBe(false)
  })
  it('isScheduleTabDisable ', () => {
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = {itemCount: 5, pickupPointCodes: ['pp-101', 'pp-102'], fbbPickupPointCodes: ['pp-1345']}
    const businessPartner = {
      activated: true,
      activationDate: null,
      businessPartnerCode: 'TOQ-15120',
      businessPartnerName: 'Toko QA TD',
      businessPartnerType: '1',
      id: '56931bd2e4b04e69cd0759a7',
      markForDelete: false,
      merchantStatus: 'ACTIVE',
      company: {
        merchantDeliveryType: 'PICKUP',
        salesChannel: ['BLIBLI FOR BUSINESSS', 'BLIBLI'],
        merchantType: 'CC',
        cncActivated: true
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    const useCommonStores = useCommonStore()
    useCommonStores.businessPartner = businessPartner
    useCommonStores.mutateBusinessPartner(businessPartner)
    commonActions.isPureB2bSeller = vi.fn().mockReturnValue(false)
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, productBundlingEnabled: false, enableSchedulesAtL5: true}
    component.vm._props.defaultShippingConfig = {fbb: {value: false}, regular: {value: false, isShown: false}}
    component.vm.validator = [
      {
        pickupPoints: [
          {
            fbbActivated: true,
            stock: {
              value: ''
            }
          },
          {
            fbbActivated: true,
            stock: {
              value: ''
            }
          }
        ]
      }
    ]
    const sourceData = {
      fbbActivated: true, stock: {value: 10}
    }
    component.vm._props.isNeedCorrection = false
    component.vm._props.pageName = 'edit'
    component.vm._props.freeSampleValue = false
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    component.vm.isScheduleTabDisable
    expect(component.vm.setStockToVariant(0, sourceData, 1)).toBeUndefined()
  })
  it('getDefaultPickupPointList', () => {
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
      'pickupPoints': ['ABC-123', '234']
    }
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, userPicFeatureSwitch: true}
    useCommonStores.userDetails = userDetails
    validationObj.pickupPointIds = [{ pickupPointCode: '1234-876', pickUpPointName: 'non-fbb' }]
    commonActions.isL5Accessible = vi.fn().mockReturnValue(false)
    component.vm.getDefaultPickupPointList()
  })
  it('updatePickupPoints', () => {
    component.vm.pageSize = 10
    component.vm.currentPage = 1
    flow1Store().mutateIsDuplicateProduct(true)
    validationObj.pickupPointIds = [{ pickupPointCode: '1234-876', pickUpPointName: 'non-fbb' }]
    component.vm._props.pageName = 'flow1'
    validationObj['productItems'] = [
      {
        generatedItemName: 'test',
        pickupPoints: [{
          stock: {
            value: 999,
            isValid: true
          }
        }]
      }, {
        generatedItemName: 'test1',
        pickupPoints: []
      }
    ]
    component.vm.variantList = [{
      pickupPoints: [{
        normalPrice: {
          value: ''
        },
        sellingPrice: {
          value: ''
        },
        discount: 400
      }],
      generatedItemName: 'test'
    }, {
      pickupPoints: [],
      generatedItemName: 'test1'
    }]
    component.vm._props.defaultShippingConfig = {cnc: {value: false}, fbb: {value: false}}
    commonActions.isL5Accessible = vi.fn().mockReturnValue(true)
    expect(component.vm.updatePickupPoints(true)).toBeUndefined()
  })
  it('showSizeAttributeError', () => {
    flow1Store().mutateIsSizeAttributeError(true)
    expect(component.vm.showSizeAttributeError).toBe(false)
  })

  it('setPageDataForMultiPP if no remaining pickup point', () => {
    component.vm._props.pageName = 'flow1'
    component.vm.pageSize = 5
    component.vm.currentPage = 2
    validationObj.pickupPointIds = null
    component.vm.variantListData = [{
      pickupPoints: [{
        normalPrice: {
          value: ''
        },
        sellingPrice: {
          value: ''
        },
        discount: 400
      }],
      generatedItemName: 'test'
    }, {
      pickupPoints: [{
        normalPrice: {
          value: ''
        },
        sellingPrice: {
          value: ''
        },
        discount: 400
      }],
      generatedItemName: 'test1'
    }, {
      pickupPoints: [{
        normalPrice: {
          value: ''
        },
        sellingPrice: {
          value: ''
        },
        discount: 400
      }],
      generatedItemName: 'test2'
    }]
    validationObj.pickupPointIds = [{
      distribution: true
    }]
    expect(component.vm.setPageDataForMultiPP()).toBeUndefined()
  })
  it('setProductName when no product item attributes exist', () => {
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.productItemAttributes = []
    flow1Stores.mutateVariantList = vi.fn()
    const newVal = 'New Product Name'
    const oldVal = 'Old Product Name'
    const productItems = [{
      generatedItemName: oldVal,
      itemName: oldVal
    }]
    component.vm.setProductName(newVal, oldVal, productItems)
    expect(productItems[0].generatedItemName).toBe(newVal)
    expect(productItems[0].itemName).toBe(newVal)
    expect(flow1Stores.mutateVariantList).toHaveBeenCalledWith(productItems)
  })
  it('setProductName when no attributes exist and uniqueId is present', () => {
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.productItemAttributes = []
    flow1Stores.mutateVariantList = vi.fn()
    const newVal = 'New Product Name'
    const oldVal = 'Old Product Name'
    const uniqueId = 'unique-123'
    const productItems = [{
      generatedItemName: oldVal,
      itemName: oldVal,
      uniqueId: uniqueId
    }]
    distributionObj.distributionData.distributionItemMap[uniqueId] = {
      itemName: oldVal
    }
    component.vm.setProductName(newVal, oldVal, productItems)
    expect(productItems[0].generatedItemName).toBe(newVal)
    expect(productItems[0].itemName).toBe(newVal)
    expect(distributionObj.distributionData.distributionItemMap[uniqueId].itemName).toBe(newVal)
    expect(flow1Stores.mutateVariantList).toHaveBeenCalledWith(productItems)
  })
  it('setProductName when product item attributes exist', () => {
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.productItemAttributes = [{attributeCode: 'color'}]
    flow1Stores.mutateVariantList = vi.fn()
    const newVal = 'New Product Name'
    const oldVal = 'Old Product Name'
    const productItems = [
      {
        generatedItemName: `${oldVal} - Variant 1`,
        itemName: `${oldVal} - Variant 1`
      },
      {
        generatedItemName: `${oldVal} - Variant 2`,
        itemName: `${oldVal} - Variant 2`
      }
    ]
    component.vm.setProductName(newVal, oldVal, productItems)
    expect(productItems[0].generatedItemName).toBe(`${newVal} - Variant 1`)
    expect(productItems[0].itemName).toBe(`${newVal} - Variant 1`)
    expect(productItems[1].generatedItemName).toBe(`${newVal} - Variant 2`)
    expect(productItems[1].itemName).toBe(`${newVal} - Variant 2`)
    expect(flow1Stores.mutateVariantList).toHaveBeenCalledWith(productItems)
  })
  it('setProductName when attributes exist and uniqueId is present', () => {
    const flow1Stores = flow1Store()
    flow1Stores.mutateProductItemAttrData = [{attributeCode: 'color'}]
    flow1Stores.mutateVariantList = vi.fn()
    const newVal = 'New Product Name'
    const oldVal = 'Old Product Name'
    const uniqueId1 = 'unique-123'
    const uniqueId2 = 'unique-456'
    const productItems = [
      {
        generatedItemName: `${oldVal} - Red`,
        itemName: `${oldVal} - Red`,
        uniqueId: uniqueId1
      },
      {
        generatedItemName: `${oldVal} - Blue`,
        itemName: `${oldVal} - Blue`,
        uniqueId: uniqueId2
      }
    ]
    distributionObj.distributionData.distributionItemMap[uniqueId1] = {
      itemName: `${oldVal} - Red`
    }
    distributionObj.distributionData.distributionItemMap[uniqueId2] = {
      itemName: `${oldVal} - Blue`
    }
    component.vm.setProductName(newVal, oldVal, productItems)
    expect(productItems[0].generatedItemName).toBe(`${newVal} - Red`)
    expect(productItems[0].itemName).toBe(`${newVal} - Red`)
    expect(productItems[1].generatedItemName).toBe(`${newVal} - Blue`)
    expect(productItems[1].itemName).toBe(`${newVal} - Blue`)
    expect(distributionObj.distributionData.distributionItemMap[uniqueId1].itemName).toBe(`${newVal} - Red`)
    expect(distributionObj.distributionData.distributionItemMap[uniqueId2].itemName).toBe(`${newVal} - Blue`)
    expect(flow1Stores.mutateVariantList).toHaveBeenCalledWith(productItems)
  })
  it('setProductName should emit reload-distribution-section when ranch market is true', () => {
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.productItemAttributes = []
    flow1Stores.mutateVariantList = vi.fn()
    component.vm.$emit = vi.fn()
    const newVal = 'New Product Name'
    const oldVal = 'Old Product Name'
    const productItems = [{
      generatedItemName: oldVal,
      itemName: oldVal
    }]
    commonActions.isRanchMarketEnabled = vi.fn().mockReturnValue(false)
    component.vm.setProductName(newVal, oldVal, productItems)
    expect(component.vm.$emit).toHaveBeenCalledWith('reload-distribution-section')
    expect(flow1Stores.mutateVariantList).toHaveBeenCalledWith(productItems)
  })
  it('setProductName should handle mixed items with and without uniqueId', () => {
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.productItemAttributes = [{attributeCode: 'color'}]
    flow1Stores.mutateVariantList = vi.fn()
    const newVal = 'New Product Name'
    const oldVal = 'Old Product Name'
    const uniqueId = 'unique-123'
    const productItems = [
      {
        generatedItemName: `${oldVal} - Red`,
        itemName: `${oldVal} - Red`,
        uniqueId: uniqueId
      },
      {
        generatedItemName: `${oldVal} - Blue`,
        itemName: `${oldVal} - Blue`
      }
    ]
    distributionObj.distributionData.distributionItemMap[uniqueId] = {
      itemName: `${oldVal} - Red`
    }
    component.vm.setProductName(newVal, oldVal, productItems)
    expect(productItems[0].generatedItemName).toBe(`${newVal} - Red`)
    expect(productItems[0].itemName).toBe(`${newVal} - Red`)
    expect(productItems[1].generatedItemName).toBe(`${newVal} - Blue`)
    expect(productItems[1].itemName).toBe(`${newVal} - Blue`)
    expect(distributionObj.distributionData.distributionItemMap[uniqueId].itemName).toBe(`${newVal} - Red`)
    expect(flow1Stores.mutateVariantList).toHaveBeenCalledWith(productItems)
  })
  it('setProductName should handle empty productItems array', () => {
    const flow1Stores = flow1Store()
    flow1Stores.mutateProductItemAttrData = []
    flow1Stores.mutateVariantList = vi.fn()
    const newVal = 'New Product Name'
    const oldVal = 'Old Product Name'
    const productItems = []
    component.vm.setProductName(newVal, oldVal, productItems)
    expect(flow1Stores.mutateVariantList).toHaveBeenCalledWith(productItems)
  })

  it('setProductName should emit reload-distribution-section when distribution pp selected', () => {
    vi.mock('@vue3/utils/common-actions', () => {
      return {
        default: {
          getDeviceType: vi.fn().mockReturnValue('Web'),
          debounce: vi.fn().mockReturnValue(vi.fn()),
          cartesianProduct: vi.fn().mockReturnValue([]),
          isFbbSeller: vi.fn().mockReturnValue(true),
          isBfbSeller: vi.fn().mockReturnValue(true),
          isOnlyB2bSeller: vi.fn().mockReturnValue(true),
          checkBundlingEligible: vi.fn().mockReturnValue(true),
          isMppForWHEnabled: vi.fn().mockReturnValue(true),
          checkAccessiblityBasedOnPageName: vi.fn().mockReturnValue(true),
          isDistributionPPSelected: vi.fn().mockReturnValue(false),
          apiFailureDLSToaster: vi.fn(),
          isDistributionL5: vi.fn().mockReturnValue(false),
          getEanUpcAllowedCharactersLimit: vi.fn().mockReturnValue([0, 5, 8, 12, 13, 14, 15])
        }
      }
    })
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.productItemAttributes = []
    flow1Stores.mutateVariantList = vi.fn()
    component.vm.$emit = vi.fn()
    const newVal = 'New Product Name'
    const oldVal = 'Old Product Name'
    const productItems = [{
      generatedItemName: oldVal,
      itemName: oldVal
    }]
    component.vm.setProductName(newVal, oldVal, productItems)
    expect(component.vm.$emit).toHaveBeenCalledWith('reload-distribution-section')
    expect(flow1Stores.mutateVariantList).toHaveBeenCalledWith(productItems)
  })
  it('setInitialVariantDataForDistributionPP should use skuCode as uniqueId when skuCode is present', () => {
    validationObj.pickupPointIds = [{ distribution: true }]
    component.vm.variantList = [
      {
        generatedItemName: 'Test Item 1',
        itemSku: 'ITEM-001',
        skuCode: 'SKU-001'
      },
      {
        generatedItemName: 'Test Item 2',
        itemSku: 'ITEM-002',
        skuCode: 'SKU-002'
      }
    ]
    component.vm.validator = [{}, {}]
    commonActions.generateRandomUniqueId = vi.fn()

    component.vm.setInitialVariantDataForDistributionPP()

    expect(commonActions.generateRandomUniqueId).not.toHaveBeenCalled()
    expect(component.vm.variantList[0].uniqueId).toBe('SKU-001')
    expect(component.vm.variantList[1].uniqueId).toBe('SKU-002')
    expect(component.vm.validator[0].uniqueId).toBe('SKU-001')
    expect(component.vm.validator[1].uniqueId).toBe('SKU-002')
    expect(distributionObj.distributionData.distributionItemMap['SKU-001'].itemName).toBe('Test Item 1')
    expect(distributionObj.distributionData.distributionItemMap['SKU-002'].itemName).toBe('Test Item 2')
  })

  it('setInitialVariantDataForDistributionPP should update distributionItemMap with current variants', () => {
    validationObj.pickupPointIds = [{ distribution: true }]
    distributionObj.distributionData.distributionItemMap = {
      'existing-id': { itemName: 'Existing Item' }
    }
    component.vm.variantList = [
      {
        generatedItemName: 'Test Item 1',
        itemSku: 'ITEM-001',
        skuCode: 'SKU-001'
      }
    ]
    component.vm.validator = [{}]

    component.vm.setInitialVariantDataForDistributionPP()

    // The existing entry should still be there, and the new one should be added
    expect(distributionObj.distributionData.distributionItemMap['existing-id']).toBeDefined()
    expect(distributionObj.distributionData.distributionItemMap['SKU-001']).toBeDefined()
    expect(distributionObj.distributionData.distributionItemMap['SKU-001'].itemName).toBe('Test Item 1')
    expect(Object.keys(distributionObj.distributionData.distributionItemMap)).toHaveLength(2)
  })

  it('setInitialVariantDataForDistributionPP should return early when no distribution pickup points exist', () => {
    // Test early return when no pickup points have distribution enabled
    validationObj.pickupPointIds = [{ distribution: false }, { distribution: false }]
    component.vm.variantList = [{ generatedItemName: 'Test Item' }]
    component.vm.validator = [{}]
    const loadDistributionSectionSpy = vi.spyOn(component.vm, 'loadDistributionSection')

    const result = component.vm.setInitialVariantDataForDistributionPP()

    expect(result).toBeUndefined()
    expect(loadDistributionSectionSpy).not.toHaveBeenCalled()
  })

  it('setInitialVariantDataForDistributionPP should handle empty variant list case', () => {
    // Test empty variant list scenario
    validationObj.pickupPointIds = [{ distribution: true }]
    distributionObj.distributionData.distributionItemMap = {
      'existing-id': { itemName: 'Existing Item' }
    }
    component.vm.variantList = []
    const loadDistributionSectionSpy = vi.spyOn(component.vm, 'loadDistributionSection')

    component.vm.setInitialVariantDataForDistributionPP()

    expect(distributionObj.distributionData.distributionItemMap).toEqual({})
    expect(loadDistributionSectionSpy).toHaveBeenCalled()
  })

  it('setInitialVariantDataForDistributionPP should generate uniqueId when variant has no uniqueId and no skuCode', () => {
    // Test the path where generateRandomUniqueId is called
    validationObj.pickupPointIds = [{ distribution: true }]
    distributionObj.distributionSkeletonObj = { template: 'skeleton' }
    distributionObj.distributionData.distributionItemMap = {}
    
    component.vm.variantList = [
      {
        generatedItemName: 'Test Item 1',
        itemSku: 'ITEM-001'
        // No uniqueId and no skuCode
      }
    ]
    component.vm.validator = [{}]
    
    const mockUniqueId = 'generated-unique-id-123'
    commonActions.generateRandomUniqueId = vi.fn().mockReturnValue(mockUniqueId)
    const loadDistributionSectionSpy = vi.spyOn(component.vm, 'loadDistributionSection')

    component.vm.setInitialVariantDataForDistributionPP()

    expect(commonActions.generateRandomUniqueId).toHaveBeenCalled()
    expect(component.vm.variantList[0].uniqueId).toBe(mockUniqueId)
    expect(component.vm.validator[0].uniqueId).toBe(mockUniqueId)
    expect(distributionObj.distributionData.distributionItemMap[mockUniqueId]).toBeDefined()
    expect(distributionObj.distributionData.distributionItemMap[mockUniqueId].itemName).toBe('Test Item 1')
    expect(distributionObj.distributionData.distributionItemMap[mockUniqueId].skuCode).toBe(mockUniqueId)
    expect(loadDistributionSectionSpy).toHaveBeenCalled()
  })

  it('setInitialVariantDataForDistributionPP should update existing distributionMap entry itemName', () => {
    // Test the else branch where distributionMap[uniqueId] already exists
    validationObj.pickupPointIds = [{ distribution: true }]
    const existingUniqueId = 'existing-unique-id'
    distributionObj.distributionData.distributionItemMap = {
      [existingUniqueId]: {
        itemName: 'Old Item Name',
        skuCode: existingUniqueId,
        otherProperty: 'should remain'
      }
    }
    
    component.vm.variantList = [
      {
        uniqueId: existingUniqueId,
        generatedItemName: 'Updated Item Name',
        itemSku: 'ITEM-001',
        skuCode: 'SKU-001'
      }
    ]
    component.vm.validator = [{ uniqueId: existingUniqueId }]
    const loadDistributionSectionSpy = vi.spyOn(component.vm, 'loadDistributionSection')

    component.vm.setInitialVariantDataForDistributionPP()

    // Should update itemName but keep other properties
    expect(distributionObj.distributionData.distributionItemMap[existingUniqueId].itemName).toBe('Updated Item Name')
    expect(distributionObj.distributionData.distributionItemMap[existingUniqueId].skuCode).toBe(existingUniqueId)
    expect(distributionObj.distributionData.distributionItemMap[existingUniqueId].otherProperty).toBe('should remain')
    expect(loadDistributionSectionSpy).toHaveBeenCalled()
  })

  it('closeVariantDialog - reset size chart when all conditions are met', () => {
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    const varaintList = [{
      pickupPoints: [{
        normalPrice: { value: '' },
        sellingPrice: { value: '' },
        discount: 400
      }],
      upcCode: { value: '12345', isValid: true, isReused: false },
      generatedItemName: 'test'
    }]
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.categoryChangeFlag = true
    component.vm.isSizeChartResetForCategoryChange = false
    validationObj.sizeChartCode = 'SIZ-000016'
    validationObj.sizeChartName = 'Test Size Chart'
    validationObj.sizeChartBusinessPartnerCode = 'BP-123'
    validationObj.sizeChartChanged = false
    const useCommonStores = useCommonStore()
    const currentData = useCommonStores.getFeatureSwitchData || {}
    useCommonStores.mutateFeatureSwitchData({ ...currentData, brandAndCategoryEditFromExternalEnabled: true })
    Object.defineProperty(component.vm, 'getFeatureSwitchData', {
      get: () => ({ ...currentData, brandAndCategoryEditFromExternalEnabled: true }),
      configurable: true
    })
    Object.defineProperty(component.vm, 'getCategoryChangeFlag', {
      get: () => true,
      configurable: true
    })
    flow1Store().mutateSelectedSizeChartCode('SIZ-000016')
    component.vm.closeVariantDialog(varaintList, true)
    expect(validationObj.sizeChartCode).toBeNull()
    expect(validationObj.sizeChartName).toBeNull()
    expect(validationObj.sizeChartBusinessPartnerCode).toBeNull()
    expect(validationObj.sizeChartChanged).toBe(true)
    expect(component.vm.isSizeChartResetForCategoryChange).toBe(true)
    expect(flow1Store().getSelectedSizeChartCode).toBeNull()
  })

  it('closeVariantDialog - should not reset size chart when pageName is not edit', () => {
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    const varaintList = [{
      pickupPoints: [{
        normalPrice: { value: '' },
        sellingPrice: { value: '' },
        discount: 400
      }],
      upcCode: { value: '12345', isValid: true, isReused: false },
      generatedItemName: 'test'
    }]
    component.vm._props.pageName = 'flow1'
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.categoryChangeFlag = true
    component.vm.isSizeChartResetForCategoryChange = false
    validationObj.sizeChartCode = 'SIZ-000016'
    validationObj.sizeChartName = 'Test Size Chart'
    validationObj.sizeChartBusinessPartnerCode = 'BP-123'
    const useCommonStores = useCommonStore()
    const currentData = useCommonStores.getFeatureSwitchData || {}
    useCommonStores.mutateFeatureSwitchData({ ...currentData, brandAndCategoryEditFromExternalEnabled: true })
    flow1Store().mutateSelectedSizeChartCode('SIZ-000016')
    component.vm.closeVariantDialog(varaintList, true)
    expect(validationObj.sizeChartCode).toBe('SIZ-000016')
    expect(validationObj.sizeChartName).toBe('Test Size Chart')
    expect(component.vm.isSizeChartResetForCategoryChange).toBe(false)
  })

  it('closeVariantDialog - should not reset size chart when getCategoryChangeFlag is false', () => {
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    const varaintList = [{
      pickupPoints: [{
        normalPrice: { value: '' },
        sellingPrice: { value: '' },
        discount: 400
      }],
      upcCode: { value: '12345', isValid: true, isReused: false },
      generatedItemName: 'test'
    }]
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.categoryChangeFlag = false
    component.vm.isSizeChartResetForCategoryChange = false
    validationObj.sizeChartCode = 'SIZ-000016'
    validationObj.sizeChartName = 'Test Size Chart'
    validationObj.sizeChartBusinessPartnerCode = 'BP-123'
    const useCommonStores = useCommonStore()
    const currentData = useCommonStores.getFeatureSwitchData || {}
    useCommonStores.mutateFeatureSwitchData({ ...currentData, brandAndCategoryEditFromExternalEnabled: true })
    Object.defineProperty(component.vm, 'getFeatureSwitchData', {
      get: () => ({ ...currentData, brandAndCategoryEditFromExternalEnabled: true }),
      configurable: true
    })
    Object.defineProperty(component.vm, 'getCategoryChangeFlag', {
      get: () => false,
      configurable: true
    })
    flow1Store().mutateSelectedSizeChartCode('SIZ-000016')
    component.vm.closeVariantDialog(varaintList, true)
    expect(validationObj.sizeChartCode).toBe('SIZ-000016')
    expect(validationObj.sizeChartName).toBe('Test Size Chart')
    expect(component.vm.isSizeChartResetForCategoryChange).toBe(false)
  })

  it('closeVariantDialog - should not reset size chart when sizeChartCode is null', () => {
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    const varaintList = [{
      pickupPoints: [{
        normalPrice: { value: '' },
        sellingPrice: { value: '' },
        discount: 400
      }],
      upcCode: { value: '12345', isValid: true, isReused: false },
      generatedItemName: 'test'
    }]
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.categoryChangeFlag = true
    component.vm.isSizeChartResetForCategoryChange = false
    validationObj.sizeChartCode = null
    validationObj.sizeChartName = 'Test Size Chart'
    validationObj.sizeChartBusinessPartnerCode = 'BP-123'
    const useCommonStores = useCommonStore()
    const currentData = useCommonStores.getFeatureSwitchData || {}
    useCommonStores.mutateFeatureSwitchData({ ...currentData, brandAndCategoryEditFromExternalEnabled: true })
    Object.defineProperty(component.vm, 'getFeatureSwitchData', {
      get: () => ({ ...currentData, brandAndCategoryEditFromExternalEnabled: true }),
      configurable: true
    })
    Object.defineProperty(component.vm, 'getCategoryChangeFlag', {
      get: () => true,
      configurable: true
    })
    flow1Store().mutateSelectedSizeChartCode(null)
    component.vm.closeVariantDialog(varaintList, true)
    expect(validationObj.sizeChartCode).toBeNull()
    expect(component.vm.isSizeChartResetForCategoryChange).toBe(false)
  })

  it('closeVariantDialog - should not reset size chart when isSizeChartResetForCategoryChange is true', () => {
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    const varaintList = [{
      pickupPoints: [{
        normalPrice: { value: '' },
        sellingPrice: { value: '' },
        discount: 400
      }],
      upcCode: { value: '12345', isValid: true, isReused: false },
      generatedItemName: 'test'
    }]
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.categoryChangeFlag = true
    component.vm.isSizeChartResetForCategoryChange = true
    validationObj.sizeChartCode = 'SIZ-000016'
    validationObj.sizeChartName = 'Test Size Chart'
    validationObj.sizeChartBusinessPartnerCode = 'BP-123'
    const useCommonStores = useCommonStore()
    const currentData = useCommonStores.getFeatureSwitchData || {}
    useCommonStores.mutateFeatureSwitchData({ ...currentData, brandAndCategoryEditFromExternalEnabled: true })
    Object.defineProperty(component.vm, 'getFeatureSwitchData', {
      get: () => ({ ...currentData, brandAndCategoryEditFromExternalEnabled: true }),
      configurable: true
    })
    Object.defineProperty(component.vm, 'getCategoryChangeFlag', {
      get: () => true,
      configurable: true
    })
    flow1Store().mutateSelectedSizeChartCode('SIZ-000016')
    component.vm.closeVariantDialog(varaintList, true)
    expect(validationObj.sizeChartCode).toBe('SIZ-000016')
    expect(validationObj.sizeChartName).toBe('Test Size Chart')
    expect(component.vm.isSizeChartResetForCategoryChange).toBe(true)
  })

  it('closeVariantDialog - should not reset size chart when brandAndCategoryEditFromExternalEnabled is false', () => {
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    const varaintList = [{
      pickupPoints: [{
        normalPrice: { value: '' },
        sellingPrice: { value: '' },
        discount: 400
      }],
      upcCode: { value: '12345', isValid: true, isReused: false },
      generatedItemName: 'test'
    }]
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.categoryChangeFlag = true
    component.vm.isSizeChartResetForCategoryChange = false
    validationObj.sizeChartCode = 'SIZ-000016'
    validationObj.sizeChartName = 'Test Size Chart'
    validationObj.sizeChartBusinessPartnerCode = 'BP-123'
    const useCommonStores = useCommonStore()
    const currentData = useCommonStores.getFeatureSwitchData || {}
    useCommonStores.mutateFeatureSwitchData({ ...currentData, brandAndCategoryEditFromExternalEnabled: false })
    Object.defineProperty(component.vm, 'getFeatureSwitchData', {
      get: () => ({ ...currentData, brandAndCategoryEditFromExternalEnabled: false }),
      configurable: true
    })
    Object.defineProperty(component.vm, 'getCategoryChangeFlag', {
      get: () => true,
      configurable: true
    })
    flow1Store().mutateSelectedSizeChartCode('SIZ-000016')
    component.vm.closeVariantDialog(varaintList, true)
    expect(validationObj.sizeChartCode).toBe('SIZ-000016')
    expect(validationObj.sizeChartName).toBe('Test Size Chart')
    expect(component.vm.isSizeChartResetForCategoryChange).toBe(false)
  })

  it('closeVariantDialog - should not reset size chart when isVariantRegenerate is false', () => {
    validationObj.pickupPointIds = [{pickupPointName: 'Pickup Point 1', pickupPointId: 'P_101'}]
    const varaintList = [{
      pickupPoints: [{
        normalPrice: { value: '' },
        sellingPrice: { value: '' },
        discount: 400
      }],
      upcCode: { value: '12345', isValid: true, isReused: false },
      generatedItemName: 'test'
    }]
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.categoryChangeFlag = true
    component.vm.isSizeChartResetForCategoryChange = false
    validationObj.sizeChartCode = 'SIZ-000016'
    validationObj.sizeChartName = 'Test Size Chart'
    validationObj.sizeChartBusinessPartnerCode = 'BP-123'
    const useCommonStores = useCommonStore()
    const currentData = useCommonStores.getFeatureSwitchData || {}
    useCommonStores.mutateFeatureSwitchData({ ...currentData, brandAndCategoryEditFromExternalEnabled: true })
    Object.defineProperty(component.vm, 'getFeatureSwitchData', {
      get: () => ({ ...currentData, brandAndCategoryEditFromExternalEnabled: true }),
      configurable: true
    })
    Object.defineProperty(component.vm, 'getCategoryChangeFlag', {
      get: () => true,
      configurable: true
    })
    flow1Store().mutateSelectedSizeChartCode('SIZ-000016')
    component.vm.closeVariantDialog(varaintList, false)
    expect(validationObj.sizeChartCode).toBe('SIZ-000016')
    expect(validationObj.sizeChartName).toBe('Test Size Chart')
    expect(component.vm.isSizeChartResetForCategoryChange).toBe(false)
  })
})
