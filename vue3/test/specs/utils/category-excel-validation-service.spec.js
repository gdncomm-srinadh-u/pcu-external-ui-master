import categoryExcelValidationService from '@vue3/utils/bulk-excel-validation/category-excel-validation-service.js'
import {useCommonStore} from '@vue3/store/module/common-store'
import * as xlsx from 'xlsx'
import commonActions from '@vue3/utils/common-actions'
import { setActivePinia, createPinia } from 'pinia'

setActivePinia(createPinia())

describe('categoryExcelValidationService', () => {
  // Mock FileReader
  global.FileReader = class {
    constructor() {
      this.result = new ArrayBuffer(8)
    }
    readAsArrayBuffer() {
      this.onload()
    }
  }  

  it('validateHeadersBasedOnLoggedInSellerType when header column is empty', async () => {
    const excelRowsData = [
      [], [], [],
      [],
      [], [], [], [], [], [], [],
      []
    ]
    expect(await categoryExcelValidationService.validateHeadersBasedOnLoggedInSellerType(excelRowsData)).toEqual({
      invalidExcelFileErrorMessage: "header_mismatch",
      invalidErrorRowColumnsMap: []
    })
  })
  it('validateHeadersBasedOnLoggedInSellerType when logged in seller is cnc-bfb-instore but required columns are missing', async () => {
    const excelRowsData = [
      [],
      ['Kategori*', 'Nama Produk*', 'Deskripsi*', 'Merek*', 'Foto-1*', 'Tipe Penanganan*',
  'Kode Toko/Gudang*', 'Panjang (cm)*', 'Lebar (cm)*', 'Tinggi (cm)*', 'Berat (gram)*', 'Harga Penjualan (Rp)*', 'Available Stock*', 'Delivery Status*', 'CNC*']
    ]
    const featureSwitchData = {
      instore2Enabled: true
    }
    useCommonStore().mutateFeatureSwitchData(featureSwitchData)
    commonActions.getLoggedInSellerType = vi.fn().mockReturnValue(['CNC', 'INSTORE', 'BFB'])
    expect(await categoryExcelValidationService.validateHeadersBasedOnLoggedInSellerType(excelRowsData)).toEqual({
      invalidExcelFileErrorMessage: "header_mismatch",
      invalidErrorRowColumnsMap: []
    })
  })

  it('validateHeadersBasedOnLoggedInSellerType when logged in seller is non-cnc-non-bfb-non-instore', async () => {
    const excelRowsData = [
      [],
      ["Nama Produk*", "Model/EAN/UPC", "Seller SKU", "Deskripsi*", "Keunggulan produk", "Brand*", "", "Parent", "Foto varian", "Foto-1*", "Foto-2", "Foto-3", "Foto-4", "Foto-5", "Foto-6", "Foto-7", "Url Video", "Tipe Penanganan*",
        "Kode Toko/Gudang*", "Panjang (cm)*", "Lebar (cm)*", "Tinggi (cm)*", "Berat (gram)*", "Normal Harga (Rp)*", "Harga Penjualan (Rp)*", "Stok Tersedia*", "Stok Minimum*", "Status/Pengiriman*"],
      [], [],
      ['Qwerty', '', '', 'asadgg', '', 'BAKPIACITRA', '', '', '', 'qwet', '', '', '', '', '', '', '',
        'Melalui partner logistik Blibli', 'PP-3417742 || fbb_active_akash', 778, 23, 0, 0, 1233, 234, 23, 2, 1000, 800, 50, 10, 'Active']
    ]
    const workBook = {
      SheetNames: ['Sheet1'],
      Sheets: {
        'Sheet1': (() => {
          const sheet = {}
          const values = ['Qwerty', '', '', 'asadgg', '', 'BAKPIACITRA', '', '', '', 'qwet', '', '', '', '', '', '', '',
            'Melalui partner logistik Blibli', 'PP-3417742 || fbb_active_akash', 778, 23, 0, 0, 1233, 234, 23, 2, 1000, 800, 50, 10, 'Active']
          values.forEach((val, colIdx) => {
            const cellAddress = xlsx.utils.encode_cell({ r: 4, c: colIdx })
            sheet[cellAddress] = { v: val }
          })
          sheet['!ref'] = 'A1:AG15'
          return sheet
        })()
      }
    }
    commonActions.getLoggedInSellerType = vi.fn().mockReturnValue([])
    expect(await categoryExcelValidationService.validateHeadersBasedOnLoggedInSellerType(excelRowsData, workBook.Sheets['Sheet1'])).toEqual({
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
    expect(await categoryExcelValidationService.validateMandatoryColumnsValue(excelRowsData, workBook, [])).toEqual({
      invalidExcelFileErrorMessage: 'upload_error_message',
      invalidErrorRowColumnsMap: []
    })
  })

  it('validateHeadersBasedOnLoggedInSellerType when mandatory value (product name) is missing', async () => {
    const excelRowsData = [
      [],
      ["Nama Produk*", "Model/EAN/UPC", "Seller SKU", "Deskripsi*", "Keunggulan produk", "Brand*", "", "Parent", "Foto varian", "Foto-1*", "Foto-2", "Foto-3", "Foto-4", "Foto-5", "Foto-6", "Foto-7", "Url Video", "Tipe Penanganan*",
        "Kode Toko/Gudang*", "Panjang (cm)*", "Lebar (cm)*", "Tinggi (cm)*", "Berat (gram)*", "Normal Harga (Rp)*", "Harga Penjualan (Rp)*", "Stok Tersedia*", "Stok Minimum*", "Status/Pengiriman*"],
      [], [],
      []
    ]
    const workBook = {
      SheetNames: ['Sheet1', 'Sheet2'],
      Sheets: {
        'Sheet1': { A1: { v: 'Value1' }, B1: {} },
        'Sheet2': { A1: { v: 'Another' }, '!ref': 'A1:A1'}
      }
    }
    expect(await categoryExcelValidationService.validateMandatoryColumnsValue(excelRowsData, workBook)).toEqual({
      invalidExcelFileErrorMessage: 'empty_file',
      invalidErrorRowColumnsMap: []
    })
  })

  it('validateMandatoryColumnsValue', async () => {
    const excelRowsData = [
      [],
      ["Nama Produk*", "Model/EAN/UPC", "Seller SKU", "Deskripsi*", "Keunggulan produk", "Brand*", "", "Parent", "Foto varian", "Foto-1*", "Foto-2", "Foto-3", "Foto-4", "Foto-5", "Foto-6", "Foto-7", "Url Video", "Tipe Penanganan*",
        "Kode Toko/Gudang*", "Panjang (cm)*", "Lebar (cm)*", "Tinggi (cm)*", "Berat (gram)*", "Normal Harga (Rp)*", "Harga Penjualan (Rp)*", "Stok Tersedia*", "Stok Minimum*", "Status/Pengiriman*"],
      [], [],
      ['Qwerty', '', '', 'asadgg', '', 'BAKPIACITRA', '', '', '', 'qwet', '', '', '', '', '', '', '',
        'Melalui partner logistik Blibli', 'PP-3417742 || fbb_active_akash', 778, 23, 0, 0, 1233, 234, 23, 2, 1000, 800, 50, 10, 'Active'],
      ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '']
    ]
    const sheet = {
      A5: { v: "val1" }, 
      B5: { v: "val2" }, 
      C5: { v: "val3" },
    }
    expect(await categoryExcelValidationService.validateMandatoryColumnsValue(excelRowsData, sheet)).toEqual({
      invalidExcelFileErrorMessage: '',
      invalidErrorRowColumnsMap: []
    })
  })

  it('validateMandatoryColumnsValue to cover if any above row is empty', async () => {
    const excelRowsData = [
      [],
      ["Nama Produk*", "Model/EAN/UPC", "Seller SKU", "Deskripsi*", "Keunggulan produk", "Brand*", "", "Parent", "Foto varian", "Foto-1*", "Foto-2", "Foto-3", "Foto-4", "Foto-5", "Foto-6", "Foto-7", "Url Video", "Tipe Penanganan*",
        "Kode Toko/Gudang*", "Panjang (cm)*", "Lebar (cm)*", "Tinggi (cm)*", "Berat (gram)*", "Normal Harga (Rp)*", "Harga Penjualan (Rp)*", "Stok Tersedia*", "Stok Minimum*", "Status/Pengiriman*"],
      [], [],
      ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''],
      ['Qwerty', '', '', 'asadgg', '', 'BAKPIACITRA', '', '', '', 'qwet', '', '', '', '', '', '', '',
        'Melalui partner logistik Blibli', 'PP-3417742 || fbb_active_akash', 778, 23, 0, 0, 1233, 234, 23, 2, 1000, 800, 50, 10, 'Active']
    ]
    const sheet = {
      A5: { v: "val1" }, 
      B5: { v: "val2" }, 
      C5: { v: "val3" },
    }
    expect(await categoryExcelValidationService.validateMandatoryColumnsValue(excelRowsData, sheet)).toEqual({
      invalidExcelFileErrorMessage: '',
      invalidErrorRowColumnsMap: []
    })
  })

  it('validateHeadersBasedOnLoggedInSellerType to cover if all rows are empty', async () => {
    const excelRowsData = [
      [],
      ["Nama Produk*", "Model/EAN/UPC", "Seller SKU", "Deskripsi*", "Keunggulan produk", "Brand*", "", "Parent", "Foto varian", "Foto-1*", "Foto-2", "Foto-3", "Foto-4", "Foto-5", "Foto-6", "Foto-7", "Url Video", "Tipe Penanganan*",
        "Kode Toko/Gudang*", "Panjang (cm)*", "Lebar (cm)*", "Tinggi (cm)*", "Berat (gram)*", "Normal Harga (Rp)*", "Harga Penjualan (Rp)*", "Stok Tersedia*", "Stok Minimum*", "Status/Pengiriman*", "BfB Harga dasar*", "BfB Diatur*", "BfB Status*", "Click & Collect*", "Instore Status*"],
      [], [],
      ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '',
        '', '', '', '', '', '', '', '', '', '', '', '', '', '', '']
    ]
    const workBook = {
      SheetNames: ['Sheet1'],
      Sheets: {
        'Sheet1': {
          A1: { v: 'Value1' }
        }
      }
    }
    commonActions.getLoggedInSellerType = vi.fn().mockReturnValue(['CNC', 'INSTORE', 'BFB'])
    expect(await categoryExcelValidationService.validateHeadersBasedOnLoggedInSellerType(excelRowsData, workBook.Sheets['Sheet1'])).toEqual({
      invalidExcelFileErrorMessage: 'empty_file',
      invalidErrorRowColumnsMap: []
    })
  })

  it('validateHeadersBasedOnLoggedInSellerType when logged in seller is cnc-bfb-instore', async () => {
    const excelRowsData = [
      [],
      ["Nama Produk*", "Model/EAN/UPC", "Seller SKU", "Deskripsi*", "Keunggulan produk", "Brand*", "", "Parent", "Foto varian", "Foto-1*", "Foto-2", "Foto-3", "Foto-4", "Foto-5", "Foto-6", "Foto-7", "Url Video", "Tipe Penanganan*",
        "Kode Toko/Gudang*", "Panjang (cm)*", "Lebar (cm)*", "Tinggi (cm)*", "Berat (gram)*", "Normal Harga (Rp)*", "Harga Penjualan (Rp)*", "Stok Tersedia*", "Stok Minimum*", "Status/Pengiriman*", "BfB Harga dasar*", "BfB Diatur*", "BfB Status*", "Click & Collect*", "Instore Status*"],
      [], [],
      ['Qwerty', '', '', 'asadgg', '', 'BAKPIACITRA', '', '', '', '', '', '', '', '', '', '', '',
        'Melalui partner logistik Blibli', 'PP-3417742 || fbb_active_akash', 'ddd', 23, 0, 0, 1233, 234, 23, 2, 0, '', '', '', 0, 0, 0]
    ]
    const workBook = {
      SheetNames: ['Sheet1'],
      Sheets: {
        'Sheet1': (() => {
          const sheet = {}
          const values =  ['Qwerty', '', '', 'asadgg', '', 'BAKPIACITRA', '', '', '', '', '', '', '', '', '', '', '',
            'Melalui partner logistik Blibli', 'PP-3417742 || fbb_active_akash', 778, 23, 0, 0, 1233, 234, 23, 2, 0, '', '', '', 0, 0, 0]
          values.forEach((val, colIdx) => {
            const cellAddress = xlsx.utils.encode_cell({ r: 4, c: colIdx })
            sheet[cellAddress] = { v: val }
          })
          sheet['!ref'] = 'A1:AG15'
          return sheet
        })()
      }
    }
    commonActions.getLoggedInSellerType = vi.fn().mockReturnValue(['CNC', 'INSTORE', 'BFB'])
    expect(await categoryExcelValidationService.validateMandatoryColumnsValue(excelRowsData, workBook.Sheets['Sheet1'])).toMatchObject({
      invalidErrorRowColumnsMap: [{
        column: 'Foto-1*',
        columnError: 'mandatory_field_value_missing',
        row: 5
      },
      {
        column: 'BfB Harga dasar*',
        columnError: 'mandatory_field_value_missing',
        row: 5
      },
      {
        column: 'BfB Diatur*',
        columnError: 'mandatory_field_value_missing',
        row: 5
      },
      {
        column: 'BfB Status*',
        columnError: 'mandatory_field_value_missing',
        row: 5
      }],
      invalidExcelFileErrorMessage: "upload_error_message"
    })
  })
})
