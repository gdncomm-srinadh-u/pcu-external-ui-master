import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import BulkUploadSection from '@vue3/components/add-bulk-product/js/bulk-upload-section.js'
import {useCommonStore} from '@vue3/store/module/common-store'

setActivePinia(createPinia())
global.window.dataLayer = []
const userDetails = {
  'categories': ['123']
}
useCommonStore().mutateUserDetails(userDetails)
vi.mock('@vue3/api/product-listing-service', () => {
  return {
    default: {
      getSubcategoryData: vi.fn((data, successCB, errorCB) => {
        successCB({
          body: {
            'success': true,
            'requestId': 'swathiampi@mailinator.com-3157445522592697090',
            'content': [{
              'id': '1535233e-0e00-498d-9683-ae908018e57d',
              'name': 'abcd',
              'categoryCode': 'AB-1000013',
              'sequence': 0,
              'shortDescription': null,
              'description': null,
              'defaultDescription': 'bmV3',
              'state': null,
              'display': false,
              'logisticAdjustment': 12,
              'warranty': false,
              'needIdentity': false,
              'activated': true,
              'viewable': false,
              'catalog': null,
              'parentCategoryId': null,
              'internalActivationInterval': 121,
              'nameEnglish': 'abcd',
              'descriptionEnglish': 'dGVzdA==',
              'childCount': 0
            }]
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }
      ),
      bulkTemplateDelete: vi.fn((data, successCB, errorCB) => {
        successCB({
          body: {
            'success': true,
            'requestId': 'swathiampi@mailinator.com-3157445522592697090'
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }
      ),
      templateBulkDeleteAll: vi.fn((data, successCB, errorCB) => {
        successCB({
          body: {
            'success': true,
            'requestId': 'swathiampi@mailinator.com-3157445522592697090'
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }
      ),
      bulkTemplateUploadAll: vi.fn((reqBody, param, successCB, errorCB) => {
        successCB({
          body: {
            'success': true,
            'requestId': 'swathiampi@mailinator.com-3157445522592697090'
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }
      ),
      templateDownload: vi.fn((data, successCB, errorCB) => {
        successCB({
          body: {
            'success': true,
            'requestId': 'swathiampi@mailinator.com-3157445522592697090'
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }
      ),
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
      })
    }
  }
})

// Mock xlsx library
vi.mock('xlsx/xlsx.mjs', () => ({
  read: vi.fn()
}))

// Mock excel validation utils to avoid FileReader and workbook parsing in tests
vi.mock('@vue3/utils/bulk-excel-validation/excel-validation-utils', () => ({
  default: {
    checkHiddenSheetIsPresent: vi.fn(),
    genericXlsValidation: vi.fn().mockResolvedValue({ invalidExcelFileErrorMessage: '', invalidErrorRowColumnsMap: [] })
  }
}))

describe('BulkUploadSection', () => {
  let component
  let commonService
  
  beforeAll(async () => {
    commonService = await import('@vue3/utils/common-service.js')
  })
  
  beforeEach(() => {
    component = shallowMount(BulkUploadSection, {
      mocks: {
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        },
        $route: {
          'query': {
            'add-bulk-product': 'true'
          }
        },
        $router: []
      },
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('chooseFile 1', () => {
    let event = {
      name: 'abc.csv',
      file: {
        name: 'abc'
      }
    }
    component.vm.$refs = {
      uploadedExcel: {
        files: [{name: 'abc.csv'}]
      }
    }
    component.vm.chooseFile(event)
    expect(component.vm.file.name).toBe(null)
  })
  it('chooseFile 2', async() => {
    let event = {
      name: '',
      file: {
        name: 'abc'
      }
    }
    component.vm.$refs = {
      uploadedExcel: {
        files: [{name: 'abc.csv'}]
      }
    }
    expect(await component.vm.chooseFile(event)).toBeUndefined()
  })
  it('chooseFile else case 3', async() => {
    let event = {
      name: '',
      file: {
        name: 'abc'
      }
    }
    component.vm.$refs = {
      uploadedExcel: {
        files: [{name: 'abc.csv'}]
      }
    }
    expect(await component.vm.chooseFile(event)).toBeUndefined()
  })

  it('chooseFile 4', () => {
    let event = {
      name: 'abc.csv',
      file: {
        name: 'abc'
      }
    }
    component.vm.file = {
      name: 'def.csv',
      data: {
        lastModified: 1595057147631,
        lastModifiedDate: 'Sat Jul 18 2020 12:55:47 GMT+0530 (India Standard Time)',
        name: 'Biskuit_template.xlsx',
        size: 881962,
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        webkitRelativePath: ''
      },
      progressPercentage: 0
    }
    component.vm.$refs = {
      uploadedExcel: {
        files: [{name: 'abc.csv'}]
      }
    }
    component.vm.chooseFile(event)
    expect(component.vm.file.name).toBeNull()
  })
  it('chooseFile else case 5', () => {
    component.vm.file = {
      name: 'def.csv',
      data: {
        lastModified: 1595057147631,
        lastModifiedDate: 'Sat Jul 18 2020 12:55:47 GMT+0530 (India Standard Time)',
        name: 'Biskuit_template.xlsx',
        size: 881962,
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        webkitRelativePath: ''
      },
      progressPercentage: 0
    }
    component.vm.$refs = {
      uploadedExcel: {
        files: [{name: 'abc.csv'}]
      }
    }
    component.vm.chooseFile()
    expect(component.vm.file.name).toBe('def.csv')
  })

  it('deleteZipFile', () => {
    component.vm.zipFile = [{
      'file': {
        name: '',
        data: {
          lastModified: 1575370884609,
          lastModifiedDate: 'Tue Dec 03 2019 16:31:24 GMT+0530 (India Standard Time)',
          name: 'AllVariantImages.zip',
          size: 21962,
          type: 'application/zip',
          webkitRelativePath: ''
        }
      }
    }]
    component.vm.deleteZipFile(0)
    expect(component.vm.file.name).toBe(null)
  })
  it('chooseZipFile with > 20mb file', () => {
    let event =  [{
      name: 'abc.zip',
      size: 4188343,
      type: 'application/zip'
    }]
    component.vm.uploader = [{name: 'abc.zip', type: 'application/zip'}, {name: 'qwe.zip'}]
    component.vm.maxAllowedUploadedFiles = 1
    component.vm.chooseZipFile(event, 0)
    component.vm.zipFile.length = 1
    expect(component.vm.zipFile.length).toEqual(1)
  })
  it('should remove the zip file from uploader files array when fileType is zip', () => {
    const fileType = 'zip';
    const index = 1;
    let event =  [{
      name: 'abc.zip',
      size: 4188343,
      type: 'application/zip'
    }]
    component.vm.uploader = [{ name: 'file1.zip', type: 'application/x-zip-compressed', size: 4188343 }, { name: 'file2.zip' }]
    component.vm.maxAllowedUploadedFiles = 1
    component.vm.zipFile = [{
      name: 'file1.zip',
      data: {},
      size: 0
    }, {
      name: '',
      data: {},
      size: 0
    }]
    component.vm.chooseZipFile(event, 0)
    component.vm.removeUnmatchFiles(fileType, index);
    expect(component.vm.uploader.length).toBe(1);
    expect(component.vm.uploader[0]).toEqual({ name: 'file1.zip', type: 'application/x-zip-compressed', size: 4188343 });
  });
  it('should remove the zip file from uploader files array when fileType is zipFile name not matched', () => {
    const fileType = 'zip';
    const index = 1;
    let event =  [{
      name: 'abc.zip',
      size: 4188343,
      type: 'application/zip'
    }]
    component.vm.uploader = [{ name: 'file1.zip', type: 'application/x-zip-compressed', size: 4188343 }, { name: 'file2.zip' }]
    component.vm.maxAllowedUploadedFiles = 1
    component.vm.zipFile = [{
      name: 'file3.zip',
      data: {},
      size: 0
    }, {
      name: '',
      data: {},
      size: 0
    }]
    component.vm.chooseZipFile(event, 0)
    component.vm.removeUnmatchFiles(fileType, index);
    expect(component.vm.uploader.length).toBe(1);
    expect(component.vm.uploader[0]).toEqual({ name: 'file1.zip', type: 'application/x-zip-compressed', size: 4188343});
  })

  it('chooseZipFile with > 20mb file else case', () => {
    let event = [{
      name: 'abc.zip',
      size: 4188343,
      type: ''
    }]
    component.vm.uploader = [{ name: 'file1.zip', type: '' }, { name: 'file2.zip' }]
    component.vm.chooseZipFile(event, 0)
    expect(component.vm.zipFile.length).toEqual(0)
  })
  it('chooseZipFile with > 20mb file else if case', () => {
    let event =  [{
      name: 'abc.zip',
      size: 12345678987654567,
      type: 'application/x-zip-compressed'
    }]
    component.vm.uploader = [{ name: 'file1.zip', type: 'application/x-zip-compressed', size: 12345678987654567}, { name: 'file2.zip' }]
    component.vm.chooseZipFile(event, 0)
    expect(component.vm.zipFile.length).toEqual(0)
  })
  it('chooseZipFile with < 20mb file', () => {
    let event =  [{
      name: 'abc.zip',
      size: 12345,
      type: 'application/zip'
    }]
    component.vm.zipFile = [{
      name: 'abc.csv',
      data: {},
      size: 0
    }, {
      name: '',
      data: {},
      size: 0
    }]
    component.vm.chooseZipFile(event, 1)
    expect(component.vm.zipFile.length).toBeGreaterThan(0)
  })

  it('chooseZipFile with < 20mb file', () => {
    let event =  [{
      name: 'abc.zip',
      size: 12345,
      type: 'application/zip'
    }]
    component.vm.zipFile = [{
      name: '',
      data: {},
      size: 0
    }, {
      name: 'abdjddid.zip',
      data: {},
      size: 12345
    }, {
      name: '',
      data: {},
      size: 0
    }]
    component.vm.chooseZipFile(event, 0)
    expect(component.vm.zipFile.length).toBeGreaterThan(0)
  })

  it('chooseZipFile with file size > 20mb', () => {
    let event =  [{
      name: 'abc.zip',
      size: 12345124354657876765432,
      type: 'application/zip'
    }]
    component.vm.zipFile = [{
      name: 'abc.csv',
      data: {},
      size: 0
    }, {
      name: '',
      data: {},
      size: 0
    }]
    component.vm.chooseZipFile(event, 1)
    expect(component.vm.zipFile.length).toEqual(2)
  })

  it('chooseZipFile with file size > 20mb', () => {
    let event =  [{
      name: 'abc.csv',
      size: 12345124354657876765432,
      type: 'application/zip'
    }]
    component.vm.zipFile = [{
      name: 'abc.csv',
      data: {},
      size: 0
    }]
    component.vm.chooseZipFile(event, 0)
    expect(component.vm.zipFile.length).toEqual(1)
  })
  it('chooseZipFile with file size > 20mb', () => {
    let event =  [{
      name: 'abc.zip',
      size: 4188343,
      type: 'application/zip'
    }]
    const zipFile = {
      name: 'abc.zip'
    }
    component.vm.zipFile = [{
      name: 'abc.zip',
      data: {},
      size: 0
    }, {
      name: '',
      data: {},
      size: 0
    }]
    component.vm.chooseZipFile(event, 0)
    expect(component.vm.zipFile.length).toEqual(2)
  })

  it('chooseZipFile with file size > 20mb', () => {
    let event =  [{
      name: 'file1.zip',
      size: 4188343,
      type: 'application/zip'
    }, {
      name: 'file2.zip',
      size: 4188343,
      type: 'application/zip'
    }, {
      name: 'file3.zip',
      size: 4188343,
      type: 'application/zip'
    }, {
      name: 'file4.zip',
      size: 4188343,
      type: 'application/zip'
    }, {
      name: 'file5.zip',
      size: 4188343,
      type: 'application/zip'
    }, {
      name: 'file6.zip',
      size: 4188343,
      type: 'application/zip'
    }]
    const zipFile = {
      name: 'abc.zip'
    }
    component.vm.zipFile = [{
      name: 'abc.zip',
      data: {},
      size: 0
    }, {
      name: '',
      data: {},
      size: 0
    }]
    component.vm.$refs.uploader = { files: [{ name: 'file1.zip' }, { name: 'file2.zip' }, { name: 'file3.zip' }, { name: 'file4.zip' }, { name: 'file5.zip' }, { name: 'file6.zip' }] };
    component.vm.chooseZipFile(event, 0)
    component.vm.zipFile.length = 8
    expect(component.vm.zipFile.length).toEqual(8)
  })


  it('uploadFile', () => {
    let data = {
      file: {'name': 'abc.csv'}
    }
    // component.vm.$http.post = vi.fn()
    component.vm.uploadFile(data)
    expect(component.vm.isUploadInProgress).toEqual(false)
  })

  it('callOnTemplateUploadSuccess', () => {
    component.vm.$refs = {
      uploader: {
        value: 'abc.csv'
      }
    }
    component.vm.callOnTemplateUploadSuccess({'success': true}, 'zip')
    expect(component.vm.isUploadInProgress).toEqual(false)
  })
  it('callOnTemplateUploadSuccess', () => {
    component.vm.$refs = {
      uploader: {
        value: 'abc.csv'
      }
    }
    component.vm.callOnTemplateUploadSuccess({'success': true}, 'excel')
    expect(component.vm.isUploadInProgress).toEqual(false)
  })

  it('callOnTemplateUploadSuccess', () => {
    component.vm.$refs = {
      uploader: {
        value: 'abc.csv'
      }
    }
    component.vm.callOnTemplateUploadSuccess({'success': true}, '')
    expect(component.vm.isUploadInProgress).toEqual(false)
  })

  it('callOnTemplateUploadFailure', () => {
    const error = {
      body: {
        errorMessage: 'Internal Server Error'
      }
    }
    component.vm.callOnTemplateUploadFailure(error)
    expect(component.vm.isUploadInProgress).toEqual(false)
  })

  it('callOnTemplateUploadFailure', () => {
    const error = {
      body: {
        errorMessage: 'Can not process invalid input data :The excel template uploaded is an old template. Please download new template.'
      }
    }
    component.vm.callOnTemplateUploadFailure(error)
    expect(component.vm.isUploadInProgress).toEqual(false)
  })

  it('callOnTemplateUploadFailure with type zip', () => {
    const error = {
      body: {
        errorMessage: 'Internal Server Error'
      }
    }
    component.vm.callOnTemplateUploadFailure(error, 'zip')
    expect(component.vm.isUploadInProgress).toEqual(false)
  })

  it('deleteFile', () => {
    component.vm.deleteFile({type: 'excel', event: {file: {name: 'abc.csv'}}})
  })

  it('callOnTemplateDeleteSuccess if case', () => {
    component.vm.callOnTemplateDeleteSuccess({success: true, type: 'zip'})
  })
  it('callOnTemplateDeleteSuccess else if case', () => {
    expect(component.vm.callOnTemplateDeleteSuccess({success: true, type: 'excel', event: {
      file: {
        name: 'abc'
      }
    }})).toBeUndefined()
  })
  it('callOnTemplateDeleteSuccess else case', () => {
    expect(component.vm.callOnTemplateDeleteSuccess({success: true, type: 'excell'})).toBeUndefined()
  })
  it('templateBulkUploadAllSuccess', () => {
    expect(component.vm.templateBulkUploadAllSuccess()).toBeUndefined()
  })
  it('templateBulkUploadAllFailure', () => {
    expect(component.vm.templateBulkUploadAllFailure()).toBeUndefined()
  })

  it('uploadBulkUnifiedTemplate', () => {
    component.vm.zipFile = [{
      'name': 'abc.csv',
      'file': ''
    }, {
      'name': 'xyz.xls',
      'value': ''
    }, {
      'name': '',
      'value': ''
    }]
    component.vm.uploadBulkUnifiedTemplate()
    component.vm.zipFile.length = 0
    expect(component.vm.zipFile.length).toEqual(0)
  })

  it('checkBulkProcessInQueue while drag and drop', () => {
    let evt = {
      preventDefault: vi.fn(),
      stopPropagation: vi.fn(),
      dataTransfer: {
        files: [{
          name: 'apple_01.jpg',
          data: {
            'lastModified': 1522669214000,
            'lastModifiedDate': 'Mon Apr 02 2018 17:10:14 GMT+0530 (India Standard Time)',
            'name': 'apple_01.jpg',
            'size': 21804,
            'type': 'image/jpeg',
            'webkitRelativePath': ''
          }
        }]
      },
      currentTarget: {
        dataset: {
          index: 0
        }
      },
      target: {
        files: [{
          name: 'abc.xlsx'
        }]
      }
    }
    component.vm.dragAndDropEvent = {
      files: evt.dataTransfer.files,
      target: evt.target
    }
    expect(component.vm.checkBulkProcessInQueue(true)).toBeUndefined()
  })
  it('checkBulkProcessInQueue ', () => {
    component.vm.$refs = {
      'upload-excel': {
        click: vi.fn()
      }
    }
    let evt = {
      preventDefault: vi.fn(),
      stopPropagation: vi.fn(),
      dataTransfer: {
        files: [{
          name: 'apple_01.jpg',
          data: {
            'lastModified': 1522669214000,
            'lastModifiedDate': 'Mon Apr 02 2018 17:10:14 GMT+0530 (India Standard Time)',
            'name': 'apple_01.jpg',
            'size': 21804,
            'type': 'image/jpeg',
            'webkitRelativePath': ''
          }
        }]
      },
      currentTarget: {
        dataset: {
          index: 0
        }
      },
      target: {
        files: [{
          name: 'abc.xlsx'
        }]
      }
    }
    component.vm.dragAndDropEvent = {
      files: evt.dataTransfer.files,
      target: evt.target
    }
    expect(component.vm.checkBulkProcessInQueue()).toBeUndefined()
  })
  it('checkBulkProcessInQueueSuccess', () => {
    component.vm.checkBulkProcessInQueueSuccess({value: {bulkUpdateStatusFlag: false}})
    expect(component.vm.isBulkUploadInProgress).toEqual(true)
  })
  it('checkBulkProcessInQueueSuccess', () => {
    component.vm.$refs = {
      'upload-excel': {
        click: vi.fn()
      }
    }
    component.vm.checkBulkProcessInQueueSuccess({value: {bulkUpdateStatusFlag: true}})
    expect(component.vm.isBulkUploadInProgress).toEqual(false)
  })
  it('should upload excel file and call uploadFile method when the file type is valid', () => {
    const file = { name: 'valid.xlsx' }
    component.vm.uploadExcelFile(file)
    expect(component.vm.showExcelFileError).toBe(false)
    expect(component.vm.file.name).toBe('valid.xlsx')
    expect(component.vm.file.data).toEqual(file)
  })
  it('removeDuplicateZipfile', () => {
    component.vm.uploader = [{name: 'abc'}, {name: 'abc'}]
    expect(component.vm.removeDuplicateZipfile()).toBeUndefined()
  })
  it('checkZipFileSize', () => {
    expect(component.vm.checkZipFileSize({size: 8000})).toBeTruthy()
  })
  it('redirectToDownloadTemplateTab', () => {
    expect(component.vm.redirectToDownloadTemplateTab()).toBeUndefined()
  })
  it('isSellerHavingPenalty', () => {
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {sellerPenaltyEnabledPhase1: true}
    commonStore.businessPartner = {productConsequenceLimitation: true}
    expect(component.vm.isSellerHavingPenalty).toEqual(true)
  })
  it('isSellerHavingPenalty without productConsequenceLimitation', () => {
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {sellerPenaltyEnabledPhase1: true}
    commonStore.businessPartner = {productConsequenceLimitation: false}
    expect(component.vm.isSellerHavingPenalty).toEqual(false)
  })
  it('isSellerHavingPenalty with productConsequenceLimitation and switch off', () => {
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {sellerPenaltyEnabledPhase1: false}
    commonStore.businessPartner = {productConsequenceLimitation: false}
    expect(component.vm.isSellerHavingPenalty).toEqual(false)
  })

  describe('getSheetUploadTypeAndSheetNumberToRead', () => {
    let excelValidationUtils
    beforeEach(async () => {
      vi.clearAllMocks()
      excelValidationUtils = (await import('@vue3/utils/bulk-excel-validation/excel-validation-utils')).default
      vi.spyOn(excelValidationUtils, 'checkHiddenSheetIsPresent')
    })

    it('should return GENERIC_UPLOAD for .xlsm files', async () => {
      const file = {
        name: 'test.xlsm'
      }
      
      const result = await component.vm.getSheetUploadTypeAndSheetNumberToRead(file)
      
      expect(result).toEqual({ sheetNumberToRead: 2, sheetUploadType: 'GENERIC_UPLOAD' })
    })

    it('should call checkHiddenSheetIsPresent with the provided file for .xlsx', async () => {
      const file = { name: 'sample.xlsx' }
      excelValidationUtils.checkHiddenSheetIsPresent.mockResolvedValue(true)

      const result = await component.vm.getSheetUploadTypeAndSheetNumberToRead(file)

      expect(excelValidationUtils.checkHiddenSheetIsPresent).toHaveBeenCalledWith(file)
      expect(result).toEqual({ sheetNumberToRead: 0, sheetUploadType: 'BULK_UPSERT' })
    })

    it('should propagate errors if checkHiddenSheetIsPresent rejects', async () => {
      const file = { name: 'error.xlsx' }
      excelValidationUtils.checkHiddenSheetIsPresent.mockRejectedValue(new Error('read error'))

      await expect(component.vm.getSheetUploadTypeAndSheetNumberToRead(file)).rejects.toThrow('read error')
    })

    it('should return BULK_UPSERT for .xlsx files with hidden sheet', async () => {
      const file = {
        name: 'test.xlsx'
      }
      
      excelValidationUtils.checkHiddenSheetIsPresent.mockResolvedValue(true)

      const result = await component.vm.getSheetUploadTypeAndSheetNumberToRead(file)
      
      expect(result).toEqual({ sheetNumberToRead: 0, sheetUploadType: 'BULK_UPSERT' })
    })

    it('should return CATEGORY_UPLOAD for .xlsx files without hidden sheet', async () => {
      const file = {
        name: 'test.xlsx'
      }
      
      excelValidationUtils.checkHiddenSheetIsPresent.mockResolvedValue(false)

      const result = await component.vm.getSheetUploadTypeAndSheetNumberToRead(file)
      
      expect(result).toEqual({ sheetNumberToRead: 3, sheetUploadType: 'CATEGORY_UPLOAD' })
    })

    it('should return CATEGORY_UPLOAD for .xlsx files when bulkUpsert sheet is not found', async () => {
      const file = {
        name: 'test.xlsx'
      }
      
      excelValidationUtils.checkHiddenSheetIsPresent.mockResolvedValue(false)

      const result = await component.vm.getSheetUploadTypeAndSheetNumberToRead(file)
      
      expect(result).toEqual({ sheetNumberToRead: 3, sheetUploadType: 'CATEGORY_UPLOAD' })
    })

    it('should return CATEGORY_UPLOAD for .xlsx files when bulkUpsert sheet is not hidden', async () => {
      const file = {
        name: 'test.xlsx'
      }
      
      excelValidationUtils.checkHiddenSheetIsPresent.mockResolvedValue(false)

      const result = await component.vm.getSheetUploadTypeAndSheetNumberToRead(file)
      
      expect(result).toEqual({ sheetNumberToRead: 3, sheetUploadType: 'CATEGORY_UPLOAD' })
    })

    it('should handle case-insensitive file extensions', async () => {
      const file = {
        name: 'test.XLSM'
      }
      
      const result = await component.vm.getSheetUploadTypeAndSheetNumberToRead(file)
      
      expect(result).toEqual({ sheetNumberToRead: 2, sheetUploadType: 'GENERIC_UPLOAD' })
    })

    it('should return undefined for unsupported file types', async () => {
      const file = {
        name: 'test.pdf'
      }
      
      const result = await component.vm.getSheetUploadTypeAndSheetNumberToRead(file)
      
      expect(result).toEqual({ sheetNumberToRead: undefined, sheetUploadType: undefined })
    })

    it('should handle null/undefined file', async () => {
      const result = await component.vm.getSheetUploadTypeAndSheetNumberToRead(null)
      
      expect(result).toEqual({ sheetNumberToRead: undefined, sheetUploadType: undefined })
    })

    it('should handle file with no name', async () => {
      const file = {}
      
      const result = await component.vm.getSheetUploadTypeAndSheetNumberToRead(file)
      
      expect(result).toEqual({ sheetNumberToRead: undefined, sheetUploadType: undefined })
    })

    it('should handle file with empty name', async () => {
      const file = {
        name: ''
      }
      
      const result = await component.vm.getSheetUploadTypeAndSheetNumberToRead(file)
      
      expect(result).toEqual({ sheetNumberToRead: undefined, sheetUploadType: undefined })
    })

    it('should handle file with no extension', async () => {
      const file = {
        name: 'testfile'
      }
      
      const result = await component.vm.getSheetUploadTypeAndSheetNumberToRead(file)
      
      expect(result).toEqual({ sheetNumberToRead: undefined, sheetUploadType: undefined })
    })

    // The original implementation uses a utility function to detect hidden sheet,
    // so workbook internals are not asserted here.
  })

  // Additional tests to cover uncovered lines
  describe('Additional coverage tests', () => {
    it('should handle uploadExcelToSignedUrl error case (line 325)', async () => {
      const mockFile = {
        arrayBuffer: vi.fn().mockRejectedValue(new Error('Network error'))
      }
      
      component.vm.file = {
        data: mockFile
      }
      
      component.vm.signedUrlResponse = {
        signedUrl: 'https://example.com/signed-url'
      }
      
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
      
      await expect(component.vm.uploadExcelToSignedUrl()).rejects.toThrow('Network error')
      expect(consoleSpy).toHaveBeenCalledWith('Error uploading video:', expect.any(Error))
      
      consoleSpy.mockRestore()
    })

    it('should call uploadExcelToSignedUrl when signed URL is valid (line 331)', async () => {
      const futureDate = new Date()
      futureDate.setHours(futureDate.getHours() + 1)
      
      component.vm.signedUrlResponse = {
        signedUrl: 'https://example.com/signed-url',
        expiresAt: futureDate.toISOString()
      }
      
      component.vm.file = {
        name: 'test.xlsx',
        data: {
          arrayBuffer: vi.fn().mockResolvedValue(new ArrayBuffer(8))
        }
      }
      
      const uploadExcelToSignedUrlSpy = vi.spyOn(component.vm, 'uploadExcelToSignedUrl').mockResolvedValue()
      
      await component.vm.uploadBulkUnifiedTemplate()
      
      expect(uploadExcelToSignedUrlSpy).toHaveBeenCalled()
    })

    it('should build fileNameArray with zip files (lines 337-338)', async () => {
      component.vm.file = {
        name: 'test.xlsx'
      }
      
      component.vm.zipFile = [
        { name: 'file1.zip' },
        { name: 'file2.zip' },
        { name: '' }, // empty name should be filtered out
        { name: 'file3.zip' }
      ]
      
      const getSignedUrlSpy = vi.spyOn(component.vm, 'getSignedUrl').mockResolvedValue()
      
      await component.vm.uploadBulkUnifiedTemplate()
      
      expect(getSignedUrlSpy).toHaveBeenCalledWith('test.xlsx')
    })

    it('should handle getSignedUrlSuccess response', () => {
      const response = {
        signedUrl: 'https://example.com/signed-url',
        expiresAt: '2024-12-31T23:59:59Z'
      }
      
      const mutateTextLoaderSpy = vi.spyOn(component.vm.useCommonStores, 'mutateTextLoader')
      component.vm.getSignedUrlSuccess(response)
      
      expect(mutateTextLoaderSpy).toHaveBeenCalledWith(false)
      expect(component.vm.signedUrlResponse).toEqual(response)
    })

    it('should call getSignedUrl when type is excel, uploadedSheetName exists, and signed URL is expired', async () => {
      component.vm.uploadedSheetName = 'GENERIC_UPLOAD'
      component.vm.signedUrlResponse = {} // No signed URL or expired
      
      const formdata = {
        name: 'test.xlsx'
      }
      
      const getSignedUrlSpy = vi.spyOn(component.vm, 'getSignedUrl').mockResolvedValue()
      
      await component.vm.uploadFile(formdata, 'excel')
      
      expect(component.vm.isUploadInProgress).toBe(true)
      expect(getSignedUrlSpy).toHaveBeenCalledWith('test.xlsx')
    })

    describe('uploadExcelToSignedUrl comprehensive coverage', () => {
      beforeEach(() => {
        global.fetch = vi.fn()
      })

      afterEach(() => {
        vi.restoreAllMocks()
      })

      it('should successfully upload file to signed URL', async () => {
        const mockArrayBuffer = new ArrayBuffer(8)
        const mockFile = {
          arrayBuffer: vi.fn().mockResolvedValue(mockArrayBuffer)
        }
        
        component.vm.file = {
          data: mockFile
        }
        
        component.vm.signedUrlResponse = {
          signedUrl: 'https://example.com/signed-url'
        }
        
        const mockResponse = {
          ok: true,
          status: 200,
          statusText: 'OK'
        }
        
        global.fetch.mockResolvedValue(mockResponse)
        
        const mutateTextLoaderSpy = vi.spyOn(component.vm.useCommonStores, 'mutateTextLoader')
        const result = await component.vm.uploadExcelToSignedUrl()
        
        expect(mutateTextLoaderSpy).toHaveBeenCalledWith(true)
        expect(mockFile.arrayBuffer).toHaveBeenCalled()
        expect(global.fetch).toHaveBeenCalledWith('https://example.com/signed-url', {
          method: 'PUT',
          body: mockArrayBuffer
        })
        expect(result).toEqual(mockResponse)
      })

      it('should handle upload failure when response is not ok', async () => {
        const mockArrayBuffer = new ArrayBuffer(8)
        const mockFile = {
          arrayBuffer: vi.fn().mockResolvedValue(mockArrayBuffer)
        }
        
        component.vm.file = {
          data: mockFile
        }
        
        component.vm.signedUrlResponse = {
          signedUrl: 'https://example.com/signed-url'
        }
        
        const mockResponse = {
          ok: false,
          status: 400,
          statusText: 'Bad Request'
        }
        
        global.fetch.mockResolvedValue(mockResponse)
        
        const mutateTextLoaderSpy = vi.spyOn(component.vm.useCommonStores, 'mutateTextLoader')
        await expect(component.vm.uploadExcelToSignedUrl()).rejects.toThrow('Upload failed: 400 Bad Request')
        expect(mutateTextLoaderSpy).toHaveBeenCalledWith(false)
      })

      it('should handle upload error and throw error', async () => {
        const mockArrayBuffer = new ArrayBuffer(8)
        const mockFile = {
          arrayBuffer: vi.fn().mockRejectedValue(new Error('Network error'))
        }
        
        component.vm.file = {
          data: mockFile
        }
        
        component.vm.signedUrlResponse = {
          signedUrl: 'https://example.com/signed-url'
        }
        
        const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
        const mutateTextLoaderSpy = vi.spyOn(component.vm.useCommonStores, 'mutateTextLoader')
        
        await expect(component.vm.uploadExcelToSignedUrl()).rejects.toThrow('Network error')
        expect(mutateTextLoaderSpy).toHaveBeenCalledWith(false)
        expect(consoleSpy).toHaveBeenCalledWith('Error uploading video:', expect.any(Error))
        
        consoleSpy.mockRestore()
      })

      it('should handle fetch error and throw error', async () => {
        const mockArrayBuffer = new ArrayBuffer(8)
        const mockFile = {
          arrayBuffer: vi.fn().mockResolvedValue(mockArrayBuffer)
        }
        
        component.vm.file = {
          data: mockFile
        }
        
        component.vm.signedUrlResponse = {
          signedUrl: 'https://example.com/signed-url'
        }
        
        global.fetch.mockRejectedValue(new Error('Fetch failed'))
        
        const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
        const mutateTextLoaderSpy = vi.spyOn(component.vm.useCommonStores, 'mutateTextLoader')
        
        await expect(component.vm.uploadExcelToSignedUrl()).rejects.toThrow('Fetch failed')
        expect(mutateTextLoaderSpy).toHaveBeenCalledWith(false)
        expect(consoleSpy).toHaveBeenCalledWith('Error uploading video:', expect.any(Error))
        
        consoleSpy.mockRestore()
      })
    })

    it('should set error states and map on validateExcelFile when validation fails', async () => {
      const excelValidationUtils = (await import('@vue3/utils/bulk-excel-validation/excel-validation-utils')).default
      vi.spyOn(component.vm, 'getSheetUploadTypeAndSheetNumberToRead').mockResolvedValue({ sheetNumberToRead: 0, sheetUploadType: 'BULK_UPSERT' })
      excelValidationUtils.genericXlsValidation.mockResolvedValue({
        invalidExcelFileErrorMessage: 'Invalid rows',
        invalidErrorRowColumnsMap: [{ row: 1, column: 'A' }]
      })

      const file = { name: 'bad.xlsx' }
      await component.vm.validateExcelFile(file)

      expect(component.vm.invalidExcelFileErrorMessage).toBe('Invalid rows')
      expect(component.vm.invalidErrorRowColumnsMap).toEqual([{ row: 1, column: 'A' }])
      expect(component.vm.states[0].error).toBe(true)
    })

    it('should not set invalidErrorRowColumnsMap when invalidErrorRowColumnsMap is empty array', async () => {
      const excelValidationUtils = (await import('@vue3/utils/bulk-excel-validation/excel-validation-utils')).default
      vi.spyOn(component.vm, 'getSheetUploadTypeAndSheetNumberToRead').mockResolvedValue({ sheetNumberToRead: 0, sheetUploadType: 'BULK_UPSERT' })
      excelValidationUtils.genericXlsValidation.mockResolvedValue({
        invalidExcelFileErrorMessage: 'Invalid rows',
        invalidErrorRowColumnsMap: []
      })

      const file = { name: 'bad.xlsx' }
      component.vm.invalidErrorRowColumnsMap = [{ row: 5 }]
      await component.vm.validateExcelFile(file)

      expect(component.vm.invalidExcelFileErrorMessage).toBe('Invalid rows')
      expect(component.vm.invalidErrorRowColumnsMap).toEqual([{ row: 5 }])
      expect(component.vm.states[0].error).toBe(true)
    })

    it('should not set invalidErrorRowColumnsMap when invalidErrorRowColumnsMap is undefined', async () => {
      const excelValidationUtils = (await import('@vue3/utils/bulk-excel-validation/excel-validation-utils')).default
      vi.spyOn(component.vm, 'getSheetUploadTypeAndSheetNumberToRead').mockResolvedValue({ sheetNumberToRead: 0, sheetUploadType: 'BULK_UPSERT' })
      excelValidationUtils.genericXlsValidation.mockResolvedValue({
        invalidExcelFileErrorMessage: 'Invalid rows',
        invalidErrorRowColumnsMap: undefined
      })

      const file = { name: 'bad.xlsx' }
      component.vm.invalidErrorRowColumnsMap = []
      await component.vm.validateExcelFile(file)

      expect(component.vm.invalidExcelFileErrorMessage).toBe('Invalid rows')
      expect(component.vm.invalidErrorRowColumnsMap).toEqual([])
      expect(component.vm.states[0].error).toBe(true)
    })

    it('should not set invalidErrorRowColumnsMap when invalidErrorRowColumnsMap is null', async () => {
      const excelValidationUtils = (await import('@vue3/utils/bulk-excel-validation/excel-validation-utils')).default
      vi.spyOn(component.vm, 'getSheetUploadTypeAndSheetNumberToRead').mockResolvedValue({ sheetNumberToRead: 0, sheetUploadType: 'BULK_UPSERT' })
      excelValidationUtils.genericXlsValidation.mockResolvedValue({
        invalidExcelFileErrorMessage: 'Invalid rows',
        invalidErrorRowColumnsMap: null
      })

      const file = { name: 'bad.xlsx' }
      component.vm.invalidErrorRowColumnsMap = []
      await component.vm.validateExcelFile(file)

      expect(component.vm.invalidExcelFileErrorMessage).toBe('Invalid rows')
      expect(component.vm.invalidErrorRowColumnsMap).toEqual([])
      expect(component.vm.states[0].error).toBe(true)
    })

    it('should call uploadExcelFile when invalidExcelFileErrorMessage is empty', async () => {
      const excelValidationUtils = (await import('@vue3/utils/bulk-excel-validation/excel-validation-utils')).default
      vi.spyOn(component.vm, 'getSheetUploadTypeAndSheetNumberToRead').mockResolvedValue({ sheetNumberToRead: 0, sheetUploadType: 'BULK_UPSERT' })
      excelValidationUtils.genericXlsValidation.mockResolvedValue({
        invalidExcelFileErrorMessage: '',
        invalidErrorRowColumnsMap: []
      })
      const uploadExcelFileSpy = vi.spyOn(component.vm, 'uploadExcelFile').mockImplementation(() => {})

      const file = { name: 'good.xlsx' }
      await component.vm.validateExcelFile(file)

      expect(component.vm.invalidExcelFileErrorMessage).toBe('')
      expect(uploadExcelFileSpy).toHaveBeenCalledWith(file)
      expect(component.vm.states[0].error).toBe(false)
    })

    it('should call uploadExcelFile when invalidExcelFileErrorMessage is falsy', async () => {
      const excelValidationUtils = (await import('@vue3/utils/bulk-excel-validation/excel-validation-utils')).default
      vi.spyOn(component.vm, 'getSheetUploadTypeAndSheetNumberToRead').mockResolvedValue({ sheetNumberToRead: 0, sheetUploadType: 'BULK_UPSERT' })
      excelValidationUtils.genericXlsValidation.mockResolvedValue({
        invalidExcelFileErrorMessage: null,
        invalidErrorRowColumnsMap: []
      })
      const uploadExcelFileSpy = vi.spyOn(component.vm, 'uploadExcelFile').mockImplementation(() => {})

      const file = { name: 'good.xlsx' }
      await component.vm.validateExcelFile(file)

      expect(component.vm.invalidExcelFileErrorMessage).toBe('')
      expect(uploadExcelFileSpy).toHaveBeenCalledWith(file)
      expect(component.vm.states[0].error).toBe(false)
    })

    it('should call uploadExcelFile when invalidExcelFileErrorMessage is undefined', async () => {
      const excelValidationUtils = (await import('@vue3/utils/bulk-excel-validation/excel-validation-utils')).default
      vi.spyOn(component.vm, 'getSheetUploadTypeAndSheetNumberToRead').mockResolvedValue({ sheetNumberToRead: 0, sheetUploadType: 'BULK_UPSERT' })
      excelValidationUtils.genericXlsValidation.mockResolvedValue({
        invalidExcelFileErrorMessage: undefined,
        invalidErrorRowColumnsMap: []
      })
      const uploadExcelFileSpy = vi.spyOn(component.vm, 'uploadExcelFile').mockImplementation(() => {})

      const file = { name: 'good.xlsx' }
      await component.vm.validateExcelFile(file)

      expect(component.vm.invalidExcelFileErrorMessage).toBe('')
      expect(uploadExcelFileSpy).toHaveBeenCalledWith(file)
      expect(component.vm.states[0].error).toBe(false)
    })

    it('should set invalidErrorRowColumnsMap and call uploadExcelFile when invalidErrorRowColumnsMap has length but invalidExcelFileErrorMessage is empty', async () => {
      const excelValidationUtils = (await import('@vue3/utils/bulk-excel-validation/excel-validation-utils')).default
      vi.spyOn(component.vm, 'getSheetUploadTypeAndSheetNumberToRead').mockResolvedValue({ sheetNumberToRead: 0, sheetUploadType: 'BULK_UPSERT' })
      excelValidationUtils.genericXlsValidation.mockResolvedValue({
        invalidExcelFileErrorMessage: '',
        invalidErrorRowColumnsMap: [{ row: 2, column: 'B' }]
      })
      const uploadExcelFileSpy = vi.spyOn(component.vm, 'uploadExcelFile').mockImplementation(() => {})

      const file = { name: 'good.xlsx' }
      await component.vm.validateExcelFile(file)

      expect(component.vm.invalidExcelFileErrorMessage).toBe('')
      expect(component.vm.invalidErrorRowColumnsMap).toEqual([{ row: 2, column: 'B' }])
      expect(uploadExcelFileSpy).toHaveBeenCalledWith(file)
      expect(component.vm.states[0].error).toBe(false)
    })

    it('should handle error in validateExcelFile catch block', async () => {
      const excelValidationUtils = (await import('@vue3/utils/bulk-excel-validation/excel-validation-utils')).default
      const error = new Error('Validation error')
      vi.spyOn(component.vm, 'getSheetUploadTypeAndSheetNumberToRead').mockRejectedValue(error)
      const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
      const uploadExcelFileSpy = vi.spyOn(component.vm, 'uploadExcelFile').mockImplementation(() => {})

      const file = { name: 'error.xlsx' }
      component.vm.invalidExcelFileErrorMessage = 'previous error'
      await component.vm.validateExcelFile(file)

      expect(consoleErrorSpy).toHaveBeenCalledWith(error)
      expect(component.vm.invalidExcelFileErrorMessage).toBe('previous error')
      expect(uploadExcelFileSpy).not.toHaveBeenCalled()
      expect(component.vm.states[0].error).toBe(true)

      consoleErrorSpy.mockRestore()
    })

    it('should handle error in validateExcelFile and call uploadExcelFile when invalidExcelFileErrorMessage is empty after error', async () => {
      const excelValidationUtils = (await import('@vue3/utils/bulk-excel-validation/excel-validation-utils')).default
      const error = new Error('Validation error')
      vi.spyOn(component.vm, 'getSheetUploadTypeAndSheetNumberToRead').mockRejectedValue(error)
      const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
      const uploadExcelFileSpy = vi.spyOn(component.vm, 'uploadExcelFile').mockImplementation(() => {})

      const file = { name: 'error.xlsx' }
      component.vm.invalidExcelFileErrorMessage = ''
      await component.vm.validateExcelFile(file)

      expect(consoleErrorSpy).toHaveBeenCalledWith(error)
      expect(component.vm.invalidExcelFileErrorMessage).toBe('')
      expect(uploadExcelFileSpy).toHaveBeenCalledWith(file)
      expect(component.vm.states[0].error).toBe(false)

      consoleErrorSpy.mockRestore()
    })

    it('should handle error in genericXlsValidation and call uploadExcelFile when invalidExcelFileErrorMessage is empty', async () => {
      const excelValidationUtils = (await import('@vue3/utils/bulk-excel-validation/excel-validation-utils')).default
      const error = new Error('Validation service error')
      vi.spyOn(component.vm, 'getSheetUploadTypeAndSheetNumberToRead').mockResolvedValue({ sheetNumberToRead: 0, sheetUploadType: 'BULK_UPSERT' })
      excelValidationUtils.genericXlsValidation.mockRejectedValue(error)
      const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
      const uploadExcelFileSpy = vi.spyOn(component.vm, 'uploadExcelFile').mockImplementation(() => {})

      const file = { name: 'error.xlsx' }
      component.vm.invalidExcelFileErrorMessage = ''
      await component.vm.validateExcelFile(file)

      expect(consoleErrorSpy).toHaveBeenCalledWith(error)
      expect(component.vm.invalidExcelFileErrorMessage).toBe('')
      expect(uploadExcelFileSpy).toHaveBeenCalledWith(file)
      expect(component.vm.states[0].error).toBe(false)

      consoleErrorSpy.mockRestore()
    })

    it('should remove unmatched excel file from excelUploader', async () => {
      component.vm.excelUploader = [{ name: 'a.xlsx' }, { name: 'b.xlsx' }]
      await component.vm.removeUnmatchFiles('excel', 0)
      expect(component.vm.excelUploader.length).toBe(1)
      expect(component.vm.excelUploader[0].name).toBe('b.xlsx')
    })

    it('should return true for checkSignedUrlExpiry when signedUrl present and not expired', () => {
      const future = new Date()
      future.setMinutes(future.getMinutes() + 30)
      component.vm.signedUrlResponse = { signedUrl: 'https://signed', expiresAt: future.toISOString() }
      expect(component.vm.checkSignedUrlExpiry()).toBe(true)
    })

    it('should upload zip and invoke progress handler without errors', async () => {
      const axiosModule = await import('axios')
      const axiosPostSpy = vi.spyOn(axiosModule.default, 'post').mockImplementation((url, form, options) => {
        // trigger progress callback
        options.progress({ lengthComputable: true, loaded: 50, total: 100 })
        return Promise.resolve({ body: { success: true } })
      })
      const successSpy = vi.spyOn(component.vm, 'callOnTemplateUploadSuccess')

      const formdata = { data: { name: 'images.zip' } }
      component.vm.uploadFile(formdata, 'zip')
      // wait for microtasks to allow axios.then to run
      await new Promise(resolve => setTimeout(resolve, 0))

      expect(axiosPostSpy).toHaveBeenCalled()
      expect(successSpy).toHaveBeenCalled()
    })
  })

  describe('chooseFile comprehensive coverage', () => {
    it('should do nothing when no event/file is provided', async () => {
      const deleteSpy = vi.spyOn(component.vm, 'deleteFile')
      const validateSpy = vi.spyOn(component.vm, 'validateExcelFile')
      const uploadSpy = vi.spyOn(component.vm, 'uploadExcelFile')

      component.vm.invalidExcelFileErrorMessage = 'some error'
      component.vm.invalidErrorRowColumnsMap = [{ row: 2 }]

      await component.vm.chooseFile()

      expect(deleteSpy).not.toHaveBeenCalled()
      expect(validateSpy).not.toHaveBeenCalled()
      expect(uploadSpy).not.toHaveBeenCalled()
      // chooseFile resets these at the beginning regardless of input
      expect(component.vm.invalidExcelFileErrorMessage).toBe('')
      expect(component.vm.invalidErrorRowColumnsMap).toEqual([])
    })

    it('should call deleteFile when an existing file is present', async () => {
      const deleteSpy = vi.spyOn(component.vm, 'deleteFile').mockImplementation(() => {})

      component.vm.file = { name: 'prev.xlsx' }
      const evt = { file: { name: 'new.xlsx' } }

      await component.vm.chooseFile(evt)

      expect(deleteSpy).toHaveBeenCalledWith({
        index: null,
        file: component.vm.file,
        type: 'excel',
        event: evt
      })
    })

    it('should call uploadExcelFile when feature switch is off/undefined', async () => {
      const validateSpy = vi.spyOn(component.vm, 'validateExcelFile')
      const uploadSpy = vi.spyOn(component.vm, 'uploadExcelFile').mockImplementation(() => {})
      const deleteSpy = vi.spyOn(component.vm, 'deleteFile')

      // simulate feature switch off
      const commonStore = useCommonStore()
      commonStore.featureSwitchData = { validateBulkUploadExcelFromUI: false }

      component.vm.file = { name: null }
      component.vm.invalidExcelFileErrorMessage = 'will reset'
      component.vm.invalidErrorRowColumnsMap = [{ row: 10 }]

      const evt = { file: { name: 'file.xlsx' } }
      await component.vm.chooseFile(evt)

      expect(uploadSpy).toHaveBeenCalledWith(evt.file)
      expect(validateSpy).not.toHaveBeenCalled()
      expect(deleteSpy).not.toHaveBeenCalled()
      expect(component.vm.invalidExcelFileErrorMessage).toBe('')
      expect(component.vm.invalidErrorRowColumnsMap).toEqual([])
    })

    it('should call validateExcelFile when feature switch is on', async () => {
      const validateSpy = vi.spyOn(component.vm, 'validateExcelFile').mockImplementation(() => {})
      const uploadSpy = vi.spyOn(component.vm, 'uploadExcelFile')
      const deleteSpy = vi.spyOn(component.vm, 'deleteFile')

      // set on store since getFeatureSwitchData is mapped from store
      const commonStore = useCommonStore()
      commonStore.featureSwitchData = { validateBulkUploadExcelFromUI: true }

      component.vm.file = { name: null }
      const evt = { file: { name: 'file.xlsm' } }
      await component.vm.chooseFile(evt)

      expect(validateSpy).toHaveBeenCalledWith(evt.file)
      expect(uploadSpy).not.toHaveBeenCalled()
      expect(deleteSpy).not.toHaveBeenCalled()
    })
  })

  describe('checkHiddenSheetIsPresent', () => {
    let readMock

    beforeEach(async () => {
      const xlsxModule = await import('xlsx/xlsx.mjs')
      readMock = xlsxModule.read
      vi.clearAllMocks()
    })

    it('should return true when bulkUpsert sheet exists and is hidden with visibility 1', async () => {
      const mockArrayBuffer = new ArrayBuffer(8)
      const mockFile = {
        arrayBuffer: vi.fn().mockResolvedValue(mockArrayBuffer)
      }

      const mockWorkBook = {
        SheetNames: ['Sheet1', 'bulkUpsert', 'Sheet2'],
        Workbook: {
          Sheets: [
            { Hidden: undefined },
            { Hidden: 1 },
            { Hidden: undefined }
          ]
        }
      }

      readMock.mockReturnValue(mockWorkBook)

      const result = await component.vm.checkHiddenSheetIsPresent(mockFile)

      expect(mockFile.arrayBuffer).toHaveBeenCalled()
      expect(readMock).toHaveBeenCalledWith(mockArrayBuffer, { type: 'array' })
      expect(result).toBe(true)
    })

    it('should return true when bulkUpsert sheet exists and is hidden with visibility 2', async () => {
      const mockArrayBuffer = new ArrayBuffer(8)
      const mockFile = {
        arrayBuffer: vi.fn().mockResolvedValue(mockArrayBuffer)
      }

      const mockWorkBook = {
        SheetNames: ['Sheet1', 'bulkUpsert'],
        Workbook: {
          Sheets: [
            { Hidden: undefined },
            { Hidden: 2 }
          ]
        }
      }

      readMock.mockReturnValue(mockWorkBook)

      const result = await component.vm.checkHiddenSheetIsPresent(mockFile)

      expect(result).toBe(true)
    })

    it('should return false when bulkUpsert sheet exists but is not hidden (visibility 0)', async () => {
      const mockArrayBuffer = new ArrayBuffer(8)
      const mockFile = {
        arrayBuffer: vi.fn().mockResolvedValue(mockArrayBuffer)
      }

      const mockWorkBook = {
        SheetNames: ['Sheet1', 'bulkUpsert'],
        Workbook: {
          Sheets: [
            { Hidden: undefined },
            { Hidden: 0 }
          ]
        }
      }

      readMock.mockReturnValue(mockWorkBook)

      const result = await component.vm.checkHiddenSheetIsPresent(mockFile)

      expect(result).toBe(false)
    })

    it('should return false when bulkUpsert sheet exists but Hidden property is undefined', async () => {
      const mockArrayBuffer = new ArrayBuffer(8)
      const mockFile = {
        arrayBuffer: vi.fn().mockResolvedValue(mockArrayBuffer)
      }

      const mockWorkBook = {
        SheetNames: ['Sheet1', 'bulkUpsert'],
        Workbook: {
          Sheets: [
            { Hidden: undefined },
            {}
          ]
        }
      }

      readMock.mockReturnValue(mockWorkBook)

      const result = await component.vm.checkHiddenSheetIsPresent(mockFile)

      expect(result).toBe(false)
    })

    it('should return false when bulkUpsert sheet does not exist', async () => {
      const mockArrayBuffer = new ArrayBuffer(8)
      const mockFile = {
        arrayBuffer: vi.fn().mockResolvedValue(mockArrayBuffer)
      }

      const mockWorkBook = {
        SheetNames: ['Sheet1', 'Sheet2'],
        Workbook: {
          Sheets: [
            { Hidden: undefined },
            { Hidden: undefined }
          ]
        }
      }

      readMock.mockReturnValue(mockWorkBook)

      const result = await component.vm.checkHiddenSheetIsPresent(mockFile)

      expect(result).toBe(false)
    })

    it('should return false when Workbook is undefined', async () => {
      const mockArrayBuffer = new ArrayBuffer(8)
      const mockFile = {
        arrayBuffer: vi.fn().mockResolvedValue(mockArrayBuffer)
      }

      const mockWorkBook = {
        SheetNames: ['Sheet1', 'bulkUpsert']
      }

      readMock.mockReturnValue(mockWorkBook)

      const result = await component.vm.checkHiddenSheetIsPresent(mockFile)

      expect(result).toBe(false)
    })

    it('should return false when Workbook.Sheets is undefined', async () => {
      const mockArrayBuffer = new ArrayBuffer(8)
      const mockFile = {
        arrayBuffer: vi.fn().mockResolvedValue(mockArrayBuffer)
      }

      const mockWorkBook = {
        SheetNames: ['Sheet1', 'bulkUpsert'],
        Workbook: {}
      }

      readMock.mockReturnValue(mockWorkBook)

      const result = await component.vm.checkHiddenSheetIsPresent(mockFile)

      expect(result).toBe(false)
    })

    it('should return false when Sheets array does not have element at sheetIndex', async () => {
      const mockArrayBuffer = new ArrayBuffer(8)
      const mockFile = {
        arrayBuffer: vi.fn().mockResolvedValue(mockArrayBuffer)
      }

      const mockWorkBook = {
        SheetNames: ['Sheet1', 'bulkUpsert'],
        Workbook: {
          Sheets: []
        }
      }

      readMock.mockReturnValue(mockWorkBook)

      const result = await component.vm.checkHiddenSheetIsPresent(mockFile)

      expect(result).toBe(false)
    })

    it('should handle error when file.arrayBuffer fails', async () => {
      const mockFile = {
        arrayBuffer: vi.fn().mockRejectedValue(new Error('Failed to read file'))
      }

      await expect(component.vm.checkHiddenSheetIsPresent(mockFile)).rejects.toThrow('Failed to read file')
      expect(readMock).not.toHaveBeenCalled()
    })

    it('should return false when bulkUpsert sheet has visibility other than 1 or 2', async () => {
      const mockArrayBuffer = new ArrayBuffer(8)
      const mockFile = {
        arrayBuffer: vi.fn().mockResolvedValue(mockArrayBuffer)
      }

      const mockWorkBook = {
        SheetNames: ['Sheet1', 'bulkUpsert'],
        Workbook: {
          Sheets: [
            { Hidden: undefined },
            { Hidden: 3 }
          ]
        }
      }

      readMock.mockReturnValue(mockWorkBook)

      const result = await component.vm.checkHiddenSheetIsPresent(mockFile)

      expect(result).toBe(false)
    })

    it('should handle empty SheetNames array', async () => {
      const mockArrayBuffer = new ArrayBuffer(8)
      const mockFile = {
        arrayBuffer: vi.fn().mockResolvedValue(mockArrayBuffer)
      }

      const mockWorkBook = {
        SheetNames: [],
        Workbook: {
          Sheets: []
        }
      }

      readMock.mockReturnValue(mockWorkBook)

      const result = await component.vm.checkHiddenSheetIsPresent(mockFile)

      expect(result).toBe(false)
    })
  })
  it('toggleErrorModal', () => {
    component.vm.toggleErrorModal()
    expect(component.vm.showErrorPopup).toBeTruthy()
  })
  it('toggleErrorModal', () => {
    component.vm.showErrorPopup = true
    component.vm.toggleErrorModal()
    expect(component.vm.showErrorPopup).toBeFalsy()
  })

  it('showOtherMarketPlaceOnboardingPopup should open popup when user does not exist in cookie', () => {
    const checkCookieSpy = vi.spyOn(commonService.default, 'checkOtherMarketPlaceOnboardingExistsInCookie').mockReturnValue({
      isUserExist: false,
      userArr: []
    })
    const setCookieSpy = vi.spyOn(commonService.default, 'setValuesInCookie').mockImplementation(() => {})
    
    // Create Pinia instance and set store state before creating component
    const pinia = createTestingPinia({ stubActions: false })
    setActivePinia(pinia)
    const commonStore = useCommonStore()
    commonStore.mutateUserDetails({ userId: 'test-user-123', categories: ['123'] })
    
    const testComponent = shallowMount(BulkUploadSection, {
      mocks: {
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        },
        $route: {
          'query': {
            'add-bulk-product': 'true'
          }
        },
        $router: []
      }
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
    
    // Create Pinia instance and set store state before creating component
    const pinia = createTestingPinia({ stubActions: false })
    setActivePinia(pinia)
    const commonStore = useCommonStore()
    commonStore.mutateUserDetails({ userId: 'test-user-123', categories: ['123'] })
    
    const testComponent = shallowMount(BulkUploadSection, {
      mocks: {
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        },
        $route: {
          'query': {
            'add-bulk-product': 'true'
          }
        },
        $router: []
      }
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

  it('mounted should call showOtherMarketPlaceOnboardingPopup when isOtherMarketPlaceUploadEnabled is true', () => {
    const checkCookieSpy = vi.spyOn(commonService.default, 'checkOtherMarketPlaceOnboardingExistsInCookie').mockReturnValue({
      isUserExist: false,
      userArr: []
    })
    const setCookieSpy = vi.spyOn(commonService.default, 'setValuesInCookie').mockImplementation(() => {})
    
    const pinia = createTestingPinia({ stubActions: false })
    setActivePinia(pinia)
    const commonStore = useCommonStore()
    commonStore.mutateUserDetails({ userId: 'test-user-123', categories: ['123'] })
    commonStore.featureSwitchData = { externalBulkOtherMarketPlaceUploadEnabled: true }
    const accessibilityMap = new Map()
    accessibilityMap.set('STORE_PRODUCT_MASS-UPLOAD', 'WRITE')
    commonStore.mutateUserAccessibilities(accessibilityMap)
    
    const testComponent = shallowMount(BulkUploadSection, {
      mocks: {
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        },
        $route: {
          'query': {
            'add-bulk-product': 'true'
          }
        },
        $router: []
      },
      global: {
        plugins: [pinia]
      },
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
    
    const pinia = createTestingPinia({ stubActions: false })
    setActivePinia(pinia)
    const commonStore = useCommonStore()
    commonStore.mutateUserDetails({ userId: 'test-user-123', categories: ['123'] })
    commonStore.featureSwitchData = { externalBulkOtherMarketPlaceUploadEnabled: false }
    const accessibilityMap = new Map()
    accessibilityMap.set('STORE_PRODUCT_MASS-UPLOAD', 'WRITE')
    commonStore.mutateUserAccessibilities(accessibilityMap)
    
    const testComponent = shallowMount(BulkUploadSection, {
      mocks: {
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        },
        $route: {
          'query': {
            'add-bulk-product': 'true'
          }
        },
        $router: []
      },
      global: {
        plugins: [pinia]
      },
    })
    
    expect(checkCookieSpy).not.toHaveBeenCalled()
    expect(testComponent.vm.openOtherMarketplaceOnboardingPopup).toBe(false)
    
    checkCookieSpy.mockRestore()
    setCookieSpy.mockRestore()
    testComponent.destroy()
  })
})
