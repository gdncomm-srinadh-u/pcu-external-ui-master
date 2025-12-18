import { vi, expect, it, describe, beforeEach, afterEach } from 'vitest'
import productFieldTracker from '@vue3/utils/product-field-tracker.js'
import * as tracker from '@vue3/utils/tracker.js'
import { useCommonStore } from '@vue3/store/module/common-store'

vi.mock('@vue3/utils/tracker.js', () => ({
  refreshDataLayer: vi.fn(),
  pushToDataLayer: vi.fn(),
  getOriginScreen: vi.fn()
}))

vi.mock('@vue3/store/module/common-store', () => ({
  useCommonStore: vi.fn()
}))

vi.mock('@vue3/router', () => ({
  default: {
    currentRoute: {
      _value: {
        name: 'CreateNewProduct'
      }
    }
  }
}))

describe('product-field-tracker', () => {
  let mockStore

  beforeEach(() => {
    vi.clearAllMocks()
    mockStore = {
      getTrackerUniqueId: '1234567'
    }
    useCommonStore.mockReturnValue(mockStore)
    tracker.getOriginScreen.mockReturnValue('add-product')
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('trackFieldBlur', () => {
    describe('valid fields', () => {
      it('should track product_name field with value', () => {
        productFieldTracker.trackFieldBlur('product_name', 'Test Product')

        expect(tracker.refreshDataLayer).toHaveBeenCalledTimes(1)
        expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
          event: 'button_click',
          params: {
            origin_screen: 'add-product',
            component: 'clicks_on_section',
            cp1: 'product_name',
            cp2: 'Yes',
            cp5: '1234567'
          }
        })
      })

      it('should track product_name field without value', () => {
        productFieldTracker.trackFieldBlur('product_name', '')

        expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
          event: 'button_click',
          params: {
            origin_screen: 'add-product',
            component: 'clicks_on_section',
            cp1: 'product_name',
            cp2: 'No',
            cp5: '1234567'
          }
        })
      })

      it('should track brand field with value', () => {
        productFieldTracker.trackFieldBlur('brand', 'Nike')

        expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
          event: 'button_click',
          params: {
            origin_screen: 'add-product',
            component: 'clicks_on_section',
            cp1: 'brand',
            cp2: 'Yes',
            cp5: '1234567'
          }
        })
      })

      it('should track category field with value', () => {
        productFieldTracker.trackFieldBlur('category', 'Electronics')

        expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
          event: 'button_click',
          params: {
            origin_screen: 'add-product',
            component: 'clicks_on_section',
            cp1: 'category',
            cp2: 'Yes',
            cp5: '1234567'
          }
        })
      })

      it('should track Photo field', () => {
        productFieldTracker.trackFieldBlur('Photo', 'Yes')

        expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
          event: 'button_click',
          params: {
            origin_screen: 'add-product',
            component: 'clicks_on_section',
            cp1: 'Photo',
            cp2: 'Yes',
            cp5: '1234567'
          }
        })
      })

      it('should track description field with value', () => {
        productFieldTracker.trackFieldBlur('description', 'This is a test description')

        expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
          event: 'button_click',
          params: {
            origin_screen: 'add-product',
            component: 'clicks_on_section',
            cp1: 'description',
            cp2: 'Yes',
            cp5: '1234567'
          }
        })
      })

      it('should track select_pickup_point field', () => {
        productFieldTracker.trackFieldBlur('select_pickup_point', 'Yes')

        expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
          event: 'button_click',
          params: {
            origin_screen: 'add-product',
            component: 'clicks_on_section',
            cp1: 'select_pickup_point',
            cp2: 'Yes',
            cp5: '1234567'
          }
        })
      })
    })

    describe('price field - special handling', () => {
      it('should track price with valid value (greater than 0)', () => {
        productFieldTracker.trackFieldBlur('price', 100)

        expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
          event: 'button_click',
          params: {
            origin_screen: 'add-product',
            component: 'clicks_on_section',
            cp1: 'price',
            cp2: 'Yes',
            cp5: '1234567'
          }
        })
      })

      it('should track price with 0 value as No', () => {
        productFieldTracker.trackFieldBlur('price', 0)

        expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
          event: 'button_click',
          params: {
            origin_screen: 'add-product',
            component: 'clicks_on_section',
            cp1: 'price',
            cp2: 'No',
            cp5: '1234567'
          }
        })
      })

      it('should track price with string number greater than 0', () => {
        productFieldTracker.trackFieldBlur('price', '250')

        expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
          event: 'button_click',
          params: {
            origin_screen: 'add-product',
            component: 'clicks_on_section',
            cp1: 'price',
            cp2: 'Yes',
            cp5: '1234567'
          }
        })
      })

      it('should track price with empty string as No', () => {
        productFieldTracker.trackFieldBlur('price', '')

        expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
          event: 'button_click',
          params: {
            origin_screen: 'add-product',
            component: 'clicks_on_section',
            cp1: 'price',
            cp2: 'No',
            cp5: '1234567'
          }
        })
      })

      it('should track price with negative value as Yes', () => {
        productFieldTracker.trackFieldBlur('price', -10)

        expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
          event: 'button_click',
          params: {
            origin_screen: 'add-product',
            component: 'clicks_on_section',
            cp1: 'price',
            cp2: 'Yes',
            cp5: '1234567'
          }
        })
      })
    })

    describe('dimension fields', () => {
      it('should track length field with value', () => {
        productFieldTracker.trackFieldBlur('length', 10)

        expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
          event: 'button_click',
          params: {
            origin_screen: 'add-product',
            component: 'clicks_on_section',
            cp1: 'length',
            cp2: 'Yes',
            cp5: '1234567'
          }
        })
      })

      it('should track height field with value', () => {
        productFieldTracker.trackFieldBlur('height', 20)

        expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
          event: 'button_click',
          params: {
            origin_screen: 'add-product',
            component: 'clicks_on_section',
            cp1: 'height',
            cp2: 'Yes',
            cp5: '1234567'
          }
        })
      })

      it('should track width field with value', () => {
        productFieldTracker.trackFieldBlur('width', 15)

        expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
          event: 'button_click',
          params: {
            origin_screen: 'add-product',
            component: 'clicks_on_section',
            cp1: 'width',
            cp2: 'Yes',
            cp5: '1234567'
          }
        })
      })

      it('should track weight field with value', () => {
        productFieldTracker.trackFieldBlur('weight', 5)

        expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
          event: 'button_click',
          params: {
            origin_screen: 'add-product',
            component: 'clicks_on_section',
            cp1: 'weight',
            cp2: 'Yes',
            cp5: '1234567'
          }
        })
      })

      it('should track dimension fields with 0 value as No', () => {
        productFieldTracker.trackFieldBlur('length', 0)

        expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
          event: 'button_click',
          params: {
            origin_screen: 'add-product',
            component: 'clicks_on_section',
            cp1: 'length',
            cp2: 'No',
            cp5: '1234567'
          }
        })
      })
    })

    describe('edge cases', () => {
      it('should handle whitespace-only values as No', () => {
        productFieldTracker.trackFieldBlur('product_name', '   ')

        expect(tracker.pushToDataLayer).toHaveBeenCalledWith(
          expect.objectContaining({
            params: expect.objectContaining({
              cp2: 'No'
            })
          })
        )
      })

      it('should handle null values for brand as Yes (actionBased field)', () => {
        productFieldTracker.trackFieldBlur('brand', null)

        expect(tracker.pushToDataLayer).toHaveBeenCalledWith(
          expect.objectContaining({
            params: expect.objectContaining({
              cp1: 'brand',
              cp2: 'Yes'
            })
          })
        )
      })

      it('should handle undefined values for category as Yes (actionBased field)', () => {
        productFieldTracker.trackFieldBlur('category', undefined)

        expect(tracker.pushToDataLayer).toHaveBeenCalledWith(
          expect.objectContaining({
            params: expect.objectContaining({
              cp1: 'category',
              cp2: 'Yes'
            })
          })
        )
      })

      it('should track any field name without validation', () => {
        productFieldTracker.trackFieldBlur('invalid_field', 'value')

        expect(tracker.refreshDataLayer).toHaveBeenCalled()
        expect(tracker.pushToDataLayer).toHaveBeenCalledWith(
          expect.objectContaining({
            params: expect.objectContaining({
              cp1: 'invalid_field',
              cp2: 'Yes'
            })
          })
        )
      })

      it('should handle empty trackerUniqueId gracefully', () => {
        mockStore.getTrackerUniqueId = ''
        productFieldTracker.trackFieldBlur('product_name', 'Test')

        expect(tracker.pushToDataLayer).toHaveBeenCalledWith(
          expect.objectContaining({
            params: expect.objectContaining({
              cp5: ''
            })
          })
        )
      })

      it('should handle null trackerUniqueId gracefully', () => {
        mockStore.getTrackerUniqueId = null
        productFieldTracker.trackFieldBlur('product_name', 'Test')

        expect(tracker.pushToDataLayer).toHaveBeenCalledWith(
          expect.objectContaining({
            params: expect.objectContaining({
              cp5: null
            })
          })
        )
      })
    })

    describe('originScreen validation', () => {
      it('should track when originScreen is add-product', () => {
        tracker.getOriginScreen.mockReturnValue('add-product')
        productFieldTracker.trackFieldBlur('product_name', 'Test Product')

        expect(tracker.refreshDataLayer).toHaveBeenCalledTimes(1)
        expect(tracker.pushToDataLayer).toHaveBeenCalledTimes(1)
      })

      it('should not track when originScreen is not add-product', () => {
        tracker.getOriginScreen.mockReturnValue('product-list')
        productFieldTracker.trackFieldBlur('product_name', 'Test Product')

        expect(tracker.refreshDataLayer).not.toHaveBeenCalled()
        expect(tracker.pushToDataLayer).not.toHaveBeenCalled()
      })

      it('should not track when originScreen is null', () => {
        tracker.getOriginScreen.mockReturnValue(null)
        productFieldTracker.trackFieldBlur('product_name', 'Test Product')

        expect(tracker.refreshDataLayer).not.toHaveBeenCalled()
        expect(tracker.pushToDataLayer).not.toHaveBeenCalled()
      })

      it('should not track when originScreen is undefined', () => {
        tracker.getOriginScreen.mockReturnValue(undefined)
        productFieldTracker.trackFieldBlur('product_name', 'Test Product')

        expect(tracker.refreshDataLayer).not.toHaveBeenCalled()
        expect(tracker.pushToDataLayer).not.toHaveBeenCalled()
      })
    })

  })
})

