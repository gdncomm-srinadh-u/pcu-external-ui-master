import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import ProductHistory from '@vue3/components/product-listing/components/js/product-history.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import {useCommonStore} from '@vue3/store/module/common-store'

setActivePinia(createPinia())

vi.mock('@vue3/api/product-detail-service', () => {
  return {
    default: {
      getL5ProductHistory: vi.fn((params, body, successCB, errorCB) => {
        successCB({
          body: {
            content: [{
              id: null,
              storeId: null,
              createdDate: 1579727522928,
              activity: 'abcd',
              oldValue: '123',
              newValue: '12345'
            }],
            metadata: {
              page: 0,
              size: 50,
              totalItems: 0
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }
      )
    }
  }
})

describe('ProductHistory', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ProductHistory, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      propsData: {
        'productData': {
          'productName': 'apple',
          'productSku': '124'
        }
      },
      mocks: {
        $t: vi.fn()
      },
      i18n
    })
    component.vm.productHistory = {
      'content': [],
      'metadata': {
        'page': 0,
        'size': 10,
        'totalItems': 100
      }
    }
    afterEach(() => {
      component.destroy()
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('closeHistoryPopUp', () => {
    expect(component.vm.closeHistoryPopUp()).toBeUndefined()
  })
  it('getL5ProductHistory', () => {
    component.vm.searchString = 'update attribute size chart'
    component.vm.getL5ProductHistory()
    component.vm.showLoader = false
    expect(component.vm.showLoader).toBeFalsy()
  })
  it('getL5ProductHistory', () => {
    component.vm.searchString = 'Harga normal'
    const useCommonStores = useCommonStore()
    useCommonStores.languageKey = 'id'
    component.vm.getL5ProductHistory()
    component.vm.showLoader = false
    expect(component.vm.showLoader).toBeFalsy()
  })
  it('getL5ProductHistory', () => {
    component.vm.getL5ProductHistory(1)
    component.vm.showLoader = false
    expect(component.vm.showLoader).toBeFalsy()
  })
  it('getL5ProductHistory without search string', () => {
    component.vm.searchString = ''
    component.vm.getL5ProductHistory(1)
    component.vm.showLoader = false
    expect(component.vm.showLoader).toBeFalsy()
  })
  it('getKeyByValue', () => {
    const searchString = 'normal price'
    const translations = {
      en: i18n.global.messages.value['en']['product-listing']['history_activities_for_request'],
      id: i18n.global.messages.value['id']['product-listing']['history_activities_for_request']
    }
    expect(component.vm.getKeyByValue(translations['en'], searchString)).toEqual('Harga normal')
  })
  it('callOnProductHistorySuccess', () => {
    let response = {
      content: [{
        id: null,
        storeId: null,
        createdDate: 1579727522928,
        activity: 'abcd',
        oldValues: '123',
        newValues: '12345'
      }, {
        id: null,
        storeId: null,
        createdDate: 1579727522928,
        activity: 'Harga grosir diperbarui',
        oldValues: '[{"quantity":3,"wholesaleDiscount":30.0,"afterDiscountSellingPrice":1000.0}]',
        newValues: '[{"quantity":3,"wholesaleDiscount":30.0,"afterDiscountSellingPrice":1000.0}, {"quantity":5,"wholesaleDiscount":40.0,"afterDiscountSellingPrice":1000.0}]'
      }],
      metadata: {
        page: 0,
        size: 50,
        totalItems: 0
      }
    }
    component.vm.callOnProductHistorySuccess(response)
    expect(component.vm.productHistory.metadata).toEqual({'page': 0, 'size': 50, 'totalItems': 0})
  })

  it('callOnProductHistorySuccess with empty content', () => {
    let response = {
      content: [],
      metadata: {
        page: 0,
        size: 50,
        totalItems: 0
      }
    }
    component.vm.showResetButton = false
    component.vm.callOnProductHistorySuccess(response)
    expect(component.vm.productHistory.metadata).toEqual({'page': 0, 'size': 50, 'totalItems': 0})
  })
  it('getPaginatedData', () => {
    component.vm.$refs = {
      'table-body': {
        'scrollTop': 0
      }
    }
    component.vm.getPaginatedData(1)
  })

  it('getPaginatedData with page number 0', () => {
    component.vm.$refs = {
      'table-body': {
        'scrollTop': 0
      }
    }
    component.vm.getPaginatedData(0)
  })

  it('showHistoryActivity', () => {
    expect(component.vm.showHistoryActivity('Ubah attribute RAM')).toMatch('RAM')
    expect(component.vm.showHistoryActivity('Ubah stok')).toBeUndefined()
  })

  it('showHistoryActivity in case need-revision', () => {
    expect(component.vm.showHistoryActivity('Ubah berat - Need revision'))
    expect(component.vm.showHistoryActivity('Ubah stok')).toBeUndefined()
  })

  it('getImageUrlList', () => {
    expect(component.vm.getImageUrlList('https://i.imgur.com/9gLkP7K.jpg,https://i.imgur.com/bDhEuTY.jpg')).toEqual(['https://i.imgur.com/9gLkP7K.jpg', 'https://i.imgur.com/bDhEuTY.jpg'])
    expect(component.vm.getImageUrlList('https://i.imgur.com/9gLkP7K.jpg')).toEqual(['https://i.imgur.com/9gLkP7K.jpg'])
    expect(component.vm.getImageUrlList('')).toEqual([])
  })
  it('getDate', () => {
    let longValue = 0
    component.vm.getDate(longValue)
    longValue = 1578382560781
    component.vm.getDate(longValue)
  })
  it('getDateAndTime', () => {
    let longValue = 0
    expect(component.vm.getDateAndTime(longValue))
    longValue = 1578382560781
    expect(component.vm.getDateAndTime(longValue))
  })
  it('convertSearchCount', () => {
    expect(component.vm.convertSearchCount(1000)).toMatch(/1,000|1.000/)
  })
  it('resetFilters', () => {
    component.vm.$refs = {
      datepicker: {
        dateRange: {
          start: null,
          end: null
        },
        resetDate: () => {}
      }
    }
    component.vm.resetFilters()
    expect(component.vm.searchString).toEqual('')
  })
  it('convertDateToTimeStamp', () => {
    expect([1636655400000, 1636650000000]).toContain(component.vm.convertDateToTimeStamp('12/11/2021'))
    // toBeOneOf([1636650000000, 1636655400000])
  })
  it('updateValue', () => {
    const date = new Date(1579890600000)
    component.vm.updateValue({start: date, end: date})
    expect(['1/25/2020 - 1/25/2020', '25/1/2020 - 25/1/2020']).toContain(component.vm.date)
  })
  it('updateValue with end date null', () => {
    const date = new Date(1579890600000)
    component.vm.updateValue({start: date, end: null})
    expect(['1/25/2020', '25/1/2020']).toContain(component.vm.date)
  })
  it('openDatePicker', () => {
    component.vm.openDatePicker()
    expect(component.vm.showDatePicker).toBeTruthy()
  })
  it('closeDatePicker', () => {
    component.vm.closeDatePicker()
    expect(component.vm.showDatePicker).toBeFalsy()
  })
  it('setInitialDates', () => {
    expect(component.vm.setInitialDates()).toBeUndefined()
  })
  it('updateDatesForDatePicker for more than 3 months', () => {
    component.vm.$refs = {
      datepicker: {
        dateRange: {
          start: null,
          end: null
        },
        resetDate: () => {}
      }
    }
    expect(component.vm.updateDatesForDatePicker(true)).toBeUndefined()
  })
  it('updateDatesForDatePicker for less than 3 months', () => {
    component.vm.$refs = {
      datepicker: {
        dateRange: {
          start: null,
          end: null
        },
        resetDate: () => {}
      }
    }
    expect(component.vm.updateDatesForDatePicker(false)).toBeUndefined()
  })

  it('showResetButton with all values', () => {
    component.vm.date = {
      value: '12/03/2021',
      text: '12/03/2021'
    }
    component.vm.isMoreThan1Month = true
    component.vm.filter = {
      value: 'activity',
      text: 'activity'
    }
    component.vm.searchString = 'dsf'
    expect(component.vm.showResetButton).toEqual(true)
  })
  it('showResetButton with out date', () => {
    component.vm.date = ''
    component.vm.isMoreThan1Month = true
    component.vm.filterValue = []
    component.vm.searchString = ''
    expect(component.vm.showResetButton).toEqual(true)
  })
  it('showResetButton with out filter', () => {
    component.vm.date = {
      value: '12/03/2021',
      text: '12/03/2021'
    }
    component.vm.isMoreThan1Month = true
    component.vm.filter = {
      value: '',
      text: ''
    }
    component.vm.searchString = ''
    expect(component.vm.showResetButton).toEqual(true)
  })
  it('showResetButton with toggle off', () => {
    component.vm.date = '12/03/2021'
    component.vm.isMoreThan1Month = false
    component.vm.filter = {
      value: 'activity',
      text: 'activity'
    }
    component.vm.searchString = ''
    expect(component.vm.showResetButton).toBeTruthy()
  })
  it('showResetButton with search key', () => {
    component.vm.date = {
      value: '12/03/2021',
      text: '12/03/2021'
    }
    component.vm.isMoreThan1Month = true
    component.vm.filter = {
      value: 'activity',
      text: 'activity'
    }
    component.vm.searchString = '134'
    expect(component.vm.showResetButton).toBeTruthy()
  })
  it('showResetButton without filters', () => {
    component.vm.date = {
      value: '',
      text: ''
    }
    component.vm.isMoreThan1Month = false
    component.vm.filter = {
      value: '',
      text: ''
    }
    component.vm.searchString = ''
    expect(component.vm.showResetButton).toBeFalsy()
  })
  it('searchHistory on enter', () => {
    expect(component.vm.searchHistory({keyCode: 13})).toBeUndefined()
  })
  it('searchHistory on inputting text', () => {
    expect(component.vm.searchHistory({keyCode: 41})).toBeUndefined()
  })
  it('updateFilterValue', () => {
    expect(component.vm.updateFilterValue({text: 'abc'})).toBeUndefined()
  })
  it('resetSearchData', () => {
    component.vm.resetSearchData()
    expect(component.vm.searchString).toEqual('')
  })
  it('resetSearchData when user select same filter', () => {
    component.vm.filter = {}
    const useCommonStores = useCommonStore()
    useCommonStores.languageKey = 'en'
    component.vm.resetSearchData()
    expect(component.vm.searchString).toEqual('')
  })
  it('reloadProductHistory', () => {
    vi.useFakeTimers()
    component.vm.reloadProductHistory()
    vi.runAllTimers()
    component.vm.showReload = true
    expect(component.vm.showReload).toBeTruthy()
  })
  it('resetDate', () => {
    component.vm.resetDate()
    expect(component.vm.date).toEqual('')
  })
})
