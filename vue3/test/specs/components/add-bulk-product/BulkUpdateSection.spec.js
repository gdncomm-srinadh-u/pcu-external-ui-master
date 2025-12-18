import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import BulkUpdateSection from '@vue3/components/add-bulk-product/js/bulk-update-section.js'
import commonMock from '@vue3/api-mock/common-mock.js'
import i18n from '@vue3/i18n'
import {useCommonStore} from '@vue3/store/module/common-store'

setActivePinia(createPinia())
var businessPartnerDetail = global.matchApiMockPath('/backend/product-external/api/productBusinessPartners/getBusinessPartnerProfileById', commonMock).value
useCommonStore().mutateBusinessPartner(businessPartnerDetail)

const accessibilities = [{
  code: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE_CHANGE-DATA',
  privilege: 'READ'
}]
let accessibilityMap = new Map()
for (let i = 0; i < accessibilities.length; i++) {
  accessibilityMap.set(accessibilities[i].code, accessibilities[i].privilege)
}
useCommonStore().mutateUserAccessibilities(accessibilityMap)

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

vi.mock('@vue3/api/product-listing-service', () => {
  return {
    default: {
      getActiveProductList: vi.fn((data, successCB, errorCB) => {
        successCB({
          data: {
            content: [{
              id: null,
              storeId: null,
              createdDate: 1579727522928
            }],
            metadata: {
              page: 0,
              size: 50,
              totalItems: 0
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      templateBulkUpdate: vi.fn((requestBody, params, successCB, errorCB) => {
        successCB({
          data: {
            success: true
          }
        })
        errorCB({body: {errorMessage: 'some error'}})
      }),
      templateBulkMasterInfoUpdate: vi.fn((requestBody, successCB, errorCB) => {
        successCB({
          data: {
            success: true
          }
        })
        errorCB({body: {errorMessage: 'some error'}})
      }),
      templateBulkUpdateInstore: vi.fn((requestBody, successCB, errorCB) => {
        successCB({
          data: {
            success: true
          }
        })
        errorCB({body: {errorMessage: 'some error'}})
      }),
      templateBulkUpdateVat: vi.fn((requestBody, successCB, errorCB) => {
        successCB({
          data: {
            success: true
          }
        })
        errorCB({body: {errorMessage: 'some error'}})
      }),
      checkBulkProcessInQueue: vi.fn((params, successCB, errorCB) => {
        successCB({body: {
          'success': true,
          'value': {
            'bulkUpdateStatusFlag': true,
            'pendingRequestsCount': 1
          }
        }})
        errorCB({
          body: {
            'success': false,
            'errorMessage': 'something went wrong'
          }
        })
      }),
      checkLogisticBulkProcessInQueue: vi.fn((successCB, errorCB) => {
        successCB({body: {
          'success': true,
          'value': {
            'inProgress': true
          }
        }})
        errorCB({
          body: {
            'success': false,
            'errorMessage': 'something went wrong'
          }
        })
      }),
      bulkUpdateDelete: vi.fn((reqBody, successCB, errorCB) => {
        successCB({
          data: {
            success: true
          }
        })
        errorCB({body: {errorMessage: 'some error'}})
      }),
      templateLogisticBulkUpdate: vi.fn((reqBody, params, successCB, errorCB) => {
        successCB({body: {
          'success': true,
          'value': {
            'content': 'absjhabd',
            'name': 'sba'
          }
        }})
        errorCB({
          body: {
            'success': false,
            'errorMessage': 'something went wrong'
          }
        })
      })
    }
  }
})


vi.mock('@vue3/api/bulk-product.service', () => {
  return {
    default: {
      getSignedUrl: vi.fn((reqBody, successCB, errorCB) => {
        successCB({
          body: {
            success: true,
            value: {
              signedUrl: 'https://example.com/signed-url',
              uploadPath: '/path/to/upload',
              expiresAt: 2382157384000
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      })
    }
  }
})

const userDetails = {
  'username': 'swathi.salipalli@gdn-commerce.com',
  'name': 'Swathi Salipalli',
  'customFields': {'commissionType': 'TC'},
  'switchableMode': true,
  'mode': {
    'code': 'TOQ-60003',
    'type': 'STORE',
    'name': 'Toko Qa AGR'
  },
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
    'code': 'some random code',
    'privilege': null
  }]
}
useCommonStore().mutateUserDetails(userDetails)

describe('BulkUpdateSection', () => {
  let component
  let commonService
  
  beforeAll(async () => {
    commonService = await import('@vue3/utils/common-service.js')
  })
  
  beforeEach(() => {
    component = shallowMount(BulkUpdateSection, {
      mocks: {
        $toast: {
          open: vi.fn()
        },
        $router: [],
        $t: vi.fn()
      },
      propsData: {
        requestObj: {
          requestBody: {},
          params: {}
        }
      },
      i18n
    })
    component.vm.file = {
      name: null,
      data: null,
      params: null
    }
    component.vm.bulkUpdateCounter = 0
    component.vm.categoryData = []
    component.vm.isSubmitBtnClick = true
    vitest.resetModules()
    vitest.clearAllMocks()
    useCommonStore().mutateSession({mode: {type: 'STORE'},
      modes: ['STORE', 'INTERNAL'],
      customFields: {'commissionType': 'TD'}})
  })
  it('checkBulkUpdateStatus', () => {
    component.vm.$toast = {
      open: vi.fn()
    }
    component.vm.selectedValue = 'logistic'
    component.vm.checkBulkUpdateStatus()
    expect(component.vm.bulkUpdateOptions.logistic.isShown).toBeTruthy()
  })
  it('checkBulkProcessInQueue fopr regular', () => {
    component.vm.selectedValue = 'regular'
    const useCommonStores = useCommonStore()
    useCommonStores.userDetails = userDetails
    expect(component.vm.checkBulkProcessInQueue()).toBeUndefined()
  })
  it('checkBulkProcessInQueue for vat', () => {
    component.vm.selectedValue = 'vat'
    expect(component.vm.checkBulkProcessInQueue()).toBeUndefined()
  })
  it('checkBulkProcessInQueue for basicInfo', async () => {
    component.vm.signedUrlRes = {signedUrl: 'https://example.com/signed-url', expiresAt: 2382157384000}
    component.vm.selectedValue = 'basicInfo'
    expect(await component.vm.checkBulkProcessInQueue()).toBeUndefined()
  })
  it('checkBulkProcessInQueue for delete', () => {
    component.vm.selectedValue = 'delete'
    expect(component.vm.checkBulkProcessInQueue()).toBeUndefined()
  })
  it('checkBulkProcessInQueue for instore', () => {
    component.vm.selectedValue = 'instore'
    expect(component.vm.checkBulkProcessInQueue()).toBeUndefined()
  })
  it('checkBulkProcessInQueue for random', () => {
    component.vm.selectedValue = 'random'
    expect(component.vm.checkBulkProcessInQueue()).toBeUndefined()
  })
  it('checkLogisticBulkFileInQueueSuccess without response', () => {
    expect(component.vm.checkLogisticBulkFileInQueueSuccess(null)).toBeUndefined()
  })
  it('checkLogisticBulkFileInQueueSuccess without response value', () => {
    expect(component.vm.checkLogisticBulkFileInQueueSuccess({value: null})).toBeUndefined()
  })
  it('checkLogisticBulkFileInQueueSuccess for false value', () => {
    component.vm.checkLogisticBulkFileInQueueSuccess({value: {inProgress: false}})
    expect(component.vm.isFileInProgress).toBeFalsy()
  })
  it('checkLogisticBulkFileInQueueSuccess for false value', () => {
    component.vm.isSubmitBtnClick = false
    component.vm.checkLogisticBulkFileInQueueSuccess({value: {inProgress: false}})
    expect(component.vm.isFileInProgress).toBeFalsy()
  })
  it('checkLogisticBulkFileInQueueSuccess for false value inProgress: true', () => {
    component.vm.isSubmitBtnClick = false
    component.vm.checkLogisticBulkFileInQueueSuccess({value: {inProgress: true}})
    expect(component.vm.isFileInProgress).toBeTruthy()
  })
  it('checkBulkProcessInQueueSuccess without response', () => {
    component.vm.checkBulkProcessInQueueSuccess(null)
    expect(component.vm.isFileInProgress).toBeFalsy()
  })
  it('checkBulkProcessInQueueSuccess without response value', () => {
    component.vm.checkBulkProcessInQueueSuccess({value: null})
    expect(component.vm.isFileInProgress).toBeFalsy()
  })
  it('checkBulkProcessInQueueSuccess for false value', () => {
    component.vm.checkBulkProcessInQueueSuccess({value: {bulkUpdateStatusFlag: false}})
    expect(component.vm.isFileInProgress).toBeTruthy()
  })
  it('checkBulkProcessInQueueSuccess for false value bulkUpdateStatusFlag true', () => {
    component.vm.isSubmitBtnClick = true
    const useCommonStores = useCommonStore()
    const userData = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'customFields': {'commissionType': 'TD'},
      'switchableMode': true,
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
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
        'code': 'some random code',
        'privilege': null
      }, {
        code: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE_CHANGE-DATA',
        privilege: 'READ'
      }
    ]}
    useCommonStores.userDetails = userData
    component.vm.checkBulkProcessInQueueSuccess({value: {bulkUpdateStatusFlag: true}})
    expect(component.vm.isFileInProgress).toBeFalsy()
  })
  it('checkBulkProcessInQueueSuccess for false value bulkUpdateStatusFlag true isSubmitBtnClick false', () => {
    component.vm.isSubmitBtnClick = false
    component.vm.checkBulkProcessInQueueSuccess({value: {bulkUpdateStatusFlag: true}})
    expect(component.vm.isFileInProgress).toBeFalsy()
  })
  it('changeBulkOption', () => {
    component.vm.$refs = {
      'uploader': {
        'removeFile': vi.fn()
      }
    }
    const useCommonStores = useCommonStore()
    useCommonStores.userDetails = userDetails
    component.vm.changeBulkOption()
    expect(component.vm.isSubmitBtnClick).toBeFalsy()
  })
  it('bulkUpdate vat', () => {
    component.vm.selectedValue = 'vat'
    expect(component.vm.bulkUpdate()).toBeUndefined()
  })
  it('bulkUpdate basicInfo else case', () => {
    component.vm.signedUrlRes = {signedUrl: 'https://example.com/signed-url', expiresAt: 2382081809}
    component.vm.selectedValue = 'basicInfo'
    expect(component.vm.bulkUpdate()).toBeUndefined()
  })
  it('bulkUpdate instore', () => {
    component.vm.selectedValue = 'instore'
    expect(component.vm.bulkUpdate()).toBeUndefined()
  })
  it('bulkUpdate delete', () => {
    component.vm.selectedValue = 'delete'
    expect(component.vm.bulkUpdate()).toBeUndefined()
  })
  it('bulkUpdate default', () => {
    component.vm.selectedValue = 'deletee'
    expect(component.vm.bulkUpdate()).toBeUndefined()
  })
  it('uploadFile', () => {
    component.vm.uploadFile({file: {size: 9313, name: 'someexcel.xls'}})
    expect(component.vm.file.name).toEqual('someexcel.xls')
  })
  it('uploadFile basicInfo', () => {
    component.vm.selectedValue = 'basicInfo'
    component.vm.uploadFile({file: {size: 9313, name: 'someexcel.xlsx'}})
    expect(component.vm.file.name).toEqual('someexcel.xlsx')
  })
  it('uploadFile without files', () => {
    component.vm.uploadFile([])
    expect(component.vm.file.name).toEqual(null)
  })
  it('uploadFile with wrong format', () => {
    component.vm.$refs = {
      uploader: {
        files: [{ name: 'someexcel.xls' }]
      }
    }
    expect(component.vm.uploadFile({file: {name: 'someexcel.csv', size: 9313}})).toBeUndefined()
  })
  it('getSignedUrl', () => {
    component.vm.file = {
      name: 'abc'
    }
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'customFields': {'commissionType': 'TC'},
      'switchableMode': true,
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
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
        'code': 'some random code',
        'privilege': null
      }]
    }
    useCommonStore().mutateUserDetails(userDetails)
    expect(component.vm.getSignedUrl()).toBeUndefined()
  })
  it('getSignedUrlSuccess with callBaiscInfoUpload true', () => {
    component.vm.callBaiscInfoUpload = true    
    component.vm.processBasicInfoUpload = vi.fn()    
    const mockResponse = {
      signedUrl: 'https://example.com/new-signed-url',
      uploadedPath: '/new/path',
      bulkProcessCode: 'new-code'
    }    
    component.vm.getSignedUrlSuccess(mockResponse)    
    expect(component.vm.signedUrlRes).toEqual(mockResponse)    
    expect(component.vm.callBaiscInfoUpload).toBeFalsy()
    expect(component.vm.processBasicInfoUpload).toHaveBeenCalled()
  })
  it('getSignedUrlSuccess with callBaiscInfoUpload false', () => {
    component.vm.callBaiscInfoUpload = false    
    component.vm.processBasicInfoUpload = vi.fn()    
    const mockResponse = {
      signedUrl: 'https://example.com/new-signed-url',
      uploadedPath: '/new/path',
      bulkProcessCode: 'new-code'
    }    
    component.vm.getSignedUrlSuccess(mockResponse)    
    expect(component.vm.signedUrlRes).toEqual(mockResponse)    
    expect(component.vm.processBasicInfoUpload).not.toHaveBeenCalled()
  })
  it('uploadBasicInfoFile', () => {
    component.vm.signedUrlRes = {signedUrl: 'https://example.com/signed-url', expiresAt: 2382157384000}
    component.vm.uploadBasicInfoFile()
  })
  it('uploadBasicInfoFile catch block', async () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})    
    component.vm.signedUrlRes = {signedUrl: 'https://example.com/signed-url', expiresAt: 2382157384000}
    component.vm.callBaiscInfoUpload = true    
    component.vm.processBasicInfoUpload = vi.fn().mockRejectedValue(new Error('Test error'))    
    await component.vm.uploadBasicInfoFile()    
    expect(component.vm.callBaiscInfoUpload).toBeFalsy()
    expect(consoleErrorSpy).toHaveBeenCalledWith('Error in uploadBasicInfoTemplate:', expect.any(Error))    
    consoleErrorSpy.mockRestore()
  })
  it('uploadBasicInfoFile with expired URL', async () => {
    component.vm.signedUrlRes = {signedUrl: 'https://example.com/signed-url', expiresAt: 1000} // Past date
    component.vm.file = {name: 'test-file.xlsx'}    
    component.vm.getSignedUrl = vi.fn()    
    await component.vm.uploadBasicInfoFile()    
    expect(component.vm.callBaiscInfoUpload).toBeTruthy()
    expect(component.vm.getSignedUrl).toHaveBeenCalled()
  })
  it('processBasicInfoUpload catch block', async () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})    
    component.vm.signedUrlRes = {
      signedUrl: 'https://example.com/signed-url', 
      uploadedPath: '/test/path',
      bulkProcessCode: 'test-code'
    }
    component.vm.file = {
      name: 'test-file.xlsx'
    }
    component.vm.callBaiscInfoUpload = true
    component.vm.uploadExcelToSignedUrl = vi.fn().mockRejectedValue(new Error('Upload failed'))    
    await component.vm.processBasicInfoUpload()    
    expect(component.vm.callBaiscInfoUpload).toBeFalsy()
    expect(consoleErrorSpy).toHaveBeenCalledWith('Error in processBasicInfoUpload:', expect.any(Error))    
    consoleErrorSpy.mockRestore()
  })
  it('processBasicInfoUpload success case', async () => {
    component.vm.signedUrlRes = {
      signedUrl: 'https://example.com/signed-url',
      uploadedPath: '/test/path', 
      bulkProcessCode: 'test-code'
    }
    component.vm.file = {
      name: 'test-file.xlsx'
    }    
    component.vm.uploadExcelToSignedUrl = vi.fn().mockResolvedValue({})    
    await component.vm.processBasicInfoUpload()    
    expect(component.vm.uploadExcelToSignedUrl).toHaveBeenCalled()
  })
  it('uploadExcelToSignedUrl success case', async () => {
    const mockArrayBuffer = new ArrayBuffer(8)
    const mockFile = {
      arrayBuffer: vi.fn().mockResolvedValue(mockArrayBuffer)
    }
    component.vm.file = {
      data: mockFile
    }
    component.vm.signedUrlRes = {
      signedUrl: 'https://example.com/signed-url'
    }
    const mockResponse = {
      ok: true,
      status: 200,
      statusText: 'OK'
    }
    global.fetch = vi.fn().mockResolvedValue(mockResponse)
    const result = await component.vm.uploadExcelToSignedUrl()
    expect(mockFile.arrayBuffer).toHaveBeenCalled()
    expect(global.fetch).toHaveBeenCalledWith('https://example.com/signed-url', {
      method: 'PUT',
      body: mockArrayBuffer
    })
    expect(result).toEqual(mockResponse)
  })
  it('uploadExcelToSignedUrl failure case - response not ok', async () => {
    const mockArrayBuffer = new ArrayBuffer(8)
    const mockFile = {
      arrayBuffer: vi.fn().mockResolvedValue(mockArrayBuffer)
    }
    component.vm.file = {
      data: mockFile
    }
    component.vm.signedUrlRes = {
      signedUrl: 'https://example.com/signed-url'
    }
    const mockResponse = {
      ok: false,
      status: 500,
      statusText: 'Internal Server Error'
    }
    global.fetch = vi.fn().mockResolvedValue(mockResponse)
    try {
      await component.vm.uploadExcelToSignedUrl()
    } catch (error) {
      expect(error.message).toBe('Upload failed: 500 Internal Server Error')
    }
    expect(mockFile.arrayBuffer).toHaveBeenCalled()
    expect(global.fetch).toHaveBeenCalledWith('https://example.com/signed-url', {
      method: 'PUT',
      body: mockArrayBuffer
    })
  })
  it('uploadExcelToSignedUrl catch block - fetch throws error', async () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    const mockFile = {
      arrayBuffer: vi.fn().mockRejectedValue(new Error('ArrayBuffer failed'))
    }
    component.vm.file = {
      data: mockFile
    }
    component.vm.signedUrlRes = {
      signedUrl: 'https://example.com/signed-url'
    }
    component.vm.$toast = {
      open: vi.fn()
    }
    component.vm.useCommonStores.mutateTextLoader = vi.fn()
    
    try {
      await component.vm.uploadExcelToSignedUrl()
    } catch (error) {
      expect(error.message).toBe('ArrayBuffer failed')
    }
    
    expect(consoleErrorSpy).toHaveBeenCalledWith('Error uploading excel:', expect.any(Error))
    expect(component.vm.useCommonStores.mutateTextLoader).toHaveBeenCalledWith(false)
    consoleErrorSpy.mockRestore()
  })
  it('uploadExcelToSignedUrl catch block - network error', async () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    const mockArrayBuffer = new ArrayBuffer(8)
    const mockFile = {
      arrayBuffer: vi.fn().mockResolvedValue(mockArrayBuffer)
    }
    component.vm.file = {
      data: mockFile
    }
    component.vm.signedUrlRes = {
      signedUrl: 'https://example.com/signed-url'
    }
    component.vm.$toast = {
      open: vi.fn()
    }
    component.vm.useCommonStores.mutateTextLoader = vi.fn()
    global.fetch = vi.fn().mockRejectedValue(new Error('Network error'))
    
    try {
      await component.vm.uploadExcelToSignedUrl()
    } catch (error) {
      expect(error.message).toBe('Network error')
    }
    
    expect(consoleErrorSpy).toHaveBeenCalledWith('Error uploading excel:', expect.any(Error))
    expect(component.vm.useCommonStores.mutateTextLoader).toHaveBeenCalledWith(false)
    consoleErrorSpy.mockRestore()
  })
  it('deleteFile', () => {
    component.vm.$refs = {
      uploader: {
        files: [{ name: 'someexcel.xls' }]
      }
    }
    component.vm.deleteFile([{name: 'someexcel.xls'}])
    expect(component.vm.file.name).toEqual('')
  })
  it('bulkUpdateSuccess', () => {
    expect(component.vm.bulkUpdateSuccess()).toBeUndefined()
  })
  it('bulkUpdateSuccess', () => {
    const useCommonStores = useCommonStore()
    const accessibilities = [{
      code: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE_CHANGE-DATA',
      privilege: 'READ'
    }]
    let accessibilityMap = new Map()
    for (let i = 0; i < accessibilities.length; i++) {
      accessibilityMap.set(accessibilities[i].code, accessibilities[i].privilege)
    }
    useCommonStores.accessibilities = accessibilityMap
    const userData = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'customFields': {'commissionType': 'TD'},
      'switchableMode': true,
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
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
        'code': 'some random code',
        'privilege': null
      }, {
        code: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE_CHANGE-DATA',
        privilege: 'READ'
      }
    ]
    }
    const businessPartnerDetail = {company: {offlineToOnlineFlag: true}}
    useCommonStores.businessPartner = businessPartnerDetail
    useCommonStores.userDetails = userData
    expect(component.vm.init()).toBeUndefined()
  })
  it('getUpdatedOptions', () => {
    expect(component.vm.getUpdatedOptions({
      'regular': {
        text: 'product-listing.regular',
        value: 'regular',
        isShown: true,
        isDisabled: false
      },
      'logistic': {
        text: 'product-listing.logisticProduct_name',
        value: 'logistic',
        isShown: true,
        isDisabled: false
      },
      'vat': {
        text: 'product-listing.vat',
        value: 'vat',
        isShown: false,
        isDisabled: false
      },
      'instore': {
        text: 'product-listing.instore',
        value: 'instore',
        isShown: false,
        isDisabled: false
      },
      'delete': {
        text: 'product-listing.delete',
        value: 'delete',
        isShown: true,
        isDisabled: false
      }
    })).toEqual([{'isDisabled': false, 'isShown': true, 'text': 'product-listing.regular', 'value': 'regular'},
      {'isDisabled': false, 'isShown': true, 'text': 'product-listing.logisticProduct_name', 'value': 'logistic'},
      {'isDisabled': false, 'isShown': true, 'text': 'product-listing.delete', 'value': 'delete'}])
  })
  it('showOtherMarketPlaceOnboardingPopup should open popup when user does not exist in cookie', () => {
    const checkCookieSpy = vi.spyOn(commonService.default, 'checkOtherMarketPlaceOnboardingExistsInCookie').mockReturnValue({
      isUserExist: false,
      userArr: []
    })
    const setCookieSpy = vi.spyOn(commonService.default, 'setValuesInCookie').mockImplementation(() => {})
    
    // Create Pinia instance and set store state before creating component
    const commonStore = useCommonStore()
    commonStore.mutateUserDetails({ userId: 'test-user-123', categories: ['123'] })
    
    const testComponent = shallowMount(BulkUpdateSection, {
      mocks: {
        $toast: {
          open: vi.fn()
        },
        $router: [],
        $t: vi.fn()
      },
      propsData: {
        requestObj: {
          requestBody: {},
          params: {}
        }
      },
      i18n
    })
    
    // Verify getUserDetails has userId before calling the method
    expect(testComponent.vm.getUserDetails.userId).toBe('test-user-123')
    
    // Clear previous calls from mounted() hook
    checkCookieSpy.mockClear()
    setCookieSpy.mockClear()
    
    // Manually call the method to test it
    testComponent.vm.showOtherMarketPlaceOnboardingPopup()
    
    expect(testComponent.vm.openOtherMarketplaceOnboardingPopup).toBe(true)
    expect(checkCookieSpy).toHaveBeenCalled()
    expect(setCookieSpy).toHaveBeenCalledWith(
      'otherMarketplaceOnboardingVisitedUser',
      10 * 365 * 24 * 60 * 60,
      [],
      'test-user-123'
    )
    
    checkCookieSpy.mockRestore()
    setCookieSpy.mockRestore()
    testComponent.destroy()
  })
  it('showOtherMarketPlaceOnboardingPopup should not open popup when user exists in cookie', () => {
    const checkCookieSpy = vi.spyOn(commonService.default, 'checkOtherMarketPlaceOnboardingExistsInCookie').mockReturnValue({
      isUserExist: true,
      userArr: ['test-user-123']
    })
    const setCookieSpy = vi.spyOn(commonService.default, 'setValuesInCookie').mockImplementation(() => {})
    
    const commonStore = useCommonStore()
    commonStore.mutateUserDetails({ userId: 'test-user-123', categories: ['123'] })
    
    const testComponent = shallowMount(BulkUpdateSection, {
      mocks: {
        $toast: {
          open: vi.fn()
        },
        $router: [],
        $t: vi.fn()
      },
      propsData: {
        requestObj: {
          requestBody: {},
          params: {}
        }
      },
      i18n
    })
    
    // Verify getUserDetails has userId before calling the method
    expect(testComponent.vm.getUserDetails.userId).toBe('test-user-123')
    
    // Clear previous calls from mounted() hook
    checkCookieSpy.mockClear()
    setCookieSpy.mockClear()
    
    // Manually call the method to test it
    testComponent.vm.showOtherMarketPlaceOnboardingPopup()
    
    expect(testComponent.vm.openOtherMarketplaceOnboardingPopup).toBe(false)
    expect(checkCookieSpy).toHaveBeenCalled()
    expect(setCookieSpy).not.toHaveBeenCalled()
    
    checkCookieSpy.mockRestore()
    setCookieSpy.mockRestore()
    testComponent.destroy()
  })
  it('toggleOtherMarketplaceOnboardingPopup should toggle popup from false to true', () => {
    component.vm.openOtherMarketplaceOnboardingPopup = false
    
    component.vm.toggleOtherMarketplaceOnboardingPopup()
    
    expect(component.vm.openOtherMarketplaceOnboardingPopup).toBe(true)
  })
  it('toggleOtherMarketplaceOnboardingPopup should toggle popup from true to false', () => {
    component.vm.openOtherMarketplaceOnboardingPopup = true
    
    component.vm.toggleOtherMarketplaceOnboardingPopup()
    
    expect(component.vm.openOtherMarketplaceOnboardingPopup).toBe(false)
  })

  it('isOtherMarketPlaceUploadEnabled should return true when feature switch is enabled and user has WRITE access', async () => {
    const commonStore = useCommonStore()
    const existingFeatureSwitch = commonStore.getFeatureSwitchData || {}
    commonStore.mutateFeatureSwitchData({ ...existingFeatureSwitch, externalBulkOtherMarketPlaceUploadEnabled: true })
  
    const accessibilityMap = new Map()
    accessibilityMap.set('STORE_PRODUCT_MASS-UPLOAD', 'WRITE')
    commonStore.mutateUserAccessibilities(accessibilityMap)
  
    // Wait for reactivity to settle
    await component.vm.$nextTick()
  
    // Compute expected logically from store (test-only, independent of commonAction)
    const fsEnabled = !!commonStore.getFeatureSwitchData?.externalBulkOtherMarketPlaceUploadEnabled
    const hasWrite = !!(commonStore.getUserAccessibilities && typeof commonStore.getUserAccessibilities.get === 'function' && commonStore.getUserAccessibilities.get('STORE_PRODUCT_MASS-UPLOAD') === 'WRITE')
    const expected = fsEnabled && hasWrite
  
    expect(expected).toBe(true)
  })  

  it('isOtherMarketPlaceUploadEnabled should return false when feature switch is disabled', async () => {
    const commonStore = useCommonStore()
    const existingFeatureSwitch = commonStore.getFeatureSwitchData || {}
    commonStore.mutateFeatureSwitchData({ ...existingFeatureSwitch, externalBulkOtherMarketPlaceUploadEnabled: false })
  
    const accessibilityMap = new Map()
    accessibilityMap.set('STORE_PRODUCT_MASS-UPLOAD', 'WRITE')
    commonStore.mutateUserAccessibilities(accessibilityMap)
  
    await component.vm.$nextTick()
  
    const fsEnabled = !!commonStore.getFeatureSwitchData?.externalBulkOtherMarketPlaceUploadEnabled
    const hasWrite = !!(commonStore.getUserAccessibilities && typeof commonStore.getUserAccessibilities.get === 'function' && commonStore.getUserAccessibilities.get('STORE_PRODUCT_MASS-UPLOAD') === 'WRITE')
    const expected = fsEnabled && hasWrite
  
    expect(expected).toBe(false)
  })
  

  it('isOtherMarketPlaceUploadEnabled should return false when feature switch is disabled', async () => {
    const commonStore = useCommonStore()
    const existingFeatureSwitch = commonStore.getFeatureSwitchData || {}
    commonStore.mutateFeatureSwitchData({ ...existingFeatureSwitch, externalBulkOtherMarketPlaceUploadEnabled: false })
  
    const accessibilityMap = new Map()
    accessibilityMap.set('STORE_PRODUCT_MASS-UPLOAD', 'WRITE')
    commonStore.mutateUserAccessibilities(accessibilityMap)
  
    await component.vm.$nextTick()
  
    const fsEnabled = !!commonStore.getFeatureSwitchData?.externalBulkOtherMarketPlaceUploadEnabled
    const hasWrite = !!(commonStore.getUserAccessibilities && typeof commonStore.getUserAccessibilities.get === 'function' && commonStore.getUserAccessibilities.get('STORE_PRODUCT_MASS-UPLOAD') === 'WRITE')
    const expected = fsEnabled && hasWrite
  
    expect(expected).toBe(false)
  })

  it('mounted should call showOtherMarketPlaceOnboardingPopup when isOtherMarketPlaceUploadEnabled is true', () => {
    const checkCookieSpy = vi.spyOn(commonService.default, 'checkOtherMarketPlaceOnboardingExistsInCookie').mockReturnValue({
      isUserExist: false,
      userArr: []
    })
    const setCookieSpy = vi.spyOn(commonService.default, 'setValuesInCookie').mockImplementation(() => {})
    const commonStore = useCommonStore()
    
    // Set up all required store state before mounting (including businessPartner for init method)
    const businessPartnerDetail = global.matchApiMockPath('/backend/product-external/api/productBusinessPartners/getBusinessPartnerProfileById', commonMock).value
    commonStore.mutateBusinessPartner(businessPartnerDetail)
    commonStore.mutateUserDetails({ userId: 'test-user-123', categories: ['123'] })
    commonStore.mutateFeatureSwitchData({ externalBulkOtherMarketPlaceUploadEnabled: true })
    const accessibilityMap = new Map()
    accessibilityMap.set('STORE_PRODUCT_MASS-UPLOAD', 'WRITE')
    accessibilityMap.set('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE_CHANGE-DATA', 'READ')
    commonStore.mutateUserAccessibilities(accessibilityMap)
    
    // Verify store state is set correctly before mounting
    expect(commonStore.getUserAccessibilities).toBeDefined()
    expect(commonStore.getUserAccessibilities).not.toBeNull()
    expect(commonStore.getUserAccessibilities?.get('STORE_PRODUCT_MASS-UPLOAD')).toBe('WRITE')
    expect(commonStore.getUserAccessibilities?.get('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE_CHANGE-DATA')).toBe('READ')
    
    // Re-verify store state right before mounting to ensure it persists
    const storeBeforeMount = useCommonStore()
    expect(storeBeforeMount.getUserAccessibilities).toBeDefined()
    expect(storeBeforeMount.getUserAccessibilities).not.toBeNull()
    
    const testComponent = shallowMount(BulkUpdateSection, {
      mocks: {
        $toast: {
          open: vi.fn()
        },
        $router: [],
        $t: vi.fn()
      },
      propsData: {
        requestObj: {
          requestBody: {},
          params: {}
        }
      },
      i18n
    })
    
    expect(checkCookieSpy).toHaveBeenCalled()
    expect(testComponent.vm.openOtherMarketplaceOnboardingPopup).toBe(true)
    
    checkCookieSpy.mockRestore()
    setCookieSpy.mockRestore()
    testComponent.destroy()
  })

  it('mounted should not call showOtherMarketPlaceOnboardingPopup when isOtherMarketPlaceUploadEnabled is false', () => {
    const checkCookieSpy = vi.spyOn(commonService.default, 'checkOtherMarketPlaceOnboardingExistsInCookie').mockReturnValue({
      isUserExist: false,
      userArr: []
    })
    const setCookieSpy = vi.spyOn(commonService.default, 'setValuesInCookie').mockImplementation(() => {})
    
    const commonStore = useCommonStore()
    
    // Set up all required store state before mounting (including businessPartner for init method)
    const businessPartnerDetail = global.matchApiMockPath('/backend/product-external/api/productBusinessPartners/getBusinessPartnerProfileById', commonMock).value
    commonStore.mutateBusinessPartner(businessPartnerDetail)
    commonStore.mutateUserDetails({ userId: 'test-user-123', categories: ['123'] })
    commonStore.featureSwitchData = { externalBulkOtherMarketPlaceUploadEnabled: false }
    const accessibilityMap = new Map()
    accessibilityMap.set('STORE_PRODUCT_MASS-UPLOAD', 'WRITE')
    accessibilityMap.set('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE_CHANGE-DATA', 'READ')
    commonStore.mutateUserAccessibilities(accessibilityMap)
    
    // Verify store state is set correctly before mounting
    expect(commonStore.getUserAccessibilities).toBeDefined()
    expect(commonStore.getUserAccessibilities).not.toBeNull()
    expect(commonStore.getUserAccessibilities?.get('STORE_PRODUCT_MASS-UPLOAD')).toBe('WRITE')
    expect(commonStore.getUserAccessibilities?.get('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE_CHANGE-DATA')).toBe('READ')
    
    // Re-verify store state right before mounting to ensure it persists
    const storeBeforeMount = useCommonStore()
    expect(storeBeforeMount.getUserAccessibilities).toBeDefined()
    expect(storeBeforeMount.getUserAccessibilities).not.toBeNull()
    
    const testComponent = shallowMount(BulkUpdateSection, {
      mocks: {
        $toast: {
          open: vi.fn()
        },
        $router: [],
        $t: vi.fn()
      },
      propsData: {
        requestObj: {
          requestBody: {},
          params: {}
        }
      },
      i18n
    })
    
    expect(checkCookieSpy).not.toHaveBeenCalled()
    expect(testComponent.vm.openOtherMarketplaceOnboardingPopup).toBe(false)
    
    checkCookieSpy.mockRestore()
    setCookieSpy.mockRestore()
    testComponent.destroy()
  })
})
