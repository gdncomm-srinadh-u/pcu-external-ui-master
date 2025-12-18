import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import ProductLimit from '@vue3/components/product-listing/filters/js/product-limit.js'
import i18n from '@vue3/i18n'
import { setActivePinia, createPinia } from 'pinia'
import {productListingStore} from '@vue3/store/module/product-listing-store'
import {useCommonStore} from '@vue3/store/module/common-store'
import commonActions from '@vue3/utils/common-actions'

setActivePinia(createPinia())

vi.mock('@vue3/api/product-listing-service', () => {
  return {
    default: {
      getPrimaryFilterCounts: vi.fn((successCB, errorCB) => {
        successCB({
          body: {
            'success': true,
            'requestId': 'sachin.sekhar@gdn-commerce.com--7682898958314947255',
            'value': {
              'all': 22,
              'inReview': 1,
              'needCorrection': 0,
              'businessPartnerCode': 'CHA-60001'
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      })
    }
  }
})

describe('ProductLimit', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ProductLimit, {
      mocks: {
        $router: [],
        $t: vi.fn()
      },
      i18n
    })
    component.vm.totalProductLimitCount = 10000
    vitest.resetModules()
    vitest.clearAllMocks()
    window.open = vi.fn()
  })
  it('productLimitCount', () => {
    const listingStore = productListingStore()
    listingStore.primaryFilterCounts = {}
    expect(component.vm.productLimitCount).toEqual(0)
  })
  it('productLimitCount', () => {
    const listingStore = productListingStore()
    listingStore.primaryFilterCounts = {
      'all': 222,
      'inReview': 1,
      'needCorrection': 0}
    expect(component.vm.productLimitCount).toEqual(223)
  })
  it('scorePercent', () => {
    const listingStore = productListingStore()
    listingStore.primaryFilterCounts = {
      'all': 222,
      'inReview': 1,
      'needCorrection': 0}
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {
      'productLimitThreshold': '10000'
    }
    expect(component.vm.scorePercent).toEqual(2.23)
  })
  it('scorePercent more than productLimitThreshold', () => {
    const listingStore = productListingStore()
    listingStore.primaryFilterCounts = {
      'all': 111222,
      'inReview': 1,
      'needCorrection': 0}
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {
      'productLimitThreshold': '10000'
    }
    expect(component.vm.scorePercent).toEqual(100)
  })
  it('scoreColor for score percent > 70%', () => {
    const listingStore = productListingStore()
    listingStore.primaryFilterCounts = {
      'all': 222,
      'inReview': 1,
      'needCorrection': 0}
    expect(component.vm.scoreColor).toEqual("rgba(28, 131, 42, 1)")
  })
  it('scoreColor for score percent = 70%', () => {
    const listingStore = productListingStore()
    listingStore.primaryFilterCounts = {
      'all': 7000,
      'inReview': 0,
      'needCorrection': 0}
    expect(component.vm.scoreColor).toEqual("rgba(28, 131, 42, 1)")
  })
  it('scoreColor for score percent < 71%', () => {
    const listingStore = productListingStore()
    listingStore.primaryFilterCounts = {
      'all': 7100,
      'inReview': 200,
      'needCorrection': 0}
    expect(component.vm.scoreColor).toEqual("rgba(167, 96, 5, 1)")
  })
  it('scoreColor for score percent = 71%', () => {
    const listingStore = productListingStore()
    listingStore.primaryFilterCounts = {
      'all': 7100,
      'inReview': 0,
      'needCorrection': 0}
    expect(component.vm.scoreColor).toEqual("rgba(167, 96, 5, 1)")
  })
  it('scoreColor for score percent > 99%', () => {
    const listingStore = productListingStore()
    listingStore.primaryFilterCounts = {
      'all': 9900,
      'inReview': 0,
      'needCorrection': 0}
    expect(component.vm.scoreColor).toEqual("rgba(211, 53, 52, 1)")
  })
  it('scoreColor for seller having penalty', () => {
    const listingStore = productListingStore()
    listingStore.primaryFilterCounts = {
      'all': 100,
      'inReview': 0,
      'needCorrection': 0}
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase1: true}
    useCommonStore().businessPartner = {productConsequenceLimitation: true}
    expect(component.vm.scoreColor).toEqual("rgba(211, 53, 52, 1)")
  })
  it('isSellerHavingPenalty with productConsequenceLimitation', () => {
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase1: true}
    useCommonStore().businessPartner = {productConsequenceLimitation: true}
    expect(component.vm.isSellerHavingPenalty).toEqual(true)
  })
  it('isSellerHavingPenalty without productConsequenceLimitation', () => {
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase1: true}
    useCommonStore().businessPartner = {productConsequenceLimitation: false}
    expect(component.vm.isSellerHavingPenalty).toEqual(false)
  })
  it('isSellerHavingPenalty with productConsequenceLimitation and switch off', () => {
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase1: false}
    useCommonStore().businessPartner = {productConsequenceLimitation: false}
    expect(component.vm.isSellerHavingPenalty).toEqual(false)
  })
  it('navigateToPenaltyPage with tickerAction', () => {
    useCommonStore().sellerPenaltyInfo = {tickerAction: {url: 'https://www.google.com'}}
    commonActions.navigateToPenaltyPage()
    component.vm.navigateToPenaltyPage()
    expect(window.open).toHaveBeenCalledWith('https://www.google.com', '_blank')
  })
  it('navigateToPenaltyPage without tickerAction', () => {
    useCommonStore().sellerPenaltyInfo = {tickerAction: null}
    commonActions.navigateToPenaltyPage()
    component.vm.navigateToPenaltyPage()
    expect(window.open).not.toHaveBeenCalled()
  })
})
