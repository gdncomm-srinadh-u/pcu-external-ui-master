import excelValidationUtils from '@vue3/utils/bulk-excel-validation/excel-validation-utils.js'
import * as xlsx from 'xlsx'
import { setActivePinia, createPinia } from 'pinia'
import bulkUpsertExcelValidationService from '@vue3/utils/bulk-excel-validation/bulk-upsert-excel-validation-service.js'

setActivePinia(createPinia())

describe('excelValidationUtils', () => {
  // Mock FileReader
  global.FileReader = class {
    constructor() {
      this.result = new ArrayBuffer(8)
    }
    readAsArrayBuffer() {
      this.onload()
    }
  }  

  it('readFile', async () => {
    expect(await excelValidationUtils.readFile()).toEqual({
      invalidExcelFileErrorMessage: '',
      invalidErrorRowColumnsMap: []
    })
  })

  it('genericXlsValidation for GENERIC_UPLOAD', async () => {
    expect(await excelValidationUtils.genericXlsValidation({files: [{name: 'abc.xlsm'}]}, 'GENERIC_UPLOAD', 2)).toEqual({
      invalidExcelFileErrorMessage: "version_mismatch",
      invalidErrorRowColumnsMap: []
    })
  })

  it('genericXlsValidation for CATEGORY_UPLOAD', async () => {
    expect(await excelValidationUtils.genericXlsValidation({files: [{name: 'abc.xlsx'}]}, 'CATEGORY_UPLOAD', 3)).toBeTruthy()
  })

  it('genericXlsValidation for MULTI_PICKUP_UPLOAD', async () => {
    expect(await excelValidationUtils.genericXlsValidation({files: [{name: 'abc.xlsx'}]}, 'MULTI_PICKUP_UPLOAD', 0)).toBeTruthy()
  })

  it('genericXlsValidation for BULK_UPSERT', async () => {
    const mockFile = new File(['dummy content'], 'test.xlsx')
    const mockExcelRowsData = [
      ['SKU Blibli (SKU item)', 'Kode alamat pengambilan', 'Harga normal', 'Harga jual', 'Stok', 'Pengiriman(0 = Offline, 1 = Online)']
    ]
    const mockWorkbook = {
      SheetNames: ['bulkUpsert'],
      Sheets: {
        'bulkUpsert': { A1: { v: 'SKU Blibli (SKU item)' }, '!ref': 'A1:F1' }
      }
    }
    const mockResult = {
      invalidExcelFileErrorMessage: 'header_mismatch',
      invalidErrorRowColumnsMap: []
    }

    // Mock readFile
    vi.spyOn(excelValidationUtils, 'readFile').mockResolvedValue({
      content: 'fake-binary-data'
    })

    // Mock xlsx.read
    vi.spyOn(xlsx, 'read').mockReturnValue(mockWorkbook)

    // Mock xlsx.utils.sheet_to_json
    vi.spyOn(xlsx.utils, 'sheet_to_json').mockReturnValue(mockExcelRowsData)

    // Mock bulkUpsertExcelValidationService.validateHeadersBasedOnLoggedInSellerType
    vi.spyOn(bulkUpsertExcelValidationService, 'validateHeadersBasedOnLoggedInSellerType').mockReturnValue(mockResult)

    const result = await excelValidationUtils.genericXlsValidation(mockFile, 'BULK_UPSERT', 0)

    expect(bulkUpsertExcelValidationService.validateHeadersBasedOnLoggedInSellerType).toHaveBeenCalledWith(
      mockExcelRowsData,
      mockWorkbook.Sheets['bulkUpsert']
    )
    expect(result).toEqual(mockResult)
  })

  it('checkHiddenSheetIsPresent when visibility is 1', async () => {
    const mockFile = new File(['dummy content'], 'test.xlsx')

    // Mock readFile from the same module
    vi.spyOn(excelValidationUtils, 'readFile').mockResolvedValue({
      content: 'fake-binary-data'
    })

    // Return SheetNames and Sheets as array (to match visibility branch)
    vi.spyOn(xlsx, 'read').mockReturnValue({
      SheetNames: ['bulkUpsert'],
      Workbook: {
        Sheets: [
          { Hidden: 1 }
        ]
      }
    })

    const result = await excelValidationUtils.checkHiddenSheetIsPresent(mockFile)
    expect(result).toBe(true)
  })

  it('checkHiddenSheetIsPresent when visibility is 2', async () => {
    const mockFile = new File(['dummy content'], 'test.xlsx')

    // Mock readFile from the same module
    vi.spyOn(excelValidationUtils, 'readFile').mockResolvedValue({
      content: 'fake-binary-data'
    })

    // Return SheetNames and Sheets as array (to match visibility branch)
    vi.spyOn(xlsx, 'read').mockReturnValue({
      SheetNames: ['bulkUpsert'],
      Workbook: {
        Sheets: [
          { Hidden: 2 }
        ]
      }
    })

    const result = await excelValidationUtils.checkHiddenSheetIsPresent(mockFile)
    expect(result).toBe(true)
  })

  it('checkHiddenSheetIsPresent when bulk upsert is not present', async () => {
    const mockFile = new File(['dummy content'], 'test.xlsx')

    // Mock readFile from the same module
    vi.spyOn(excelValidationUtils, 'readFile').mockResolvedValue({
      content: 'fake-binary-data'
    })

    // Return SheetNames and Sheets as array (to match visibility branch)
    vi.spyOn(xlsx, 'read').mockReturnValue({
      SheetNames: [],
      Workbook: {
        Sheets: [
          { Hidden: 2 }
        ]
      }
    })

    const result = await excelValidationUtils.checkHiddenSheetIsPresent(mockFile)
    expect(result).toBeFalsy()
  })
})
