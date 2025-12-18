import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import StoreFulfillmentView from '@vue3/components/RA-Product/js/store-fulfillment-view.js'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import productConstants from '@vue3/app-constants/ra-product-constants'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {useCommonStore} from '@vue3/store/module/common-store'

setActivePinia(createPinia())

productConstants.pickupPoints['regular'].isShown = true
const businessPartner = {
  pickupPoints: [{
    'id': '3dac9e72-33e6-4776-b75d-49da8f4dfd4b',
    'name': 'Pick 1 jakartaTESTETSTE',
    'businessPartnerCode': null,
    'code': 'PP-3000222',
    'address1': 'Jakarta',
    'address2': 'Jakarta',
    'cityName': 'Indraprastha',
    'provinceName': 'Bali',
    'districtName': null,
    'subDistrictName': null,
    'zipCode': '11410',
    'telephone': '081232491293',
    'fax': '',
    'additionalInfo': 'jakarta',
    'contactPersonName': 'Hendri Antomy',
    'contactEmail': 'hendri.antomy@gdn-commerce.com',
    'contactTelephone': '081232491293',
    'contactTelephoneExt': '',
    'coverageAreaSetting': 'all',
    'warehouseId': '',
    'locationId': '10001',
    'activated': true,
    'createdDate': 1452481754728,
    'createdBy': null,
    'updatedDate': 1490266689646,
    'updatedBy': 'client',
    'originId': 'Origin-Indraprastha',
    'provinceCode': 'ID-1',
    'cityCode': '',
    'districtCode': null,
    'subDistrictCode': null,
    'countryCode': 'ID',
    'cncActivated': false,
    'externalPickupPointCode': null,
    'defaultAddress': false
  },
  {
    'id': 'e6c8b63a-b5ec-48af-b363-d84e03cf3553',
    'name': 'Pickup 2',
    'businessPartnerCode': null,
    'code': 'PP-3000752',
    'address1': 'Jakarta',
    'address2': null,
    'cityName': 'Jakarta',
    'provinceName': 'DKI Jakarta',
    'districtName': null,
    'subDistrictName': null,
    'zipCode': '11410',
    'telephone': '081232491293',
    'fax': '11',
    'additionalInfo': 'JAKARTAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
    'contactPersonName': 'Hendri Antomy',
    'contactEmail': 'hendri.antomy@gdn-commerce.com',
    'contactTelephone': '081232491293',
    'contactTelephoneExt': '11',
    'coverageAreaSetting': 'all',
    'warehouseId': null,
    'locationId': '10051',
    'activated': true,
    'createdDate': 1490266689691,
    'createdBy': 'client',
    'updatedDate': 1490266689691,
    'updatedBy': 'client',
    'originId': null,
    'provinceCode': null,
    'cityCode': null,
    'districtCode': null,
    'subDistrictCode': null,
    'countryCode': null,
    'cncActivated': false,
    'externalPickupPointCode': null,
    'defaultAddress': false
  }],
  company: {
    'businessPartnerName': 'Toko QA CM 2 Edited updated',
    'offlineToOnlineFlag': false,
    'inventoryFulfillment': 'AL'
  }
}
useCommonStore().mutateBusinessPartner(businessPartner)
const productDetail = {
  'id': '6038f58de4b0d186aeee444c',
  'productSku': 'TOQ-15120-00623',
  'productCode': 'MTA-0517665',
  'businessPartnerCode': 'TOQ-15779',
  'synchronize': true,
  'productName': 'testUSP22212',
  'productType': 1,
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
  'pickupPointCodes': ['PP-3000222'],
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
describe('StoreFulfillmentView', () => {
  let component
  beforeEach(() => {
    component = shallowMount(StoreFulfillmentView, {
      i18n,
      mocks: {
        $router: []
      },
      propsData: {
        pickupPointDetailsByPPCodes: []
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('init', () => {
    component.vm.pickupPointOptions = []
    component.vm.pickupPointObj.regular.isShown = false
    component.vm._props.pickupPointDetailsByPPCodes = [{
      code: 'PP-3000222',
      address: 'some address'
    }]
    component.vm.init()
    expect(component.vm.pickupPointOptions.length).toEqual(0)
  })
  it('getPickUpPointData', () => {
    component.vm._props.pickupPointDetailsByPPCodes = [{
      code: 'PP-34',
      address: 'some address'
    }]
    component.vm.getPickUpPointData()
    expect(component.vm.pickUpPointDetails).toEqual({})
  })
  it('getPickUpPointData', () => {
    vitest.resetModules()
    vitest.clearAllMocks()
    component.vm._props.pickupPointDetailsByPPCodes = [{
      code: 'PP-34',
      address: 'some address'
    }]
    const productDetail = {pickupPointCodes: ['PP-34']}
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetail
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
  it('isInstoreSeller', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, instore2Enabled: true}
    useCommonStore().mutateBusinessPartner({
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': true,
        'offlineToOnlineFlag': true
      },
      'productSettings': {
        'regular': false,
        'fbb': false,
        'offlineToOnline': false,
        'cnc': false
      },
      multiDefaultAddressFlag: false
    })
    expect(component.vm.isInstoreSeller).toBe(true)
  })
  it('isShowInstoreOption', () => {
    expect(component.vm.isShowInstoreOption('ra_product.instore_label')).toBe(false)
  })
  it('isShowInstoreOption', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, instore2Enabled: false}
    expect(component.vm.isShowInstoreOption('ra_product.instore_label')).toBe(true)
  })
})
