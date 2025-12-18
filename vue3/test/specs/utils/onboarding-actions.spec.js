import { vitest, expect, vi } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'
import { useCommonStore } from '@vue3/store/module/common-store'
import { productListingStore } from '@vue3/store/module/product-listing-store'
import { createTestingPinia } from '@pinia/testing'
import onboardingActions from '@vue3/utils/onboarding-actions.js'
import { JSDOM } from 'jsdom'

import i18n from '@vue3/i18n'

const dom = new JSDOM()
global.document = dom.window.document
global.window = dom.window

global.window = {
  tinyMCE: {
    execCommand: vi.fn()
  }
}
global.window['webkit'] = {
  messageHandlers: {
    onPageStarted: {
      postMessage: vi.fn()
    },
    onPageFirstSectionFinished: {
      postMessage: vi.fn()
    },
    onPageFinished: {
      postMessage: vi.fn()
    }
  }
}
global.scrollTo = vi.fn()
document.cookie = document.cookie = 'Static-Base-Url="https://static-uata.gdn-app.com"'

describe('onboarding-actions.js', () => {
  let component
  beforeEach(() => {
    component = shallowMount(onboardingActions, {
      mocks: {
        preventDefault: () => false,
        $toast: {
          open: vi.fn()
        }
      },
      i18n,
      global: {
        plugins: [
          [createTestingPinia()],
        ]
      }
    })
    component.vm.$eventManager = {
      emit: vi.fn()
    }
    vitest.resetModules()
    vitest.clearAllMocks()
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.runOnlyPendingTimers()
    vi.useRealTimers()
  })

  it('getPreviousOnboarding', () => {
    expect(onboardingActions.getPreviousOnboarding()).toBeUndefined()
  })
  it('getPreviousOnboarding edge case', () => {
    productListingStore().listingPageOnboarding.onboardingPriorityList = [{
      showOnboarding : false,
      onBoardingName : 'userPic',
      cookie: 'userPicTickerVisitedUser'
    },{
      showOnboarding : false,
      onBoardingName : 'QrCode',
      cookie: 'QrCodeGenerationTutuorial'
    }]
    productListingStore().setListingPageOnboardingStep(2)
    expect(onboardingActions.getPreviousOnboarding()).toBeUndefined()
  })
  it('skipOnboardingSetCookie', () => {
    expect(onboardingActions.skipOnboardingSetCookie(10000)).toBeUndefined()
  })
  it('skipOnboardingSetCookie priorityList active onboarding false', () => {
    const store = productListingStore()
    const onboardingPriorityList = [{
      showOnboarding: false,
      onBoardingName: 'userPic',
      cookie: 'userPicTickerVisitedUser'
    }, {
      showOnboarding: false,
      onBoardingName: 'QrCode',
      cookie: 'QrCodeGenerationTutuorial'
    }]
    store.listingPageOnboarding.onboardingPriorityList = onboardingPriorityList
    expect(onboardingActions.skipOnboardingSetCookie(10000)).toBeUndefined()
  })
  it('checkActiveOnboarding true', () => {
    expect(onboardingActions.checkActiveOnboarding(true, 1)).toEqual(true)
  })
  it('checkActiveOnboarding false', () => {
    document.cookie = 'userPicTickerVisitedUser=["4d94a906-a913-4d03-a20d-ab3f83cc4798"]'
    const userDetails = {
      'userId': '4d94a906-a913-4d03-a20d-ab3f83cc4798'
    }
    const commonStore = useCommonStore()
    commonStore.userDetails = userDetails
    expect(onboardingActions.checkActiveOnboarding(true, 1)).toEqual(false)
  })
  it('setListingPageOnboardingStep limit check', () => {
    expect(onboardingActions.skipOnboardingSetCookie(10000)).toBeUndefined()
  })
})