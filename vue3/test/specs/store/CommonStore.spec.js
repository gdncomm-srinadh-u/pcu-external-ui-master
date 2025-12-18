import { expect, vi, beforeEach, describe, it } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'

import externalService from '@vue3/api/external-service'

describe('common-store.js', () => {
  beforeEach(() => {
    // Setup fresh pinia instance for each test
    setActivePinia(createPinia())
  })

  const userData = {
    'mode': {
      'type': 'VENDOR'
    }
  }

  it('mutation', () => {
    const store = useCommonStore()
    const listingStore = productListingStore()

    store.mutateUserDetails(userData)
    expect(store.getUserDetails).toEqual(userData)

    store.mutateIsUserFlag(true)
    expect(store.getUserFlag).toEqual(true)

    store.mutateLanguageKey('en')
    expect(store.getLanguageKey).toEqual('en')

    store.mutateDialogBox({data: {title: 'Add product'}, show: false})
    expect(store.getDialogBoxData.data).toEqual({title: 'Add product'})

    store.mutateTextLoader(false)
    expect(store.showTextLoader).toEqual(false)

    store.mutateFeatureSwitchData({'unifiedBulkUploadSwitch': true})
    expect(store.getFeatureSwitchData).toEqual({'unifiedBulkUploadSwitch': true})

    store.mutateKeywordValidationList([{
      'keywordId': 'keyword_id',
      'keyword': 'Edit Keyword'
    }, {
      'keywordId': 'keyword_id 2',
      'keyword': 'Edit Keyword 2'
    }])
    expect(store.getKeywordValidationsList).toEqual([{
      'keywordId': 'keyword_id',
      'keyword': 'Edit Keyword'
    }, {
      'keywordId': 'keyword_id 2',
      'keyword': 'Edit Keyword 2'
    }])

    store.mutateTrackerUniqueId('1234567')
    expect(store.getTrackerUniqueId).toEqual('1234567')
  })

  it('getters', () => {
    const store = useCommonStore()  

    store.mutateUserDetails(userData)
    expect(store.getUserDetails).toEqual(userData)

    store.mutateIsUserFlag(true)
    expect(store.getUserFlag).toEqual(true)

    store.mutateLanguageKey('en')
    expect(store.getLanguageKey).toEqual('en')

    store.mutateSectionLoader(true)
    expect(store.getSectionLoaderState).toEqual(true)

    store.mutateSession({})
    expect(store.getSession).toEqual({})

    store.mutateUserDetails({mode: {}})
    expect(store.isMode('UNIT-TEST')).toEqual(false)
    
    store.mutateUserDetails({modes: []})
    expect(store.isMultiMode).toEqual(false)

    store.mutateShowPreorderQuota(true)
    expect(store.getShowPreorderQuota).toEqual(true)
  })

  it('action toggleSectionLoader', () => {
    const store = useCommonStore()
    store.mutateSectionLoader(true)
    expect(store.getSectionLoaderState).toBe(true)
  })

  it('action setToasterVal', () => {
    const store = useCommonStore()
    store.mutateToaster({
      show: true,
      type: 'success',
      text: 'success'
    })
    expect(store.getToaster.show).toBe(true)
    expect(store.getToaster.type).toBe('success')
    expect(store.getToaster.text).toBe('success')
  })

  it('action setSweetALertVal', () => {
    const store = useCommonStore()
    store.setSweetALertVal({
      show: true,
      type: 'success',
      title: 'success title',
      text: 'success text',
      showCancelBtn: true,
      cancelBtnText: null,
      cancelBtnFn: null,
      confirmBtnText: null,
      confirmBtnFn: null,
      showLink: false,
      linkText: null,
      linkFn: null
    })
    expect(store.sweetAlert.show).toBe(true)
    expect(store.sweetAlert.type).toBe('success')
    expect(store.sweetAlert.title).toBe('success title')
    expect(store.sweetAlert.text).toBe('success text')
  })

  it('action get user details with success', () => {
    const store = useCommonStore()
    externalService.getUserDetails = vi.fn((success, errorHandler) =>
      success({
        body: {
          'success': true,
          'value': {
            'mode': {
              'type': 'STORE'
            }
          }
        }
      })
    )
    
    store.getUsersDetails({
      success: vi.fn(),
      failure: vi.fn()
    })
    
    expect(store.getUserDetails).toEqual({
      'mode': {
        'type': 'STORE'
      }
    })
  })
  it('action get USER details success with null value', () => {
    externalService.getUserDetails = vi.fn((success, errorHandler) =>
      success({
        body: {
          'success': true,
          'value': {
            switchableMode: true,
            accessibilities: [{'code': 'ACCESSIBILITY', 'privilege': 'read'}]
          }
        }
      })
    )
    const store = useCommonStore()
    store.mutateUserDetails(null)
    store.getUsersDetails({
      success: vi.fn(),
      failure: vi.fn()
    })
  })

  it('action get USER details success with null value', () => {
    externalService.getUserDetails = vi.fn((success, errorHandler) =>
      success({
        body: {
          'success': false,
          'value': null
        }
      })
    )
    const store = useCommonStore()
    store.mutateUserDetails(null)
    store.getUsersDetails({
      success: vi.fn(),
      failure: vi.fn()
    })
  })

  it('action get user details failure', () => {
    externalService.getUserDetails = vi.fn((success, errorHandler) =>
      errorHandler({
        body: {
          'success': false,
          'errorMessage': 'some thing went wrong'
        }
      })
    )
    const store = useCommonStore()
    store.mutateUserDetails({})
    store.getUsersDetails({
      success: vi.fn(),
      failure: vi.fn()
    })
  })
  it('action toggleTextScreenLoader..', () => {
    const store = useCommonStore()
    store.mutateTextLoader(true)
    expect(store.showTextLoader).toBe(true)
  })

  it('template download', async () => {
    const store = useCommonStore()
    externalService.getAllExternalTemplateDownloadPath = vi.fn((success, errorHandler) => {
      success({
        body: {
          success: true,
          value: {
            internalTemplateDownloadFilePathMap: {
              LOGISTICS: '/xbulk/templates/bulk_update_logistic_sku.xlsx'
            }
          }
        }
      })
    })
    
    await store.getAllExternalTemplateDownloadPath()
    expect(store.getTemplateDownloadPathMap).toBeDefined()
  })

  it('action feature switch data success', async () => {
    const store = useCommonStore()
    externalService.getFeatureSwitchData = vi.fn((success) =>
      success({
        body: {
          'success': true,
          'value': {
            productSystemParameterSwitchValues: {
              'unifiedBulkUploadSwitch': false,
              'restrictedKeyword': 'ganja'
            }
          }
        }
      })
    )
    await store.getFeatureSwitchInfo()
    expect(store.getFeatureSwitchData).toBeDefined()
  })
  it('externalService.getKeywordValidationList', async () => {
    const store = useCommonStore()
    externalService.getKeywordValidationList = vi.fn((successCB, errorCB) => {
      successCB({
        body: {
          content: [{
            'keywordId': 'keyword_id',
            'keyword': 'Edit Keyword'
          }, {
            'keywordId': 'keyword_id 2',
            'keyword': 'Edit Keyword 2'
          }]
        }
      })
    })
    await store.getKeywordValidationList({
      vm: {
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      }
    })
    expect(store.getKeywordValidationsList).toBeDefined()
  })
  it('action feature switch data success without restrictedkeyword', async () => {
    externalService.getFeatureSwitchData = vi.fn((success) =>
      success({
        body: {
          'success': true,
          'value': {
            productSystemParameterSwitchValues: {
              'unifiedBulkUploadSwitch': false,
            }
          }
        }
      })
    )
    const store = useCommonStore()
    await store.getFeatureSwitchInfo()
  })
  it('action feature switch data failure', async () => {
    externalService.getFeatureSwitchData = vi.fn((success, errorHandler) =>
      errorHandler({
        body: {
          'success': false,
          'errorMessage': 'some thing went wrong'
        }
      })
    )
    const store = useCommonStore()
    try {
      await store.getFeatureSwitchInfo()
    } catch (error) {
      expect(error).toBeDefined()
    }
  })
  it('action failure getBusinessPartner', async () => {
    const store = useCommonStore()
    externalService.getBusinessPartner = vi.fn((success, errorHandler) =>
      errorHandler({
        body: {
          'success': false,
          'errorMessage': 'some thing went wrong'
        }
      })
    )
    
    try {
      await store.getBusinessPartners({
        vm: {
          $t: vi.fn(),
          $toast: {
            open: vi.fn()
          }
        }
      })
    } catch (error) {
      expect(error).toBeDefined()
    }
  })
  it('action success false but content present getBusinessPartner', async () => {
    const store = useCommonStore()
    externalService.getBusinessPartner = vi.fn((success, errorHandler) =>
      success({
        body: {
          'success': true,
          'requestId': 'jasicka.i.kusuma@gdn-commerce.com--5724676969936169875',
          'value': {
            'businessPartnerCode': 'TOQ-15120',
            'businessPartnerType': '1',
            'businessPartnerName': 'Toko Seoul Delay - CM 1',
            'id': '581ae487d912711904dd0b8a'
          }
        }
      })
    )
    
    await store.getBusinessPartners({
      vm: {
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      successCB: vi.fn()
    })
  })
  it('action failure getLogisticProducts', () => {
    const store = useCommonStore()
    externalService.getLogisticProducts = vi.fn((merchantDeliveryType, success, errorHandler) =>
      errorHandler({
        body: {
          'success': false,
          'errorMessage': 'some thing went wrong'
        }
      })
    )
    
    store.getLogisticsProducts({
      merchantDeliveryType: 'test',
      vm: {
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      successCB: vi.fn(),
      errorCB: vi.fn()
    })
  })
  it('action getCatalogData without success call', async () => {
    const store = useCommonStore()
    externalService.getCatalogData = vi.fn((success, errorHandler) => {
      success({
        body: {
          'errorMessage': null,
          'errorCode': null,
          'success': true,
          'requestId': 'ratan@mail.com-8612420352398145266',
          'content': [
            {
              'id': '41591a5a-daad-11e4-b9d6-1681e6b88ec1',
              'name': 'MASTER CATALOG',
              'catalogCode': '10001',
              'catalogType': 'MASTER_CATALOG'
            }
          ],
          'metadata': {
            'page': 0,
            'size': 0,
            'totalItems': null
          }
        }
      })
    })
    
    await store.getCatalogData({
      success: null,
      vm: {
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      }
    })
  })
  it('action getCatalogData without success call', () => {
    externalService.getCatalogData = vi.fn((success, errorHandler) => {
      success({
        body: {
          'errorMessage': null,
          'errorCode': null,
          'success': true,
          'requestId': 'ratan@mail.com-8612420352398145266',
          'content': [
            {
              'id': '41591a5a-daad-11e4-b9d6-1681e6b88ec1',
              'name': 'MASTER CATALOG',
              'catalogCode': '10001',
              'catalogType': 'MASTER_CATALOG'
            }
          ],
          'metadata': {
            'page': 0,
            'size': 0,
            'totalItems': null
          }
        }
      })
    })
    useCommonStore().getCatalogData({
      success: null,
      vm: this
    })
  })
  it('action getPickupPointDetails', () => {
    externalService.getPickupPointDetails = vi.fn((requestBody, params, success, errorHandler) =>
      success({
        body: {
          'success': true,
          'requestId': 'local.testing@gdn-commerce.com-1a2a780f-8ca9-4e92-a344-4f171a53de6d',
          'content': [{
            'id': '9e5f5653-e9cc-4e8f-9685-802c2c0b2a1d',
            'storeId': '10001',
            'createdDate': 1684745959672,
            'createdBy': 'aishwarya.l@gdn-commerce.com',
            'updatedDate': 1687435466467,
            'updatedBy': 'aishwarya.l@gdn-commerce.com',
            'version': null,
            'code': 'PP-3403674',
            'name': 'fbb1',
            'businessPartnerCode': 'FBB-60021',
            'address': null,
            'countryCode': 'ID',
            'cityName': 'Kab. Badung',
            'provinceCode': 'ID-1',
            'provinceName': 'Bali',
            'cityCode': 'ID-1-1',
            'districtCode': 'ID-1-1-2',
            'districtName': 'Kuta',
            'subDistrictCode': 'ID-1-1-2-4',
            'subDistrictName': 'Seminyak',
            'zipCode': '80361',
            'telephone': '89898998',
            'fax': null,
            'additionalInfo': null,
            'contactPersonName': 'Responsible Name',
            'contactEmail': 'user.2872384913@mail.com',
            'contactTelephone': '620000000000',
            'contactTelephoneExt': null,
            'coverageAreaSetting': 'all',
            'warehouseId': null,
            'locationId': '10061',
            'activated': true,
            'originId': 'Origin-Kuta',
            'geolocation': {
              'placeId': 'ChIJf6_vhSFH0i0RBDAqeQZnYKA',
              'latitude': -8.6891112,
              'longitude': 115.1673475,
              'streetAddress': 'Jl. Raya Seminyak No.1/73, Seminyak, Kec. Kuta, Kabupaten Badung, Bali 80361, Indonesia'
            },
            'externalPickupPointCode': null,
            'cncActivated': false,
            'archived': false,
            'defaultAddress': true,
            'hasBusinessHours': true,
            'businessHourOption': 'default',
            'fbbActivated': true
          }],
          'metadata': {
            'page': 0,
            'size': 20,
            'totalItems': 24
          }
        }
      })
    )
    useCommonStore().getPickupPointDetails({
      requestBody: {
        fbbActivated: true
      },
      params: {},
      success: vi.fn(),
      vm: this,
      apiCallType: 'dropDownCall'
    })
  })
  it('action getPickupPointDetails', () => {
    externalService.getPickupPointDetails = vi.fn((requestBody, params, success, errorHandler) =>
      success({
        body: {
          'success': true,
          'requestId': 'local.testing@gdn-commerce.com-1a2a780f-8ca9-4e92-a344-4f171a53de6d',
          'content': [{
            'id': '9e5f5653-e9cc-4e8f-9685-802c2c0b2a1d',
            'storeId': '10001',
            'createdDate': 1684745959672,
            'createdBy': 'aishwarya.l@gdn-commerce.com',
            'updatedDate': 1687435466467,
            'updatedBy': 'aishwarya.l@gdn-commerce.com',
            'version': null,
            'code': 'PP-3403674',
            'name': 'fbb1',
            'businessPartnerCode': 'FBB-60021',
            'address': null,
            'countryCode': 'ID',
            'cityName': 'Kab. Badung',
            'provinceCode': 'ID-1',
            'provinceName': 'Bali',
            'cityCode': 'ID-1-1',
            'districtCode': 'ID-1-1-2',
            'districtName': 'Kuta',
            'subDistrictCode': 'ID-1-1-2-4',
            'subDistrictName': 'Seminyak',
            'zipCode': '80361',
            'telephone': '89898998',
            'fax': null,
            'additionalInfo': null,
            'contactPersonName': 'Responsible Name',
            'contactEmail': 'user.2872384913@mail.com',
            'contactTelephone': '620000000000',
            'contactTelephoneExt': null,
            'coverageAreaSetting': 'all',
            'warehouseId': null,
            'locationId': '10061',
            'activated': true,
            'originId': 'Origin-Kuta',
            'geolocation': {
              'placeId': 'ChIJf6_vhSFH0i0RBDAqeQZnYKA',
              'latitude': -8.6891112,
              'longitude': 115.1673475,
              'streetAddress': 'Jl. Raya Seminyak No.1/73, Seminyak, Kec. Kuta, Kabupaten Badung, Bali 80361, Indonesia'
            },
            'externalPickupPointCode': null,
            'cncActivated': false,
            'archived': false,
            'defaultAddress': true,
            'hasBusinessHours': true,
            'businessHourOption': 'default',
            'fbbActivated': true
          }],
          'metadata': {
            'page': 0,
            'size': 20,
            'totalItems': 24
          }
        }
      })
    )
    useCommonStore().getPickupPointDetails({
      requestBody: {
        fbbActivated: false
      },
      params: {},
      success: vi.fn(),
      vm: this,
      apiCallType: 'dropDownCall'
    })
  })
  it('action getAllPickupPointDetails', () => {
    externalService.getPickupPointDetails = vi.fn((requestBody, params, success, errorHandler, vm) => {
      success({
        body: {
          'success': true,
          'requestId': 'local.testing@gdn-commerce.com-1a2a780f-8ca9-4e92-a344-4f171a53de6d',
          'content': [{
            'id': '9e5f5653-e9cc-4e8f-9685-802c2c0b2a1d',
            'storeId': '10001',
            'createdDate': 1684745959672,
            'createdBy': 'aishwarya.l@gdn-commerce.com',
            'updatedDate': 1687435466467,
            'updatedBy': 'aishwarya.l@gdn-commerce.com',
            'version': null,
            'code': 'PP-3403674',
            'name': 'fbb1',
            'businessPartnerCode': 'FBB-60021',
            'address': null,
            'countryCode': 'ID',
            'cityName': 'Kab. Badung',
            'provinceCode': 'ID-1',
            'provinceName': 'Bali',
            'cityCode': 'ID-1-1',
            'districtCode': 'ID-1-1-2',
            'districtName': 'Kuta',
            'subDistrictCode': 'ID-1-1-2-4',
            'subDistrictName': 'Seminyak',
            'zipCode': '80361',
            'telephone': '89898998',
            'fax': null,
            'additionalInfo': null,
            'contactPersonName': 'Responsible Name',
            'contactEmail': 'user.2872384913@mail.com',
            'contactTelephone': '620000000000',
            'contactTelephoneExt': null,
            'coverageAreaSetting': 'all',
            'warehouseId': null,
            'locationId': '10061',
            'activated': true,
            'originId': 'Origin-Kuta',
            'geolocation': {
              'placeId': 'ChIJf6_vhSFH0i0RBDAqeQZnYKA',
              'latitude': -8.6891112,
              'longitude': 115.1673475,
              'streetAddress': 'Jl. Raya Seminyak No.1/73, Seminyak, Kec. Kuta, Kabupaten Badung, Bali 80361, Indonesia'
            },
            'externalPickupPointCode': null,
            'cncActivated': false,
            'archived': false,
            'defaultAddress': true,
            'hasBusinessHours': true,
            'businessHourOption': 'default',
            'fbbActivated': true
          }],
          'metadata': {
            'page': 0,
            'size': 20,
            'totalItems': 1
          }
        }
      }),
      errorHandler({
        body: {
          'success': false,
          'errorMessage': 'some thing went wrong'
        }
      })
    }
    )
    useCommonStore().getAllPickupPointDetails({
      requestBody: {
        fbbActivated: true
      },
      params: {},
      successCB: vi.fn(),
      vm: {
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      }
    })
  })
  it('action getAllPickupPointDetails', () => {
    externalService.getPickupPointDetails = vi.fn((requestBody, params, success, errorHandler, vm) => {
      success({
        body: {
          'success': true,
          'requestId': 'local.testing@gdn-commerce.com-1a2a780f-8ca9-4e92-a344-4f171a53de6d',
          'content': [{
            'id': '9e5f5653-e9cc-4e8f-9685-802c2c0b2a1d',
            'storeId': '10001',
            'createdDate': 1684745959672,
            'createdBy': 'aishwarya.l@gdn-commerce.com',
            'updatedDate': 1687435466467,
            'updatedBy': 'aishwarya.l@gdn-commerce.com',
            'version': null,
            'code': 'PP-3403674',
            'name': 'fbb1',
            'businessPartnerCode': 'FBB-60021',
            'address': null,
            'countryCode': 'ID',
            'cityName': 'Kab. Badung',
            'provinceCode': 'ID-1',
            'provinceName': 'Bali',
            'cityCode': 'ID-1-1',
            'districtCode': 'ID-1-1-2',
            'districtName': 'Kuta',
            'subDistrictCode': 'ID-1-1-2-4',
            'subDistrictName': 'Seminyak',
            'zipCode': '80361',
            'telephone': '89898998',
            'fax': null,
            'additionalInfo': null,
            'contactPersonName': 'Responsible Name',
            'contactEmail': 'user.2872384913@mail.com',
            'contactTelephone': '620000000000',
            'contactTelephoneExt': null,
            'coverageAreaSetting': 'all',
            'warehouseId': null,
            'locationId': '10061',
            'activated': true,
            'originId': 'Origin-Kuta',
            'geolocation': {
              'placeId': 'ChIJf6_vhSFH0i0RBDAqeQZnYKA',
              'latitude': -8.6891112,
              'longitude': 115.1673475,
              'streetAddress': 'Jl. Raya Seminyak No.1/73, Seminyak, Kec. Kuta, Kabupaten Badung, Bali 80361, Indonesia'
            },
            'externalPickupPointCode': null,
            'cncActivated': false,
            'archived': false,
            'defaultAddress': true,
            'hasBusinessHours': true,
            'businessHourOption': 'default',
            'fbbActivated': true
          }],
          'metadata': {
            'page': 0,
            'size': 20,
            'totalItems': 25
          }
        }
      }),
      errorHandler({
        body: {
          'success': false,
          'errorMessage': 'some thing went wrong'
        }
      })
    }
    )
    useCommonStore().getAllPickupPointDetails({
      requestBody: {
        fbbActivated: true
      },
      params: {},
      successCB: vi.fn(),
      vm: {
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      }
    })
  })
  it('action getSellerPenaltyInfo', () => {
    externalService.getSellerPenaltyInfo = vi.fn((success, failure) => {
      success({
        body: {
          'success': true,
          'value': {
            'tickerAction': {
              'en': 'You can’t add more products due to reaching the penalty points limit.',
              'id': 'Anda tidak bisa menambah produk lagi karena telah mencapai batas poin penalti.'
            },
            'tickerDescription': {
              'en': 'You can’t add more products due to reaching the penalty points limit.',
              'id': 'Anda tidak bisa menambah produk lagi karena telah mencapai batas poin penalti.'
            }
          }
        }
      }),
      failure({
        body: {
          'success': false,
          'errorMessage': 'some thing went wrong'
        }
      })
    })
    useCommonStore().getSellerPenaltyInfo({
      success: vi.fn(),
      failure: vi.fn()
    })
  })
})
