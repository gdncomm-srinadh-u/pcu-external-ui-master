import genericExcelValidationService from '@vue3/utils/bulk-excel-validation/generic-excel-validation-service.js'
import {useCommonStore} from '@vue3/store/module/common-store'
import * as xlsx from 'xlsx'
import commonActions from '@vue3/utils/common-actions'
import { setActivePinia, createPinia } from 'pinia'

setActivePinia(createPinia())

describe('genericExcelValidationService', () => {
  // Mock FileReader
  global.FileReader = class {
    constructor() {
      this.result = new ArrayBuffer(8)
    }
    readAsArrayBuffer() {
      this.onload()
    }
  }  
  
  it('genericXlsValidation when version column is empty', async () => {
    const excelRowsData = [
      [], [], [],
      [],
      [], [], [], [], [], [], [],
      ['Header1', 'Header2', 'Header3']
    ]
    expect(await genericExcelValidationService.validateVersionMismatch(excelRowsData)).toEqual({
      invalidExcelFileErrorMessage: "version_mismatch",
      invalidErrorRowColumnsMap: []
    })
  })

  it('genericXlsValidation when version is matched but header is not matched', async () => {
    const excelRowsData = [
      [], [], [],
      ['1.1'],
      [], [], [], [], [], [], [],
      ['Header1', 'Header2', 'Header3']
    ]
    commonActions.bulkTemplateInfo = vi.fn().mockReturnValue({version: '1.1'})
    expect(await genericExcelValidationService.validateVersionMismatch(excelRowsData)).toEqual({
      invalidExcelFileErrorMessage: "header_mismatch",
      invalidErrorRowColumnsMap: []
    })
  })

  it('validateHeadersBasedOnLoggedInSellerType when header column is empty', async () => {
    const excelRowsData = [
      [], [], [],
      [],
      [], [], [], [], [], [], [],
      []
    ]
    expect(await genericExcelValidationService.validateHeadersBasedOnLoggedInSellerType(excelRowsData)).toEqual({
      invalidExcelFileErrorMessage: "header_mismatch",
      invalidErrorRowColumnsMap: []
    })
  })
  it('validateHeadersBasedOnLoggedInSellerType when logged in seller is cnc-bfb-instore but required columns are missing', async () => {
    const excelRowsData = [
      [], [], [], // First 3 empty rows
      ['1.0.0'], // Version row
      [], [], [], [], [], [], [], // Empty rows
      ['Kategori*', 'Nama Produk*', 'Deskripsi*', 'Merek*', 'Foto-1*', 'Tipe Penanganan*',
  'Kode Toko/Gudang*', 'Panjang (cm)*', 'Lebar (cm)*', 'Tinggi (cm)*', 'Berat (gram)*', 'Harga Penjualan (Rp)*', 'Available Stock*', 'Delivery Status*', 'CNC*']
    ]
    const featureSwitchData = {
      instore2Enabled: true
    }
    useCommonStore().mutateFeatureSwitchData(featureSwitchData)
    commonActions.getLoggedInSellerType = vi.fn().mockReturnValue(['CNC', 'INSTORE', 'BFB'])
    expect(await genericExcelValidationService.validateHeadersBasedOnLoggedInSellerType(excelRowsData)).toEqual({
      invalidExcelFileErrorMessage: "header_mismatch",
      invalidErrorRowColumnsMap: []
    })
  })

  it('validateHeadersBasedOnLoggedInSellerType when logged in seller is non-cnc-non-bfb-non-instore', async () => {
    const excelRowsData = [
      [], [], [],
      [],
      [], [], [], [], [], [], [],
      ["", "Kategori*", '', '', "Nama Produk*", "Model/EAN/UPC", 
        "Seller SKU", "Deskripsi*", "Keunggulan produk", "Merek*", "", "" , "", "", "Parent", "Foto varian", "Foto-1*", "Foto-2", "Foto-3", "Foto-4", "Foto-5", "Foto-6", "Foto-7", "Url Video", "Tipe Penanganan*", "Kode Toko/Gudang*", "Panjang (cm)*", "Lebar (cm)*", "Tinggi (cm)*", "Berat (gram)*", "Harga Penjualan (Rp)*", "Available Stock*", "Delivery Status*", 'CNC*'],
      [], [],
      ['', 'Automation Category C2', 'Automation Category C3', 'N/A', 'Qwerty', '', '', 'asadgg', '', 'BAKPIACITRA', '', '', '', '', '', '', 'qwet', '',
        '', '', '', '', '', '', 'Melalui partner logistik Blibli', 'PP-3417742 || fbb_active_akash', '', '', '', '',
        778, 23, 0, 0
      ]
    ]
    const workBook = {
      SheetNames: ['Sheet1'],
      Sheets: {
        'Sheet1': (() => {
          const sheet = {}
          const values = [
            'Automation Category C2', 'Qwerty', '123456', 'SKU123',
            'Nice product', 'Benefit text', 'BrandX', '', '', '', '', '', '', '',
            '', '', '', '', '', '', '', '', '', '', 'Melalui partner logistik',
            'PP-3417742', '', '', '', '', 778, 23, 0, 0
          ]
          values.forEach((val, colIdx) => {
            const cellAddress = xlsx.utils.encode_cell({ r: 14, c: colIdx })
            sheet[cellAddress] = { v: val }
          })
          sheet['!ref'] = 'A1:AG15'
          return sheet
        })()
      }
    }
    commonActions.getLoggedInSellerType = vi.fn().mockReturnValue([])
    expect(await genericExcelValidationService.validateHeadersBasedOnLoggedInSellerType(excelRowsData, workBook.Sheets['Sheet1'])).toEqual({
      invalidExcelFileErrorMessage: '',
      invalidErrorRowColumnsMap: []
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
    expect(await genericExcelValidationService.validateMandatoryColumnsValue(excelRowsData, workBook, [])).toEqual({
      invalidExcelFileErrorMessage: 'upload_error_message',
      invalidErrorRowColumnsMap: []
    })
  })

  it('validateHeadersBasedOnLoggedInSellerType when mandatory value (product name) is missing', async () => {
    const excelRowsData = [
      [], [], [],
      [],
      [], [], [], [], [], [], [],
      ["", "Kategori*", '', '', "Nama Produk*", "Model/EAN/UPC", 
        "Seller SKU", "Deskripsi*", "Keunggulan produk", "Merek*", "", "" , "", "", "Parent", "Foto varian", "Foto-1*", "Foto-2", "Foto-3", "Foto-4", "Foto-5", "Foto-6", "Foto-7", "Url Video", "Tipe Penanganan*", "Kode Toko/Gudang*", "Panjang (cm)*", "Lebar (cm)*", "Tinggi (cm)*", "Berat (gram)*", "Harga Penjualan (Rp)*", "Available Stock*", "Delivery Status*", 'CNC*'],
      [], [],
      ['', 'Automation Category C2', 'Automation Category C3', 'N/A', '', '', '', 'asadgg', '', 'BAKPIACITRA', '', '', '', '', '', '', 'qwet', '',
        '', '', '', '', '', '', 'Melalui partner logistik Blibli', 'PP-3417742 || fbb_active_akash', '', '', '', '',
        778, 23, 0, 0
      ]
    ]
    const workBook = {
      SheetNames: ['Sheet1', 'Sheet2'],
      Sheets: {
        'Sheet1': { A1: { v: 'Value1' }, B1: {} },
        'Sheet2': { A1: { v: 'Another' }, '!ref': 'A1:A1'}
      }
    }
    expect(await genericExcelValidationService.validateMandatoryColumnsValue(excelRowsData, workBook, [])).toEqual({
      invalidExcelFileErrorMessage: 'empty_file',
      invalidErrorRowColumnsMap: []
    })
  })

  it('validateMandatoryColumnsValue', async () => {
    const excelRowsData = [
      [], [], [],
      [],
      [], [], [], [], [], [], [],
      ["", "Kategori*", '', '', "Nama Produk*", "Model/EAN/UPC", 
        "Seller SKU", "Deskripsi*", "Keunggulan produk", "Merek*", "", "" , "", "", "Parent", "Foto varian", "Foto-1*", "Foto-2", "Foto-3", "Foto-4", "Foto-5", "Foto-6", "Foto-7", "Url Video", "Tipe Penanganan*", "Kode Toko/Gudang*", "Panjang (cm)*", "Lebar (cm)*", "Tinggi (cm)*", "Berat (gram)*", "Harga Penjualan (Rp)*", "Available Stock*", "Delivery Status*", 'CNC*'],
      [], [],
      ['', 'Automation Category C2', 'Automation Category C3', 'N/A', 'Qwerty', '', '', 'asadgg', '', 'BAKPIACITRA', '', '', '', '', '', '', 'qwet', '',
        '', '', '', '', '', '', 'Melalui partner logistik Blibli', 'PP-3417742 || fbb_active_akash', '', '', '', '',
        778, 23, 0, 0
      ],
      ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '']
    ]
    const sheet = {
      A15: { v: "val1" }, 
      B15: { v: "val2" }, 
      C15: { v: "val3" },
    }
    expect(await genericExcelValidationService.validateMandatoryColumnsValue(excelRowsData, sheet, [])).toEqual({
      invalidExcelFileErrorMessage: '',
      invalidErrorRowColumnsMap: []
    })
  })

  it('validateMandatoryColumnsValue to cover if any above row is empty', async () => {
    const excelRowsData = [
      [], [], [],
      [],
      [], [], [], [], [], [], [],
      ["", "Kategori*", '', '', "Nama Produk*", "Model/EAN/UPC", 
        "Seller SKU", "Deskripsi*", "Keunggulan produk", "Merek*", "", "" , "", "", "Parent", "Foto varian", "Foto-1*", "Foto-2", "Foto-3", "Foto-4", "Foto-5", "Foto-6", "Foto-7", "Url Video", "Tipe Penanganan*", "Kode Toko/Gudang*", "Panjang (cm)*", "Lebar (cm)*", "Tinggi (cm)*", "Berat (gram)*", "Harga Penjualan (Rp)*", "Available Stock*", "Delivery Status*", 'CNC*'],
      [], [],
      ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''],
      ['', 'Automation Category C2', 'Automation Category C3', 'N/A', 'Qwerty', '', '', 'asadgg', '', 'BAKPIACITRA', '', '', '', '', '', '', 'qwet', '',
        '', '', '', '', '', '', 'Melalui partner logistik Blibli', 'PP-3417742 || fbb_active_akash', '', '', '', '',
        778, 23, 0, 0
      ]
    ]
    const sheet = {
      A15: { v: "val1" }, 
      B15: { v: "val2" }, 
      C15: { v: "val3" },
    }
    expect(await genericExcelValidationService.validateMandatoryColumnsValue(excelRowsData, sheet, [])).toEqual({
      invalidExcelFileErrorMessage: '',
      invalidErrorRowColumnsMap: []
    })
  })

  it('validateHeadersBasedOnLoggedInSellerType to cover if all rows are empty', async () => {
    const excelRowsData = [
      [], [], [],
      [],
      [], [], [], [], [], [], [],
      ["", "Kategori*", '', '', "Nama Produk*", "Model/EAN/UPC", 
        "Seller SKU", "Deskripsi*", "Keunggulan produk", "Merek*", "", "" , "", "", "Parent", "Foto varian", "Foto-1*", "Foto-2", "Foto-3", "Foto-4", "Foto-5", "Foto-6", "Foto-7", "Url Video", "Tipe Penanganan*", "Kode Toko/Gudang*", "Panjang (cm)*", "Lebar (cm)*", "Tinggi (cm)*", "Berat (gram)*", "Harga Penjualan (Rp)*", "Available Stock*", "Delivery Status*", 'CNC*'],
      [], [],
      ['', 'Automation Category C2', 'Automation Category C3', 'N/A', 'Qwerty', '', '', 'asadgg', '', 'BAKPIACITRA', '', '', '', '', '', '', 'qwet', '',
        '', '', '', '', '', '', 'Melalui partner logistik Blibli', 'PP-3417742 || fbb_active_akash', '', '', '', '',
        778, 23, 0, 0
      ]
    ]
    const workBook = {
      SheetNames: ['Sheet1'],
      Sheets: {
        'Sheet1': {
          A1: { v: 'Value1' }
        }
      }
    }
    commonActions.getLoggedInSellerType = vi.fn().mockReturnValue([])
    expect(await genericExcelValidationService.validateHeadersBasedOnLoggedInSellerType(excelRowsData, workBook.Sheets['Sheet1'])).toEqual({
      invalidExcelFileErrorMessage: 'empty_file',
      invalidErrorRowColumnsMap: []
    })
  })

  it('validateHeadersBasedOnLoggedInSellerType when logged in seller is cnc-bfb-instore', async () => {
    const excelRowsData = [
      [], [], [],
      [],
      [], [], [], [], [], [], [],
      ["", "Kategori*", '', '', "Nama Produk*", "Model/EAN/UPC", 
        "Seller SKU", "Deskripsi*", "Keunggulan produk", "Merek*", "", "" , "", "", "", "Parent", "Foto varian", "Foto-1*", "Foto-2", "Foto-3", "Foto-4", "Foto-5", "Foto-6", "Foto-7", "Url Video", "Tipe Penanganan*", "Kode Toko/Gudang*", "Panjang (cm)*", "Lebar (cm)*", "Tinggi (cm)*", "Berat (gram)*", "Harga Penjualan (Rp)*",
          "Available Stock*", "BfB Harga dasar*", "BfB Diatur", "BfB Status*", "Delivery Status*", 'CNC*', "Instore Status*"],
      [], [],
      ["", "Automation Category C2", 'Automation Category C3', 'N/A', "Qwerty", "", "", "asadgg", "", "BAKPIACITRA", "", "" , "", "", "", "1", "", "", "", "", "", "", "", "", "", "Melalui partner logistik Blibli", "PP-3417742 || fbb_active_akash", "three", 12, 13, 14, "22", "out of stock", "", "", "", 0, 0],
    ]
    const workBook = {
      SheetNames: ['Sheet1'],
      Sheets: {
        'Sheet1': (() => {
          const sheet = {}
          const values =  ["", "Automation Category C2", 'Automation Category C3', 'N/A', "Qwerty", "", "", "asadgg", "", "BAKPIACITRA", "", "" , "", "", "", "1", "", "", "", "", "", "", "", "", "", "Melalui partner logistik Blibli", "PP-3417742 || fbb_active_akash", "three", 12, 13, 14, "22", "out of stock", 0, 0]
          values.forEach((val, colIdx) => {
            const cellAddress = xlsx.utils.encode_cell({ r: 14, c: colIdx })
            sheet[cellAddress] = { v: val }
          })
          sheet['!ref'] = 'A1:AG15'
          return sheet
        })()
      }
    }
    commonActions.getLoggedInSellerType = vi.fn().mockReturnValue(['CNC', 'INSTORE', 'BFB'])
    expect(await genericExcelValidationService.validateMandatoryColumnsValue(excelRowsData, workBook.Sheets['Sheet1'])).toMatchObject({
      invalidErrorRowColumnsMap: [{
        column: 'Foto-1*',
        columnError: 'mandatory_field_value_missing',
        row: 15
      },
      {
        column: 'BfB Harga dasar*',
        columnError: 'mandatory_field_value_missing',
        row: 15
      },
      {
        column: 'BfB Diatur*',
        columnError: 'mandatory_field_value_missing',
        row: 15
      },
      {
        column: 'BfB Status*',
        columnError: 'mandatory_field_value_missing',
        row: 15
      },
      {
        column: 'Instore Status*',
        columnError: 'mandatory_field_value_missing',
        row: 15,
      },
      {
        column: 'Available Stock*',
        columnError: 'must_be_numeric',
        row: 15
      }],
      invalidExcelFileErrorMessage: "upload_error_message"
    })
  })
})
