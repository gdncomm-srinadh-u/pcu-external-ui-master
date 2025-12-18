import commonActions from '@vue3/utils/common-actions.js'
import excelHelperService from '@vue3/utils/bulk-excel-validation/excel-helper-service.js'

const HEADER_ROW_INDEX = 1
const COLUMN_VALUES_ROW_INDEX = 4
const CATEGORY_UPLOAD_MANDATORY_COLUMNS = ['Nama Produk*', 'Deskripsi*', 'Brand*', 'Foto-1*', 'Tipe Penanganan*',
  'Kode Toko/Gudang*', 'Panjang (cm)*', 'Lebar (cm)*', 'Tinggi (cm)*', 'Berat (gram)*','Normal Harga (Rp)*', 'Harga Penjualan (Rp)*', 'Stok Tersedia*', 'Stok Minimum*', 'Status/Pengiriman*']
const CATEGORY_UPLOAD_MANDATORY_COLUMNS_VALUE = ['Nama Produk*', 'Deskripsi*', 'Brand*', 'Foto-1*', 'Tipe Penanganan*',
  'Kode Toko/Gudang*','Normal Harga (Rp)*', 'Harga Penjualan (Rp)*', 'Stok Tersedia*', 'Stok Minimum*', 'Status/Pengiriman*']
const CNC_COLUMNS = ['Click & Collect*']

const validateHeadersBasedOnLoggedInSellerType = function (excelRowsData, sheet) {
  const isValidHeader = excelHelperService.validateHeadersBasedOnLoggedInSellerType(excelRowsData, CATEGORY_UPLOAD_MANDATORY_COLUMNS, HEADER_ROW_INDEX, CNC_COLUMNS)
  if (!isValidHeader) {
    return excelHelperService.getErrorMessages('header_mismatch')
  }
  return validateMandatoryColumnsValue(excelRowsData, sheet)
}

const validateMandatoryColumnsValue = function (excelRowsData, sheet) {
  const loggedInSellerType = commonActions.getLoggedInSellerType()
  let isMandatoryColumnValuePresent = true
  let mandatoryValueErrorRowColumnsMap = []
  let columnNameValueMap = {}
  if (excelRowsData.length) {
    const {rowCount, columnNameValueMapResult} = excelHelperService.validateIfSheetHasData(excelRowsData, sheet, HEADER_ROW_INDEX, COLUMN_VALUES_ROW_INDEX)
    columnNameValueMap = columnNameValueMapResult
    if (rowCount === 0) {
      return excelHelperService.getErrorMessages('empty_file')
    }
    mandatoryValueErrorRowColumnsMap = excelHelperService.validateMandatoryColumnValuesBasedOnSellerType(columnNameValueMap, loggedInSellerType, CATEGORY_UPLOAD_MANDATORY_COLUMNS_VALUE, CNC_COLUMNS) || []
    isMandatoryColumnValuePresent = !mandatoryValueErrorRowColumnsMap.length
  } else  {
    isMandatoryColumnValuePresent = false
  }
  const mandatoryValidationResult = !isMandatoryColumnValuePresent ? excelHelperService.getErrorMessages('upload_error_message', mandatoryValueErrorRowColumnsMap) : excelHelperService.getErrorMessages()
  const numericValidationResult = excelHelperService.validateNumericColumns(columnNameValueMap, loggedInSellerType)
  let combinedUniqueMissingColumnsMap = [...mandatoryValidationResult.invalidErrorRowColumnsMap, ...numericValidationResult.invalidErrorRowColumnsMap]
  combinedUniqueMissingColumnsMap = excelHelperService.sortErrorColumnMapByRowNumber(combinedUniqueMissingColumnsMap)
  combinedUniqueMissingColumnsMap = excelHelperService.getRowCountBasedOnColumnValuesRowIndex(COLUMN_VALUES_ROW_INDEX, combinedUniqueMissingColumnsMap)
  return {
    invalidExcelFileErrorMessage: mandatoryValidationResult.invalidExcelFileErrorMessage || numericValidationResult.invalidExcelFileErrorMessage,
    invalidErrorRowColumnsMap: combinedUniqueMissingColumnsMap
  }
}

export default {
  validateHeadersBasedOnLoggedInSellerType,
  validateMandatoryColumnsValue
}