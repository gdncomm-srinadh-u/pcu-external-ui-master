import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import mwebPdpHeader from '@vue3/components/RA-Product/js/mobile/mweb-pdp-header.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import commonActions from '@vue3/utils/common-actions.js'
import { JSDOM } from 'jsdom'
import {productDetailStore} from '@vue3/store/module/product-detail-store'

setActivePinia(createPinia())

const { window } = new JSDOM()
global.window = window

vi.mock('@vue3/utils/common-actions', () => {
  return {
    default: {
      getDeviceTypeForPdpView: vi.fn().mockReturnValue('MTA Android')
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
productDetailStore().mutateItemSkuDetail(productDetail)
describe('commonImagePreviewSection', () => {
  let component
  beforeEach(() => {
    component = shallowMount(mwebPdpHeader, {
      propsData: {
        isBackPresent: true,
        isSearchPresent: true,
        isPreviewPresent: true,
        isEditPresent: true
      },
      mocks: {
        $t: vi.fn(),
        $router: [],
        $route: {},
        $toast: {
          open: vi.fn()
        }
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
  it('triggerAction', () => {
    expect(component.vm.triggerAction('search')).toBeUndefined()
  })

  it('triggerAction', () => {
    component = shallowMount(mwebPdpHeader, {
      propsData: {
        isBackPresent: true,
        isSearchPresent: true,
        isPreviewPresent: true,
        isEditPresent: false
      },
      mocks: {
        $t: vi.fn(),
        $router: [],
        $route: {},
        $toast: {
          open: vi.fn()
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    expect(component.vm.triggerAction('preview')).toBeUndefined()
  })

  it('triggerAction', () => {
    global.window['SellerAndroidProductWebInterface'] = {
      goToEditProduct: vi.fn()
    }
    global.window['webkit'] = {
      messageHandlers: {
        goToEditProduct: {
          postMessage: vi.fn()
        },
        onBackPressed: {
          postMessage: vi.fn()
        }
      }
    }
    commonActions.getDeviceTypeForPdpView = vi.fn().mockReturnValue('MTA Android')
    expect(component.vm.triggerAction('edit')).toBeUndefined()
    commonActions.getDeviceTypeForPdpView = vi.fn().mockReturnValue('MTA iOS')
    expect(component.vm.triggerAction('edit')).toBeUndefined()
    commonActions.getDeviceTypeForPdpView = vi.fn().mockReturnValue('Mweb')
    expect(component.vm.triggerAction('edit')).toBeUndefined()
  })

  it('triggerAction', () => {
    global.window['SellerAndroidWebInterface'] = {
      backPressed: vi.fn()
    }
    global.window['webkit'] = {
      messageHandlers: {
        goToEditProduct: {
          postMessage: vi.fn()
        },
        onBackPressed: {
          postMessage: vi.fn()
        }
      }
    }
    commonActions.getDeviceTypeForPdpView = vi.fn().mockReturnValue('MTA Android')
    expect(component.vm.triggerAction('back')).toBeUndefined()
    commonActions.getDeviceTypeForPdpView = vi.fn().mockReturnValue('MTA iOS')
    expect(component.vm.triggerAction('back')).toBeUndefined()
    commonActions.getDeviceTypeForPdpView = vi.fn().mockReturnValue('Mweb')
    expect(component.vm.triggerAction('back')).toBeUndefined()
  })

  it('triggerAction', () => {
    expect(component.vm.triggerAction('')).toBeUndefined()
  })
})
