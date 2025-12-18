import excelHelperService from '@vue3/utils/bulk-excel-validation/excel-helper-service.js'
import { setActivePinia, createPinia } from 'pinia'

setActivePinia(createPinia())

describe('excelHelperService', () => {
  // Mock FileReader
  global.FileReader = class {
    constructor() {
      this.result = new ArrayBuffer(8)
    }
    readAsArrayBuffer() {
      this.onload()
    }
  }  

  it('validateNumericColumns should mark NaN value as invalid', () => {
    const rowValue = { 'Available Stock*': NaN }
    const result = excelHelperService.validateNumericColumns({ 0: rowValue }, [], [])
    expect(result.invalidErrorRowColumnsMap).toEqual([{ row: 1, column: 'Available Stock*', columnError: 'must_be_numeric' }])
  })

  it('validateNumericColumns should mark string value as invalid', () => {
    const rowValue = { 'Panjang (cm)*': 'string' };
    const result = excelHelperService.validateNumericColumns({ 0: rowValue }, [], []);
    expect(result.invalidErrorRowColumnsMap).toEqual([
      { row: 1, column: 'Panjang (cm)*', columnError: 'must_be_numeric' }
    ])
  })

  it('validateNumericColumns should preserve existing errors', () => {
    const rowValue = { 'Panjang (cm)*': 'string' };
    const existingErrors = [{ row: 1, column: 'Test', columnError: 'Existing error' }];
    const result = excelHelperService.validateNumericColumns({ 0: rowValue }, [],existingErrors);
    expect(result.invalidErrorRowColumnsMap).toEqual([
      { row: 1, column: 'Test', columnError: 'Existing error' },
      { row: 1, column: 'Panjang (cm)*', columnError: 'must_be_numeric' }
    ]);
  })
})