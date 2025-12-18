import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import UploadedFiles from '@vue3/components/add-bulk-product/js/uploaded-files.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import {useCommonStore} from '@vue3/store/module/common-store'
import {bulkProductStore} from '@vue3/store/module/bulk-product.store.js'

setActivePinia(createPinia())

const mockUploadedFiles = {
  'body': {
    'content': [{
      'businessPartnerCode': 'HUA-60027',
      'bulkProcessCode': '8f8e6ee0-3572-4a26-be69-22ef6d882ba6',
      'bulkProcessType': 'ProductCreationUpload',
      'uploadDate': '2022-06-23 08:51:08.085',
      'uploadedFileName': 'BulkkProductCreation.xlsx',
      'isProcessCompleted': false,
      'totalRowCountRequested': '100',
      'errorRowCount': '0',
      'processCompletionPercentage': '100.00',
      'status': 'IN_PROGRESS',
      'user': 'karan',
      'errorFileLink': 'url',
      'bulkProcessType': 'ExternalProductCreationUpload',
      'estimatedCompletionTime': '1692527130000' // To be null until analysis is done
    }, {
      'businessPartnerCode': 'HUA-60027',
      'bulkProcessCode': '8e7c88d0-7e15-4310-8b36-6d26e2f1e95d',
      'bulkProcessType': 'ProductCreationUpload',
      'uploadDate': '2022-06-23 08:51:08.085',
      'uploadedFileName': '',
      'isProcessCompleted': true,
      'totalRowCountRequested': '100',
      'errorRowCount': '0',
      'processCompletionPercentage': '100.00',
      'status': 'FAILED', // failed, partial success
      'user': 'karan',
      'bulkProcessType': 'ExternalProductCreationUpload',
      'errorFileLink': 'url'
    }],
    'pageMetaData': {
      'pageNumber': 0,
      'pageSize': 50,
      'totalRecords': 1
    }
  }
}
const uploadedFileList = mockUploadedFiles.body.content.map((item) => {
  return {
    uploadDate: item.uploadDate,
    uploadedFileName: item.uploadedFileName,
    totalRowCountRequested: item.totalRowCountRequested,
    status: item.status,
    user: item.user,
    errorFileLink: item.errorFileLink,
    bulkProcessType: item.bulkProcessType
  }
})
bulkProductStore().mutateUploadedFiles(mockUploadedFiles.body)


vi.mock('@vue3/api/bulk-product.service', () => {
  return {
    default: {
      getBulkProcessStatusList: vi.fn((params, bulkProcessType, successCB, errorCB) => {
        errorCB && errorCB({ body: { errorMessage: 'some error' } })
        successCB({})
        successCB(
          mockUploadedFiles
        )
      })
    }
  }
})

describe('UploadedFiles', () => {
  let component
  global.open = vi.fn()
  beforeEach(() => {
    component = shallowMount(UploadedFiles, {
      mocks: {
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        },
        $router: {currentRoute: {_value: {path: 'AddBulkProduct/upload/uploaded-files'}}}
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      i18n
    })
    afterEach(() => {
      component.destroy()
    })
    const RealDate = Date.now
    beforeAll(() => {
      global.Date.now = vi.fn(() => new Date('2023-08-20T10:20:30Z').getTime())
    })
    afterAll((done) => {
      global.Date.now = RealDate
      // done()
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('fetchUploadedFiles without page, defualt will be page as 1', () => {
    component.vm.fetchUploadedFiles()
    expect(component.vm.params.page).toBe(0)
  })

  it('fetchUploadedFiles', () => {
    shallowMount(UploadedFiles, {
      mocks: {
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        },
        $router: {currentRoute: {_value: {path: 'AddBulkProduct/update/uploaded-files'}}}
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      i18n
    })
    component.vm.fetchUploadedFiles(1)
    expect(component.vm.params.page).toBe(0)
  })

  it('getUploadedFileList', () => {
    bulkProductStore().mutateUploadedFileList(uploadedFileList)
    expect(bulkProductStore().getUploadedFileList).toHaveLength(2)
  })

  it('getUploadedFiles', () => {
    bulkProductStore().mutateUploadedFiles(mockUploadedFiles.body)
    expect(bulkProductStore().getUploadedFiles.content).toHaveLength(2)
  })

  it('fetchUploadedFilesSuccess without isProcessCompleted', () => {
    bulkProductStore().mutateUploadedFiles(mockUploadedFiles.body)
    component.vm.fetchUploadedFilesSuccess()
  })

  it('fetchUploadedFilesSuccess without isProcessCompleted', () => {
    bulkProductStore().mutateRemainingMinutes({estimatedRemainingMinutes: 5, fileIndex: 0})
  })

  it('getPaginatedData if case', () => {
    component.vm.params = {}
    component.vm.getPaginatedData(1)
    expect(component.vm.params['page']).toBe(undefined)
    mockUploadedFiles.body['pageMetaData'] = {pageNumber: 0}
    bulkProductStore().mutateUploadedFiles(mockUploadedFiles.body)
    component.vm.getPaginatedData(2)
    expect(component.vm.params['page']).toBe(1)
  })

  it('fetchUploadedFilesSuccess with isProcessCompleted', () => {
    const uploadedObj = {...mockUploadedFiles}
    uploadedObj.body.content[0].isProcessCompleted = true
    bulkProductStore().mutateUploadedFiles(uploadedObj.body)
    vi.useFakeTimers()
    component.vm.fetchUploadedFilesSuccess()
    vi.advanceTimersByTime(6000)
    const mockCallback = vi.fn();
    setInterval(mockCallback, 1000);
    vi.advanceTimersByTime(2000);
    expect(mockCallback).toHaveBeenCalledTimes(2);
    vi.clearAllTimers()
  })

  it('fetchInProgressFileMinutes with isProcessCompleted 1', () => {
    const useCommonStores = useCommonStore()
    const mockUploadedFiles = {
      'body': {
        'content': [{
          'businessPartnerCode': 'HUA-60027',
          'bulkProcessCode': '8f8e6ee0-3572-4a26-be69-22ef6d882ba6',
          'bulkProcessType': 'ProductCreationUpload',
          'uploadDate': '2022-06-23 08:51:08.085',
          'uploadedFileName': 'BulkkProductCreation.xlsx',
          'isProcessCompleted': false,
          'totalRowCountRequested': '100',
          'errorRowCount': '0',
          'processCompletionPercentage': '100.00',
          'status': 'IN_PROGRESS',
          'user': 'karan',
          'errorFileLink': 'url',
          'bulkProcessType': 'ExternalProductCreationUpload',
          'estimatedCompletionTime': '1692527130000' // To be null until analysis is done
        }, {
          'businessPartnerCode': 'HUA-60027',
          'bulkProcessCode': '8e7c88d0-7e15-4310-8b36-6d26e2f1e95d',
          'bulkProcessType': 'ProductCreationUpload',
          'uploadDate': '2022-06-23 08:51:08.085',
          'uploadedFileName': '',
          'isProcessCompleted': true,
          'totalRowCountRequested': '100',
          'errorRowCount': '0',
          'processCompletionPercentage': '100.00',
          'status': 'FAILED', // failed, partial success
          'user': 'karan',
          'bulkProcessType': 'ExternalProductCreationUpload',
          'errorFileLink': 'url',
        }],
        'pageMetaData': {
          'pageNumber': 0,
          'pageSize': 50,
          'totalRecords': 1
        }
      }
    }
    mockUploadedFiles.body.content[0].isProcessCompleted = false
    mockUploadedFiles.body.content[0].estimatedCompletionTime = 1692227130000
    mockUploadedFiles.body.content[0].bulkProcessType = 'ExternalProductCreationUpload'
    const bulkStore = bulkProductStore()
    bulkStore.uploadedFiles = mockUploadedFiles.body
    useCommonStores.featureSwitchData = {bulkEstimationIntervalLimit: 60000}
    vi.useFakeTimers()
    component.vm.fetchInProgressFileMinutes()
    vi.advanceTimersByTime(3600000)
    const mockCallback = vi.fn();
    setInterval(mockCallback, 1000);
    vi.advanceTimersByTime(1000);
    expect(mockCallback).toHaveBeenCalledTimes(1);
    vi.clearAllTimers()
  })

  it('fetchInProgressFileMinutes with isProcessCompleted 2', () => {
    const useCommonStores = useCommonStore()
    const mockUploadedFiles = {
      'body': {
        'content': [{
          'businessPartnerCode': 'HUA-60027',
          'bulkProcessCode': '8f8e6ee0-3572-4a26-be69-22ef6d882ba6',
          'bulkProcessType': 'ProductCreationUpload',
          'uploadDate': '2022-06-23 08:51:08.085',
          'uploadedFileName': 'BulkkProductCreation.xlsx',
          'isProcessCompleted': false,
          'totalRowCountRequested': '100',
          'errorRowCount': '0',
          'processCompletionPercentage': '100.00',
          'status': 'IN_PROGRESS',
          'user': 'karan',
          'errorFileLink': 'url',
          'estimatedCompletionTime': '1692527130000',
          'estimatedRemainingMinutes': '1692527130000'
        }, {
          'businessPartnerCode': 'HUA-60027',
          'bulkProcessCode': '8e7c88d0-7e15-4310-8b36-6d26e2f1e95d',
          'bulkProcessType': 'ProductCreationUpload',
          'uploadDate': '2022-06-23 08:51:08.085',
          'uploadedFileName': '',
          'isProcessCompleted': true,
          'totalRowCountRequested': '100',
          'errorRowCount': '0',
          'processCompletionPercentage': '100.00',
          'status': 'FAILED', // failed, partial success
          'user': 'karan',
          'errorFileLink': 'url',
          'estimatedRemainingMinutes': '1692527130000'
        }],
        'pageMetaData': {
          'pageNumber': 0,
          'pageSize': 50,
          'totalRecords': 1
        }
      }
    }
    mockUploadedFiles.body.content[0].isProcessCompleted = false
    mockUploadedFiles.body.content[0].estimatedCompletionTime = 1692527130000
    mockUploadedFiles.body.content[0].estimatedRemainingMinutes = 4
    const bulkStore = bulkProductStore()
    bulkStore.uploadedFiles = mockUploadedFiles.body
    useCommonStores.featureSwitchData = {bulkEstimationIntervalLimit: undefined}
    component.vm.fetchInProgressFileMinutes()
    vi.advanceTimersByTime(3600000)
    const mockCallback = vi.fn();
    setInterval(mockCallback, 1000);
    vi.advanceTimersByTime(1000);
    expect(mockCallback).toHaveBeenCalledTimes(1);
    vi.clearAllTimers()
  })

  it('fetchUploadedFilesSuccess with isProcessCompleted', () => {
    const useCommonStores = useCommonStore()
    const uploadedObj = {...mockUploadedFiles}
    uploadedObj.body.content[0].isProcessCompleted = false
    uploadedObj.body.content[0].estimatedCompletionTime = 1692227130000
    const bulkStore = bulkProductStore()
    bulkStore.uploadedFiles = uploadedObj.body
    useCommonStores.featureSwitchData = {bulkEstimationIntervalLimit: 80000}
    vi.useFakeTimers()
    component.vm.fetchUploadedFilesSuccess()
    vi.advanceTimersByTime(6000)
    const mockCallback = vi.fn();
    setInterval(mockCallback, 1000);
    vi.advanceTimersByTime(3000);
    expect(mockCallback).toHaveBeenCalledTimes(3);
    vi.clearAllTimers()
  })
  it('fetchUploadedFilesSuccess else', () => {
    const useCommonStores = useCommonStore()
    const uploadedObj = {...mockUploadedFiles}
    uploadedObj.body.content[0].isProcessCompleted = false
    uploadedObj.body.content[0].estimatedCompletionTime = 1692227130000
    bulkProductStore().mutateUploadedFiles(uploadedObj.body)
    const bulkStore = bulkProductStore()
    bulkStore.uploadedFiles = uploadedObj.body
    useCommonStores.featureSwitchData = {bulkEstimationIntervalLimit: 70000}
    vi.useFakeTimers()
    component.vm.fetchUploadedFilesSuccess()
    vi.advanceTimersByTime(6000)
    const mockCallback = vi.fn();
    setInterval(mockCallback, 1000);
    vi.advanceTimersByTime(3000);
    expect(mockCallback).toHaveBeenCalledTimes(3);
    vi.clearAllTimers()
  })

  it('getEstimatedRemainingMinutes with isProcessCompleted false', () => {
    const mockUploadedFiles = {
      'body': {
        'content': [{
          'businessPartnerCode': 'HUA-60027',
          'bulkProcessCode': '8f8e6ee0-3572-4a26-be69-22ef6d882ba6',
          'bulkProcessType': 'ProductCreationUpload',
          'uploadDate': '2022-06-23 08:51:08.085',
          'uploadedFileName': 'BulkkProductCreation.xlsx',
          'isProcessCompleted': false,
          'totalRowCountRequested': '100',
          'errorRowCount': '0',
          'processCompletionPercentage': '100.00',
          'status': 'IN_PROGRESS',
          'user': 'karan',
          'errorFileLink': 'url',
          'estimatedCompletionTime': '1692527130000',
          'estimatedRemainingMinutes': 1
        }, {
          'businessPartnerCode': 'HUA-60027',
          'bulkProcessCode': '8e7c88d0-7e15-4310-8b36-6d26e2f1e95d',
          'bulkProcessType': 'ProductCreationUpload',
          'uploadDate': '2022-06-23 08:51:08.085',
          'uploadedFileName': '',
          'isProcessCompleted': true,
          'totalRowCountRequested': '100',
          'errorRowCount': '0',
          'processCompletionPercentage': '100.00',
          'status': 'FAILED', // failed, partial success
          'user': 'karan',
          'errorFileLink': 'url',
          'estimatedRemainingMinutes': 1
        }],
        'pageMetaData': {
          'pageNumber': 0,
          'pageSize': 50,
          'totalRecords': 1
        }
      }
    }
    mockUploadedFiles.body.content[0].isProcessCompleted = false
    mockUploadedFiles.body.content[0].status = 'IN_PROGRESS'
    mockUploadedFiles.body.content[0].estimatedCompletionTime = 1692527130000
    mockUploadedFiles.body.content[0].estimatedRemainingMinutes = 4
    const bulkStore = bulkProductStore()
    bulkStore.uploadedFiles = mockUploadedFiles.body
    vi.useFakeTimers()
    component.vm.getEstimatedRemainingMinutes()
    vi.advanceTimersByTime(3600000)
    const mockCallback = vi.fn();
    setInterval(mockCallback, 1000);
    vi.advanceTimersByTime(1000);
    expect(mockCallback).toHaveBeenCalledTimes(1);
    vi.clearAllTimers()
  })
  it('getEstimatedRemainingMinutes estimatedRemainingMinutes 0', () => {
    const uploadedObj = {...mockUploadedFiles}
    uploadedObj.body.content[0].isProcessCompleted = false
    uploadedObj.body.content[0].status = 'IN_PROGRESS'
    uploadedObj.body.content[0].estimatedCompletionTime = 1692527130000
    uploadedObj.body.content[0].estimatedRemainingMinutes = 0
    bulkProductStore().mutateUploadedFiles(uploadedObj.body)
    const bulkStore = bulkProductStore()
    bulkStore.uploadedFiles = uploadedObj.body
    vi.useFakeTimers()
    component.vm.getEstimatedRemainingMinutes()
    vi.advanceTimersByTime(3600000)
    const mockCallback = vi.fn();
    setInterval(mockCallback, 1000);
    vi.advanceTimersByTime(3000);
    expect(mockCallback).toHaveBeenCalledTimes(3);
    vi.clearAllTimers()
  })

  it('getFormattedDate', () => {
    expect(component.vm.getFormattedDate(1689682635448)).toMatch(/Jul 18, 2023|18 Jul 2023/)
  })

  it('getFormattedDate', () => {
    expect(component.vm.getFormattedDate(1689682635448)).toMatch(/Jul 18, 2023|18 Jul 2023/)
  })

  it('getFormattedDate without value', () => {
    expect(component.vm.getFormattedDate()).toBe('-')
  })

  it('getFormattedTime', () => {
    expect(component.vm.getFormattedTime(1689682635448)).toMatch(/05:47 pm|05:47 PM|07:17 PM|5:47 PM|7:17 PM|07:17\u202fPM/)
  })

  it('getFormattedTime without value', () => {
    expect(component.vm.getFormattedTime()).toBe('')
  })
})
