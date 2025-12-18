import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import BundleRecipeView from '@vue3/components/RA-Product/product-bundling/js/bundle-recipe-view.js'
setActivePinia(createPinia())

vi.mock('@vue3/api/product-detail-service', () => {
  return {
    default: {
      getL4ItemList: vi.fn((params, requestData, success, errorHandler) => {
        success({
          body: {
            'success': true,
            "content": [
              {
                "itemSku": "DR6-44662-51573-00004",
                "itemCode": "MTA-49305807-00004",
                "itemCatentryId": "DR6-44662-51573-00004",
                "productSku": "DR6-44662-51573",
                "merchantCode": "DR6-44662",
                "storeId": "10001",
                "categoryCode": "AK-1000153",
                "isSynchronized": true,
                "isArchived": null,
                "cncActivated": false,
                "freeSample": false,
                "forceReview": false,
                "markForDelete": false,
                "createdDate": 1700479064019,
                "updatedDate": 1700641476268,
                "generatedItemName": "check product kmqskwsw blue red ",
                "mainImageUrl": "/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg",
                "brand": "Xiaomi",
                "createdBy": "priyadharshini.d@gdn-commerce.com",
                "updatedBy": "pavan",
                "off2OnChannelActive": false,
                "sellerSku": null,
                "upcCode": "",
                "pickupPointCodes": [
                    "PP-3013157"
                ],
                "fbbPickupPointCodes": [],
                "bundleItemResponses": [
                  {
                    "itemSku": "DR6-44662-51573-00006",
                    "itemCode": "MTA-49305807-00006",
                    "itemName": "check product kmqskwsw Green red ",
                    "mainImageUrl": "/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg",
                    "quantity": 25,
                    "productStatus" : "ACTIVE"
                  },
                  {
                    "itemSku": "DR6-44662-51573-00005",
                    "itemCode": "MTA-49305807-00005",
                    "itemName": "check product kmqskwsw Green yellow ",
                    "mainImageUrl": "/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg",
                    "quantity": 9,
                    "productStatus" : "SUSPENDED"
                  },
                  {
                    "itemSku": "DR6-44662-51573-00002",
                    "itemCode": "MTA-49305807-00005",
                    "itemName": "check product kmqskwsw Green green ",
                    "mainImageUrl": "/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg",
                    "quantity": 2,
                    "productStatus" : "ACTIVE"
                  }
                ]
              },
              {
                "itemSku": "DR6-44662-51573-00005",
                "itemCode": "MTA-49305807-00005",
                "itemCatentryId": "DR6-44662-51573-00005",
                "productSku": "DR6-44662-51573",
                "merchantCode": "DR6-44662",
                "storeId": "10001",
                "categoryCode": "AK-1000153",
                "isSynchronized": true,
                "isArchived": null,
                "cncActivated": false,
                "freeSample": false,
                "forceReview": false,
                "markForDelete": false,
                "createdDate": 1700479064020,
                "updatedDate": 1700641476350,
                "generatedItemName": "check product kmqskwsw Green red ",
                "mainImageUrl": "/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg",
                "brand": "Xiaomi",
                "createdBy": "priyadharshini.d@gdn-commerce.com",
                "updatedBy": "pavan",
                "off2OnChannelActive": false,
                "sellerSku": null,
                "upcCode": "",
                "pickupPointCodes": [
                    "PP-3013157"
                ],
                "fbbPickupPointCodes": [],
                "bundleItemResponses": [
                  {
                      "itemSku": "DR6-44662-51573-00009",
                      "itemName": "check product kmqskwsw blue red ",
                      "mainImageUrl": "/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg",
                      "quantity": 7,
                      "productStatus" : "ACTIVE/REJECTED/SUSPENDED/ARCHIVED"
                  },
                  {
                      "itemSku": "DR6-44662-51573-00008",
                      "quantity": 7,
                      "productStatus" : "ACTIVE/REJECTED/SUSPENDED/ARCHIVED"
                  },
                  {
                      "itemSku": "DR6-44662-51573-00002",
                      "itemName": "check product kmqskwsw blue red ",
                      "mainImageUrl": "/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg",
                      "quantity": 0,
                      "productStatus" : "ACTIVE/REJECTED/SUSPENDED/ARCHIVED"
                  },
                  {
                      "itemSku": "DR6-44662-51573-00003",
                      "itemName": "check product kmqskwsw blue red ",
                      "mainImageUrl": "/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg",
                      "quantity": 7,
                      "productStatus" : "ACTIVE/REJECTED/SUSPENDED/ARCHIVED"
                  },
                  {
                      "itemSku": "DR6-44662-51573-00004",
                      "itemCode": "MTA-49305807-00004",
                      "itemName": "check product kmqskwsw blue red ",
                      "mainImageUrl": "/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg",
                      "quantity": 5,
                      "productStatus" : "ACTIVE/REJECTED/SUSPENDED/ARCHIVED"
                  }
                ]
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
    }
  }
})

describe('BundleRecipeView', () => {
  let component
  beforeEach(() => {
    component = shallowMount(BundleRecipeView, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      mocks: {
        $router: [],
        $toast: {
          open: vi.fn()
        }
      },
      propsData: {
        pageName: 'isNeedCorrection'
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('getL4ItemList', () => {
    component.vm.openAccordionList = ['bundleAccordionView']
    expect(component.vm.getL4ItemList(component.vm.openAccordionList.length)).toBeUndefined()
  })

  it('getL4ItemList else', () => {
    component.vm.openAccordionList = []
    component.vm.l4ItemList = []
    expect(component.vm.getL4ItemList(component.vm.openAccordionList.length)).toBeUndefined()
  })
  it('callOnL4ItemListSuccess', () => {
    let res = {
      'success': true,
        "content": [
          {
            "itemSku": "DR6-44662-51573-00004",
            "itemCode": "MTA-49305807-00004",
            "itemCatentryId": "DR6-44662-51573-00004",
            "productSku": "DR6-44662-51573",
            "merchantCode": "DR6-44662",
            "storeId": "10001",
            "categoryCode": "AK-1000153",
            "isSynchronized": true,
            "isArchived": null,
            "cncActivated": false,
            "freeSample": false,
            "forceReview": false,
            "markForDelete": false,
            "createdDate": 1700479064019,
            "updatedDate": 1700641476268,
            "generatedItemName": "check product kmqskwsw blue red ",
            "mainImageUrl": "/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg",
            "brand": "Xiaomi",
            "createdBy": "priyadharshini.d@gdn-commerce.com",
            "updatedBy": "pavan",
            "off2OnChannelActive": false,
            "sellerSku": null,
            "upcCode": "",
            "pickupPointCodes": [
                "PP-3013157"
            ],
            "fbbPickupPointCodes": [],
            "bundleItemResponses": [
              {
                "itemSku": "DR6-44662-51573-00006",
                "itemCode": "MTA-49305807-00006",
                "itemName": "check product kmqskwsw Green red ",
                "mainImageUrl": "/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg",
                "quantity": 25,
                "productStatus" : "ACTIVE"
              },
              {
                "itemSku": "DR6-44662-51573-00005",
                "itemCode": "MTA-49305807-00005",
                "itemName": "check product kmqskwsw Green yellow ",
                "mainImageUrl": "/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg",
                "quantity": 9,
                "productStatus" : "SUSPENDED"
              },
              {
                "itemSku": "DR6-44662-51573-00002",
                "itemCode": "MTA-49305807-00005",
                "itemName": "check product kmqskwsw Green green ",
                "mainImageUrl": "/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg",
                "quantity": 2,
                "productStatus" : "ACTIVE"
              }
            ]
          },
          {
            "itemSku": "DR6-44662-51573-00005",
            "itemCode": "MTA-49305807-00005",
            "itemCatentryId": "DR6-44662-51573-00005",
            "productSku": "DR6-44662-51573",
            "merchantCode": "DR6-44662",
            "storeId": "10001",
            "categoryCode": "AK-1000153",
            "isSynchronized": true,
            "isArchived": null,
            "cncActivated": false,
            "freeSample": false,
            "forceReview": false,
            "markForDelete": false,
            "createdDate": 1700479064020,
            "updatedDate": 1700641476350,
            "generatedItemName": "check product kmqskwsw Green red ",
            "mainImageUrl": "/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg",
            "brand": "Xiaomi",
            "createdBy": "priyadharshini.d@gdn-commerce.com",
            "updatedBy": "pavan",
            "off2OnChannelActive": false,
            "sellerSku": null,
            "upcCode": "",
            "pickupPointCodes": [
                "PP-3013157"
            ],
            "fbbPickupPointCodes": [],
            "bundleItemResponses": [
              {
                  "itemSku": "DR6-44662-51573-00009",
                  "itemName": "check product kmqskwsw blue red ",
                  "mainImageUrl": "/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg",
                  "quantity": 7,
                  "productStatus" : "ACTIVE/REJECTED/SUSPENDED/ARCHIVED"
              },
              {
                  "itemSku": "DR6-44662-51573-00008",
                  "quantity": 7,
                  "productStatus" : "ACTIVE/REJECTED/SUSPENDED/ARCHIVED"
              },
              {
                  "itemSku": "DR6-44662-51573-00002",
                  "itemName": "check product kmqskwsw blue red ",
                  "mainImageUrl": "/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg",
                  "quantity": 0,
                  "productStatus" : "ACTIVE/REJECTED/SUSPENDED/ARCHIVED"
              },
              {
                  "itemSku": "DR6-44662-51573-00003",
                  "itemName": "check product kmqskwsw blue red ",
                  "mainImageUrl": "/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg",
                  "quantity": 7,
                  "productStatus" : "ACTIVE/REJECTED/SUSPENDED/ARCHIVED"
              },
              {
                  "itemSku": "DR6-44662-51573-00004",
                  "itemCode": "MTA-49305807-00004",
                  "itemName": "check product kmqskwsw blue red ",
                  "mainImageUrl": "/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg",
                  "quantity": 5,
                  "productStatus" : "ACTIVE/REJECTED/SUSPENDED/ARCHIVED"
              }
            ]
          }
        ],
        'metadata': {
          'pageSize': 20,
          'pageNumber': 0,
          'totalItems': 25
        }
    }
    expect(component.vm.callOnL4ItemListSuccess(res)).toBeUndefined()
  })

  it('getMainImage', () => {
    component.vm.l4ItemList = [{'mainImageUrl': '/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg'}]
    expect(component.vm.getMainImage(0)).toBeDefined()
  })

  it('getMainImage else', () => {
    component.vm.l4ItemList = []
    expect(component.vm.getMainImage(0)).toBeUndefined()
  })

  it('getMainImage else', () => {
    component.vm.l4ItemList = [{'mainImageUrl': ''}]
    expect(component.vm.getMainImage(0)).toBeUndefined()
  })

  it('getBundleImage', () => {
    component.vm.l4ItemList = [{'bundleItemResponses':[ 
      {'mainImageUrl': '/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg'}
    ]}]
    expect(component.vm.getBundleImage(0,0)).toBeDefined()
  })

  it('getBundleImage', () => {
    component.vm.l4ItemList = []
    expect(component.vm.getBundleImage(0,0)).toBeUndefined()
  })

  it('getBundleImage', () => {
    component.vm.l4ItemList = [{'bundleItemResponses':[ 
      {'mainImageUrl': ''}
    ]}]
    expect(component.vm.getBundleImage(0,0)).toBeUndefined()
  })
  it('isProductInactive', () => {
    component.vm.l4ItemList = [{'bundleItemResponses':[ 
      {'productStatus': 'inactive'}
    ]}]
    expect(component.vm.isProductInactive(0,0)).toBeFalsy()
  })
})
