import commonActions from '@vue3/utils/common-actions.js'
import excelHelperService from '@vue3/utils/bulk-excel-validation/excel-helper-service.js'

const HEADER_ROW_INDEX = 0
const CNC_COLUMNS = ['Click & Collect(0= Off, 1 = On)']
const COLUMN_VALUES_ROW_INDEX = 1
const MULTI_PICKUP_MANDATORY_COLUMNS = ['SKU Blibli (SKU item)', 'Kode alamat pengambilan', 'Harga normal', 'Harga jual', 'Stok', 'Pengiriman(0 = Offline, 1 = Online)']

const validateHeadersBasedOnLoggedInSellerType = function (excelRowsData, sheet) {
  const headers = excelRowsData[HEADER_ROW_INDEX]
  const isValidHeader = excelHelperService.validateColumnHeaders(MULTI_PICKUP_MANDATORY_COLUMNS, headers, CNC_COLUMNS)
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
    mandatoryValueErrorRowColumnsMap = excelHelperService.validateMandatoryColumnsValue(columnNameValueMap, loggedInSellerType, MULTI_PICKUP_MANDATORY_COLUMNS, CNC_COLUMNS) || []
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