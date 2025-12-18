import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import BundleRecipe from '@vue3/components/RA-Product/product-bundling/js/bundle-recipe.js'
import validationObj from '@vue3/app-constants/validation-object'
import {productDetailStore} from '@vue3/store/module/product-detail-store'

setActivePinia(createPinia())

const productDetailStores = productDetailStore()

const l4Items = {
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
      'generatedItemName': 'test',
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
      'fbbPickupPointCodes': ['1234'],
      'bundleItemResponses': [{
          "itemSku": "TOQ-70043-00033-00001",
          "itemCode": "MTA-48799046-00001",
          "itemName": "SHEN-15085_adddelete_edit",
          "mainImageUrl": "/catalog-image/111/MTA-48799046/kitkat_shen-15085-adddelete-edit_full01_xy5yo1i.jpg",
          "quantity": 5454,
          "productStatus": "ACTIVE"
      },
      {
          "itemSku": "TOQ-70043-00034-00001",
          "itemCode": "MTA-48799071-00001",
          "itemName": "SHEN-15086 Australia",
          "mainImageUrl": "/catalog-image/109/MTA-48799071/kitkat_shen-15086_full01_ehsn8yl9.jpg",
          "quantity": 3434,
          "productStatus": "ACTIVE"
      }]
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
      'markForDelete': false,
      'fbbPickupPointCodes': []
    }
  ],
  'metadata': {
    'pageSize': 20,
    'pageNumber': 0,
    'totalItems': 25
  }
}
productDetailStores.productItemL4List = l4Items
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
            'generatedItemName': 'test',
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
            'fbbPickupPointCodes': ['1234'],
            'bundleItemResponses': [{
                "itemSku": "TOQ-70043-00033-00001",
                "itemCode": "MTA-48799046-00001",
                "itemName": "SHEN-15085_adddelete_edit",
                "mainImageUrl": "/catalog-image/111/MTA-48799046/kitkat_shen-15085-adddelete-edit_full01_xy5yo1i.jpg",
                "quantity": 5454,
                "productStatus": "ACTIVE"
            },
            {
                "itemSku": "TOQ-70043-00034-00001",
                "itemCode": "MTA-48799071-00001",
                "itemName": "SHEN-15086 Australia",
                "mainImageUrl": "/catalog-image/109/MTA-48799071/kitkat_shen-15086_full01_ehsn8yl9.jpg",
                "quantity": 3434,
                "productStatus": "ACTIVE"
            }]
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
            'markForDelete': false,
            'fbbPickupPointCodes': []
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

describe('BundleRecipe', () => {
  let component
  beforeEach(() => {
    component = shallowMount(BundleRecipe, {
      global: {
        plugins: [
          createTestingPinia()
        ]
      },
      propsData: {
        pageName: 'flow1'
      },
      mocks: {
        $toast: {
          open: vi.fn()
        }
      },
    })
    validationObj.productItems = [{Images: [{mainImages: true}], itemSku: '1234-1920-1234'}]
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('isImagesPresent', () => {
    expect(component.vm.isImagesPresent(0)).toBeFalsy()
  })

  it('isImagesPresent', () => {
    component.vm.pageName = 'edit'
    expect(component.vm.isImagesPresent(0)).toBeTruthy()
  })

  it('isImagesPresent', () => {
    component.vm.validator[0] = {Images:[{mainImages: true, src: 'some image path'}]}
    expect(component.vm.isImagesPresent(0)).toBeTruthy()
  })

  it('getMainImage', () => {
    expect(component.vm.getMainImage(0)).toBeDefined()
  })
  it('getMainImage', () => {
    component.vm.pageName = 'edit'
    expect(component.vm.getMainImage(0)).toBeDefined()
  })

  it('getMainImage with pagename as edit', () => {
    shallowMount(BundleRecipe, {
      mocks: {
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {
        pageName: 'edit'
      }
    })
    expect(component.vm.getMainImage(0)).toBeDefined()
  })

  it('getMainImage when image src present', () => {
    component.vm.validator[0] = {Images:[{mainImages: true, src: 'some image path'}]}
    expect(component.vm.getMainImage(0)).toBeDefined()
  })

  it('getMainImage when no image present', () => {
    component.vm.validator[0] = {Images:[]}
    expect(component.vm.getMainImage(0)).toBeUndefined()
  })

  it('getRecipeImage', () => {
    component.vm.validator[0] = {bundleRecipe:[{quantity: 999, mainImageUrl: 'image url'}]}
    expect(component.vm.getRecipeImage(0, 0)).toBeDefined()
  })

  it('removeChildSku', () => {
    component.vm.validator[0] = {bundleRecipe:[{quantity: 999, mainImageUrl: 'image url'}]}
    component.vm.removeChildSku(0, 0)
    expect(component.vm.refreshRecipeCount).toEqual(1)
  })

  it('removeChildSku', () => {
    component.vm.validator[0] = {bundleRecipe:[{quantity: 999, mainImageUrl: 'image url'}]}
    component.vm.removeChildSku(0, 0)
    expect(component.vm.refreshRecipeCount).toEqual(1)
  })

  it('removeChildSku - edit page', () => {
    component.vm._props.pageName = 'edit'
    component.vm.validator[0] = {bundleRecipe:[{quantity: 999, mainImageUrl: 'image url'}]}
    component.vm.removeChildSku(0, 0)
    expect(component.vm.refreshRecipeCount).toEqual(0)
  })

  it('init - edit page - isVariantUpdatedInEdit is true', () => {
    beforeEach(() => {
      shallowMount(BundleRecipe, {
        mocks: {
          $toast: {
            open: vi.fn()
          },
          $t: vi.fn()
        },
        propsData: {
          pageName: 'copyProduct',
          isVariantUpdatedInEdit: true
        }
      })
      validationObj.bundleRecipe = [{itemSku: 'AUU-60001-50570-00002', quantity: 999, mainImageUrl: 'image url'}]
    })
    const l4Items = {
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
          'generatedItemName': 'test',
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
          'fbbPickupPointCodes': ['1234'],
          'bundleItemResponses': [{
              "itemSku": "TOQ-70043-00033-00001",
              "itemCode": "MTA-48799046-00001",
              "itemName": "SHEN-15085_adddelete_edit",
              "mainImageUrl": "/catalog-image/111/MTA-48799046/kitkat_shen-15085-adddelete-edit_full01_xy5yo1i.jpg",
              "quantity": 5454,
              "productStatus": "ACTIVE"
          },
          {
              "itemSku": "TOQ-70043-00034-00001",
              "itemCode": "MTA-48799071-00001",
              "itemName": "SHEN-15086 Australia",
              "mainImageUrl": "/catalog-image/109/MTA-48799071/kitkat_shen-15086_full01_ehsn8yl9.jpg",
              "quantity": 3434,
              "productStatus": "ACTIVE"
          }]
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
          'markForDelete': false,
          'fbbPickupPointCodes': []
        }
      ],
      'metadata': {
        'pageSize': 20,
        'pageNumber': 0,
        'totalItems': 25
      }
    }
    const productDetailStores = productDetailStore()
    productDetailStores.productItemL4List = l4Items
    productDetailStores.itemBasicDetailsByProductSkuItemsMap = {'AUU-60001-50570-00002': {itemSku: 'AUU-60001-50570-00002', itemName: '', itemAttributes: [{attributeCode: 'FA-2000060', value: 'Merah'}, {attributeCode: 'WA-2000001', value: 'red', attributeName: 'Warna'}]}}
    expect(component.vm.refreshRecipeCount).toEqual(0)
  })

  it('init - edit page', () => {
    beforeEach(() => {
      shallowMount(BundleRecipe, {
        mocks: {
          $toast: {
            open: vi.fn()
          },
          $t: vi.fn()
        },
        propsData: {
          pageName: 'edit',
          isVariantUpdatedInEdit: true
        }
      })
      validationObj.bundleRecipe = [{itemSku: 'AUU-60001-50570-00002', quantity: 999, mainImageUrl: 'image url'}]
    })
    const l4Items = {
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
          'generatedItemName': 'test',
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
          'fbbPickupPointCodes': ['1234'],
          'bundleItemResponses': [{
              "itemSku": "TOQ-70043-00033-00001",
              "itemCode": "MTA-48799046-00001",
              "itemName": "SHEN-15085_adddelete_edit",
              "mainImageUrl": "/catalog-image/111/MTA-48799046/kitkat_shen-15085-adddelete-edit_full01_xy5yo1i.jpg",
              "quantity": 5454,
              "productStatus": "ACTIVE"
          },
          {
              "itemSku": "TOQ-70043-00034-00001",
              "itemCode": "MTA-48799071-00001",
              "itemName": "SHEN-15086 Australia",
              "mainImageUrl": "/catalog-image/109/MTA-48799071/kitkat_shen-15086_full01_ehsn8yl9.jpg",
              "quantity": 3434,
              "productStatus": "ACTIVE"
          }]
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
          'markForDelete': false,
          'fbbPickupPointCodes': []
        }
      ],
      'metadata': {
        'pageSize': 20,
        'pageNumber': 0,
        'totalItems': 25
      }
    }
    const productDetailStores = productDetailStore()
    productDetailStores.itemBasicDetailsByProductSkuItemsMap = {'AUU-60001-50570-00002': {itemSku: 'AUU-60001-50570-00002', itemName: '', itemAttributes: [{attributeCode: 'FA-2000060', value: 'Merah'}, {attributeCode: 'WA-2000001', value: 'red', attributeName: 'Warna'}]}}
    productDetailStores.productItemL4List = l4Items
    expect(component.vm.refreshRecipeCount).toEqual(0)
  })
  it('init - edit page if else case', () => {
    beforeEach(() => {
      shallowMount(BundleRecipe, {
        mocks: {
          $toast: {
            open: vi.fn()
          },
          $t: vi.fn()
        },
        propsData: {
          pageName: 'edit',
          isVariantUpdatedInEdit: true
        }
      })
      validationObj.bundleRecipe = [{itemSku: 'AUU-60001-50570-00002', quantity: 999, mainImageUrl: 'image url'}]
    })
    const l4Items = {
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
          'generatedItemName': 'test',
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
          'fbbPickupPointCodes': ['1234'],
          'bundleItemResponses': [{
              "itemSku": "TOQ-70043-00033-00001",
              "itemCode": "MTA-48799046-00001",
              "itemName": "SHEN-15085_adddelete_edit",
              "mainImageUrl": "/catalog-image/111/MTA-48799046/kitkat_shen-15085-adddelete-edit_full01_xy5yo1i.jpg",
              "quantity": 5454,
              "productStatus": "ACTIVE"
          },
          {
              "itemSku": "TOQ-70043-00034-00001",
              "itemCode": "MTA-48799071-00001",
              "itemName": "SHEN-15086 Australia",
              "mainImageUrl": "/catalog-image/109/MTA-48799071/kitkat_shen-15086_full01_ehsn8yl9.jpg",
              "quantity": 3434,
              "productStatus": "ACTIVE"
          }]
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
          'markForDelete': false,
          'fbbPickupPointCodes': []
        }
      ],
      'metadata': {
        'pageSize': 20,
        'pageNumber': 0,
        'totalItems': 25
      }
    }
    const productDetailStores = productDetailStore()
    productDetailStores.itemBasicDetailsByProductSkuItemsMap = {'AUU-60001-50570-00002': {itemSku: 'AUU-60001-50570-00002', presentInNextPage: true, itemName: '', itemAttributes: [{attributeCode: 'FA-2000060', value: 'Merah'}, {attributeCode: 'WA-2000001', value: 'red', attributeName: 'Warna'}]}}
    productDetailStores.productItemL4List = l4Items
    expect(component.vm.refreshRecipeCount).toEqual(0)
  })
  it('init - edit page else case', () => {
    beforeEach(() => {
      shallowMount(BundleRecipe, {
        mocks: {
          $toast: {
            open: vi.fn()
          },
          $t: vi.fn()
        },
        propsData: {
          pageName: 'edit',
          isVariantUpdatedInEdit: false
        }
      })
      validationObj.bundleRecipe = [{itemSku: 'AUU-60001-50570-00002', quantity: 999, mainImageUrl: 'image url'}]
    })
    const l4Items = {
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
          'generatedItemName': 'test',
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
          'fbbPickupPointCodes': ['1234'],
          'bundleItemResponses': [{
              "itemSku": "TOQ-70043-00033-00001",
              "itemCode": "MTA-48799046-00001",
              "itemName": "SHEN-15085_adddelete_edit",
              "mainImageUrl": "/catalog-image/111/MTA-48799046/kitkat_shen-15085-adddelete-edit_full01_xy5yo1i.jpg",
              "quantity": 5454,
              "productStatus": "ACTIVE"
          },
          {
              "itemSku": "TOQ-70043-00034-00001",
              "itemCode": "MTA-48799071-00001",
              "itemName": "SHEN-15086 Australia",
              "mainImageUrl": "/catalog-image/109/MTA-48799071/kitkat_shen-15086_full01_ehsn8yl9.jpg",
              "quantity": 3434,
              "productStatus": "ACTIVE"
          }]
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
          'markForDelete': false,
          'fbbPickupPointCodes': []
        }
      ],
      'metadata': {
        'pageSize': 20,
        'pageNumber': 0,
        'totalItems': 25
      }
    }
    const productDetailStores = productDetailStore()
    productDetailStores.itemBasicDetailsByProductSkuItemsMap = {'AUU-60001-50570-00002': {itemSku: 'AUU-60001-50570-00002', itemName: '', itemAttributes: [{attributeCode: 'FA-2000060', value: 'Merah'}, {attributeCode: 'WA-2000001', value: 'red', attributeName: 'Warna'}]}}
    productDetailStores.productItemL4List = l4Items
    expect(component.vm.refreshRecipeCount).toEqual(0)
  })

  it('init - copy page', () => {
    shallowMount(BundleRecipe, {
      mocks: {
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {
        pageName: 'copyProduct'
      }
    })
    expect(component.vm.refreshRecipeCount).toEqual(0)
  })

  it('removeChildSku - edit page with bundleRecipeEditable as true', () => {
    component.vm._props.pageName = 'edit'
    component.vm.validator[0] = {bundleRecipe:[{quantity: 999, mainImageUrl: 'image url', sharedProduct: false}], itemSku: 'SKU-101', bundleRecipeEditable: true}
    productDetailStores.mutateProductItemL4ListMap({
      'SKU-101': {
        itemSku: 'SKU-101',
        itemName: '',
        itemAttributes: [],
        bundleItemResponses: [{
          bundleRecipeList: [],
          categoryCode: null,
          categoryName: null,
          itemAttributes: [],
          itemCode: "MTA-50291382-00001",
          itemName: "Automation Type1 Product FsAXrltUgO Blue",
          itemSku: "BLT-13151-76597-00001",
          mainImageUrl: "catalog-image/94/MTA-50291382/puma_apiautomation_full0406.jpg",
          merchantCode: "BLT-13151",
          pdpUrl: null,
          productName: null,
          productSku: null,
          productStatus: "ACTIVE",
          quantity: 2,
          sharedProduct: false
        }]
      },
      'SKU-102': {
        itemSku: 'SKU-102',
        itemName: '',
        itemAttributes: []
      }
    })
    component.vm.removeChildSku(0, 0)
    expect(component.vm.refreshRecipeCount).toEqual(1)
  })

  it('updateBundleRecipeInValidationObject - reset to error to false whenever update happened', () => {
    const i = 0
    const j = 0
    component.vm.validator[i] = {bundleRecipe:[{quantity: 999, mainImageUrl: 'image url'}]}
    component.vm.updateBundleRecipeInValidationObject(i, j)
    expect(component.vm.validator[i]['bundleRecipe'][j]['quantityErrorPresent']).toBeFalsy()
  })

  it('updateSelectedItemMap', () => {
    component.vm.variantIndex = 0
    component.vm.openChildSkuPopup = true
    component.vm.validator[0] = {bundleRecipe:[{quantity: 999, mainImageUrl: 'image url'}]}
    const selectedItemMap = {'FBB-60021-00026-00001': {itemName: 'item1', itemSku: 'FBB-60021-00026-00001', isSelected: true}}
    component.vm.updateSelectedItemMap(selectedItemMap)
    expect(component.vm.openChildSkuPopup).toBeFalsy()
  })

  it('updateSelectedItemMap - edit page', () => {
    component.vm._props.pageName = 'edit'
    component.vm.variantIndex = 0
    component.vm.openChildSkuPopup = true
    component.vm.validator[0] = {bundleRecipe:[{quantity: 999, mainImageUrl: 'image url'}]}
    const selectedItemMap = {'FBB-60021-00026-00001': {itemName: 'item1', itemSku: 'FBB-60021-00026-00001', isSelected: true}}
    component.vm.updateSelectedItemMap(selectedItemMap)
    expect(component.vm.openChildSkuPopup).toBeFalsy()
  })

  it('updateSelectedItemMap', () => {
    component.vm.variantIndex = null
    component.vm.openChildSkuPopup = true
    component.vm.validator[0] = {bundleRecipe:[{quantity: 999, mainImageUrl: 'image url'}]}
    const selectedItemMap = {'FBB-60021-00026-00001': {itemName: 'item1', itemSku: 'FBB-60021-00026-00001', isSelected: true}}
    component.vm.updateSelectedItemMap(selectedItemMap)
    expect(component.vm.openChildSkuPopup).toBeFalsy()
  })

  it('toggleChildSkuPopup', () => {
    component.vm.validator[0] = {bundleRecipe:[{quantity: 999, mainImageUrl: 'image url'}]}
    component.vm.toggleChildSkuPopup(0)
    expect(component.vm.openChildSkuPopup).toBeTruthy()
  })

  it('toggleChildSkuPopup without recipe', () => {
    component.vm.validator[0] = {bundleRecipe: undefined}
    component.vm.toggleChildSkuPopup(0)
    expect(component.vm.openChildSkuPopup).toBeTruthy()
  })

  it('toggleChildSkuPopup - openChildSkuPopup is open', () => {
    component.vm.openChildSkuPopup = true
    component.vm.validator[0] = {bundleRecipe: undefined}
    component.vm.toggleChildSkuPopup()
    expect(component.vm.openChildSkuPopup).toBeFalsy()
  })

  it('getL4ItemsWithBundleRecipes', () => {
    component.vm.pageName = 'edit'
    component.vm.validator = []
    component.vm.getL4ItemsWithBundleRecipes(true)
    expect(component.vm.refreshRecipeCount).toEqual(0)
  })

  it('getL4ItemsWithBundleRecipes - edit', () => {
    component.vm._props.pageName = 'edit'
    component.vm._props.isVariantUpdatedInEdit = true
    component.vm.validator = []
    productDetailStores.itemBasicDetailsByProductSkuItemsMap = {'AUU-60001-50570-00002': {itemSku: 'AUU-60001-50570-00002', itemName: '', itemAttributes: [{attributeCode: 'FA-2000060', value: 'Merah'}, {attributeCode: 'WA-2000001', value: 'red', attributeName: 'Warna'}]}}
    component.vm.getL4ItemsWithBundleRecipes(true)
    expect(component.vm.refreshRecipeCount).toEqual(0)
  })


  it('getL4ItemsWithBundleRecipes - edit else case', () => {
    component.vm._props.pageName = 'edit'
    component.vm._props.isVariantUpdatedInEdit = true
    component.vm.validator = []
    component.vm.openAccordionList = ['abc']
    productDetailStores.itemBasicDetailsByProductSkuItemsMap = {'AUU-60001-50570-00002': {itemSku: 'AUU-60001-50570-00002', itemName: '', itemAttributes: [{attributeCode: 'FA-2000060', value: 'Merah'}, {attributeCode: 'WA-2000001', value: 'red', attributeName: 'Warna'}]}, 'AUU-60001-50570-00002': {itemSku: 'AUU-60001-50570-00002', presentInNextPage: true}}
    component.vm.getL4ItemsWithBundleRecipes(true)
    expect(component.vm.refreshRecipeCount).toEqual(0)
  })

  it('getL4ItemsWithBundleRecipes for copy product', () => {
    component.vm.pageName = 'copyProduct'
    component.vm.validator = []
    component.vm.getL4ItemsWithBundleRecipes(true)
    expect(component.vm.refreshRecipeCount).toEqual(0)
  })

  it('getL4ItemsWithBundleRecipes for copy product with index matched', () => {
    component.vm.pageName = 'copyProduct'
    component.vm.validator = []
    validationObj.productItems = [{Images: [{mainImages: true}], itemSku: 'AUU-60001-50570-00002', generatedItemName: 'test'}]
    component.vm.getL4ItemsWithBundleRecipes(true)
    expect(component.vm.refreshRecipeCount).toEqual(0)
  })

  it('bundleDetailsSectionCountKey', () => {
    component.vm.$options.watch.bundleDetailsSectionCountKey.call(component.vm, false)
    expect(component.vm.openAccordionList.length).toEqual(1)
  })
  it('selectedExistingProductData', () => {
    component.vm.$options.watch.selectedExistingProductData.call(component.vm, {productSku: 'TOQ-60021'}, {productSku: 'TOQ-60022'})
    component.vm.$options.watch.selectedExistingProductData.call(component.vm, {productSku: 'TOQ-60021'}, {productSku: 'TOQ-60021'})
  })

  it('bundleDetailsSectionCountKey - edit page', () => {
    component.vm._props.pageName = 'edit'
    component.vm.$options.watch.bundleDetailsSectionCountKey.call(component.vm, false)
    expect(component.vm.openAccordionList.length).toEqual(1)
  })

  it('getL4ItemsWithBundleRecipes with flow1', () => {
    component.vm.pageName = 'flow1'
    component.vm.validator[0] = {bundleRecipe:[{quantity: 999, mainImageUrl: 'image url'}]}
    component.vm.getL4ItemsWithBundleRecipes(true)
    expect(component.vm.refreshRecipeCount).toEqual(0)
  })
  it('getL4ItemsWithBundleRecipesSuccess if case', () => {
    component.vm._props.pageName = 'edit'
    component.vm._props.isVariantUpdatedInEdit = true
    component.vm.validator = []
    component.vm.openAccordionList = ['abc']
    const productDetailStores = productDetailStore()
    productDetailStores.itemBasicDetailsByProductSkuItemsMap = {
      'AUU-60001-50570-00002': {itemSku: 'AUU-60001-50570-00002', presentInNextPage: false, itemName: '', itemAttributes: [{attributeCode: 'FA-2000060', value: 'Merah'}, {attributeCode: 'WA-2000001', value: 'red', attributeName: 'Warna'}]}}
    validationObj.productItems = [{Images: [{mainImages: true}], itemSku: 'AUU-60001-50570-00003'}]
    const response = {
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
          'generatedItemName': 'test',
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
          'fbbPickupPointCodes': ['1234'],
          'bundleItemResponses': [{
              "itemSku": "TOQ-70043-00033-00001",
              "itemCode": "MTA-48799046-00001",
              "itemName": "SHEN-15085_adddelete_edit",
              "mainImageUrl": "/catalog-image/111/MTA-48799046/kitkat_shen-15085-adddelete-edit_full01_xy5yo1i.jpg",
              "quantity": 5454,
              "productStatus": "ACTIVE"
          },
          {
              "itemSku": "TOQ-70043-00034-00001",
              "itemCode": "MTA-48799071-00001",
              "itemName": "SHEN-15086 Australia",
              "mainImageUrl": "/catalog-image/109/MTA-48799071/kitkat_shen-15086_full01_ehsn8yl9.jpg",
              "quantity": 3434,
              "productStatus": "ACTIVE"
          }]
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
          'markForDelete': false,
          'fbbPickupPointCodes': []
        }
      ],
      'metadata': {
        'pageSize': 20,
        'pageNumber': 0,
        'totalItems': 25
      }
    }
    expect(component.vm.getL4ItemsWithBundleRecipesSuccess(response)).toBeUndefined()
  })
  it('getL4ItemsWithBundleRecipesSuccess if else case', () => {
    component.vm._props.pageName = 'edit'
    component.vm._props.isVariantUpdatedInEdit = true
    component.vm.validator = []
    component.vm.openAccordionList = ['abc']
    const productDetailStores = productDetailStore()
    productDetailStores.itemBasicDetailsByProductSkuItemsMap = {
      'AUU-60001-50570-00002': {itemSku: 'AUU-60001-50570-00002', presentInNextPage: false, itemName: '', itemAttributes: [{attributeCode: 'FA-2000060', value: 'Merah'}, {attributeCode: 'WA-2000001', value: 'red', attributeName: 'Warna'}]}}
    validationObj.productItems = [{Images: [{mainImages: true}], itemSku: 'AUU-60001-50570-00002'}]
    const response = {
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
          'generatedItemName': 'test',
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
          'fbbPickupPointCodes': ['1234'],
          'bundleItemResponses': [{
              "itemSku": "TOQ-70043-00033-00001",
              "itemCode": "MTA-48799046-00001",
              "itemName": "SHEN-15085_adddelete_edit",
              "mainImageUrl": "/catalog-image/111/MTA-48799046/kitkat_shen-15085-adddelete-edit_full01_xy5yo1i.jpg",
              "quantity": 5454,
              "productStatus": "ACTIVE"
          },
          {
              "itemSku": "TOQ-70043-00034-00001",
              "itemCode": "MTA-48799071-00001",
              "itemName": "SHEN-15086 Australia",
              "mainImageUrl": "/catalog-image/109/MTA-48799071/kitkat_shen-15086_full01_ehsn8yl9.jpg",
              "quantity": 3434,
              "productStatus": "ACTIVE"
          }]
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
          'markForDelete': false,
          'fbbPickupPointCodes': []
        }
      ],
      'metadata': {
        'pageSize': 20,
        'pageNumber': 0,
        'totalItems': 25
      }
    }
    expect(component.vm.getL4ItemsWithBundleRecipesSuccess(response)).toBeUndefined()
  })
  it('getL4ItemsWithBundleRecipesSuccess else case', () => {
    component.vm._props.pageName = 'copyProduct'
    component.vm._props.isVariantUpdatedInEdit = false
    component.vm.openAccordionList = ['abc']
    validationObj.productItems = [{Images: [{mainImages: true}], itemSku: 'AUU-60001-50570-00002', generatedItemName: 'test', bundleRecipe: {}}]
    const response = {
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
          'generatedItemName': 'test',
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
          'fbbPickupPointCodes': ['1234'],
          'bundleItemResponses': [{
              "itemSku": "TOQ-70043-00033-00001",
              "itemCode": "MTA-48799046-00001",
              "itemName": "SHEN-15085_adddelete_edit",
              "mainImageUrl": "/catalog-image/111/MTA-48799046/kitkat_shen-15085-adddelete-edit_full01_xy5yo1i.jpg",
              "quantity": 5454,
              "productStatus": "ACTIVE"
          },
          {
              "itemSku": "TOQ-70043-00034-00001",
              "itemCode": "MTA-48799071-00001",
              "itemName": "SHEN-15086 Australia",
              "mainImageUrl": "/catalog-image/109/MTA-48799071/kitkat_shen-15086_full01_ehsn8yl9.jpg",
              "quantity": 3434,
              "productStatus": "ACTIVE"
          }]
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
          'markForDelete': false,
          'fbbPickupPointCodes': []
        }
      ],
      'metadata': {
        'pageSize': 20,
        'pageNumber': 0,
        'totalItems': 25
      }
    }
    expect(component.vm.getL4ItemsWithBundleRecipesSuccess(response)).toBeUndefined()
  })
  it('toggleChangeSkuPopup', () => {
    component.vm.isChangeSkuPopup = false
    component.vm.selectedVariantObj.selectedVariantIndex = 0
    component.vm.selectedVariantObj.recipeIndex = 0
    const selectedSku = {
      selectedSku: { "itemSku": "BLT-13151-69031-00001",
        "itemCode": "MTA-50180864-00001",
        "itemName": "ApiAutomation_Type1_Product_umBpioDCXu Blue",
        "mainImageUrl": "catalog-image/97/MTA-50180864/puma_apiautomation_full0181.jpg",
        "quantity": 4,
        "productStatus": "ACTIVE",
        "productSku": "BLT-13151-69031",
        "pdpUrl": "https://wwwuatb.gdn-app.com//product-detail-BLT.13151.69031.html",
        "isSelected": true },
      selectedVariantIndex: 0,
      recipeIndex: 0  
    }
    expect(component.vm.toggleChangeSkuPopup(selectedSku)).toBeUndefined()
  })
  it('openChangeSkuPopup', () => {
    component.vm.isChangeSkuPopup = false
    component.vm.selectedVariantObj = {
      variantItemCode: "MTA-50180864-00001",
      selectedVariantIndex: 0,
      recipeIndex: 0  
    }
    expect(component.vm.openChangeSkuPopup("MTA-50180864-00001", 0, 0)).toBeUndefined()
  })
  it('toggleChangeSkuPopup without sku change', () => {
    component.vm.isChangeSkuPopup = false
    component.vm.validator[0] = {bundleRecipe: undefined}
    expect(component.vm.toggleChangeSkuPopup(undefined)).toBeUndefined()
  })
  it('updateSelectedSku', () => {
    component.vm.selectedVariantObj.selectedVariantIndex = 0
    component.vm.selectedVariantObj.recipeIndex = 0
    component.vm.validator[0] = {bundleRecipe:[{quantity: 999, mainImageUrl: 'image url'}]}
    const selectedSku = {
      selectedSku: { "itemSku": "BLT-13151-69031-00001",
        "itemCode": "MTA-50180864-00001",
        "itemName": "ApiAutomation_Type1_Product_umBpioDCXu Blue",
        "mainImageUrl": "catalog-image/97/MTA-50180864/puma_apiautomation_full0181.jpg",
        "quantity": 4,
        "productStatus": "ACTIVE",
        "productSku": "BLT-13151-69031",
        "pdpUrl": "https://wwwuatb.gdn-app.com//product-detail-BLT.13151.69031.html",
        "isSelected": true },
      selectedVariantIndex: 0,
      recipeIndex: 0  
    }
    expect(component.vm.updateSelectedSku(selectedSku)).toBeUndefined()
  })
})
