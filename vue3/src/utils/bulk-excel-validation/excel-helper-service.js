import {utils} from 'xlsx'
import commonActions from '@vue3/utils/common-actions.js'

const NUMERIC_COLUMNS = ['Panjang (cm)*', 'Lebar (cm)*', 'Tinggi (cm)*', 'Berat (gram)*', 'Normal Harga (Rp)*', 'Harga Penjualan (Rp)*', 'Available Stock*', 'Stok Tersedia*', 'Stok Minimum*',
  'Harga normal', 'Harga jual', 'Stok', 'Pengiriman(0 = Offline, 1 = Online)', 'Click & Collect(0= Off, 1 = On)', 'CNC*', 'Click & Collect*', 'BfB Harga dasar*', 'BfB Diatur*', 'BfB Status*', 'Instore Status*']
const INSTORE_COLUMNS = ['Instore Status*']
const BFB_COLUMNS = ['BfB Harga dasar*', 'BfB Diatur*', 'BfB Status*']
const INSTORE_EXCLUDED_COLUMNS = ['Deskripsi*', 'Panjang (cm)*', 'Lebar (cm)*', 'Tinggi (cm)*', 'Berat (gram)*']

function isRowEmpty(sheet, rowNumber, maxCols) {
  for (let col = 0; col < maxCols; col++) {
    const cellAddress = utils.encode_cell({ r: rowNumber, c: col })
    const cell = sheet[cellAddress]
    if (cell && cell.v !== undefined && cell.v !== null && cell.v !== "") {
      return false // Found a non-empty cell
    }
  }
  return true // All cells are empty
}

const validateNumericColumns = function(columnNameValueMap, loggedInSellerType, currentErrors = []) {
  let isInvalidNumericColumnValue = false
  const newErrors = [...currentErrors]
  let numericColumnsToValidate = [...NUMERIC_COLUMNS]
  if (loggedInSellerType.includes('INSTORE')) {
    numericColumnsToValidate = NUMERIC_COLUMNS.filter(column => !INSTORE_EXCLUDED_COLUMNS.includes(column))
  }
  for (const [rowKey, rowValue] of Object.entries(columnNameValueMap)) {
    for (const key of numericColumnsToValidate) {
      if (typeof rowValue === 'object' && rowValue !== null && key in rowValue && isNaN(rowValue[key])) {
        isInvalidNumericColumnValue = true
        newErrors.push({ 
          row: parseInt(rowKey) + 1, 
          column: key, 
          columnError: 'must_be_numeric'
        })
      }
    }
  }
  
  return getErrorMessages(
    isInvalidNumericColumnValue ? 'upload_error_message' : '', 
    newErrors
  )
}

const getErrorMessages = function(errorMessage = '', currentErrors = []) {
  return {
    invalidExcelFileErrorMessage: errorMessage, 
    invalidErrorRowColumnsMap: currentErrors
  }
}

const validateMandatoryColumnValuesBasedOnSellerType = function (columnNameValueMap, loggedInSellerType, mandatoryValueColumns, cncColumns) {
  let mandatoryColumnsValueConstantName = [...mandatoryValueColumns]
  if (loggedInSellerType.includes('BFB')) {
    mandatoryColumnsValueConstantName = mandatoryColumnsValueConstantName.concat(BFB_COLUMNS)
  }
  if (loggedInSellerType.includes('INSTORE')) {
    mandatoryColumnsValueConstantName = mandatoryColumnsValueConstantName.concat(INSTORE_COLUMNS)
    mandatoryColumnsValueConstantName = mandatoryColumnsValueConstantName.filter(column => !INSTORE_EXCLUDED_COLUMNS.includes(column))
  }
  return validateMandatoryColumnsValue(columnNameValueMap, loggedInSellerType, mandatoryColumnsValueConstantName, cncColumns)
}

const validateMandatoryColumnsValue = function (columnNameValueMap, loggedInSellerType, mandatoryColumnsValueConstantName, cncColumns) {
  if (loggedInSellerType.includes('CNC')) {
    mandatoryColumnsValueConstantName = mandatoryColumnsValueConstantName.concat(cncColumns)
  }
  const invalidErrorRowColumnsMap = []
  for (let i = 0; i < Object.keys(columnNameValueMap).length; i++) {
    const row = columnNameValueMap[i]
    if (row) {
      const missingColumns = mandatoryColumnsValueConstantName.filter(column => !(column in row))
      missingColumns.forEach(missingColumn => {
        invalidErrorRowColumnsMap.push({ row: i + 1, column: missingColumn, columnError: 'mandatory_field_value_missing'})
      })
    }
  }
  return invalidErrorRowColumnsMap
}

const validateColumnHeaders = function (columns, headers, cncColumns) {
  const loggedInSellerType = commonActions.getLoggedInSellerType()
  let isValidHeader = columns.every(column => headers.includes(column))
  if (isValidHeader && loggedInSellerType.includes('CNC')) {
    isValidHeader = cncColumns.every(column => headers.includes(column))
  }
  return isValidHeader
}

const validateHeadersBasedOnLoggedInSellerType = function (excelRowsData, columns, headerRowIndex, cncColumns) {
  const loggedInSellerType = commonActions.getLoggedInSellerType()
  let isValidHeader = true
  if (excelRowsData[headerRowIndex]?.length) {
    const headers = excelRowsData[headerRowIndex]
    isValidHeader = validateColumnHeaders(columns, headers, cncColumns)
    if (isValidHeader && loggedInSellerType.length) {
      loggedInSellerType.forEach(sellerType => {
        if (sellerType === 'BFB') {
          isValidHeader = BFB_COLUMNS.every(column => headers.includes(column))
        }
        if (isValidHeader && sellerType === 'INSTORE') {
          isValidHeader = INSTORE_COLUMNS.every(column => headers.includes(column))
        }
      })
    }
  } else {
    isValidHeader = false
  }
  return isValidHeader
}

const validateIfSheetHasData = function (excelRowsData, sheet, headerRowIndex, columnValuesRowIndex) {
  let rowCount = 0
  const columnNameValueMapResult = {}
  const columnName = excelRowsData[headerRowIndex]
  for (let i = columnValuesRowIndex; i < excelRowsData.length; i++) {
    // Add a check to see if any row is empty in between then don't process next rows
    columnName.forEach((name, index) => {
      if (excelRowsData[i] && excelRowsData[i][index] !== undefined && excelRowsData[i][index] !== '') {
        if (!columnNameValueMapResult[rowCount]) {
          columnNameValueMapResult[rowCount] = {}
        }
        columnNameValueMapResult[rowCount][name] = excelRowsData[i][index]
      }
    })
    if (!isRowEmpty(sheet, i, columnName.length)) {
      rowCount++
    }
  }
  return {rowCount, columnNameValueMapResult}
}

const sortErrorColumnMapByRowNumber = function (data) {
  return data.sort((a, b) => a.row - b.row)
}

const getRowCountBasedOnColumnValuesRowIndex = function (columnValuesRowIndex, errorRowColumnsMap) {
  for (let i = 0; i < errorRowColumnsMap.length; i++) {
    errorRowColumnsMap[i].row = errorRowColumnsMap[i].row + columnValuesRowIndex
  }
  return errorRowColumnsMap
}

export default {
  isRowEmpty,
  validateNumericColumns,
  getErrorMessages,
  validateMandatoryColumnValuesBasedOnSellerType,
  validateHeadersBasedOnLoggedInSellerType,
  validateIfSheetHasData,
  validateColumnHeaders,
  validateMandatoryColumnsValue,
  sortErrorColumnMapByRowNumber,
  getRowCountBasedOnColumnValuesRowIndex
}