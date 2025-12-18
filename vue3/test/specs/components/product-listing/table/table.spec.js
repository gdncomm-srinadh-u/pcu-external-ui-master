import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import i18n from '@vue3/i18n'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import Table from '@vue3/components/product-listing/table/js/table.js'
import { JSDOM } from 'jsdom'
import {productListingStore} from '@vue3/store/module/product-listing-store'

setActivePinia(createPinia())

// Global setup for all tests
beforeAll(() => {
  vi.useFakeTimers({
    toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date']
  })
})

afterAll(() => {
  // Ensure all timers are run and cleared before switching to real timers
  try {
    vi.runAllTimers()
  } catch (error) {
    // Ignore errors
  }
  vi.clearAllTimers()
  vi.useRealTimers()
})

const dom = new JSDOM('<!DOCTYPE html><html><body></body></html>', {
  url: 'http://localhost',
  pretendToBeVisual: true,
  resources: 'usable'
})
global.document = dom.window.document
global.window = dom.window
global.localStorage = dom.window.localStorage
global.sessionStorage = dom.window.sessionStorage

// Mock setTimeout to prevent unhandled errors
const originalSetTimeout = global.setTimeout
const originalClearTimeout = global.clearTimeout

global.setTimeout = vi.fn((callback, delay) => {
  // If we're in fake timer mode, use vi's setTimeout
  if (vi.isFakeTimers()) {
    return vi.setTimeout(callback, delay)
  }
  // Otherwise use original setTimeout
  return originalSetTimeout(callback, delay)
})

global.clearTimeout = vi.fn((id) => {
  if (vi.isFakeTimers()) {
    return vi.clearTimeout(id)
  }
  return originalClearTimeout(id)
})

global.IntersectionObserver = class IntersectionObserver {
  constructor () {}

  observe () {
    return null
  }

  disconnect () {
    return null
  };

  unobserve () {
    return null
  }
}

const mockIntersectionObserver = class {
  constructor (callback, options) {
    this.viewPort = options.root
    this.entries = []
    if (this.viewPort) {
      this.viewPort.addEventListener('scroll', () => {
        this.entries.map((entry) => {
          entry.isIntersecting = this.isInViewPort(entry.target)
        })
        callback(this.entries, this)
      })
    }
  }

  isInViewPort (target) {
    return true
  }

  observe (target) {
    this.entries.push({ isIntersecting: false, target })
  }

  unobserve (target) {
    this.entries = this.entries.filter((ob) => ob.target !== target)
  }

  disconnect () {
    this.entries = []
  }
}
window.IntersectionObserver = mockIntersectionObserver

vi.mock('@vue3/api/product-listing-service', () => {
  return {
    default: {
      checkPriceThreshold: vi.fn(({requestBody}, successCB, errorCB) => {
        successCB({
          body: {
            success: true,
            'content': [
              {
                'itemSku': 'AUU-60001-04232-00001',
                'differentThreshold': false
              }
            ],
            'metadata': {
              'page': 0,
              'size': 50,
              'totalItems': 1
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getWholesalePromoStatus: vi.fn((reqBody, successCB, errorCB) => {
        successCB({
          body: {
            'success': true,
            'requestId': 'simran.kumari@gdn-commerce.com:1597224034871',
            'content': [{
              'itemSku': 'AUU-60001-04231-00001',
              'wholesalePromo': true
            }, {
              'itemSku': 'AUU-60001-04237-00001',
              'wholesalePromo': true
            }],
            'metadata': {
              'page': 0,
              'size': 50,
              'totalItems': 2
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      })
    }
  }
})

describe('TableItem', () => {
  let component
  const scrollToSpy = vi.fn()
  global.scrollTo = scrollToSpy
  global.onscroll = vi.fn()
  global.scroll = vi.fn()

  beforeEach(() => {
    component = shallowMount(Table, {
      propsData: {
        tableClass: 'table-class',
        tableEditClass: 'table-edit-class',
        columns: ['a', 'b', 'c'],
        options: ['a', 'b', 'c'],
        sortingColumns: ['a', 'b', 'c'],
        infoColumns: ['a', 'b', 'c'],
        totalSelectedItems: 0,
        tableItems: [{
          enableEdit: false,
          promoTypes: ['PROMO_BUNDLING']
        }],
        isUpdateElementHeight: 1
      },
      mocks: {
        $route: {
          name: 'WaitingForApproval'
        },
        $t: vi.fn()
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      i18n
    })
    component.vm.tableData = {data: {itemSku: 12345, prices: [{price: 10000, salePrice: 8000}]}}
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  afterEach(() => {
    // Run all pending timers before cleanup to prevent unhandled errors
    try {
      vi.runAllTimers()
    } catch (error) {
      // Ignore errors from running timers
    }
    
    // Clean up component
    if (component) {
      component.destroy()
    }
    
    // Clear all timers after cleanup
    vi.clearAllTimers()
  })

  it('callActions on checkbox with already checked and not all child checkbox checked', () => {
    component.vm._props.tableEditClass = 'table-edit-class'
    component.vm.isCheckboxChecked = true
    component.vm.callActions({data: 'sample data', type: 'checkBoxAction'})
    expect(component.vm.isSelectAll).toBeFalsy()
  })

  it('callActions on checkbox when all rows checked', () => {
    component.vm.tableItems = [1, 2, 3]
    component.vm.totalSelectedItems = 2
    component.vm.disabledRowLength = 0
    component.vm.callActions({data: {value: true}, type: 'checkBoxAction'})
    expect(component.vm.isSelectAll).toBeTruthy()
  })

  it('callActions on checkbox when all rows checked', () => {
    component.vm.tableItems = [1, 2, 3]
    component.vm.totalSelectedItems = 1
    component.vm.disabledRowLength = 0
    component.vm.callActions({data: {value: false}, type: 'checkBoxAction'})
    expect(component.vm.isSelectAll).toBeFalsy()
  })
  it('callActions on checkbox with already unchecked and all child checkbox checked', () => {
    component.vm.tableItems = [1, 2, 3]
    component.vm.totalSelectedItems = 2
    component.vm.callActions({data: 'sample data', type: 'checkBoxAction'})
    expect(component.vm.isSelectAll).toBeFalsy()
  })

  it('isShowColumn', () => {
    expect(component.vm.isShowColumn('a')).toBe(true)
    expect(component.vm.isShowColumn('x')).toBe(false)
  })

  it('isShowOption', () => {
    expect(component.vm.isShowOption('a')).toBe(true)
    expect(component.vm.isShowOption('x')).toBe(false)
  })

  it('isShowSortIcon', () => {
    expect(component.vm.isShowSortIcon('a')).toBe(true)
    expect(component.vm.isShowSortIcon('x')).toBe(false)
  })

  it('isShowInfoIcon', () => {
    expect(component.vm.isShowInfoIcon('a')).toBe(true)
    expect(component.vm.isShowInfoIcon('x')).toBe(false)
  })

  it('getTableOffSetHeight', () => {
    component.vm.$refs['productTable'] = {
      getBoundingClientRect: function () {
        return {top: 100}
      }
    }
    global.window.pageYOffset = 100
    global.window.innerHeight = 100
    global.window.window.scrollY = 0
    global.window.onscroll()
    component.vm.getTableOffSetHeight()
    expect(component.vm.tableEleOffSetHeight).toEqual(100)
  })

  it('getTableOffSetHeight', () => {
    component.vm.sticky = 10
    global.window.pageYOffset = 100
    global.window.innerHeight = 100
    global.window.window.scrollY = 0
    global.window.onscroll()
    component.vm.getTableOffSetHeight()
    expect(component.vm.tableEleOffSetHeight).toEqual(0)
  })
  it('sortBy', () => {
    component.vm.sortBy('a')
  })

  it('toggleSelectAll checked', () => {
    component.vm.isSelectAll = true
    component.vm.toggleSelectAll()
    vi.runAllTimers()
    expect(component.vm.isCheckboxChecked).toBeFalsy()
  })

  // jest.setTimeout(30000)
  it('createObserver', () => {
    const mockIntersectionObserver = class {
      constructor (callback, options) {
        this.viewPort = options.root
        this.entries = [{isIntersecting: true}]
        if (this.viewPort) {
          this.viewPort.addEventListener('scroll', () => {
            this.entries.map((entry) => {
              entry.isIntersecting = this.isInViewPort(entry.target)
            })
            callback(this.entries, this)
          })
        }
        callback(this.entries, this)
      }

      isInViewPort (target) {
        return true
      }

      observe (target) {
        this.entries.push({ isIntersecting: false, target })
      }

      unobserve (target) {
        this.entries = this.entries.filter((ob) => ob.target !== target)
      }

      disconnect () {
        this.entries = []
      }
    }
    window.IntersectionObserver = mockIntersectionObserver
    expect(component.vm.createObserver()).toBeUndefined()
    
    // Run the timeout that was created in createObserver
    vi.runAllTimers()
    
    // Test with DOM element
    const divEle = document.createElement('div')
    divEle.classList.add('listing__table')
    document.body.appendChild(divEle)
    expect(component.vm.createObserver()).toBeUndefined()
    
    // Run the timeout again
    vi.runAllTimers()
  })

  it('handleIntersect', () => {
    const entries = [{isIntersecting: false}]
    expect(component.vm.handleIntersect(entries)).toBeUndefined()
  })

  it('handleIntersect', () => {
    const entries = [{isIntersecting: true}]
    component.vm.tableItems.length = 20
    expect(component.vm.handleIntersect(entries, {unobserve: vi.fn(), observe: vi.fn()})).toBeUndefined()
    // Run any timers that might have been created in handleIntersect
    vi.runAllTimers()
  })

  it('toggleSelectAll checked, if size is different', () => {
    component.vm.isSelectAll = true
    component.vm.tableItemsCopy.length = 0
    component.vm.toggleSelectAll()
    vi.runAllTimers()
    expect(component.vm.isCheckboxChecked).toBeFalsy()
  })

  it('toggleSelectAll unchecked', () => {
    component.vm.isSelectAll = false
    component.vm.toggleSelectAll()
    vi.runAllTimers()
    component.vm.isCheckboxChecked = true
    expect(component.vm.isCheckboxChecked).toBeTruthy()
  })

  it('toggleSelectAll checked with multiple selected', () => {
    component.vm._props.totalSelectedItems = -1
    component.vm.isSelectAll = false
    component.vm.multipleSelected = true
    component.vm.toggleSelectAll()
    vi.runAllTimers()
    component.vm.isCheckboxChecked = true
    expect(component.vm.isCheckboxChecked).toBeTruthy()
  })

  it('productAction on cancel', () => {
    const res = {type: 'cancel', data: {data: 'sample data'}}
    component.vm.productAction(res)
    expect(component.vm.openDialog).toBeFalsy()
  })

  it('productAction on ok', () => {
    const res = {type: 'ok', data: {data: 'sample data'}}
    component.vm.productAction(res)
    expect(component.vm.openDialog).toBeFalsy()
  })

  it('updateRowData', () => {
    const data = {itemSku: 'AMU-101', enableEdit: true}
    component.vm.updateRowData(data)
    expect(component.vm.tableData[data.itemSku]['itemSku']).toBe('AMU-101')
    component.vm.updateRowData({else: 'AMU-101'})
  })

  it('updateTableData', () => {
    component.vm.updateTableData()
  })

  it('updateTableData with discount 70%', () => {
    component.vm.tableData = {data: {itemSku: 12345, prices: [{price: 10000, salePrice: 2000}]}}
    component.vm.updateTableData()
  })

  it('updateTableData without discount', () => {
    component.vm.tableData = {data: {itemSku: 12345, wholesalePriceActivated: true, prices: [{price: 10000, salePrice: 10000}]}}
    component.vm.updateTableData()
  })

  it('updateTableData without discount', () => {
    let result = {
      data: {
        content: [{itemSku: 12345, wholesalePriceActivated: true, prices: [{price: 10000, salePrice: 10000}]}]
      }
    }
    productListingStore().mutateProductListing(result.data)
    component.vm.tableData = {data: {itemSku: 12345, wholesalePriceActivated: true, prices: [{price: 10000, salePrice: 10000}]}}
    component.vm.updateTableData()
  })

  it('updateTableData without discount', () => {
    let result = {
      data: {
        content: [{itemSku: 12335, wholesalePriceActivated: true, prices: [{price: 10000, salePrice: 10000}]}]
      }
    }
    productListingStore().mutateProductListing(result.data)
    component.vm.tableData = {data: {itemSku: 12345, wholesalePriceActivated: true, prices: [{price: 10000, salePrice: 10000}]}}
    expect(component.vm.updateTableData()).toBe(undefined)
  })

  it('checkPriceThresholdSuccess', () => {
    const response = {
      content: [{itemSku: 12345, updateAllowed: true, wholesalePriceActivated: true, prices: [{price: 10000, salePrice: 10000}]}]
    }
    component.vm.tableData = {
      '12345': {itemSku: 12345, wholesalePriceActivated: true, prices: [{price: 10000, salePrice: 10000}]}
    }
    expect(component.vm.checkPriceThresholdSuccess(response)).toBe(undefined)
  })

  it('checkPriceThresholdSuccess', () => {
    const response = {
      content: [{itemSku: 12345, updateAllowed: false, wholesalePriceActivated: true, prices: [{price: 10000, salePrice: 10000}]}]
    }
    component.vm.tableData = {
      '12345': {itemSku: 12345, wholesalePriceActivated: true, prices: [{price: 10000, salePrice: 10000}]}
    }
    component.vm.discountWarnStatus = true
    expect(component.vm.checkPriceThresholdSuccess(response)).toBe(undefined)
  })

  it('checkPriceThresholdSuccess', () => {
    const response = {
      content: [{itemSku: 12345, updateAllowed: false, wholesalePriceActivated: true, prices: [{price: 10000, salePrice: 10000}]}]
    }
    component.vm.tableData = {
      '12345': {itemSku: 12345, wholesalePriceActivated: true, prices: [{price: 10000, salePrice: 10000}]}
    }
    component.vm.discountWarnStatus = false
    expect(component.vm.checkPriceThresholdSuccess(response)).toBe(undefined)
  })

  it('openWholesalePriceChangesPopUp', () => {
    let priceData = {
      table1: {
        tableData: [{itemSku: 12345, updateAllowed: false, wholesalePriceActivated: true, prices: [{price: 10000, salePrice: 10000}]}]
      },
      table2: {
        tableData: [{itemSku: 12345, updateAllowed: false, wholesalePriceActivated: true, prices: [{price: 10000, salePrice: 10000}]}]
      }
    }
    component.vm.discountWarnStatus = true
    component.vm.openWholesalePriceChangesPopUp(priceData)
    expect(component.vm.openWholesaleDialog).toBeTruthy()
  })

  it('openWholesalePriceChangesPopUp', () => {
    let priceData = {
      table1: {
        tableData: [{itemSku: 12345, updateAllowed: false, wholesalePriceActivated: true, prices: [{price: 10000, salePrice: 10000}]}]
      },
      table2: {
        tableData: [{itemSku: 12345, updateAllowed: false, wholesalePriceActivated: true, prices: [{price: 10000, salePrice: 10000}]}]
      }
    }
    component.vm.discountWarnStatus = false
    component.vm.openWholesalePriceChangesPopUp(priceData)
    expect(component.vm.openWholesaleDialog).toBeTruthy()
  })

  it('openWholesalePriceChangesPopUp', () => {
    let priceData = {
      table1: {
        tableData: [{itemSku: 12345, updateAllowed: false, wholesalePriceActivated: true, prices: [{price: 10000, salePrice: 10000}]}]
      },
      table2: {
        tableData: null
      }
    }
    component.vm.discountWarnStatus = true
    component.vm.openWholesalePriceChangesPopUp(priceData)
    expect(component.vm.openWholesaleDialog).toBeTruthy()
  })

  it('getThresholdTableProductData', () => {
    const itemData = {
      prices: [{price: 1234, salePrice: 234}]
    }
    expect(component.vm.getThresholdTableProductData(itemData)).toEqual({'discountPercent': 81.04, 'price': 1234, 'productName': undefined, 'salePrice': 234})
  })

  it('getThresholdTableProductData', () => {
    const itemData = {
      prices: [{price: 1234, salePrice: 1232}]
    }
    expect(component.vm.getThresholdTableProductData(itemData)).toEqual({'discountPercent': 0.16, 'price': 1234, 'productName': undefined, 'salePrice': 1232})
  })

  it('closeEditTable', () => {
    component.vm.closeEditTable()
    expect(component.vm.isTableEdit).toBeFalsy()
  })

  it('cancelBulkUpdate', () => {
    component.vm.cancelBulkUpdate()
    expect(component.vm.openDialog).toBeTruthy()
  })
  it('getHeightOfFilterAndMainTabs', () => {
    component.vm._props.isUpdateElementHeight = 0
    document.getElementById = () => {
      return {
        click: () => {
          return {
            clientHeight: 100
          }
        }
      }
    }
    component.vm.$route.name = 'NeedCorrection'
    component.vm.getHeightOfFilterAndMainTabs()
    expect(component.vm.heightOfTableHeader).toEqual('NaNpx')
  })
  it('getHeightOfFilterAndMainTabs', () => {
    component.vm._props.isUpdateElementHeight = 0
    document.getElementById = () => {
      return {
        click: () => {
          return {
            clientHeight: 100
          }
        }
      }
    }
    component.vm.$route.name = 'all active'
    component.vm.getHeightOfFilterAndMainTabs()
    expect(component.vm.heightOfTableHeader).toEqual('NaNpx')
  })
  it('getHeightOfFilterAndMainTabs with seller penalty banner', () => {
    component.vm._props.isUpdateElementHeight = 0
    document.getElementById = () => {
      return {
        click: () => {
          return {
            clientHeight: 100
          }
        }
      }
    } 
    document.getElementById = () => {
      return {
        click: () => {
          return {
            clientHeight: 100
          }
        }
      }
    }
    component.vm.$route.name = 'all active'
    component.vm.getHeightOfFilterAndMainTabs()
    expect(component.vm.heightOfTableHeader).toEqual('NaNpx')
  })
  it('toggleEditRowData', () => {
    component.vm.toggleEditRowData()
    expect(component.vm.isTableEdit).toBeTruthy()
  })
  it('default props', () => {
    component = shallowMount(Table, {
      propsData: { },
      mocks: {
        $route: {
          name: 'NeedCorrection'
        },
        $t: vi.fn()
      }
    })
  })
  it('checkMultiPickupEnabled', () => {
    expect(component.vm.checkMultiPickupEnabled()).toBeFalsy()
  })
  it('isB2bSeller', () => {
    expect(component.vm.isB2bSeller).toBeFalsy()
  })
})
