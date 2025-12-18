import bulkUpsertExcelValidationService from '@vue3/utils/bulk-excel-validation/bulk-upsert-excel-validation-service.js'
import * as xlsx from 'xlsx'
import commonActions from '@vue3/utils/common-actions'
import { setActivePinia, createPinia } from 'pinia'

setActivePinia(createPinia())

describe('bulkUpsertExcelValidationService', () => {
  // Mock FileReader
  global.FileReader = class {
    constructor() {
      this.result = new ArrayBuffer(8)
    }
    readAsArrayBuffer() {
      this.onload()
    }
  }

  it('validateHeadersBasedOnLoggedInSellerType when header column is empty', () => {
    const excelRowsData = [
      []
    ]
    expect(bulkUpsertExcelValidationService.validateHeadersBasedOnLoggedInSellerType(excelRowsData)).toEqual({
      invalidExcelFileErrorMessage: "header_mismatch",
      invalidErrorRowColumnsMap: []
    })
  })
  it('validateHeadersBasedOnLoggedInSellerType when logged in seller is cnc-bfb-instore but required CNC column is missing', () => {
    const excelRowsData = [
      ['SKU Blibli (SKU item)', 'Kode alamat pengambilan', 'Harga normal', 'Harga jual', 'Stok', 'Pengiriman(0 = Offline, 1 = Online)']
    ]
    commonActions.getLoggedInSellerType = vi.fn().mockReturnValue(['CNC', 'INSTORE', 'BFB'])
    expect(bulkUpsertExcelValidationService.validateHeadersBasedOnLoggedInSellerType(excelRowsData)).toEqual({
      invalidExcelFileErrorMessage: "header_mismatch",
      invalidErrorRowColumnsMap: []
    })
  })

  it('validateHeadersBasedOnLoggedInSellerType when logged in seller is CNC and all mandatory columns are present', () => {
    const excelRowsData = [
      ['SKU Blibli (SKU item)', 'Kode alamat pengambilan', 'Harga normal', 'Harga jual', 'Stok', 'Pengiriman(0 = Offline, 1 = Online)', 'Click & Collect(0= Off, 1 = On)'],
      ['DR6-44662-53413', 'PP-3515335', 100000, 100000, 100, 1, 1]
    ]
    const workBook = {
      SheetNames: ['Sheet1'],
      Sheets: {
        'Sheet1': (() => {
          const sheet = {}
          const values = ['DR6-44662-53413', 'PP-3515335', 100000, 100000, 100, 1, 1]
          values.forEach((val, colIdx) => {
            const cellAddress = xlsx.utils.encode_cell({ r: 1, c: colIdx })
            sheet[cellAddress] = { v: val }
          })
          sheet['!ref'] = 'A1:G2'
          return sheet
        })()
      }
    }
    commonActions.getLoggedInSellerType = vi.fn().mockReturnValue(['CNC'])
    expect(bulkUpsertExcelValidationService.validateHeadersBasedOnLoggedInSellerType(excelRowsData, workBook.Sheets['Sheet1'])).toEqual({
      invalidExcelFileErrorMessage: '',
      invalidErrorRowColumnsMap: []
    })
  })

  it('validateHeadersBasedOnLoggedInSellerType when numeric column has non-numeric value', () => {
    const excelRowsData = [
      ['SKU Blibli (SKU item)', 'Kode alamat pengambilan', 'Harga normal', 'Harga jual', 'Stok', 'Pengiriman(0 = Offline, 1 = Online)', 'Click & Collect(0= Off, 1 = On)'],
      ['DR6-44662-53413', 'PP-3515335', 100000, 100000, 100, 'Online', 1]
    ]
    const workBook = {
      SheetNames: ['Sheet1'],
      Sheets: {
        'Sheet1': (() => {
          const sheet = {}
          const values = ['DR6-44662-53413', 'PP-3515335', 100000, 100000, 100, 'Online', 1]
          values.forEach((val, colIdx) => {
            const cellAddress = xlsx.utils.encode_cell({ r: 1, c: colIdx })
            sheet[cellAddress] = { v: val }
          })
          sheet['!ref'] = 'A1:G2'
          return sheet
        })()
      }
    }
    commonActions.getLoggedInSellerType = vi.fn().mockReturnValue(['CNC'])
    expect(bulkUpsertExcelValidationService.validateHeadersBasedOnLoggedInSellerType(excelRowsData, workBook.Sheets['Sheet1'])).toEqual({
      invalidExcelFileErrorMessage: 'upload_error_message',
      invalidErrorRowColumnsMap: [{
        "column": "Pengiriman(0 = Offline, 1 = Online)",
        "columnError": "must_be_numeric",
        "row": 2,
      }]
    })
  })

  it('validateHeadersBasedOnLoggedInSellerType when excel values are empty', () => {
    const excelRowsData = [
      ['SKU Blibli (SKU item)', 'Kode alamat pengambilan', 'Harga normal', 'Harga jual', 'Stok', 'Pengiriman(0 = Offline, 1 = Online)', 'Click & Collect(0= Off, 1 = On)'],
      []
    ]
    const workBook = {
      SheetNames: ['Sheet1'],
      Sheets: {
        'Sheet1': (() => {
          const sheet = {}
          const values = []
          values.forEach((val, colIdx) => {
            const cellAddress = xlsx.utils.encode_cell({ r: 1, c: colIdx })
            sheet[cellAddress] = { v: val }
          })
          sheet['!ref'] = 'A1:G2'
          return sheet
        })()
      }
    }
    commonActions.getLoggedInSellerType = vi.fn().mockReturnValue(['CNC'])
    expect(bulkUpsertExcelValidationService.validateHeadersBasedOnLoggedInSellerType(excelRowsData, workBook.Sheets['Sheet1'])).toEqual({
      invalidExcelFileErrorMessage: 'empty_file',
      invalidErrorRowColumnsMap: []
    })
  })

  it('validateHeadersBasedOnLoggedInSellerType when mandatory column value blibli sku is missing', () => {
    const excelRowsData = [
      ['SKU Blibli (SKU item)', 'Kode alamat pengambilan', 'Harga normal', 'Harga jual', 'Stok', 'Pengiriman(0 = Offline, 1 = Online)', 'Click & Collect(0= Off, 1 = On)'],
      ['', 'PP-3515335', 100000, 100000, 100, 1, 1]
    ]
    const workBook = {
      SheetNames: ['Sheet1'],
      Sheets: {
        'Sheet1': (() => {
          const sheet = {}
          const values = ['DR6-44662-53413', 'PP-3515335', 100000, 100000, 100, 1, 1]
          values.forEach((val, colIdx) => {
            const cellAddress = xlsx.utils.encode_cell({ r: 1, c: colIdx })
            sheet[cellAddress] = { v: val }
          })
          sheet['!ref'] = 'A1:G2'
          return sheet
        })()
      }
    }
    commonActions.getLoggedInSellerType = vi.fn().mockReturnValue(['CNC'])
    expect(bulkUpsertExcelValidationService.validateHeadersBasedOnLoggedInSellerType(excelRowsData, workBook.Sheets['Sheet1'])).toEqual({
      invalidExcelFileErrorMessage: 'upload_error_message',
      invalidErrorRowColumnsMap: [{
        "column": "SKU Blibli (SKU item)",
        "columnError": "mandatory_field_value_missing",
        "row": 2
      }]
    })
  })

  it('validateMandatoryColumnsValue with empty excelRowsData', async () => {
    const excelRowsData = []
    const workBook = {
      SheetNames: ['Sheet1', 'Sheet2'],
      Sheets: {
        'Sheet1': { A1: { v: 'Value1' }, B1: { v: 'Value2' }, '!ref': 'A1:B2' },
        'Sheet2': { A1: { v: 'Another' }, '!ref': 'A1:A1'}
      }
    }
    expect(await bulkUpsertExcelValidationService.validateMandatoryColumnsValue(excelRowsData, workBook, [])).toEqual({
      invalidExcelFileErrorMessage: 'upload_error_message',
      invalidErrorRowColumnsMap: []
    })
  })
})
