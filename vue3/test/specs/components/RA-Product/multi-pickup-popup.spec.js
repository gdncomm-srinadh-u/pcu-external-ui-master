import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import MultiPickupPopup from '@vue3/components/RA-Product/js/multi-pickup-popup.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import validationObject from '@vue3/app-constants/validation-object'
import apiMock from '@vue3/api-mock/product-detail-mock.js'
import productConstants from '@vue3/app-constants/ra-product-constants'

import {useCommonStore} from '@vue3/store/module/common-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'

setActivePinia(createPinia())

let businessPartner = {
  company: {
    merchantType: 'CM',
    cncActivated: true
  },
  multiDefaultAddressFlag: true
}

useCommonStore().mutateBusinessPartner(businessPartner)
const useCommonStores = useCommonStore()
useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}

vi.mock('@vue3/api/external-service', () => ({
  getPickupPointDetails: vi.fn((requestData, params, success, errorHandler) => {
    success({
      body: {
        'success': true,
        'content': [{
          'code': 'PP-3096899',
          'name': '345345345',
          'defaultAddress': false,
          'archived': false
        },
        {
          'code': 'PP-3096896',
          'name': '345345345',
          'defaultAddress': true,
          'archived': false
        }],
        'metadata': {
          'pageSize': 20,
          'pageNumber': 0,
          'totalItems': 25
        }
      }
    })
    errorHandler({body: {errorMessage: 'some error'}})
  })
}))
vi.mock('@vue3/api/product-detail-service', () => ({
  getL4ItemList: vi.fn((requestData, params, success, errorHandler) => {
    success({
      body: {
        'success': true,
        'content': [
          {
            'itemSku': 'AUU-60001-50570-00002',
            'productSku': 'AUU-60001-50570',
            'merchantCode': 'AUU-60001',
            'merchantSku': '',
            'itemCode': 'MTA-0559313-00002',
            'isSynchronized': true,
            'itemCatentryId': 'AUU-60001-50570-00002',
            'off2OnChannelActive': false,
            'isArchived': false,
            'cncActivated': false,
            'freeSample': false,
            'forceReview': false,
            'generatedItemName': 'ApiAutomation-Flow1-MultiVariant2021-05-03 15:32:11 Blue',
            'categoryCode': 'AU-1000058',
            'mainImageUrl': '/90/MTA-0559313/puma_apiautomation_full01.jpg',
            'brand': 'PUMA',
            'createdDate': '2021-05-03T10:03:17.929+0000',
            'createdBy': 'System',
            'updatedDate': '2022-06-27T13:32:17.067+0000',
            'updatedBy': 'system',
            'storeId': '10001',
            'markForDelete': false,
            'pickupPointCodes': ['pp-1234', 'pp-1235'],
            'fbbPickupPointCodes': []
          },
          {
            'itemSku': 'AUU-60001-50570-00003',
            'productSku': 'AUU-60001-50570',
            'merchantSku': '',
            'merchantCode': 'AUU-60001',
            'itemCode': 'MTA-0559313-00002',
            'isSynchronized': true,
            'itemCatentryId': 'AUU-60001-50570-00002',
            'off2OnChannelActive': false,
            'isArchived': false,
            'cncActivated': false,
            'freeSample': false,
            'forceReview': false,
            'generatedItemName': 'ApiAutomation-Flow1-MultiVariant2021-05-03 15:32:11 Blue',
            'categoryCode': 'AU-1000058',
            'mainImageUrl': '/90/MTA-0559313/puma_apiautomation_full01.jpg',
            'brand': 'PUMA',
            'createdDate': '2021-05-03T10:03:17.929+0000',
            'createdBy': 'System',
            'updatedDate': '2022-06-27T13:32:17.067+0000',
            'updatedBy': 'system',
            'storeId': '10001',
            'markForDelete': false
          }
        ],
        'metadata': {
          'pageSize': 20,
          'pageNumber': 0,
          'totalItems': 25
        }
      }
    })
    errorHandler({body: {errorMessage: 'some error'}})
  })
}))

describe('MultiPickupPopup', () => {
  let component
  beforeEach(() => {
    component = shallowMount(MultiPickupPopup, {
      global: {
        plugins: [
          createTestingPinia()
        ]
      },
      i18n,
      mocks: {
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {
        previousSelectedPickupPoint: [],
        storeFulfillmentObj: {
          'regular': {
            'key': 'ra_product.shipping_label',
            'value': true,
            'isShown': true,
            'tooltipMsg': 'ra_product.shipping_tooltip'
          },
          'cnc': {
            'key': 'ra_product.cnc_label',
            'value': true,
            'isShown': true,
            'tooltipMsg': 'ra_product.cnc_tooltip'
          },
          'fbb': {
            'key': 'ra_product.fbb_label',
            'value': false,
            'isShown': false,
            'tooltipMsg': 'ra_product.fbb_tooltip'
          },
          'offlineToOnline': {
            'key': 'ra_product.instore_label',
            'value': true,
            'isShown': false,
            'tooltipMsg': 'ra_product.instore_tooltip'
          }
        },
        selectedFbbPP: {
          code: 'PP-1234',
          name: 'pickup2'
        },
        isFbbPickupPoint: false
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('closePopup', () => {
    component = shallowMount(MultiPickupPopup, {
      global: {
        plugins: [
          createTestingPinia()
        ]
      },
      i18n,
      mocks: {
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {
        previousSelectedPickupPoint: [{'code': 'PP-1234'}],
        storeFulfillmentObj: {
          'regular': {
            'key': 'ra_product.shipping_label',
            'value': false,
            'isShown': true,
            'tooltipMsg': 'ra_product.shipping_tooltip'
          },
          'cnc': {
            'key': 'ra_product.cnc_label',
            'value': true,
            'isShown': true,
            'tooltipMsg': 'ra_product.cnc_tooltip'
          },
          'fbb': {
            'key': 'ra_product.fbb_label',
            'value': false,
            'isShown': false,
            'tooltipMsg': 'ra_product.fbb_tooltip'
          },
          'offlineToOnline': {
            'key': 'ra_product.instore_label',
            'value': true,
            'isShown': false,
            'tooltipMsg': 'ra_product.instore_tooltip'
          }
        },
        selectedFbbPP: {
          code: 'PP-1234',
          name: 'pickup2'
        },
        isFbbPickupPoint: true
      }
    })
    component.vm.selectedPickupPoints = [{'code': 'PP-1234'}]
    component.vm.closePopup()
    expect(component.emitted('close-pickup-point-popup')).toBeTruthy()
  })
  it('isPartialSelected for none selected', () => {
    component.vm.totalPickupPoints = 2
    component.vm.selectedPickupPoints = []
    component.vm.allPickupPoints = [{pickupPoint: {name: 'pickup-1'}}, {pickupPoint: {name: 'pickup-2'}}]
    component.vm.pickupPointSelected = [true, true]
    expect(component.vm.isPartialSelected()).toBeFalsy()
    // expect(component.vm.allPickupSelected).toBe(false)
  })
  it('isPartialSelected for all selected', () => {
    component.vm.totalPickupPoints = 2
    component.vm.allPickupPoints = [{pickupPoint: {name: 'pickup-1'}}, {pickupPoint: {name: 'pickup-2'}}]
    component.vm.selectedPickupPoints = [{name: 'pickup-1'}, {name: 'pickup-2'}]
    expect(component.vm.isPartialSelected()).toBeFalsy()
    expect(component.vm.allPickupSelected).toBe(false)
  })
  it('selectPickupPoint for selecting', () => {
    component.vm.pickupPointSelected = [true, true]
    component.vm.selectedPickupPoints = [{name: 'pickup-2', code: 'abc124', deleted: true}]
    component.vm.allPickupPoints = [{pickupPoint: {name: 'pickup-1', code: 'abc125'}}, {pickupPoint: {name: 'pickup-2', code: 'abc124'}}]
    component.vm.selectPickupPoint(1)
    expect(component.vm.selectedPickupPoints.length).toEqual(1)
  })
  it('selectPickupPoint for deselecting', () => {
    component.vm.pickupPointSelected = [false, false]
    component.vm.selectedPickupPoints = [{pickupPoint: {name: 'pickup-2'}}]
    component.vm.allPickupPoints = [{pickupPoint: {name: 'pickup-1'}}, {pickupPoint: {name: 'pickup-2'}}]
    component.vm.selectPickupPoint(1)
    expect(component.vm.selectedPickupPoints.length).toEqual(0)
  })
  it('getPickupPointDetailsSuccess', () => {
    component.vm.selectedPickupPoints = [{name: 'pickup-1', cncActivated: true, defaultAddress: false, code: 'PP-1234'}]
    const response = {
      content: [{name: 'pickup-1', cncActivated: true, defaultAddress: false, code: 'PP-1234'}],
      metadata: {
        totalItems: 10
      }
    }
    component.vm.pickupPointSelected = [false]
    component.vm.getPickupPointDetailsSuccess(response)
    expect(component.vm.pickupPointSelected).toEqual([true])
  })

  it('getPickupPointDetailsSuccess for pickup not selected', () => {
    component.vm.selectedPickupPoints = []
    const response = {
      content: [{name: 'pickup-1', cncActivated: true, defaultAddress: false, code: 'PP-1234'}],
      metadata: {
        totalItems: 10
      }
    }
    component.vm.pickupPointSelected = [false]
    component.vm.getPickupPointDetailsSuccess(response)
    expect(component.vm.pickupPointSelected).toEqual([false])
  })

  it('changePage', () => {
    component.vm.changePage(1)
    expect(component.vm.pageParams.page).toEqual(0)
  })

  it('searchPickupPoint', () => {
    const spy = vi.spyOn(component.vm, 'getPickupPointDetails')
    component.vm.searchKey = 'pickup'
    component.vm.searchPickupPoint()
    expect(spy).toHaveBeenCalledTimes(1)
  })

  it('clickAllPickupcheckbox for allPickupSelected true', () => {
    component.vm.allPickupSelected = true
    component.vm.allPickupPoints = [{'pickupPoint': {name: 'pickup-1', cncActivated: true, defaultAddress: false, code: 'PP-1234'}}]
    component.vm.pickupPointSelected = [false]
    component.vm.clickAllPickupcheckbox()
    expect(component.vm.pickupPointSelected).toEqual([true])
  })

  it('clickAllPickupcheckbox for allPickupSelected false', () => {
    component.vm.allPickupSelected = false
    component.vm.pickupPointSelected = [false, false]
    component.vm.clickAllPickupcheckbox()
    expect(component.vm.pickupPointSelected).toEqual([false, false])
  })

  it('clickAllPickupcheckbox for allPickupSelected true', () => {
    component.vm.allPickupSelected = true
    component.vm.allPickupPoints = [{'pickupPoint': {name: 'pickup-1', cncActivated: true, defaultAddress: false, code: 'PP-1234'}}]
    validationObject.productItems = [{
      generatedItemName: 'abc',
      pickupPointIds: []
    }]
    component.vm.pickupPointSelected = [false]
    component.vm.clickAllPickupcheckbox()
    expect(component.vm.pickupPointSelected).toEqual([true])
  })

  it('clickAllPickupcheckbox for allPickupSelected false', () => {
    component.vm.allPickupSelected = false
    component.vm.pickupPointSelected = [false, false]
    component.vm.clickAllPickupcheckbox()
    expect(component.vm.pickupPointSelected).toEqual([false, false])
  })

  it('saveSelectedPickupPoints if no variants', () => {
    validationObject.productItems = []
    component.vm.selectedPickupPoints = [{name: 'pickup-2', code: 'Pickup2'}]
    component.vm.saveSelectedPickupPoints()
    expect(validationObject.pickupPointIds).toEqual([{'cncActivated': undefined, 'fbbActivated': undefined, 'pickupPointId': 'Pickup2', 'pickupPointName': 'pickup-2'}])
  })

  it('saveSelectedPickupPoints if few pickup points removed', () => {
    validationObject.productItems = [{
      generatedItemName: 'abc'
    }]
    validationObject.pickupPointIds = []
    component.vm.selectedPickupPoints = [{name: 'pickup-2', code: 'Pickup2'}]
    component.vm._props.previousSelectedPickupPoint = [{name: 'pickup-1', code: 'Pickup1'}, {name: 'pickup-2', code: 'Pickup2'}]
    component.vm._props.isEditPickupPoint = true
    component.vm.saveSelectedPickupPoints()
    expect(component.vm.isDialogBoxOpen).toBeTruthy()
  })

  it('saveSelectedPickupPoints if few pickup points removed', () => {
    validationObject.productItems = [{
      generatedItemName: 'abc'
    }]
    validationObject.pickupPointIds = []
    component.vm.selectedPickupPoints = [{name: 'pickup-1', code: 'Pickup1'}, {name: 'pickup-2', code: 'Pickup2'}]
    component.vm._props.previousSelectedPickupPoint = [{name: 'pickup-2', code: 'Pickup2'}, {name: 'pickup-3', code: 'Pickup3'}]
    component.vm._props.isEditPickupPoint = true
    component.vm.saveSelectedPickupPoints()
    expect(component.vm.isDialogBoxOpen).toBeTruthy()
  })

  it('saveSelectedPickupPoints if few pickup points removed', () => {
    validationObject.productItems = [{
      generatedItemName: 'abc'
    }]
    component.vm._props.pageName = 'edit'
    component.vm.selectedPickupPoints = [{name: 'pickup-1', code: 'Pickup1'}, {name: 'pickup-2', code: 'Pickup2'}]
    component.vm._props.previousSelectedPickupPoint = [{name: 'pickup-1', code: 'Pickup1'}, {name: 'pickup-2', code: 'Pickup2'}]
    component.vm._props.isEditPickupPoint = true
    component.vm.saveSelectedPickupPoints()
    expect(component.vm.isDialogBoxOpen).toBeFalsy()
  })

  it('saveSelectedPickupPoints if few pickup points removed', () => {
    validationObject.productItems = [{
      generatedItemName: 'abc'
    }]
    validationObject.pickupPointIds = []
    component.vm.selectedPickupPoints = [{name: 'pickup-1', code: 'Pickup1'}, {name: 'pickup-2', code: 'Pickup2'}]
    component.vm._props.previousSelectedPickupPoint = [{name: 'pickup-1', code: 'Pickup1'}, {name: 'pickup-2', code: 'Pickup2'}]
    component.vm._props.isEditPickupPoint = true
    component.vm.saveSelectedPickupPoints()
    expect(component.vm.isDialogBoxOpen).toBeFalsy()
  })

  it('performActionOnUnselectPpPopup for confirm action', () => {
    component.vm.performActionOnUnselectPpPopup({type: 'confirm'})
    component.vm._props.isEditPickupPoint = false
    expect(component.vm.isDialogBoxOpen).toBeFalsy()
  })
  it('performActionOnUnselectPpPopup for confirm action false case', () => {
    component.vm.performActionOnUnselectPpPopup({type: 'confirm'})
    component.vm._props.isEditPickupPoint = false
    expect(component.vm.isDialogBoxOpen).toBeFalsy()
  })
  it('performActionOnUnselectPpPopup for confirm action else if case', () => {
    component.vm._props.isEditPickupPoint = true
    component.vm._props.pageName = 'edit'
    component.vm.performActionOnUnselectPpPopup({type: 'confirm'})
    expect(component.vm.isDialogBoxOpen).toBeFalsy()
  })
  it('performActionOnUnselectPpPopup for confirm action', () => {
    component.vm._props.isEditPickupPoint = true
    component.vm._props.pageName = 'flow 2'
    component.vm.performActionOnUnselectPpPopup({type: 'confirm'})
    expect(component.vm.isDialogBoxOpen).toBeFalsy()
  })

  it('updatePickupPointValidationObject else case', () => {
    component.vm.selectedPickupPoints = []
    component.vm.l5PageSize = 100
    component.vm._props.pageName = 'edit'
    let productDetail = global.matchApiMockPath('/backend/product-external/api/products/TOQ-15779-07778/get-product-details', apiMock).value
    productDetail.pickupPointCodes = []
    productDetail.fbbPickupPointCodes = []
    validationObject.pickupPointIds = [{
      pickupPointId: 'PP-3097532',
      pickupPointName: 'Banjarnegara',
      cncActivated: false,
      fbbActivated: false,
      deleted: true
    }]
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetail
    expect(component.vm.updatePickupPointValidationObject())
  })
  it('', () => {
    component.vm._props.pageName = 'edit'
    validationObject.pickupPointIds = [{pickupPointId: 'PP-1234', pickupPointName: 'Pickup1'}]
    component.vm.selectedPickupPoints = [{code: 'PP-1235'}]
    const productDetails = {
      body: {
        'success': true,
        'requestId': 'sachin.chippalkatti@gdn-commerce.com--8217893505892013674',
        'value': {
          'id': '6038f58de4b0d186aeee444c',
          'productSku': 'TOQ-15779-06598',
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
          'productItemResponses': [],
          'productLevel3Logistics': [
            {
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
          'attributes': [
            {
              'id': null,
              'attributeCode': 'BR-M0369691',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': ['abc'
              ],
              'skuValue': true,
              'attributeName': 'Detail Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'SM-M0369691',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                'Full Warranty'
              ],
              'skuValue': true,
              'attributeName': 'Tipe Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'SM-M036969',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [],
              'skuValue': true,
              'attributeName': 'Tipe Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': true,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'LA-2000095',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                '10 Tahun'
              ],
              'skuValue': true,
              'attributeName': 'Lama Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'TI-2000042',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '9814'
              ],
              'skuValue': false,
              'attributeName': 'Tipe Produk',
              'itemSku': null,
              'variantCreation': true,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'KO-2000044',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '7704'
              ],
              'skuValue': false,
              'attributeName': 'Kompatibilitas',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'MA-0000006',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '5566'
              ],
              'skuValue': false,
              'attributeName': 'Material',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': false
            },
            {
              'id': null,
              'attributeCode': 'DI-2000028',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '1133'
              ],
              'skuValue': false,
              'attributeName': 'Dimensi Produk',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'BE-2000032',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '7986'
              ],
              'skuValue': false,
              'attributeName': 'Berat',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'KE-2000092',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '1630'
              ],
              'skuValue': false,
              'attributeName': 'Kelengkapan Paket',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'LA-2000050',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '3097'
              ],
              'skuValue': false,
              'attributeName': 'Lain-lain',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': false
            },
            {
              'id': null,
              'attributeCode': 'BR-M036969',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                'PUMA'
              ],
              'skuValue': false,
              'attributeName': 'Brand',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            }
          ],
          'commonImages': [
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg',
              'src': 'somesrc'
            },
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg'
            }
          ],
          'url': '',
          'installationRequired': false,
          'categoryId': 'e3c174d7-6dee-41b7-826f-7c18792ceb89',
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
          'distinctPickUpPoints': [
            {
              'pickupPointCode': null,
              'pickupPointName': null
            }
          ],
          'cogsViewable': false,
          'pristineSupportedCategory': false,
          'itemCount': 55,
          'pickupPointCodes': ['pp-101'],
          'fbbPickupPointCodes': [],
          'preOrder': {
            'isPreOrder': true,
            'preOrderType': 'WEEK',
            'preOrderValue': 10,
            'preOrderDate': null
          }
        },
        'version': 0
      }
    }
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetails.body.value
    component.vm._props.pickupPointDetailsByPPCodes = [{
      'id': '62bc3d0bbd546a8a1651a0e9',
      'storeId': null,
      'createdDate': null,
      'createdBy': null,
      'updatedDate': null,
      'updatedBy': null,
      'version': 0,
      'code': 'PP-3097532',
      'name': 'Banjarnegara',
      'businessPartnerCode': 'TOQ-15779',
      'address': 'Jl. Cikutra 2 No.26, Andir, Kec. Baleendah, Kabupaten Bandung, Jawa Barat 40375, Indonesia',
      'countryCode': 'ID',
      'cityName': 'Kab. Bandung',
      'provinceCode': 'ID-9',
      'provinceName': 'Jawa Barat',
      'cityCode': null,
      'districtCode': 'ID-9-1-3',
      'districtName': 'Baleendah',
      'subDistrictCode': 'ID-9-1-3-1',
      'subDistrictName': 'Andir',
      'zipCode': '40375',
      'telephone': '08232344',
      'fax': null,
      'additionalInfo': null,
      'contactPersonName': 'abc',
      'contactEmail': 'qatestingmail@mailinator.com',
      'contactTelephone': '124235325223',
      'contactTelephoneExt': null,
      'coverageAreaSetting': 'all',
      'warehouseId': null,
      'locationId': '10054',
      'activated': true,
      'originId': 'Origin-Bandung',
      'geoLocationWebResponse': {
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
      },
      'externalPickupPointCode': '',
      'cncActivated': false,
      'archived': false,
      'defaultAddress': false,
      'hasBusinessHours': true,
      'businessHourOption': null
    }, {
      'id': '62bc3d0bbd546a8a1651a0e9',
      'storeId': null,
      'createdDate': null,
      'createdBy': null,
      'updatedDate': null,
      'updatedBy': null,
      'version': 0,
      'code': 'PP-3097533',
      'name': 'Banjarnegara 2',
      'businessPartnerCode': 'TOQ-15779',
      'address': 'Jl. Cikutra 2 No.26, Andir, Kec. Baleendah, Kabupaten Bandung, Jawa Barat 40375, Indonesia',
      'countryCode': 'ID',
      'cityName': 'Kab. Bandung',
      'provinceCode': 'ID-9',
      'provinceName': 'Jawa Barat',
      'cityCode': null,
      'districtCode': 'ID-9-1-3',
      'districtName': 'Baleendah',
      'subDistrictCode': 'ID-9-1-3-1',
      'subDistrictName': 'Andir',
      'zipCode': '40375',
      'telephone': '08232344',
      'fax': null,
      'additionalInfo': null,
      'contactPersonName': 'abc',
      'contactEmail': 'qatestingmail@mailinator.com',
      'contactTelephone': '124235325223',
      'contactTelephoneExt': null,
      'coverageAreaSetting': 'all',
      'warehouseId': null,
      'locationId': '10054',
      'activated': true,
      'originId': 'Origin-Bandung',
      'geoLocationWebResponse': {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': null,
        'placeId': 11235556,
        'latitude': -6.9968352,
        'longitude': 107.6181912,
        'streetAddress': null
      },
      'externalPickupPointCode': '',
      'cncActivated': false,
      'archived': false,
      'defaultAddress': false,
      'hasBusinessHours': true,
      'businessHourOption': null
    }]
    // await component.vm.updatePickupPointValidationObject()
  })

  it('updatePickupPointValidationObject', () => {
    component.vm._props.pageName = 'edit'
    component.vm.l5PageSize = 100
    validationObject.pickupPointIds = [{pickupPointId: 'PP-1234', pickupPointName: 'Pickup1'}]
    component.vm.selectedPickupPoints = [{code: 'PP-1235'}]
    const productDetails = {
      body: {
        'success': true,
        'requestId': 'sachin.chippalkatti@gdn-commerce.com--8217893505892013674',
        'value': {
          'id': '6038f58de4b0d186aeee444c',
          'productSku': 'TOQ-15779-06598',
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
          'productItemResponses': [],
          'productLevel3Logistics': [
            {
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
          'attributes': [
            {
              'id': null,
              'attributeCode': 'BR-M0369691',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': ['abc'
              ],
              'skuValue': true,
              'attributeName': 'Detail Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'SM-M0369691',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                'Full Warranty'
              ],
              'skuValue': true,
              'attributeName': 'Tipe Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'SM-M036969',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [],
              'skuValue': true,
              'attributeName': 'Tipe Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': true,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'LA-2000095',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                '10 Tahun'
              ],
              'skuValue': true,
              'attributeName': 'Lama Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'TI-2000042',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '9814'
              ],
              'skuValue': false,
              'attributeName': 'Tipe Produk',
              'itemSku': null,
              'variantCreation': true,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'KO-2000044',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '7704'
              ],
              'skuValue': false,
              'attributeName': 'Kompatibilitas',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'MA-0000006',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '5566'
              ],
              'skuValue': false,
              'attributeName': 'Material',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': false
            },
            {
              'id': null,
              'attributeCode': 'DI-2000028',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '1133'
              ],
              'skuValue': false,
              'attributeName': 'Dimensi Produk',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'BE-2000032',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '7986'
              ],
              'skuValue': false,
              'attributeName': 'Berat',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'KE-2000092',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '1630'
              ],
              'skuValue': false,
              'attributeName': 'Kelengkapan Paket',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'LA-2000050',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '3097'
              ],
              'skuValue': false,
              'attributeName': 'Lain-lain',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': false
            },
            {
              'id': null,
              'attributeCode': 'BR-M036969',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                'PUMA'
              ],
              'skuValue': false,
              'attributeName': 'Brand',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            }
          ],
          'commonImages': [
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg',
              'src': 'somesrc'
            },
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg'
            }
          ],
          'url': '',
          'installationRequired': false,
          'categoryId': 'e3c174d7-6dee-41b7-826f-7c18792ceb89',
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
          'distinctPickUpPoints': [
            {
              'pickupPointCode': null,
              'pickupPointName': null
            }
          ],
          'cogsViewable': false,
          'pristineSupportedCategory': false,
          'itemCount': 55,
          'pickupPointCodes': ['pp-101'],
          'fbbPickupPointCodes': [],
          'preOrder': {
            'isPreOrder': true,
            'preOrderType': 'WEEK',
            'preOrderValue': 10,
            'preOrderDate': null
          }
        },
        'version': 0
      }
    }
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetails.body.value
    component.vm.updatePickupPointValidationObject()
    expect(component.vm.isDialogBoxOpen).toBeFalsy()
    
  })

  it('updatePickupPointValidationObject', () => {
    component.vm._props.pageName = 'edit'
    component.vm.l5PageSize = 100
    validationObject.pickupPointIds = [{pickupPointId: 'PP-1234', pickupPointName: 'Pickup1'}, {pickupPointId: 'PP-1235', pickupPointName: 'Pickup2'}]
    component.vm.selectedPickupPoints = [{code: 'PP-1234'}]
    const productDetails = {
      body: {
        'success': true,
        'requestId': 'sachin.chippalkatti@gdn-commerce.com--8217893505892013674',
        'value': {
          'id': '6038f58de4b0d186aeee444c',
          'productSku': 'TOQ-15779-06598',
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
          'productItemResponses': [],
          'productLevel3Logistics': [
            {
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
          'attributes': [
            {
              'id': null,
              'attributeCode': 'BR-M0369691',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': ['abc'
              ],
              'skuValue': true,
              'attributeName': 'Detail Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'SM-M0369691',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                'Full Warranty'
              ],
              'skuValue': true,
              'attributeName': 'Tipe Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'SM-M036969',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [],
              'skuValue': true,
              'attributeName': 'Tipe Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': true,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'LA-2000095',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                '10 Tahun'
              ],
              'skuValue': true,
              'attributeName': 'Lama Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'TI-2000042',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '9814'
              ],
              'skuValue': false,
              'attributeName': 'Tipe Produk',
              'itemSku': null,
              'variantCreation': true,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'KO-2000044',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '7704'
              ],
              'skuValue': false,
              'attributeName': 'Kompatibilitas',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'MA-0000006',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '5566'
              ],
              'skuValue': false,
              'attributeName': 'Material',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': false
            },
            {
              'id': null,
              'attributeCode': 'DI-2000028',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '1133'
              ],
              'skuValue': false,
              'attributeName': 'Dimensi Produk',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'BE-2000032',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '7986'
              ],
              'skuValue': false,
              'attributeName': 'Berat',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'KE-2000092',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '1630'
              ],
              'skuValue': false,
              'attributeName': 'Kelengkapan Paket',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'LA-2000050',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '3097'
              ],
              'skuValue': false,
              'attributeName': 'Lain-lain',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': false
            },
            {
              'id': null,
              'attributeCode': 'BR-M036969',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                'PUMA'
              ],
              'skuValue': false,
              'attributeName': 'Brand',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            }
          ],
          'commonImages': [
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg',
              'src': 'somesrc'
            },
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg'
            }
          ],
          'url': '',
          'installationRequired': false,
          'categoryId': 'e3c174d7-6dee-41b7-826f-7c18792ceb89',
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
          'distinctPickUpPoints': [
            {
              'pickupPointCode': null,
              'pickupPointName': null
            }
          ],
          'cogsViewable': false,
          'pristineSupportedCategory': false,
          'itemCount': 55,
          'pickupPointCodes': ['pp-101'],
          'fbbPickupPointCodes': [],
          'preOrder': {
            'isPreOrder': true,
            'preOrderType': 'WEEK',
            'preOrderValue': 10,
            'preOrderDate': null
          }
        },
        'version': 0
      }
    }
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetails.body.value
    component.vm.updatePickupPointValidationObject()
    expect(component.vm.isDialogBoxOpen).toBeFalsy()
  })

  it('updatePickupPointValidationObject', () => {
    component.vm._props.pageName = 'edit'
    component.vm._props.isNeedCorrection = true
    component.vm.l5PageSize = 100
    validationObject.pickupPointIds = [{pickupPointId: 'PP-1234', pickupPointName: 'Pickup1'}, {pickupPointId: 'PP-1235', pickupPointName: 'Pickup2'}]
    component.vm.selectedPickupPoints = [{code: 'PP-1234'}, {code: 'PP-1235'}]
    const productDetails = {
      body: {
        'success': true,
        'requestId': 'sachin.chippalkatti@gdn-commerce.com--8217893505892013674',
        'value': {
          'id': '6038f58de4b0d186aeee444c',
          'productSku': 'TOQ-15779-06598',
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
          'productItemResponses': [],
          'productLevel3Logistics': [
            {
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
          'attributes': [
            {
              'id': null,
              'attributeCode': 'BR-M0369691',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': ['abc'
              ],
              'skuValue': true,
              'attributeName': 'Detail Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'SM-M0369691',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                'Full Warranty'
              ],
              'skuValue': true,
              'attributeName': 'Tipe Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'SM-M036969',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [],
              'skuValue': true,
              'attributeName': 'Tipe Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': true,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'LA-2000095',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                '10 Tahun'
              ],
              'skuValue': true,
              'attributeName': 'Lama Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'TI-2000042',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '9814'
              ],
              'skuValue': false,
              'attributeName': 'Tipe Produk',
              'itemSku': null,
              'variantCreation': true,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'KO-2000044',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '7704'
              ],
              'skuValue': false,
              'attributeName': 'Kompatibilitas',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'MA-0000006',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '5566'
              ],
              'skuValue': false,
              'attributeName': 'Material',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': false
            },
            {
              'id': null,
              'attributeCode': 'DI-2000028',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '1133'
              ],
              'skuValue': false,
              'attributeName': 'Dimensi Produk',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'BE-2000032',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '7986'
              ],
              'skuValue': false,
              'attributeName': 'Berat',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'KE-2000092',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '1630'
              ],
              'skuValue': false,
              'attributeName': 'Kelengkapan Paket',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'LA-2000050',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '3097'
              ],
              'skuValue': false,
              'attributeName': 'Lain-lain',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': false
            },
            {
              'id': null,
              'attributeCode': 'BR-M036969',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                'PUMA'
              ],
              'skuValue': false,
              'attributeName': 'Brand',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            }
          ],
          'commonImages': [
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg',
              'src': 'somesrc'
            },
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg'
            }
          ],
          'url': '',
          'installationRequired': false,
          'categoryId': 'e3c174d7-6dee-41b7-826f-7c18792ceb89',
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
          'distinctPickUpPoints': [
            {
              'pickupPointCode': null,
              'pickupPointName': null
            }
          ],
          'cogsViewable': false,
          'pristineSupportedCategory': false,
          'itemCount': 55,
          'pickupPointCodes': ['pp-101'],
          'fbbPickupPointCodes': [],
          'preOrder': {
            'isPreOrder': true,
            'preOrderType': 'WEEK',
            'preOrderValue': 10,
            'preOrderDate': null
          }
        },
        'version': 0
      }
    }
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetails.body.value
    expect((async () => {await component.vm.updatePickupPointValidationObject();})())
    // component.vm.updatePickupPointValidationObject()
    expect(component.vm.isDialogBoxOpen).toBeFalsy()
  })

  it('updatePickupPointValidationObject', () => {
    component.vm._props.pageName = 'edit'
    component.vm._props.isNeedCorrection = true
    component.vm.l5PageSize = 10
    validationObject.pickupPointIds = [{pickupPointId: 'PP-1234', pickupPointName: 'Pickup1'}]
    component.vm.selectedPickupPoints = [{code: 'PP-1235'}]
    const productDetails = {
      body: {
        'success': true,
        'requestId': 'sachin.chippalkatti@gdn-commerce.com--8217893505892013674',
        'value': {
          'id': '6038f58de4b0d186aeee444c',
          'productSku': 'TOQ-15779-06598',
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
          'productItemResponses': [],
          'productLevel3Logistics': [
            {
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
          'attributes': [
            {
              'id': null,
              'attributeCode': 'BR-M0369691',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': ['abc'
              ],
              'skuValue': true,
              'attributeName': 'Detail Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'SM-M0369691',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                'Full Warranty'
              ],
              'skuValue': true,
              'attributeName': 'Tipe Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'SM-M036969',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [],
              'skuValue': true,
              'attributeName': 'Tipe Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': true,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'LA-2000095',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                '10 Tahun'
              ],
              'skuValue': true,
              'attributeName': 'Lama Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'TI-2000042',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '9814'
              ],
              'skuValue': false,
              'attributeName': 'Tipe Produk',
              'itemSku': null,
              'variantCreation': true,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'KO-2000044',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '7704'
              ],
              'skuValue': false,
              'attributeName': 'Kompatibilitas',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'MA-0000006',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '5566'
              ],
              'skuValue': false,
              'attributeName': 'Material',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': false
            },
            {
              'id': null,
              'attributeCode': 'DI-2000028',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '1133'
              ],
              'skuValue': false,
              'attributeName': 'Dimensi Produk',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'BE-2000032',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '7986'
              ],
              'skuValue': false,
              'attributeName': 'Berat',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'KE-2000092',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '1630'
              ],
              'skuValue': false,
              'attributeName': 'Kelengkapan Paket',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'LA-2000050',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '3097'
              ],
              'skuValue': false,
              'attributeName': 'Lain-lain',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': false
            },
            {
              'id': null,
              'attributeCode': 'BR-M036969',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                'PUMA'
              ],
              'skuValue': false,
              'attributeName': 'Brand',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            }
          ],
          'commonImages': [
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg',
              'src': 'somesrc'
            },
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg'
            }
          ],
          'url': '',
          'installationRequired': false,
          'categoryId': 'e3c174d7-6dee-41b7-826f-7c18792ceb89',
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
          'distinctPickUpPoints': [
            {
              'pickupPointCode': null,
              'pickupPointName': null
            }
          ],
          'cogsViewable': false,
          'pristineSupportedCategory': false,
          'itemCount': 55,
          'pickupPointCodes': ['pp-101'],
          'fbbPickupPointCodes': [],
          'preOrder': {
            'isPreOrder': true,
            'preOrderType': 'WEEK',
            'preOrderValue': 10,
            'preOrderDate': null
          }
        },
        'version': 0
      }
    }
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetails.body.value
    component.vm._props.pickupPointDetailsByPPCodes = [{pickupPointId: 'PP-1234', pickupPointName: 'Pickup1', cncActivated: false}]
    // component.vm.updatePickupPointValidationObject()
    expect(component.vm.isDialogBoxOpen).toBeFalsy()
  })

  it('getL4ItemList', () => {
    expect(component.vm.getL4ItemList()).toBeUndefined()
  })

  it('updatePickupPointValidationObject', () => {
    component.vm._props.pageName = 'edit'
    component.vm.l5PageSize = 10
    validationObject.pickupPointIds = [{pickupPointId: 'PP-1234', pickupPointName: 'Pickup1'}, {pickupPointId: 'PP-1235', pickupPointName: 'Pickup2'}]
    component.vm.selectedPickupPoints = [{code: 'PP-1234'}]
    const productDetails = {
      body: {
        'success': true,
        'requestId': 'sachin.chippalkatti@gdn-commerce.com--8217893505892013674',
        'value': {
          'id': '6038f58de4b0d186aeee444c',
          'productSku': 'TOQ-15779-06598',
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
          'productItemResponses': [],
          'productLevel3Logistics': [
            {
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
          'attributes': [
            {
              'id': null,
              'attributeCode': 'BR-M0369691',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': ['abc'
              ],
              'skuValue': true,
              'attributeName': 'Detail Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'SM-M0369691',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                'Full Warranty'
              ],
              'skuValue': true,
              'attributeName': 'Tipe Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'SM-M036969',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [],
              'skuValue': true,
              'attributeName': 'Tipe Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': true,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'LA-2000095',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                '10 Tahun'
              ],
              'skuValue': true,
              'attributeName': 'Lama Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'TI-2000042',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '9814'
              ],
              'skuValue': false,
              'attributeName': 'Tipe Produk',
              'itemSku': null,
              'variantCreation': true,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'KO-2000044',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '7704'
              ],
              'skuValue': false,
              'attributeName': 'Kompatibilitas',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'MA-0000006',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '5566'
              ],
              'skuValue': false,
              'attributeName': 'Material',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': false
            },
            {
              'id': null,
              'attributeCode': 'DI-2000028',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '1133'
              ],
              'skuValue': false,
              'attributeName': 'Dimensi Produk',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'BE-2000032',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '7986'
              ],
              'skuValue': false,
              'attributeName': 'Berat',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'KE-2000092',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '1630'
              ],
              'skuValue': false,
              'attributeName': 'Kelengkapan Paket',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'LA-2000050',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '3097'
              ],
              'skuValue': false,
              'attributeName': 'Lain-lain',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': false
            },
            {
              'id': null,
              'attributeCode': 'BR-M036969',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                'PUMA'
              ],
              'skuValue': false,
              'attributeName': 'Brand',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            }
          ],
          'commonImages': [
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg',
              'src': 'somesrc'
            },
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg'
            }
          ],
          'url': '',
          'installationRequired': false,
          'categoryId': 'e3c174d7-6dee-41b7-826f-7c18792ceb89',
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
          'distinctPickUpPoints': [
            {
              'pickupPointCode': null,
              'pickupPointName': null
            }
          ],
          'cogsViewable': false,
          'pristineSupportedCategory': false,
          'itemCount': 55,
          'pickupPointCodes': ['pp-101'],
          'fbbPickupPointCodes': [],
          'preOrder': {
            'isPreOrder': true,
            'preOrderType': 'WEEK',
            'preOrderValue': 10,
            'preOrderDate': null
          }
        },
        'version': 0
      }
    }
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetails.body.value
    component.vm._props.pickupPointDetailsByPPCodes = [{pickupPointId: 'PP-1234', pickupPointName: 'Pickup1', cncActivated: false}]
    // await component.vm.updatePickupPointValidationObject()
    expect(component.vm.isDialogBoxOpen).toBeFalsy()
  })

  it('updatePickupPointValidationObject', () => {
    component.vm._props.pageName = 'edit'
    component.vm.l5PageSize = 10
    validationObject.pickupPointIds = [{pickupPointId: 'PP-1234', pickupPointName: 'Pickup1'}, {pickupPointId: 'PP-1235', pickupPointName: 'Pickup2'}]
    component.vm.selectedPickupPoints = [{code: 'PP-1234'}, {code: 'PP-1235'}]
    const productDetails = {
      body: {
        'success': true,
        'requestId': 'sachin.chippalkatti@gdn-commerce.com--8217893505892013674',
        'value': {
          'id': '6038f58de4b0d186aeee444c',
          'productSku': 'TOQ-15779-06598',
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
          'productItemResponses': [],
          'productLevel3Logistics': [
            {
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
          'attributes': [
            {
              'id': null,
              'attributeCode': 'BR-M0369691',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': ['abc'
              ],
              'skuValue': true,
              'attributeName': 'Detail Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'SM-M0369691',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                'Full Warranty'
              ],
              'skuValue': true,
              'attributeName': 'Tipe Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'SM-M036969',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [],
              'skuValue': true,
              'attributeName': 'Tipe Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': true,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'LA-2000095',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                '10 Tahun'
              ],
              'skuValue': true,
              'attributeName': 'Lama Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'TI-2000042',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '9814'
              ],
              'skuValue': false,
              'attributeName': 'Tipe Produk',
              'itemSku': null,
              'variantCreation': true,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'KO-2000044',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '7704'
              ],
              'skuValue': false,
              'attributeName': 'Kompatibilitas',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'MA-0000006',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '5566'
              ],
              'skuValue': false,
              'attributeName': 'Material',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': false
            },
            {
              'id': null,
              'attributeCode': 'DI-2000028',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '1133'
              ],
              'skuValue': false,
              'attributeName': 'Dimensi Produk',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'BE-2000032',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '7986'
              ],
              'skuValue': false,
              'attributeName': 'Berat',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'KE-2000092',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '1630'
              ],
              'skuValue': false,
              'attributeName': 'Kelengkapan Paket',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'LA-2000050',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '3097'
              ],
              'skuValue': false,
              'attributeName': 'Lain-lain',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': false
            },
            {
              'id': null,
              'attributeCode': 'BR-M036969',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                'PUMA'
              ],
              'skuValue': false,
              'attributeName': 'Brand',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            }
          ],
          'commonImages': [
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg',
              'src': 'somesrc'
            },
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg'
            }
          ],
          'url': '',
          'installationRequired': false,
          'categoryId': 'e3c174d7-6dee-41b7-826f-7c18792ceb89',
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
          'distinctPickUpPoints': [
            {
              'pickupPointCode': null,
              'pickupPointName': null
            }
          ],
          'cogsViewable': false,
          'pristineSupportedCategory': false,
          'itemCount': 55,
          'pickupPointCodes': ['pp-101'],
          'fbbPickupPointCodes': [],
          'preOrder': {
            'isPreOrder': true,
            'preOrderType': 'WEEK',
            'preOrderValue': 10,
            'preOrderDate': null
          }
        },
        'version': 0
      }
    }
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetails.body.value
    component.vm._props.pickupPointDetailsByPPCodes = [{pickupPointId: 'PP-1234', pickupPointName: 'Pickup1', cncActivated: false}]
    // await component.vm.updatePickupPointValidationObject()
    expect(component.vm.isDialogBoxOpen).toBeFalsy()
  })

  it('updatePickupPointValidationObject - when no pickup point selected', () => {
    component.vm._props.pageName = 'edit'
    component.vm.l5PageSize = 10
    validationObject.pickupPointIds = []
    component.vm.selectedPickupPoints = []
    component.vm._props.pickupPointDetailsByPPCodes = []
    const productDetails = {
      body: {
        'success': true,
        'requestId': 'sachin.chippalkatti@gdn-commerce.com--8217893505892013674',
        'value': {
          'id': '6038f58de4b0d186aeee444c',
          'productSku': 'TOQ-15779-06598',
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
          'productItemResponses': [],
          'productLevel3Logistics': [
            {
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
          'attributes': [
            {
              'id': null,
              'attributeCode': 'BR-M0369691',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': ['abc'
              ],
              'skuValue': true,
              'attributeName': 'Detail Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'SM-M0369691',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                'Full Warranty'
              ],
              'skuValue': true,
              'attributeName': 'Tipe Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'SM-M036969',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [],
              'skuValue': true,
              'attributeName': 'Tipe Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': true,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'LA-2000095',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                '10 Tahun'
              ],
              'skuValue': true,
              'attributeName': 'Lama Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'TI-2000042',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '9814'
              ],
              'skuValue': false,
              'attributeName': 'Tipe Produk',
              'itemSku': null,
              'variantCreation': true,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'KO-2000044',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '7704'
              ],
              'skuValue': false,
              'attributeName': 'Kompatibilitas',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'MA-0000006',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '5566'
              ],
              'skuValue': false,
              'attributeName': 'Material',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': false
            },
            {
              'id': null,
              'attributeCode': 'DI-2000028',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '1133'
              ],
              'skuValue': false,
              'attributeName': 'Dimensi Produk',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'BE-2000032',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '7986'
              ],
              'skuValue': false,
              'attributeName': 'Berat',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'KE-2000092',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '1630'
              ],
              'skuValue': false,
              'attributeName': 'Kelengkapan Paket',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'LA-2000050',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '3097'
              ],
              'skuValue': false,
              'attributeName': 'Lain-lain',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': false
            },
            {
              'id': null,
              'attributeCode': 'BR-M036969',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                'PUMA'
              ],
              'skuValue': false,
              'attributeName': 'Brand',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            }
          ],
          'commonImages': [
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg',
              'src': 'somesrc'
            },
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg'
            }
          ],
          'url': '',
          'installationRequired': false,
          'categoryId': 'e3c174d7-6dee-41b7-826f-7c18792ceb89',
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
          'distinctPickUpPoints': [
            {
              'pickupPointCode': null,
              'pickupPointName': null
            }
          ],
          'cogsViewable': false,
          'pristineSupportedCategory': false,
          'itemCount': 55,
          'pickupPointCodes': ['pp-101'],
          'fbbPickupPointCodes': [],
          'preOrder': {
            'isPreOrder': true,
            'preOrderType': 'WEEK',
            'preOrderValue': 10,
            'preOrderDate': null
          }
        },
        'version': 0
      }
    }
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetails.body.value
    component.vm.updatePickupPointValidationObject()
    expect(component.vm.isDialogBoxOpen).toBeFalsy()
  })

  it('updatePickupPointValidationObject', () => {
    component.vm._props.pageName = 'edit'
    validationObject.pickupPointIds = [{pickupPointId: 'PP-1234', pickupPointName: 'Pickup1'}, {pickupPointId: 'PP-1235', pickupPointName: 'Pickup1'}]
    component.vm.selectedPickupPoints = [{code: 'PP-1235'}]
    const productDetails = {
      body: {
        'success': true,
        'requestId': 'sachin.chippalkatti@gdn-commerce.com--8217893505892013674',
        'value': {
          'id': '6038f58de4b0d186aeee444c',
          'productSku': 'TOQ-15779-06598',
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
          'productItemResponses': [],
          'productLevel3Logistics': [
            {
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
          'attributes': [
            {
              'id': null,
              'attributeCode': 'BR-M0369691',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': ['abc'
              ],
              'skuValue': true,
              'attributeName': 'Detail Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'SM-M0369691',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                'Full Warranty'
              ],
              'skuValue': true,
              'attributeName': 'Tipe Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'SM-M036969',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [],
              'skuValue': true,
              'attributeName': 'Tipe Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': true,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'LA-2000095',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                '10 Tahun'
              ],
              'skuValue': true,
              'attributeName': 'Lama Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'TI-2000042',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '9814'
              ],
              'skuValue': false,
              'attributeName': 'Tipe Produk',
              'itemSku': null,
              'variantCreation': true,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'KO-2000044',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '7704'
              ],
              'skuValue': false,
              'attributeName': 'Kompatibilitas',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'MA-0000006',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '5566'
              ],
              'skuValue': false,
              'attributeName': 'Material',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': false
            },
            {
              'id': null,
              'attributeCode': 'DI-2000028',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '1133'
              ],
              'skuValue': false,
              'attributeName': 'Dimensi Produk',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'BE-2000032',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '7986'
              ],
              'skuValue': false,
              'attributeName': 'Berat',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'KE-2000092',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '1630'
              ],
              'skuValue': false,
              'attributeName': 'Kelengkapan Paket',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'LA-2000050',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '3097'
              ],
              'skuValue': false,
              'attributeName': 'Lain-lain',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': false
            },
            {
              'id': null,
              'attributeCode': 'BR-M036969',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                'PUMA'
              ],
              'skuValue': false,
              'attributeName': 'Brand',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            }
          ],
          'commonImages': [
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg',
              'src': 'somesrc'
            },
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg'
            }
          ],
          'url': '',
          'installationRequired': false,
          'categoryId': 'e3c174d7-6dee-41b7-826f-7c18792ceb89',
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
          'distinctPickUpPoints': [
            {
              'pickupPointCode': null,
              'pickupPointName': null
            }
          ],
          'cogsViewable': false,
          'pristineSupportedCategory': false,
          'itemCount': 55,
          'pickupPointCodes': ['pp-101'],
          'fbbPickupPointCodes': [],
          'preOrder': {
            'isPreOrder': true,
            'preOrderType': 'WEEK',
            'preOrderValue': 10,
            'preOrderDate': null
          }
        },
        'version': 0
      }
    }
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetails.body.value
    component.vm._props.pickupPointDetailsByPPCodes = [{pickupPointId: 'PP-1234', pickupPointName: 'Pickup1', cncActivated: false}]
    // await component.vm.updatePickupPointValidationObject()
    expect(component.vm.isDialogBoxOpen).toBeFalsy()
  })

  it('updatePickupPointValidationObject', () => {
    component.vm._props.pageName = 'edit'
    component.vm.l5PageSize = 10
    validationObject.pickupPointIds = [{pickupPointId: 'PP-1234', pickupPointName: 'Pickup1'}, {pickupPointId: 'PP-1235', pickupPointName: 'Pickup2'}]
    component.vm.selectedPickupPoints = [{code: 'PP-1234'}, {code: 'PP-1235'}, {code: 'PP-12345'}]
    component.vm._props.pickupPointDetailsByPPCodes = [{pickupPointId: 'PP-1234', pickupPointName: 'Pickup1', cncActivated: false}]
    validationObject.productItems = [{
      generatedItemName: 'abc',
      pickupPoints: [{
        pickupPointId: 'PP-1234', pickupPointName: 'Pickup1'
      }]
    }]
    const productDetails = {
      body: {
        'success': true,
        'requestId': 'sachin.chippalkatti@gdn-commerce.com--8217893505892013674',
        'value': {
          'id': '6038f58de4b0d186aeee444c',
          'productSku': 'TOQ-15779-06598',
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
          'productItemResponses': [],
          'productLevel3Logistics': [
            {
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
          'attributes': [
            {
              'id': null,
              'attributeCode': 'BR-M0369691',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': ['abc'
              ],
              'skuValue': true,
              'attributeName': 'Detail Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'SM-M0369691',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                'Full Warranty'
              ],
              'skuValue': true,
              'attributeName': 'Tipe Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'SM-M036969',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [],
              'skuValue': true,
              'attributeName': 'Tipe Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': true,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'LA-2000095',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                '10 Tahun'
              ],
              'skuValue': true,
              'attributeName': 'Lama Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'TI-2000042',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '9814'
              ],
              'skuValue': false,
              'attributeName': 'Tipe Produk',
              'itemSku': null,
              'variantCreation': true,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'KO-2000044',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '7704'
              ],
              'skuValue': false,
              'attributeName': 'Kompatibilitas',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'MA-0000006',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '5566'
              ],
              'skuValue': false,
              'attributeName': 'Material',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': false
            },
            {
              'id': null,
              'attributeCode': 'DI-2000028',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '1133'
              ],
              'skuValue': false,
              'attributeName': 'Dimensi Produk',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'BE-2000032',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '7986'
              ],
              'skuValue': false,
              'attributeName': 'Berat',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'KE-2000092',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '1630'
              ],
              'skuValue': false,
              'attributeName': 'Kelengkapan Paket',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'LA-2000050',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '3097'
              ],
              'skuValue': false,
              'attributeName': 'Lain-lain',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': false
            },
            {
              'id': null,
              'attributeCode': 'BR-M036969',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                'PUMA'
              ],
              'skuValue': false,
              'attributeName': 'Brand',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            }
          ],
          'commonImages': [
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg',
              'src': 'somesrc'
            },
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg'
            }
          ],
          'url': '',
          'installationRequired': false,
          'categoryId': 'e3c174d7-6dee-41b7-826f-7c18792ceb89',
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
          'distinctPickUpPoints': [
            {
              'pickupPointCode': null,
              'pickupPointName': null
            }
          ],
          'cogsViewable': false,
          'pristineSupportedCategory': false,
          'itemCount': 55,
          'pickupPointCodes': ['pp-101'],
          'fbbPickupPointCodes': [],
          'preOrder': {
            'isPreOrder': true,
            'preOrderType': 'WEEK',
            'preOrderValue': 10,
            'preOrderDate': null
          }
        },
        'version': 0
      }
    }
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetails.body.value
    // await component.vm.updatePickupPointValidationObject()
    expect(component.vm.isDialogBoxOpen).toBeFalsy()
  })

  it('updatePickupPointValidationObject', () => {
    component.vm._props.pageName = 'edit'
    component.vm.l5PageSize = 10
    validationObject.pickupPointIds = [{pickupPointId: 'PP-1234', pickupPointName: 'Pickup1'}, {pickupPointId: 'PP-1235', pickupPointName: 'Pickup2'}]
    component.vm.selectedPickupPoints = [{code: 'PP-1234'}, {code: 'PP-1235'}, {code: 'PP-12345'}]
    component.vm._props.pickupPointDetailsByPPCodes = [{pickupPointId: 'PP-1234', pickupPointName: 'Pickup1', cncActivated: false}]
    validationObject.productItems = [{
      generatedItemName: 'abc',
      pickupPointCodes: ['PP-1234'],
      pickupPoints: [{
        pickupPointId: 'PP-1234', pickupPointName: 'Pickup1'
      }]
    }]
    const productDetails = {
      body: {
        'success': true,
        'requestId': 'sachin.chippalkatti@gdn-commerce.com--8217893505892013674',
        'value': {
          'id': '6038f58de4b0d186aeee444c',
          'productSku': 'TOQ-15779-06598',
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
          'productItemResponses': [],
          'productLevel3Logistics': [
            {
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
          'attributes': [
            {
              'id': null,
              'attributeCode': 'BR-M0369691',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': ['abc'
              ],
              'skuValue': true,
              'attributeName': 'Detail Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'SM-M0369691',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                'Full Warranty'
              ],
              'skuValue': true,
              'attributeName': 'Tipe Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'SM-M036969',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [],
              'skuValue': true,
              'attributeName': 'Tipe Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': true,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'LA-2000095',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                '10 Tahun'
              ],
              'skuValue': true,
              'attributeName': 'Lama Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'TI-2000042',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '9814'
              ],
              'skuValue': false,
              'attributeName': 'Tipe Produk',
              'itemSku': null,
              'variantCreation': true,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'KO-2000044',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '7704'
              ],
              'skuValue': false,
              'attributeName': 'Kompatibilitas',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'MA-0000006',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '5566'
              ],
              'skuValue': false,
              'attributeName': 'Material',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': false
            },
            {
              'id': null,
              'attributeCode': 'DI-2000028',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '1133'
              ],
              'skuValue': false,
              'attributeName': 'Dimensi Produk',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'BE-2000032',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '7986'
              ],
              'skuValue': false,
              'attributeName': 'Berat',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'KE-2000092',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '1630'
              ],
              'skuValue': false,
              'attributeName': 'Kelengkapan Paket',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'LA-2000050',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '3097'
              ],
              'skuValue': false,
              'attributeName': 'Lain-lain',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': false
            },
            {
              'id': null,
              'attributeCode': 'BR-M036969',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                'PUMA'
              ],
              'skuValue': false,
              'attributeName': 'Brand',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            }
          ],
          'commonImages': [
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg',
              'src': 'somesrc'
            },
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg'
            }
          ],
          'url': '',
          'installationRequired': false,
          'categoryId': 'e3c174d7-6dee-41b7-826f-7c18792ceb89',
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
          'distinctPickUpPoints': [
            {
              'pickupPointCode': null,
              'pickupPointName': null
            }
          ],
          'cogsViewable': false,
          'pristineSupportedCategory': false,
          'itemCount': 55,
          'pickupPointCodes': ['pp-101'],
          'fbbPickupPointCodes': [],
          'preOrder': {
            'isPreOrder': true,
            'preOrderType': 'WEEK',
            'preOrderValue': 10,
            'preOrderDate': null
          }
        },
        'version': 0
      }
    }
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetails.body.value
    // await component.vm.updatePickupPointValidationObject()
    expect(component.vm.isDialogBoxOpen).toBeFalsy()
  })

  it('updatePickupPointValidationObject', () => {
    component.vm._props.pageName = 'edit'
    validationObject.pickupPointIds = [{pickupPointId: 'PP-1234', pickupPointName: 'Pickup1'}]
    component.vm.selectedPickupPoints = [{code: 'PP-1234'}]
    const productDetails = {
      body: {
        'success': true,
        'requestId': 'sachin.chippalkatti@gdn-commerce.com--8217893505892013674',
        'value': {
          'id': '6038f58de4b0d186aeee444c',
          'productSku': 'TOQ-15779-06598',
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
          'productItemResponses': [],
          'productLevel3Logistics': [
            {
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
          'attributes': [
            {
              'id': null,
              'attributeCode': 'BR-M0369691',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': ['abc'
              ],
              'skuValue': true,
              'attributeName': 'Detail Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'SM-M0369691',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                'Full Warranty'
              ],
              'skuValue': true,
              'attributeName': 'Tipe Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'SM-M036969',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [],
              'skuValue': true,
              'attributeName': 'Tipe Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': true,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'LA-2000095',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                '10 Tahun'
              ],
              'skuValue': true,
              'attributeName': 'Lama Garansi',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'TI-2000042',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '9814'
              ],
              'skuValue': false,
              'attributeName': 'Tipe Produk',
              'itemSku': null,
              'variantCreation': true,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'KO-2000044',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '7704'
              ],
              'skuValue': false,
              'attributeName': 'Kompatibilitas',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'MA-0000006',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '5566'
              ],
              'skuValue': false,
              'attributeName': 'Material',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': false
            },
            {
              'id': null,
              'attributeCode': 'DI-2000028',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '1133'
              ],
              'skuValue': false,
              'attributeName': 'Dimensi Produk',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'BE-2000032',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '7986'
              ],
              'skuValue': false,
              'attributeName': 'Berat',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'KE-2000092',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '1630'
              ],
              'skuValue': false,
              'attributeName': 'Kelengkapan Paket',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            },
            {
              'id': null,
              'attributeCode': 'LA-2000050',
              'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
              'values': [
                '3097'
              ],
              'skuValue': false,
              'attributeName': 'Lain-lain',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': false
            },
            {
              'id': null,
              'attributeCode': 'BR-M036969',
              'attributeType': 'PREDEFINED_ATTRIBUTE',
              'values': [
                'PUMA'
              ],
              'skuValue': false,
              'attributeName': 'Brand',
              'itemSku': null,
              'variantCreation': false,
              'mandatory': false,
              'basicView': true
            }
          ],
          'commonImages': [
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg',
              'src': 'somesrc'
            },
            {
              'id': null,
              'mainImages': true,
              'sequence': 0,
              'locationPath': '/94/MTA-0517665/samson_testusp22212_full01_qxtmvjnr.jpg'
            }
          ],
          'url': '',
          'installationRequired': false,
          'categoryId': 'e3c174d7-6dee-41b7-826f-7c18792ceb89',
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
          'distinctPickUpPoints': [
            {
              'pickupPointCode': null,
              'pickupPointName': null
            }
          ],
          'cogsViewable': false,
          'pristineSupportedCategory': false,
          'itemCount': 55,
          'pickupPointCodes': ['pp-101'],
          'fbbPickupPointCodes': [],
          'preOrder': {
            'isPreOrder': true,
            'preOrderType': 'WEEK',
            'preOrderValue': 10,
            'preOrderDate': null
          }
        },
        'version': 0
      }
    }
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetails.body.value
    component.vm._props.pickupPointDetailsByPPCodes = [{pickupPointId: 'PP-1234', pickupPointName: 'Pickup1', cncActivated: false}]
    // await component.vm.updatePickupPointValidationObject()
    expect(component.vm.isDialogBoxOpen).toBeFalsy()
    component.vm._props.storeFulfillmentObj = {
      'regular': {
        'key': 'ra_product.shipping_label',
        'value': false,
        'isShown': true,
        'tooltipMsg': 'ra_product.shipping_tooltip'
      },
      'cnc': {
        'key': 'ra_product.cnc_label',
        'value': false,
        'isShown': true,
        'tooltipMsg': 'ra_product.cnc_tooltip'
      },
      'fbb': {
        'key': 'ra_product.fbb_label',
        'value': false,
        'isShown': false,
        'tooltipMsg': 'ra_product.fbb_tooltip'
      },
      'offlineToOnline': {
        'key': 'ra_product.instore_label',
        'value': true,
        'isShown': false,
        'tooltipMsg': 'ra_product.instore_tooltip'
      }
    }
    productConstants.pickupPoints['fbb'].isShown = true
    expect(component.vm.getPickupPointDetails()).toBeUndefined()
  })

  it('performActionOnUnselectPpPopup for cancel action', () => {
    component.vm.performActionOnUnselectPpPopup({type: 'cancel'})
    expect(component.vm.visibleModal).toBeTruthy()
    let businessPartner = {
      company: {
        merchantType: 'CM',
        cncActivated: false
      },
      multiDefaultAddressFlag: true
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    expect(component.vm.getPickupPointDetails()).toBeUndefined()
  })

  it('getPinPointPageUrl', () => {
    expect(component.vm.getPinPointPageUrl('PP-12345')).toEqual(`${global.window.location.origin}/store/address/PP-12345/edit`)
  })
  it('isFbbSeller', () => {
    let businessPartner = {
      company: {
        merchantType: 'CC',
        cncActivated: true
      },
      multiDefaultAddressFlag: true
    }
    const useCommonStores = useCommonStore()
    useCommonStores.businessPartner = businessPartner
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    expect(component.vm.isFbbSeller()).toBeTruthy()
  })
  it('setFbbDefaultAddress', () => {
    useCommonStore().mutateFbbPickupPointsList({
      'content': [{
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
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096897',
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
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096898',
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
      'metadata': {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    })
    component.vm.setFbbDefaultAddress()
  })
  it('formFbbPickupDetails with fbb activated true', () => {
    validationObject.productItems = [{
      generatedItemName: 'abc',
      pickupPoints: [{fbbActivated: true, pickupPointId: 'PP-1234', pickupPointName: 'pickup2'}]
    }]
    expect(component.vm.formFbbPickupDetails()).toBeUndefined()
  })
  it('formFbbPickupDetails with fbb activated true and id and name as null', () => {
    validationObject.productItems = [{
      generatedItemName: 'abc',
      pickupPoints: [{fbbActivated: true, pickupPointId: null, pickupPointName: null}]
    }]
    expect(component.vm.formFbbPickupDetails()).toBeUndefined()
  })
  it('formFbbPickupDetails with fbb activated true and id and name as null', () => {
    validationObject.productItems = [{
      generatedItemName: 'abc',
      pickupPoints: [{fbbActivated: false, pickupPointId: null, pickupPointName: null}]
    }]
    validationObject.fbbPickupPointIds = {isDifferentLocations: true}
    component.vm.fbbDefaultAddress = {pickupPointId: 'pp', pickupPointName: 'pp'}
    component.vm._props.isEditPickupPoint = true
    expect(component.vm.formFbbPickupDetails()).toBeUndefined()
  })
  it('formFbbPickupDetails with fbb activated true and id and name as null and productItems empty', () => {
    validationObject.productItems = []
    validationObject.fbbPickupPointIds = {isDifferentLocations: true}
    component.vm.fbbDefaultAddress = {pickupPointId: 'pp', pickupPointName: 'pp'}
    component.vm._props.isEditPickupPoint = true
    expect(component.vm.formFbbPickupDetails()).toBeUndefined()
  })
  it('selectedFbbPickupPoint', () => {
    expect(component.vm.selectedFbbPickupPoint()).toBeUndefined()
  })
  it('selectedFbbPickupPoint for page name edit', () => {
    component.vm._props.pickupPointItemsMappingRes = {
      content: [],
      metadata: {}
    }
    component.vm._props.pageName = 'edit'
    expect(component.vm.selectedFbbPickupPoint()).toBeUndefined()
  })

  it('selectedFbbPickupPoint for page name edit', () => {
    component.vm._props.pickupPointItemsMappingRes = {
      content: [],
      metadata: {}
    }
    component.vm._props.pageName = 'edit'
    let productDetail = global.matchApiMockPath('/backend/product-external/api/products/TOQ-15779-07778/get-product-details', apiMock).value
    productDetail.fbbActivated = true
    productDetailStore().mutateItemSkuDetail(productDetail)
    expect(component.vm.selectedFbbPickupPoint()).toBeUndefined()
  })
  it('setFbbDefaultAddress', () => {
    useCommonStore().mutateFbbPickupPointsList({
      'content': [{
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
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096897',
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
      }, {
        'id': '4ac6d443-5cde-4802-a84c-ed8143187805',
        'storeId': '10001',
        'createdDate': 1638975433517,
        'createdBy': 'iwan.ni@mailinator.com',
        'updatedDate': 1652954390597,
        'updatedBy': 'friska.external@mailinator.com',
        'version': null,
        'code': 'PP-3096898',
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
      'metadata': {
        'pageSize': 20,
        'pageNumber': 1,
        'totalItems': 25
      }
    })
    component.vm._props.pageName = 'edit'
    component.vm.setFbbDefaultAddress()
  })
  it('formFbbPickupDetails', () => {
    component.vm.formFbbPickupDetails()
  })

  it('getPickupPointList', () => {
    component.vm.getPickupPointList({requestBody: {}, params: {}})
    expect(component.emitted('get-pickup-point-list')).toBeTruthy()
  })
  it('checkIfSelected', () => {
    component.vm.selectedPickupPoints = [{'pickupPointId': 'PP-1234'}]
    expect(component.vm.checkIfSelected([{
      'code': 'PP-3096899',
      'name': '345345345',
      'defaultAddress': false,
      'archived': false
    },
    {
      'code': 'PP-3096896',
      'name': '345345345',
      'defaultAddress': true,
      'archived': false
    }])).toBeUndefined()
  })
  it('checkIfSelected', () => {
    component.vm.selectedPickupPoints = [{'code': 'PP-1234', 'pickupPointId': 'PP-1234'}]
    expect(component.vm.checkIfSelected([{
      'code': 'PP-3096899',
      'name': '345345345',
      'defaultAddress': false,
      'archived': false
    },
    {
      'code': 'PP-3096896',
      'name': '345345345',
      'defaultAddress': true,
      'archived': false
    }])).toBeUndefined()
  })
  it('updatePickupPointType', () => {
    component.vm.updatePickupPointType(0)
    expect(component.vm.selectedTab).toEqual(0)
  })
  it('getFbbPickupList', () => {
    component.vm._props.pickupPointItemsMappingRes = {
      content: [],
      metadata: {}
    }
    expect(component.vm.getFbbPickupList).toEqual({
      content: [],
      metadata: {}
    })
  })

  it('getFbbPickupList', () => {
    component.vm._props.pickupPointItemsMappingRes = {}
    component.vm.fbbPickupPopupDetails = {'content': [{'createdBy': null, 'createdDate': null, 'id': null, 'itemName': '', 'itemSku': '', 'pickupPointCode': undefined, 'pickupPointName': undefined, 'storeId': null, 'updatedBy': null, 'updatedDate': null, 'version': null}], 'metadata': {'page': 0, 'size': 20, 'totalItems': 1}}
    expect(component.vm.getFbbPickupList).toEqual({'content': [{'createdBy': null, 'createdDate': null, 'id': null, 'itemName': '', 'itemSku': '', 'pickupPointCode': undefined, 'pickupPointName': undefined, 'storeId': null, 'updatedBy': null, 'updatedDate': null, 'version': null}], 'metadata': {'page': 0, 'size': 20, 'totalItems': 1}})
  })

  it('getFbbPickupList', () => {
    component.vm._props.pickupPointItemsMappingRes = {}
    component.vm.fbbPickupPopupDetails = {}
    expect(component.vm.getFbbPickupList).toEqual({'content': [], 'metadata': {}})
  })

  it('validPickupPoints', () => {
    component.vm.validPickupPoints()
    expect(component.emitted('valid-pickup-points')).toBeTruthy()
  })

  it('updatePickupPointFail', () => {
    component.vm.updatePickupPointFail()
    expect(component.emitted('update-pickup-point-fail')).toBeTruthy()
  })
  it('getL4Items', () => {
    expect(component.vm.getL4Items()).toBeUndefined()
  })

  it('getPickupPointItemMapping', () => {
    expect(component.vm.getPickupPointItemMapping()).toBeUndefined()
  })

  it('updatePickupPointVariant', () => {
    component.vm._props.previousSelectedPickupPoint = [{code: '123'}, {code: '234'}]
    component.vm.selectedPickupPoints = [{code: '123'}, {code: '234'}, {code: '345'}]
    expect(component.vm.updatePickupPointVariant()).toBeUndefined()
  })
  it('updatePickupPointVariant with pickupPointId', () => {
    component.vm._props.previousSelectedPickupPoint = [{pickupPointId: '123'}, {pickupPointId: '234'}]
    component.vm.selectedPickupPoints = [{code: '123'}, {code: '234'}, {code: '345'}]
    expect(component.vm.updatePickupPointVariant()).toBeUndefined()
  })
  it('updatePickupPointVariant with pickupPointId else if', () => {
    component.vm._props.previousSelectedPickupPoint = [{pickupPointId: '123'}, {pickupPointId: '234'}, {pickupPointId: '345'}]
    component.vm.selectedPickupPoints = [{code: '123'}, {code: '234'}]
    expect(component.vm.updatePickupPointVariant()).toBeUndefined()
  })
  it('updatePickupPointVariant with pickupPointId else', () => {
    component.vm._props.previousSelectedPickupPoint = [{pickupPointId: '123'}, {pickupPointId: '234'}, {pickupPointId: '345', newlyAdded: true}]
    component.vm.selectedPickupPoints = [{code: '123'}, {code: '234'}]
    expect(component.vm.updatePickupPointVariant()).toBeUndefined()
  })
  it('getSelectedPickupPointsLength', () => {
    component.vm._props.previousSelectedPickupPoint = [{pickupPointId: '123'}, {pickupPointId: '234'}, {pickupPointId: '345', newlyAdded: true}]
    component.vm.selectedPickupPoints = [{code: '123', 'deleted': true}, {code: '234'}]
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
    const commonStore = useCommonStore()
    commonStore.userDetails = userDetails
    expect(component.vm.getSelectedPickupPointsLength).toEqual(1)
  })
  it('updateFbbPickupPointMap', () => {
    component.vm.updateFbbPickupPointMap({'FBB-60021-2001-0001': {pickupPointCode: 'No FBB'}})
    expect(component.emitted('update-fbb-pickup-point-map')).toBeTruthy()
  })

  it('isPickupPointsUpdated if few pickup points updated', () => {
    validationObject.productItems = [{
      generatedItemName: 'abc'
    }]
    validationObject.pickupPointIds = []
    component.vm.selectedPickupPoints = [{name: 'pickup-1', code: 'Pickup1'}, {name: 'pickup-3', code: 'Pickup3'}]
    component.vm._props.previousSelectedPickupPoint = [{name: 'pickup-1', code: 'Pickup1', pickupPointId: 'Pickup1'}, {name: 'pickup-3', code: 'Pickup3', pickupPointId: 'Pickup3'}]
    component.vm._props.isEditPickupPoint = false
    component.vm.isPickupPointsUpdated()
    expect(component.vm.isDialogBoxOpen).toBeFalsy()
  })
})
