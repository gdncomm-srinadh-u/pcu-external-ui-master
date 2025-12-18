import { read, utils } from 'xlsx'
import genericExcelValidationService from '@vue3/utils/bulk-excel-validation/generic-excel-validation-service.js'
import excelHelperService from '@vue3/utils/bulk-excel-validation/excel-helper-service.js'
import categoryExcelValidationService from '@vue3/utils/bulk-excel-validation/category-excel-validation-service.js'
import bulkUpsertExcelValidationService from '@vue3/utils/bulk-excel-validation/bulk-upsert-excel-validation-service.js'

// reading file
async function readFile (file) {
  // const file = xlsFileInput.files[0]
  if (!file) return excelHelperService.getErrorMessages()

  return new Promise((resolve, reject) => {
    let fr = new FileReader()
    fr.onload = receivedBuffer
    fr.readAsArrayBuffer(file)

    function receivedBuffer() {
      const content = fr.result
      const {
        name,
        size,
        type
      } = file
      resolve({
        name,
        size,
        type,
        content
      });
    }
  })
}

// prepare download
// function download(filename, text) {
//   const element = document.createElement('a');
//   element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(text));
//   element.setAttribute('download', filename);

//   element.style.display = 'none';
//   document.body.appendChild(element);

//   element.click();

//   document.body.removeChild(element);
// }

// construct table
// function constructTable (rows) {
//   const rowsStr = rows.map(row => '<td>' + row.join('</td><td>') + '</td>')
//   const tableContent = '<tr>' + rowsStr.join('</tr><tr>') + '</tr>'
//   return '<table>' + tableContent + '</table>'
// }

// do convertion
// const convertXlsToCSV = async function (file, sheetNumber = 0) {
//   console.log('converting')
//   const { content } = await readFile(file)

//   const workBook = read(content)

//   const output_file_name = "out.csv";
//   const output = utils.sheet_to_csv(workBook.Sheets[workBook.SheetNames[sheetNumber]])
//   download(output_file_name, output)
//   alert(`File has been downlladed as "${output_file_name}"`)
//   console.log('conversion done')
// }

const genericXlsValidation = async function (file, uploadType, sheetNumber = 0) {
  console.log('creating summary')
  
  const {content } = await readFile(file)

  const workBook = read(content)
  console.log('workBook', workBook)
  const excelRowsData = utils.sheet_to_json(workBook.Sheets[workBook.SheetNames[sheetNumber]], {header: 1, dense: true})

  // if uploaded file is correct or not for that we can use row index 3,
  // where we can compare this version with the version which we get from switch api.
  switch (uploadType) {
    case 'GENERIC_UPLOAD':
      return genericExcelValidationService.validateVersionMismatch(excelRowsData, workBook.Sheets[workBook.SheetNames[sheetNumber]], [])
    case 'CATEGORY_UPLOAD':
      return categoryExcelValidationService.validateHeadersBasedOnLoggedInSellerType(excelRowsData, workBook.Sheets[workBook.SheetNames[sheetNumber]])
    case 'BULK_UPSERT':
      return bulkUpsertExcelValidationService.validateHeadersBasedOnLoggedInSellerType(excelRowsData, workBook.Sheets[workBook.SheetNames[sheetNumber]])
    default:
      break
  }
  return excelHelperService.getErrorMessages()
}

const checkHiddenSheetIsPresent = async function (file) {
  const { content } = await readFile(file)
  const workBook = read(content)
  const sheetName = 'bulkUpsert'
  const sheetIndex = workBook.SheetNames.indexOf(sheetName)
  if (sheetIndex === -1) {
    return false
  }
  const visibility = workBook.Workbook?.Sheets?.[sheetIndex]?.Hidden
  return visibility === 1 || visibility === 2
}

export default {
  // convertXlsToCSV,
  genericXlsValidation,
  readFile,
  checkHiddenSheetIsPresent
}
