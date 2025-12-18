import commonActions from '@vue3/utils/common-actions.js'
import excelHelperService from '@vue3/utils/bulk-excel-validation/excel-helper-service.js'

const CNC_COLUMNS = ['CNC*']
const GENERIC_UPLOAD_MANDATORY_COLUMNS = ['Kategori*', 'Nama Produk*', 'Deskripsi*', 'Merek*', 'Foto-1*', 'Tipe Penanganan*',
  'Kode Toko/Gudang*', 'Panjang (cm)*', 'Lebar (cm)*', 'Tinggi (cm)*', 'Berat (gram)*', 'Harga Penjualan (Rp)*', 'Available Stock*', 'Delivery Status*']
const GENERIC_UPLOAD_MANDATORY_COLUMNS_VALUE = ['Kategori*', 'Nama Produk*', 'Deskripsi*', 'Merek*', 'Foto-1*', 'Tipe Penanganan*',
  'Kode Toko/Gudang*', 'Harga Penjualan (Rp)*', 'Available Stock*', 'Delivery Status*']
const VERSION_ROW_INDEX = 3
const HEADER_ROW_INDEX = 11
const COLUMN_VALUES_ROW_INDEX = 14

const validateVersionMismatch = function (excelRowsData, sheet) {
  let isValidExcel = false
  if (excelRowsData[VERSION_ROW_INDEX]?.length) {
    const versionRow = excelRowsData[VERSION_ROW_INDEX].toString()
    const bulkDetails = commonActions.bulkTemplateInfo()
    isValidExcel = versionRow.includes(bulkDetails.version)
  }
  if (!isValidExcel) {
    return excelHelperService.getErrorMessages('version_mismatch')
  }
  return validateHeadersBasedOnLoggedInSellerType(excelRowsData, sheet)
}

const validateHeadersBasedOnLoggedInSellerType = function (excelRowsData, sheet) {
  const isValidHeader = excelHelperService.validateHeadersBasedOnLoggedInSellerType(excelRowsData, GENERIC_UPLOAD_MANDATORY_COLUMNS,  HEADER_ROW_INDEX, CNC_COLUMNS)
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
    mandatoryValueErrorRowColumnsMap = excelHelperService.validateMandatoryColumnValuesBasedOnSellerType(columnNameValueMap, loggedInSellerType, GENERIC_UPLOAD_MANDATORY_COLUMNS_VALUE, CNC_COLUMNS) || []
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
  validateVersionMismatch,
  validateHeadersBasedOnLoggedInSellerType,
  validateMandatoryColumnsValue
}