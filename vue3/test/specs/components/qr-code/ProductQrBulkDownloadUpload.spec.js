import commonActions from '@vue3/utils/common-actions.js'
import {shallowMount} from '@blibli/migration-vue-test-utils'
import ProductQrBulkDownloadUpload from '@vue3/components/qr-code/js/product-qr-bulk-download-upload.js'
import i18n from '@vue3/i18n'
import { vitest } from 'vitest'
import { createTestingPinia } from '@pinia/testing'

document.cookie = document.cookie = 'Static-Base-Url="https://static-uatb.gdn-app.com"'

describe('product-qr-bulk-download-upload.js', () => {
  let component
  global.open = vitest.fn()
  beforeEach(() => {
    component = shallowMount(ProductQrBulkDownloadUpload, {
      mocks: {
        $router: [],
        $t: vitest.fn(),
        $toast: {
          open: vitest.fn()
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      i18n    
    })
    vitest.resetModules()
    vitest.clearAllMocks()
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  afterEach(() => {
    component.destroy()
  })

  it('deleteFile', () => {
    component.vm.deleteFile([{name: 'someexcel.xlsx'}])
    expect(component.vm.file.name).toEqual('')
  })
  it('should handle valid file with correct extension and size', () => {
    const fileData = {
      file:{
       name: 'test.xlsx',
       size: 10000
      }
    }
    commonActions.checkExcelFileSize(fileData.file.size, 26214400)
    component.vm.uploadFile(fileData)
    expect(component.vm.file.name).toBe('test.xlsx')
  })

  it('should handle valid file with incorrect size', () => {
    const fileData = {
      file:{
       name: 'test.xlsx',
       size: 30000000
      }
    }
    commonActions.checkExcelFileSize(fileData.file.size, 26214400)
    component.vm.uploadFile(fileData)
    expect(component.vm.showExcelFileMaxSizeError).toBe(true)
  })

  it('should handle invalid file extension', () => {
    const fileData = {
      file:{
       name: 'test.csv',
       size: 10000
      }
    }
    component.vm.uploadFile(fileData)
    expect(component.vm.showExcelFileError).toBe(true)
  })
  it('downloadFile', () => {
    component.vm.getBusinessPartner.company.cncActivated = true
    expect(component.vm.downloadFile()).toBe('https://static-uatb.gdn-app.com/xbulk-assets/templates/qrTemplates/csv_templates/Product_Qr_Cnc_Seller_Add_To_Bag_Template.xlsx')
  })

  it('downloadFile PRODUCT', () => {
    component.vm.getBusinessPartner.company.cncActivated = true
    component.vm.selectedProductQrType = 'PRODUCT'
    expect(component.vm.downloadFile()).toBe('https://static-uatb.gdn-app.com/xbulk-assets/templates/qrTemplates/csv_templates/Product_Qr_Cnc_Seller_Product_level_Template.xlsx')
  })
  it('downloadFile VARIANT', () => {
    component.vm.getBusinessPartner.company.cncActivated = true
    component.vm.selectedProductQrType = 'VARIANT'
    expect(component.vm.downloadFile()).toBe('https://static-uatb.gdn-app.com/xbulk-assets/templates/qrTemplates/csv_templates/Product_Qr_Cnc_Seller_Variant_level_Template.xlsx')
  })
  it('downloadFile PRODUCT falsy', () => {
    component.vm.getBusinessPartner.company.cncActivated = false
    component.vm.selectedProductQrType = 'PRODUCT'
    expect(component.vm.downloadFile()).toBe('https://static-uatb.gdn-app.com/xbulk-assets/templates/qrTemplates/csv_templates/Product_Qr_Pure_Online_Seller_Product_level_Template.xlsx')
  })
  it('downloadFile VARIANT falsy', () => {
    component.vm.getBusinessPartner.company.cncActivated = false
    component.vm.selectedProductQrType = 'VARIANT'
    expect(component.vm.downloadFile()).toBe('https://static-uatb.gdn-app.com/xbulk-assets/templates/qrTemplates/csv_templates/Product_Qr_Pure_Online_Seller_Variant_level_Template.xlsx')
  })
  it('downloadFile PICKUUPPOINT falsy', () => {
    component.vm.getBusinessPartner.company.cncActivated = false
    component.vm.selectedProductQrType = 'PICKUPPOINT'
    expect(component.vm.downloadFile()).toBe('https://static-uatb.gdn-app.com/xbulk-assets/templates/qrTemplates/csv_templates/Product_Qr_Pure_Online_Seller_Pickup_Point_level_Template.xlsx')
  })
  it('downloadFile PICKUUPPOINT falsy', () => {
    component.vm.getBusinessPartner.company.cncActivated = true
    component.vm.selectedProductQrType = 'ADD_TO_BAG'
    expect(component.vm.downloadFile()).toBe('https://static-uatb.gdn-app.com/xbulk-assets/templates/qrTemplates/csv_templates/Product_Qr_Cnc_Seller_Add_To_Bag_Template.xlsx')
  })
  it('selectedProductQrType', () => {
    component.vm.selectedProductQrType = 'PRODUCT'
    expect(component.vm.file.name).toEqual('test.xlsx')
  })
})
