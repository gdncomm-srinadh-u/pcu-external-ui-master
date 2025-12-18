import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import MassUploadPopup from '@vue3/components/product-assembly/js/mass-upload-popup.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'

import {useCommonStore} from '@vue3/store/module/common-store'
setActivePinia(createPinia())

global.window.URL.createObjectURL = function () {}

const useCommonStores = useCommonStore()
useCommonStores.featureSwitchData = {productBundlingEligibleMerchants: 'TD'}
useCommonStore().mutateBusinessPartner({company: {'merchantType': 'TD'}})
vi.mock('@vue3/api/product-assembly.service', () => {
  return {
    default: {
      downloadExcelTemplate: vi.fn((requestType, successCB, errorCB) => {
        successCB({
          body: {
            'success': true
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      assemblyMassUploadExcel: vi.fn((reqBody, params, successCB, errorCB) => {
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
describe('MassUploadPopup', () => {
  let component
  beforeEach(() => {
    component = shallowMount(MassUploadPopup, {
      mocks: {
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {
        requestPageName: {
          requestType: 'TRANSFER_REQUEST'
        }
      },
      i18n
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('downloadTemplate', () => {
    component = shallowMount(MassUploadPopup, {
      mocks: {
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {
        requestPageName: {
          requestType: 'ASSEMBLY_REQUEST'
        }
      },
      i18n
    })
    expect(component.vm.downloadTemplate()).toBeUndefined()
  })
  it('downloadTemplateSuccess', () => {
    expect(component.vm.downloadTemplateSuccess('binary data')).toBeUndefined()
  })
  it('downloadTemplateSuccess DISASSEMBLY_REQUEST', () => {
    component.vm.requestType = 'DISASSEMBLY_REQUEST'
    expect(component.vm.downloadTemplateSuccess('binary data')).toBeUndefined()
  })
  it('downloadTemplateSuccess ASSEMBLY_REQUEST', () => {
    component.vm.requestType = 'ASSEMBLY_REQUEST'
    expect(component.vm.downloadTemplateSuccess('binary data')).toBeUndefined()
  })
  it('downloadTemplate', () => {
    component = shallowMount(MassUploadPopup, {
      mocks: {
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {
        requestPageName: {
          requestType: 'DISASSEMBLY_REQUEST'
        }
      },
      i18n
    })
    expect(component.vm.downloadTemplate()).toBeUndefined()
  })
  it('closeMassUploadPopup', () => {
    expect(component.vm.closeMassUploadPopup()).toBeUndefined()
  })
  it('deleteFile', () => {
    expect(component.vm.deleteFile([{name: 'excel.xlsx'}])).toBeUndefined()
  })
  it('chooseFile', () => {
    component.vm.file.name = 'excel.xlsx'
    expect(component.vm.chooseFile({name: 'excel.xlsx', file: {}})).toBeUndefined()
  })
  it('chooseFile', () => {
    component.vm.file.name = null
    expect(component.vm.chooseFile({name: 'excel.xlsx', file: {}})).toBeUndefined()
  })
  it('chooseFile', () => {
    expect(component.vm.chooseFile({file: ''})).toBeUndefined()
  })
  it('chooseFile', () => {
    expect(component.vm.chooseFile({})).toBeUndefined()
  })
  it('uploadExcelFile', () => {
    expect(component.vm.uploadExcelFile({name: 'excel.xlsx'})).toBeUndefined()
  })
  it('uploadExcelFile else', () => {
    expect(component.vm.uploadExcelFile()).toBeUndefined()
  })
  it('uploadExcelFile', () => {
    component.vm.$refs = {
      uploadedExcel: {
        files: [{name: 'abc.csv'}]
      }
    }
    expect(component.vm.uploadExcelFile({name: 'excel.xlsm'})).toBeUndefined()
  })
  it('callOnTemplateUploadSuccess', () => {
    expect(component.vm.callOnTemplateUploadSuccess()).toBeUndefined()
  })
  it('callOnTemplateUploadFailure', () => {
    const error = {
      body: {
        errorMessage: 'Internal Server Error'
      }
    }
    expect(component.vm.callOnTemplateUploadFailure(error)).toBeUndefined()
  })
})
