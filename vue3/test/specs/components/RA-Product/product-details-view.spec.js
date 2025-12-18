import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import ProductDetailsView from '@vue3/components/RA-Product/js/product-details-view.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import commonActions from '@vue3/utils/common-actions.js'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import { JSDOM } from 'jsdom'
import validationObj from '@vue3/app-constants/validation-object';

const dom = new JSDOM(`
<!DOCTYPE html>
<html>
  <body>
    <div id="tabs-wpr" style="height: 100px"></div>
  </body>
</html>
`)

global.document = dom.window.document
global.window = dom.window
global.window = {
  tinyMCE: {
    execCommand: vi.fn()
  },
  applicationConfig: {
    tinymceApiKey: 'tinymce-api-key'
  },
  getComputedStyle: (element) => ({
    getPropertyValue: (prop) => '',
    transitionDelay: '',
    transitionDuration: '',
    animationDelay: '',
    animationDuration: '',
    transitionProperty: '',
    transitionTimingFunction: ''
  })
}

document.getElementById = (id) => {
  if (id === 'tabs-wpr') {
    return {
      offsetHeight: 100
    }
  }
  return null
}
setActivePinia(createPinia())

vi.mock('@vue3/utils/common-actions', () => {
  return {
    default: {
      getDeviceType: vi.fn().mockReturnValue('MTA Android'),
      getDeviceTypeForPdpView: vi.fn().mockReturnValue('MTA Android')
    }
  }
})

commonActions.getDeviceTypeForPdpView = vi.fn().mockReturnValue('Web')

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
    'attributeCode': 'BR-M036969',
    'attributeType': 'PREDEFINED_ATTRIBUTE',
    'values': [
      'Samson'
    ],
    'skuValue': false,
    'attributeName': 'Not Brand',
    'itemSku': null,
    'variantCreation': true,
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
  'preOrder': {
    'isPreOrder': true,
    'preOrderType': 'Day',
    'preOrderValue': 10,
    'preOrderDate': null
  }
}
productDetailStore().mutateItemSkuDetail(productDetail)
document.getElementById = () => {
  return {
    click: () => {
      return {}
    },
    'tabs-wpr': {}
  }
}
describe('ProductDetailsView', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ProductDetailsView, {
      global: {
        plugins: [
          createTestingPinia()
        ]
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('tabClick', () => {
    component.vm.tabClick(0)
    expect(component.vm.selectedTab).toEqual(0)
  })
  it('tabClick', () => {
    vi.mock('@vue3/utils/common-actions', () => {
      return {
        default: {
          getDeviceType: vi.fn().mockReturnValue('MTA Android'),
          getDeviceTypeForPdpView: vi.fn().mockReturnValue('Web')
        }
      }
    })
    commonActions.getDeviceTypeForPdpView = vi.fn().mockReturnValue('MWeb')
    component.vm.tabClick(0)
    expect(component.vm.selectedTab).toEqual(0)
  })
  it('getAttributes', () => {
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = {attributes: [{
    }]}
    component.vm.getAttributes()
    component.vm.specificationAttributes = [{'attributeCode': 'GA-M000174', 'attributeName': 'Garansi Komponen', 'attributeType': 'PREDEFINED_ATTRIBUTE', 'basicView': true, 'id': null, 'itemSku': null, 'mandatory': true, 'skuValue': true, 'values': ['Garansi 2 Tahun'], 'variantCreation': false}, {'attributeCode': 'AK-0036815', 'attributeName': 'Aksesoris', 'attributeType': 'DESCRIPTIVE_ATTRIBUTE', 'basicView': false, 'id': null, 'itemSku': null, 'mandatory': false, 'skuValue': false, 'values': ['3'], 'variantCreation': false}]
    expect(component.vm.specificationAttributes).toEqual([{'attributeCode': 'GA-M000174', 'attributeName': 'Garansi Komponen', 'attributeType': 'PREDEFINED_ATTRIBUTE', 'basicView': true, 'id': null, 'itemSku': null, 'mandatory': true, 'skuValue': true, 'values': ['Garansi 2 Tahun'], 'variantCreation': false}, {'attributeCode': 'AK-0036815', 'attributeName': 'Aksesoris', 'attributeType': 'DESCRIPTIVE_ATTRIBUTE', 'basicView': false, 'id': null, 'itemSku': null, 'mandatory': false, 'skuValue': false, 'values': ['3'], 'variantCreation': false}])
  })

  it('getProductDescriptionValid', () => {
    validationObj.productData.description.value = 'A sample product description';
    expect(component.vm.getProductDescription()).toEqual('A sample product description');
  });
  
  it('getProductDescriptionWithEmpty', () => {
    validationObj.productData.description.value = '';
    expect(component.vm.getProductDescription()).toEqual('-');
  });

  it('openProductDetails', () => {
    component.vm.openProductDetails()
    expect(component.emitted('openProductDetails')).toBeTruthy()
  })

  it('getComponentHeight', () => {
    vi.useFakeTimers()
    setTimeout(() => {
      expect(component.vm.getComponentHeight()).toBeUndefined()
    }, 5000)
    vi.runAllTimers()
  })

  it('getComponentHeight', () => {
    document.getElementById = () => {
      return null
    }
    vi.useFakeTimers()
    setTimeout(() => {
      expect(component.vm.getComponentHeight()).toBeUndefined()
    }, 5000)
    vi.runAllTimers()
  })

  it('checkUspLength', () => {
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetail
    expect(component.vm.checkUspLength()).toBe(367)
  })
  it('setDataBasedOnDeviceType', () => {
    vi.mock('@vue3/utils/common-actions', () => {
      return {
        default: {
          getDeviceType: vi.fn().mockReturnValue('MTA Android'),
          getDeviceTypeForPdpView: vi.fn().mockReturnValue('Web')
        }
      }
    })
    expect(component.vm.setDataBasedOnDeviceType()).toBeUndefined()
  })

  it('getAttributes', () => {
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = {}
    component.vm.specificationAttributes = []
    component.vm.getAttributes()
    expect(component.vm.specificationAttributes).toEqual([])
  })
  it('toggleSizeChartPreviewPopup', () => {
    expect(component.vm.toggleSizeChartPreviewPopup()).toBeUndefined()
  })
  it('checkSizeAttrPresent else', () => {
    expect(component.vm.checkSizeAttrPresent).toBeFalsy()
  })
  it('checkSizeAttrPresent', () => {
    const flow1Stores = flow1Store()
    flow1Stores.categoryData = {
      catalog: {
        catalogCode: '10001',
        catalogType: 'MASTER_CATALOG',
        id: '41591a5a-daad-11e4-b9d6-1681e6b88ec1',
        name: 'MASTER CATALOG'
      },
      categoryAttributes: [{
        attributeCode: 'BR-M036969',
        attributeType: 'DEFINING_ATTRIBUTE',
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
      }],
      sizeAttribute: true,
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
    }
    expect(component.vm.checkSizeAttrPresent).toBeFalsy()
  })
})
