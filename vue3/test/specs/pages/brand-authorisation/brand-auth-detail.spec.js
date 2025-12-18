import { vitest, expect, vi } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'
import BrandAuthDetail from '@vue3/pages/brand-authorisation/js/brand-auth-detail.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'


vi.mock('@vue3/api/flow1-api-service', () => {
  return {
    default: {
      getBrandsuggestions: vi.fn((params, success, errorHandler) => {
        success({
          body: {
            content: [{
              'brandApprovalStatus': 'APPROVED',
              'id': '2c910a8e59a57d4d0159a683f2590005',
              'predefinedAllowedAttributeCode': 'BRD-00036',
              'sequence': null,
              'value': 'apple',
              'protectedBrand': true
            }, {
              'brandApprovalStatus': 'APPROVED',
              'id': '2c910a8e59a57d4d0159a683f2590005',
              'predefinedAllowedAttributeCode': 'BRD-00038',
              'sequence': null,
              'value': 'samsung',
              'protectedBrand': false
            }],
            metadata: {
              totalItems: 2
            },
            success: true
          }
        })
      }),
    }
  }
})

vi.mock('@vue3/api/brand-authorisation-service', () => {
  return {
    default: {
      checkBrandAuthAlreadyRequested: vi.fn((brandCode  , successCB, errorCB) => {
        successCB({
          data: {
            success: true
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      uploadBrandAuthFile: vi.fn((requestBody, params , successCB, errorCB) => {
        successCB({
          data: {
            success: true
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      submitBrandAuth: vi.fn((requestBody , successCB, errorCB) => {
        successCB({
          data: {
            success: true
          }
        })
        errorCB({body: {errorMessage: 'something wrong'}})
      }),
      updateBrandAuthDetails: vi.fn((requestBody , successCB, errorCB) => {
        successCB({
          data: {
            success: true
          }
        })
        errorCB({body: {errorMessage: 'something wrong'}})
      }),
      getBrandAuthDetail: vi.fn((params , successCB, errorCB) => {
        successCB({
          "requestId": "1",
          "headers": null,
          "errorMessage": null,
          "errorCode": null,
          "success": true,
          "value": {
            "id": "6cd758bd-df06-4a34-b64e-5d4657189362",
            "storeId": "10001",
            "createdDate": 1726767361655,
            "createdBy": "vishnu.dangi",
            "updatedDate": 1726767361655,
            "updatedBy": "vishnu.dangi",
            "version": 0,
            "status": "IN_REVIEW",
            "brandName": "AutoUHORB",
            "iprRegistrationNumber": "ddsd-ddd-2334",
            "authStartDate": 1726590923752,
            "authExpireDate": 1727454923752,
            "documentList": [
              "sample1111_brand_auth.pdf"
            ]
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      })
    }
  }
})
describe('BrandAuthDetail', () => {
  let component
  beforeEach(() => {
    setActivePinia(createPinia())
    component = shallowMount(BrandAuthDetail, {
      global: {
        plugins: [
          createTestingPinia()
        ]
      },
      mocks: {
        $route: {
          name: 'in-review',
          query: {
            brandCode: null,
            status: 'REJECTED'
          }
        },
        $router: [],
        $t: vi.fn()
        }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('getBreadcrumbsPath', () => {
    component = shallowMount(BrandAuthDetail, {
      global: {
        plugins: [
          createTestingPinia()
        ]
      },
      mocks: {
        $route: {
          name: 'in-review',
          query: {
            id: '1',
            isEdit: 'true',
            pageName: 'in-review',
            status: 'ACTIVE'
          }
        },
        $router: [],
        $t: vi.fn()
        }
    })
    component.vm.isEditBrandAuth = true
    expect(component.vm.getBreadcrumbsPath).toEqual(
      [{
        path: 'brand_authorisation.brand_authorisation',
        routeTo: 'in-review'
      },
      {
        path: 'brand_authorisation.edit_title',
        routeTo: 'BrandAuthDetail'
      }]
    )
    component = shallowMount(BrandAuthDetail, {
      global: {
        plugins: [
          createTestingPinia()
        ]
      },
      mocks: {
        $route: {
          name: 'in-review',
          query: {
            id: '1',
            isEdit: 'false',
            pageName: 'authorised-brands',
            status: 'REJECTED'
          }
        },
        $router: [],
        $t: vi.fn()
        }
    })
    component.vm.$route.brandCode = 'ap-1234'
    component.vm.isEditBrandAuth = false
    expect(component.vm.getBreadcrumbsPath).toEqual([{
      path: 'brand_authorisation.brand_authorisation',
      routeTo: 'authorised-brands'
    },
    {
      path: 'brand_authorisation.brand_auth_detail_title',
      routeTo: 'BrandAuthDetail'
    }])
    component = shallowMount(BrandAuthDetail, {
      global: {
        plugins: [
          createTestingPinia()
        ]
      },
      mocks: {
        $route: {
          name: 'in-review',
          query: {
            id: null,
            status: 'ACTIVE'
          }
        },
        $router: [],
        $t: vi.fn()
        }
    })
    component.vm.isEditBrandAuth = null
    expect(component.vm.getBreadcrumbsPath).toEqual([{
      path: 'brand_authorisation.brand_authorisation',
      routeTo: 'BrandAuthorisation'
    },
    {
      path: 'brand_authorisation.request_brand_auth',
      routeTo: 'assemblyRequestForm'
    }])
  })
  it('disableSaveBtn', () => {
    expect(component.vm.disableSaveBtn).toBeTruthy()
  })
  it('disableSaveBtn with all data', () => {
    component.vm.selectedBrand.name = 'apple'
    component.vm.file = [{name: 'somefile.pdf'}]
    component.vm.iprRegistrationNumber = '12345'
    component.vm.selectedEndDate = '19 Sept 2024'
    component.vm.selectedStartDate = '17 Sept 2024'
    expect(component.vm.disableSaveBtn).toBeFalsy()
  })
  it('disableSaveBtn with all data', () => {
    component.vm.selectedBrand.name = 'apple'
    component.vm.file = [{name: 'somefile.pdf'}]
    component.vm.iprRegistrationNumber = '12345'
    component.vm.selectedEndDate = '17 Sept 2024'
    component.vm.selectedStartDate = '19 Sept 2024'
    expect(component.vm.disableSaveBtn).toBeTruthy()
  })
  it('getBrandList', () => {
    expect(component.vm.getBrandList()).toBeUndefined()
  })
  it('selectBrand', () => {
    expect(component.vm.selectBrand({brandCode: '12345', protectedBrand: false})).toBeUndefined()
  })
  it('selectbrand with protectBrand true', () => {
    expect(component.vm.selectBrand({brandCode: '12345', protectedBrand: true})).toBeUndefined()
  })
  it('callOnIsValidRequestSuccess with valid true', () => {
    component.vm.callOnIsValidRequestSuccess(true, 'apple')
    expect(component.vm.selectedBrand.name).toEqual('apple')
  })
  it('callOnIsValidRequestSuccess with valid false', () => {
    component.vm.callOnIsValidRequestSuccess(false, 'apple')
    expect(component.vm.selectedBrand.name).toEqual('')
  })
  it('resetSearchText', () => {
    component.vm.resetSearchText()
    expect(component.vm.searchBrandText).toEqual('')
  })
  it('updateDateValue', () => {
    const date = new Date()
    component.vm.updateDateValue({start: date},'startDate')
    component.vm.updateDateValue({start: date}, 'endDate')
    expect(component.vm.startDateActive).toBeFalsy()
    expect(component.vm.endDateActive).toBeFalsy()
  })
  it('uploadFile', () => {
    component.vm.file = [{name: 'somefile.pdf'}]
    component.vm.uploadFile({})
    component.vm.file = [{name: 'somefile.pdf'}]
    component.vm.uploadFile({file: {name: 'somefile.pdf', size: 12345}})
    component.vm.file = [{name: 'somefile.pdf'}]
    component.vm.uploadFile({file: {name: 'somefile.jpg', size: 12345}})
    component.vm.file = [{name: 'somefile.pdf'}]
    component.vm.uploadFile({file: {name: 'somefile.png', size: 12345}})
    component.vm.file = [{name: 'somefile.pdf'}]
    component.vm.uploadFile({file: {name: 'somefile.jpeg', size: 12345}})
    component.vm.file = [{name: 'somefile.pdf'}]
    component.vm.uploadFile({file: {name: 'somefile.zip', size: 12345}})
    component.vm.file = [{name: 'somefile.pdf'}]
    component.vm.uploadFile({file: {name: 'somefile.zip', size: 52428801}})
    component.vm.file = [{name: 'hello.pdf', size: 123}, {name: 'hello.pdf', size: 123}, {name: 'hello.pdf', size: 123},{name: 'hello.pdf', size: 123}, {name: 'hello.pdf', size: 123}]
    expect(component.vm.uploadFile({file: {name: 'somefile.zip', size: 1234524343}})).toBeUndefined()
  })
  it('callOnAvailableBrandListSuccess for page 0', () => {
    component.vm.callOnAvailableBrandListSuccess({content: [{brandName: 'apple'}], metadata: {totalItems: 25, size: 20, page: 0}})
    expect(component.vm.brandList).toEqual({content: [{brandName: 'apple'}], metadata: {totalItems: 25, size: 20, page: 0}})
  })
  it('callOnAvailableBrandListSuccess for page 1', () => {
    component.vm.callOnAvailableBrandListSuccess({content: [{brandName: 'apple'}], metadata: {totalItems: 25, size: 20, page: 1}})
    expect(component.vm.brandList).toEqual({content: [{brandName: 'apple'}], metadata: {totalItems: 25, size: 20, page: 1}})
  })
  it('closeDialog', () => {
    component.vm.closeDialog()
    expect(component.vm.isDlsDialogBoxOpen).toBeFalsy()
  })
  it('createOrSaveBrand', () => {
    component.vm.file = [{name: 'somefile.pdf', type: 'text/plain'}]
    component.vm.createOrSaveBrand()
    component.vm.file = [{name: 'somefile.pdf', type: 'png'}]
    component.vm.createOrSaveBrand()
    expect(component.vm.isDlsDialogBoxOpen).toBeTruthy()
    component.vm.isEditBrandAuth = true
    component.vm.createOrSaveBrand()
    expect(component.vm.isDlsDialogBoxOpen).toBeTruthy()
  })
  it('fileUpload for cancle and save', () => {
    component.vm.fileUpload({type: 'cancel'})
    component.vm.fileUpload({type: 'save'})
    expect(component.vm.isDlsDialogBoxOpen).toBeFalsy()
  })
  it('fileUpload for cancle and save', () => {
    component.vm.file = [{name: 'somefile.pdf'}]
    component.vm.fileUpload({type: 'save'})
    expect(component.vm.isDlsDialogBoxOpen).toBeFalsy()
  })
  
  it('callOnFileUploadSuccess', () => {
    component.vm.uploadFileCount = 0
    component.vm.file = [{name: 'somefile.pdf'}]
    expect(component.vm.callOnFileUploadSuccess()).toBeUndefined()
  })
  it('callOnFileUploadSuccess', () => {
    component.vm.uploadFileCount = 1
    component.vm.file = [{name: 'somefile.pdf'}]
    expect(component.vm.callOnFileUploadSuccess(2)).toBeUndefined()
  })
  it('callOnSubmitAuthSuccess', () => {
    component.vm.callOnSubmitAuthSuccess()
    expect(component.vm.isDlsDialogBoxOpen).toBeTruthy()
  })
  it('goToListingPage', () => {
    component.vm.goToListingPage()
    expect(component.vm.isDlsDialogBoxOpen).toBeFalsy()
  })
  it('submitBrandAuth', () => {
    component.vm.isEditBrandAuth = null
    component.vm.submitBrandAuth()
    expect(component.vm.isDlsDialogBoxOpen).toBeFalsy()
  })
  it('submitBrandAuth for edit NEED_REVISION', () => {
    component.vm.isEditBrandAuth = true
    component.vm.brandData.status = 'NEED_REVISION'
    component.vm.submitBrandAuth()
    expect(component.vm.isDlsDialogBoxOpen).toBeFalsy()
  })
  it('submitBrandAuth for edit NEED_REVISION', () => {
    component.vm.isEditBrandAuth = true
    component.vm.brandData.status = 'NEED_REVISION'
    component.vm.submitBrandAuth()
    expect(component.vm.isDlsDialogBoxOpen).toBeFalsy()
  })
  it('submitBrandAuth for edit REJECTED', () => {
    component.vm.isEditBrandAuth = true
    component.vm.brandData.status = 'REJECTED'
    component.vm.submitBrandAuth()
    expect(component.vm.isDlsDialogBoxOpen).toBeFalsy()
  })
  it('submitBrandAuth for edit UPCOMING', () => {
    component.vm.isEditBrandAuth = true
    component.vm.brandData.status = 'UPCOMING'
    component.vm.submitBrandAuth()
    expect(component.vm.isDlsDialogBoxOpen).toBeFalsy()
  })
  it('submitBrandAuth for edit IN_REVIEW', () => {
    component.vm.isEditBrandAuth = true
    component.vm.brandData.status = 'IN_REVIEW'
    component.vm.submitBrandAuth()
    expect(component.vm.isDlsDialogBoxOpen).toBeFalsy()
  })
  it('submitBrandAuth for edit INACTIVE', () => {
    component.vm.isEditBrandAuth = true
    component.vm.brandData.status = 'INACTIVE'
    component.vm.submitBrandAuth()
    expect(component.vm.isDlsDialogBoxOpen).toBeFalsy()
  })
  it('submitBrandAuth for edit ACTIVE', () => {
    component.vm.isEditBrandAuth = true
    component.vm.brandData.status = 'ACTIVE'
    component.vm.submitBrandAuth()
    expect(component.vm.isDlsDialogBoxOpen).toBeFalsy()
  })
  it('submitBrandAuth', () => {
    component.vm.isEditBrandAuth = null
    component.vm.submitBrandAuth()
    expect(component.vm.isDlsDialogBoxOpen).toBeFalsy()
  })
  it('init', () => {
    expect(component.vm.init(1, 2)).toBeUndefined()
  })
  it('callOnGetBrandDetailsSuccess failed', () => {
    component.vm.$route = {
      query: {
        isEdit: 'false'
      }
    }
    expect(component.vm.callOnGetBrandDetailsSuccess({ body: { success: false, errorMessage: 'error' }})).toBeUndefined()
  })
  it('callOnGetBrandDetailsSuccess success', () => {
    component.vm.isEditBrandAuth = true
    component.vm.$route = {
      query: {
        isEdit: 'true'
      }
    }
    component.vm.brandData['documentList'] = ['apple.pdf']
    expect(component.vm.callOnGetBrandDetailsSuccess({ body: { success: true, value: { documentList: ['apple.pdf']} }})).toBeUndefined()
  })
  it('callOnGetBrandDetailsSuccess success false', () => {
    component.vm.isEditBrandAuth = true
    component.vm.$route = {
      query: {
        isEdit: 'false'
      }
    }
    component.vm.brandData['documentList'] = ['apple.pdf']
    expect(component.vm.callOnGetBrandDetailsSuccess({ body: { success: true, value: 'value' }})).toBeUndefined()
  })
  it('callOnGetBrandDetailsSuccess success true', () => {
    component.vm.isEditBrandAuth = false
    component.vm.$route = {
      query: {
        isEdit: 'true'
      }
    }
    component.vm.brandData['documentList'] = ['apple.pdf']
    expect(component.vm.callOnGetBrandDetailsSuccess({ body: { success: true, value: 'value' }})).toBeUndefined()
  })
  it('toggleEditMode for editbrand auth null', () => {
    component.vm.isEditBrandAuth = null
    component.vm.brandData['documentList'] = ['apple.pdf']
    component.vm.toggleEditMode()
    expect(component.vm.isEditBrandAuth).toBeFalsy()
  })
  it('toggleEditMode for editbrand auth false', () => {
    component.vm.isEditBrandAuth =  false
    component.vm.brandData['documentList'] = ['apple.pdf']
    component.vm.toggleEditMode()
    expect(component.vm.isEditBrandAuth).toBeTruthy()
  })
  it('clearDateValue', () => {
    component.vm.clearDateValue('startDate')
    expect(component.vm.selectedStartDate).toEqual('')
  })
  it('clearDateValue', () => {
    component.vm.clearDateValue('endDate')
    expect(component.vm.selectedEndDate).toEqual('')
  })
  it('toggleEditMode for editbrand auth true', () => {
    component.vm.isEditBrandAuth =  true
    component.vm.brandData['documentList'] = ['apple.pdf']
    component.vm.toggleEditMode()
    expect(component.vm.isEditBrandAuth).toBeFalsy()
  })
  it('callOnBrandAuthEditSuccess', () => {
    expect(component.vm.callOnBrandAuthEditSuccess()).toBeUndefined()
  })
  it('getBrandListOnScroll', () => {
    component.vm.brandList.metadata = {
      totalItems: 25,
      size: 20
    }
    component.vm.pageNumber = 1
    component.vm.getBrandListOnScroll()
  })
  it('getBrandListOnScroll', () => {
    component.vm.brandList.metadata = {
      totalItems: 25,
      size: 20
    }
    component.vm.pageNumber = 0
    component.vm.getBrandListOnScroll()
  })
})
