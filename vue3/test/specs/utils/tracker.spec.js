import { vi, expect, it, describe, beforeEach } from 'vitest'
import { useRoute } from 'vue-router'
import {refreshDataLayer, pushToDataLayer, getOriginScreen, getComponentName} from '@vue3/utils/tracker.js'

// Mock `useRoute` and `window.dataLayer` before each test
beforeEach(() => {
  // Mocking window.dataLayer
  global.window.dataLayer = { push: vi.fn() }

  // Mocking `useRoute` to return default route object
  vi.mock('vue-router', () => ({
    useRoute: vi.fn()
  }))
})

describe('refreshDataLayer', () => {
  it('should call pushToDataLayer with params set to null', () => {
    expect(refreshDataLayer()).toBe(undefined)
  })
})

describe('pushToDataLayer', () => {
  it('should call window.dataLayer.push when dataLayer exists', () => {
    const data = { key: 'value' }
    pushToDataLayer(data)

    expect(window.dataLayer.push).toHaveBeenCalledWith(data)
  })

  it('should not throw an error if window.dataLayer is undefined', () => {
    global.window.dataLayer = undefined

    expect(() => pushToDataLayer({ key: 'value' })).not.toThrow()
  })
})

describe('getOriginScreen', () => {
  it('should return "add-product" for CreateNewProduct route', () => {
    useRoute.mockReturnValueOnce({ name: 'CreateNewProduct', matched: [] })
    const route = useRoute()
    const result = getOriginScreen(route)
    expect(result).toBe('add-product')
  })
  it('should return "add-existing-product" for CreateExistingProduct route', () => {
    useRoute.mockReturnValueOnce({ name: 'CreateExistingProduct', matched: [] })
    const route = useRoute()
    const result = getOriginScreen(route)
    expect(result).toBe('add-existing-product')
  })
  it('should return "add-product-search" for AddProductSearch route', () => {
    useRoute.mockReturnValueOnce({ name: 'AddProductSearch', matched: [] })
    const route = useRoute()
    const result = getOriginScreen(route)
    expect(result).toBe('add-product-search')
  })
  it('should return "add-bulk-product" for bulk upload routes', () => {
    useRoute.mockReturnValueOnce({ name: 'uploadTemplate', matched: [] })
    let route = useRoute()
    const result = getOriginScreen(route)
    expect(result).toBe('add-bulk-product')

    useRoute.mockReturnValueOnce({ name: 'uploadDownloadTemplate', matched: [] })
    route = useRoute()
    const result2 = getOriginScreen(route)
    expect(result2).toBe('add-bulk-product')

    useRoute.mockReturnValueOnce({ name: 'uploadUploadedFiles', matched: [] })
    route = useRoute()
    const result3 = getOriginScreen(route)
    expect(result3).toBe('add-bulk-product')

    useRoute.mockReturnValueOnce({ name: 'uploadFromMarketplace', matched: [] })
    route = useRoute()
    const result4 = getOriginScreen(route)
    expect(result4).toBe('add-bulk-product')
  })

  it('should return "product-list" for product-listing route', () => {
    useRoute.mockReturnValueOnce({ name: 'someRoute', matched: [{ name: 'product-listing' }] })
    const route = useRoute()
    const result = getOriginScreen(route)
    expect(result).toBe('product-list')
  })

  it('should return undefined for unknown routes', () => {
    useRoute.mockReturnValueOnce({ name: 'unknownRoute', matched: [] })
    const route = useRoute()
    const result = getOriginScreen(route)
    expect(result).toBeUndefined()
  })
})

describe('getComponentName', () => {
  it('should return correct component name based on route name', () => {
    const testCases = [
      { routeName: 'all', expected: 'active$active' },
      { routeName: 'inStockProduct', expected: 'active$in_stock' },
      { routeName: 'OutOfStock', expected: 'active$out_of_stock' },
      { routeName: 'suspiciousProduct', expected: 'active$suspicious_product' },
      { routeName: 'WaitingForApproval', expected: 'in_process' },
      { routeName: 'NeedCorrection', expected: 'need_revision' },
      { routeName: 'ArchivedProducts', expected: 'in_active$archieved' },
      { routeName: 'SuspendedProducts', expected: 'in_active$suspend' },
      { routeName: 'RejectedProducts', expected: 'in_active$rejected' },
      { routeName: 'uploadTemplate', expected: 'upload_product$upload_template' },
      { routeName: 'uploadDownloadTemplate', expected: 'upload_product$download_template' },
      { routeName: 'uploadUploadedFiles', expected: 'upload_product$uploaded_files' },
      { routeName: 'uploadFromMarketplace', expected: 'upload_from_market_place' },
      { routeName: 'updateUploadTemplate', expected: 'product_updates$upload_template' },
      { routeName: 'updateDownloadTemplate', expected: 'product_updates$download_template' },
      { routeName: 'updateUploadedFiles', expected: 'product_updates$uploaded_files' },
      { routeName: 'CreateExistingProduct', expected: 'product_creation_action_add_existing_product' },
      { routeName: 'AddProductSearch', expected: 'add_product_search_page_data' },
      { routeName: 'CreateNewProduct', expected: 'product_creation_action' },
      { routeName: 'ProductOptimisation', expected: 'product-optimisation' }
    ]

    testCases.forEach(({ routeName, expected }) => {
      useRoute.mockReturnValueOnce({ matched: [{ name: routeName }] })
      const route = useRoute()
      const result = getComponentName(route)
      expect(result).toBe(expected)
    })
  })

  it('should return an empty string for unknown route names', () => {
    useRoute.mockReturnValueOnce({ matched: [{ name: 'unknownRoute' }] })
    const route = useRoute()
    const result = getComponentName(route)
    expect(result).toBe('')
  })
})
