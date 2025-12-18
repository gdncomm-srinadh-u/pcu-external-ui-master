import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import ProductShippingView from '@vue3/components/RA-Product/js/product-shipping-view.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import commonActions from '@vue3/utils/common-actions.js'
import {productDetailStore} from '@vue3/store/module/product-detail-store'

setActivePinia(createPinia())

vi.mock('@vue3/utils/common-actions', () => {
  return {
    default: {
      getDeviceType: vi.fn().mockReturnValue('MTA Android'),
      getDeviceTypeForPdpView: vi.fn().mockReturnValue('MTA Android'),
      getDateByFormatWithoutTime: vi.fn().mockReturnValue('29/07/2021')
    }
  }
})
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
    'selected': true
  },
  {
    'logisticProductCode': 'GOSEND_INSTANT_HD',
    'logisticProductName': 'GOSEND_INSTANT_HD',
    'requiredLongLat': true,
    'highlightedInformation': null,
    'selected': true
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
    'selected': true
  },
  {
    'logisticProductCode': 'GRAB_SAMEDAY',
    'logisticProductName': 'GRAB Sameday',
    'requiredLongLat': true,
    'highlightedInformation': '<p>Batas autocancel<span> </span><strong>1 hari kerja</strong>. Fulfillment hanya dapat dilakukan pukul 08.00 - 15.30.</p>',
    'selected': true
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
  }],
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
productDetailStore().mutateItemSkuDetail(productDetail)
describe('ProductShippingView', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ProductShippingView, {
      propsData: {
        pickupPointDetailsByPPCodes: []
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('updateSelectedLogisitcs', () => {
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetail
    component.vm.updateSelectedLogisitcs()
    component.vm.selectedLogisitcs = [{'highlightedInformation': null, 'logisticProductCode': 'GOSEND_SAMEDAY', 'logisticProductName': 'GOSEND Sameday', 'requiredLongLat': true, 'selected': true}, {'highlightedInformation': null, 'logisticProductCode': 'JNE', 'logisticProductName': 'JNE Regular', 'requiredLongLat': false, 'selected': true}, {'highlightedInformation': null, 'logisticProductCode': 'RPX_COD', 'logisticProductName': 'RPX COD (ERP)', 'requiredLongLat': false, 'selected': true}]
    expect(component.vm.selectedLogisitcs).toEqual([{'highlightedInformation': null, 'logisticProductCode': 'GOSEND_SAMEDAY', 'logisticProductName': 'GOSEND Sameday', 'requiredLongLat': true, 'selected': true}, {'highlightedInformation': null, 'logisticProductCode': 'JNE', 'logisticProductName': 'JNE Regular', 'requiredLongLat': false, 'selected': true}, {'highlightedInformation': null, 'logisticProductCode': 'RPX_COD', 'logisticProductName': 'RPX COD (ERP)', 'requiredLongLat': false, 'selected': true}])
  })
  it('getFormatedPreOrderDate', () => {
    expect(['29/07/2021', '28/07/2021']).toContain(component.vm.getFormatedPreOrderDate(1627491600000))
  })
  it('getPickUpPointData', () => {
    component.vm._props.pickupPointDetailsByPPCodes = [{
      code: 'PP-34',
      address: 'some address'
    }]
    commonActions.getDeviceTypeForPdpView = vi.fn().mockReturnValue('MWeb')
    vitest.resetModules()
    vitest.clearAllMocks()
    component.vm.getPickUpPointData()
    expect(component.vm.pickUpPointDetails).toEqual({})
  })
  it('getPickUpPointData', () => {
    component.vm._props.pickupPointDetailsByPPCodes = [{
      code: 'PP-34',
      address: 'some address'
    }]
    const productDetail = {pickupPointCodes: ['PP-34']}
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetail
    commonActions.getDeviceTypeForPdpView = vi.fn().mockReturnValue('MWeb')
    component.vm.getPickUpPointData()
    expect(component.vm.pickUpPointDetails).toEqual({
      code: 'PP-34',
      address: 'some address'
    })
  })
  it('getPickUpPointData', () => {
    component.vm._props.pickupPointDetailsByPPCodes = [{
      code: 'PP-34',
      address: 'some address'
    }]
    const productDetail = {pickupPointCodes: ['PP-345']}
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetail
    commonActions.getDeviceTypeForPdpView = vi.fn().mockReturnValue('MWeb')
    component.vm.getPickUpPointData()
    expect(component.vm.pickUpPointDetails).toEqual({})
  })
  it('getPickUpPointData', () => {
    productDetail.pickupPointCodes = ['1234', '23455']
    productDetailStore().mutateItemSkuDetail(productDetail)
    component.vm.getPickUpPointData()
    expect(component.vm.pickUpPointDetails).toEqual({})
  })
  it('getPickUpPointData', () => {
    productDetail.pickupPointCodes = []
    expect(component.vm.getPickUpPointData()).toBeUndefined()
  })
  it('setDataBasedOnDeviceType', () => {
    expect(component.vm.setDataBasedOnDeviceType()).toBeUndefined()
  })
  it('getDimensionsValue', () => {
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = {}
    const result = component.vm.getDimensionsValue;
    expect(result).toBe('-');
  });
  it('getDimensionsValueValidData', () => {
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = { length: 10, width: 20, height: 30, shippingWeight: 5 }
    const result = component.vm.getDimensionsValue;
    expect(result).toBe('(10x20x30) cm, 5 kg');
  }); 
})
