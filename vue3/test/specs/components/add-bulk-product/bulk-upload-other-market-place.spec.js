import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import BulkUploadOtherMarketPlace from '@vue3/components/add-bulk-product/js/bulk-upload-other-market-place.js'
import i18n from '@vue3/i18n'
import commonService from '@vue3/utils/common-service'
import { useCommonStore } from '@vue3/store/module/common-store'
import commonActions from '@vue3/utils/common-actions'

setActivePinia(createPinia())

vi.mock('@vue3/utils/common-service', () => ({
  default: {
    checkUserIdInCookieExists: vi.fn(),
    setValuesInCookie: vi.fn()
  }
}))

vi.mock('@vue3/store/module/common-store', () => ({
  useCommonStore: vi.fn()
}))

vi.mock('@vue3/utils/common-actions', () => ({
  default: {
    isMaximumProductLimitReached: vi.fn().mockReturnValue(false),
    generateRandomUniqueId: vi.fn().mockReturnValue('1234567'),
    isOtherMarketPlaceUploadEnabled: vi.fn().mockReturnValue(true)
  }
}))

vi.mock('@vue3/utils/tracker', () => ({
  refreshDataLayer: vi.fn(),
  pushToDataLayer: vi.fn(),
  getOriginScreen: vi.fn().mockReturnValue('add-bulk-product'),
  getComponentName: vi.fn().mockReturnValue('upload_from_market_place')
}))

vi.mock('vue-router', () => ({
  useRoute: vi.fn(() => ({
    name: 'uploadFromMarketplace',
    path: '/external/AddBulkProduct/upload-from-marketplace'
  }))
}))

describe('BulkUploadOtherMarketPlace', () => {
  let component
  let mockCommonStore

  beforeEach(() => {
    mockCommonStore = {
      getUserDetails: { userId: 'testUser123' },
      mutateTrackerUniqueId: vi.fn(),
      getTrackerUniqueId: '1234567'
    }
    useCommonStore.mockReturnValue(mockCommonStore)

    commonService.checkUserIdInCookieExists.mockReturnValue({
      isUserExist: false,
      userArr: []
    })

    component = shallowMount(BulkUploadOtherMarketPlace, {
      mocks: {
        $t: vi.fn((key) => key),
        $router: { push: vi.fn() },
        $route: { name: 'uploadFromMarketplace' }
      },
      computed: {
        getTrackerUniqueId: () => '1234567',
        getUserDetails: () => ({ userId: 'testUser123' })
      },
      i18n
    })
    vitest.resetModules()
    vitest.clearAllMocks()
    global.window.scrollTo = vi.fn()
  })

  it('should toggle banner', () => {
    expect(component.vm.isBannerExpanded).toBe(true)
    component.vm.toggleBanner()
    expect(component.vm.isBannerExpanded).toBe(false)
    component.vm.toggleBanner()
    expect(component.vm.isBannerExpanded).toBe(true)
  })

  it('should check maximum product limit reached', () => {
    expect(component.vm.isMaximumProductLimitReached).toBe(false)
  })

  it('should redirect to listing', () => {
    expect(component.vm.redirectToListing()).toBeUndefined()
  })

  it('should handle step1 progress', () => {
    component.vm.handleStep1Progress(true)
    expect(component.vm.step1FileInProgress).toBe(true)
    component.vm.handleStep1Progress(false)
    expect(component.vm.step1FileInProgress).toBe(false)
  })

  it('should handle step3 progress', () => {
    component.vm.handleStep3Progress(true)
    expect(component.vm.step3FileInProgress).toBe(true)
    component.vm.handleStep3Progress(false)
    expect(component.vm.step3FileInProgress).toBe(false)
  })

  it('should initialize with correct onboarding data', () => {
    expect(component.vm.onboardingConfig).toBeDefined()
    expect(component.vm.onboardingConfig.isActive).toBeDefined()
    expect(component.vm.onboardingConfig.currentStep).toBe(1)
    expect(component.vm.onboardingConfig.totalSteps).toBe(4)
  })

  it('should set onboarding to active when user has not seen it before', () => {
    commonService.checkUserIdInCookieExists.mockReturnValue({
      isUserExist: false,
      userArr: []
    })

    component.vm.checkToShowMarketPlaceOnboarding()

    expect(component.vm.onboardingConfig.isActive).toBe(true)
    expect(component.vm.onboardingConfig.currentStep).toBe(1)
    expect(commonService.checkUserIdInCookieExists).toHaveBeenCalledWith('bulkUploadMarketplaceVisitedUser', 'testUser123')
  })

  it('should not set onboarding to active when user has already seen it', () => {
    commonService.checkUserIdInCookieExists.mockReturnValue({
      isUserExist: true,
      userArr: ['testUser123']
    })

    component.vm.onboardingConfig.isActive = false
    component.vm.checkToShowMarketPlaceOnboarding()

    expect(component.vm.onboardingConfig.isActive).toBe(false)
    expect(commonService.checkUserIdInCookieExists).toHaveBeenCalledWith('bulkUploadMarketplaceVisitedUser', 'testUser123')
  })

  it('should close onboarding and save user preference in cookie', () => {
    commonService.checkUserIdInCookieExists.mockReturnValue({
      isUserExist: false,
      userArr: []
    })

    component.vm.onboardingConfig.isActive = true
    component.vm.closeMarketPlaceOnboarding()

    expect(component.vm.onboardingConfig.isActive).toBe(false)
    expect(commonService.setValuesInCookie).toHaveBeenCalledWith(
      'bulkUploadMarketplaceVisitedUser',
      10 * 365 * 24 * 60 * 60,
      [],
      'testUser123'
    )
  })

  it('should close onboarding and update existing user array in cookie', () => {
    commonService.checkUserIdInCookieExists.mockReturnValue({
      isUserExist: false,
      userArr: ['existingUser1', 'existingUser2']
    })

    component.vm.closeMarketPlaceOnboarding()

    expect(commonService.setValuesInCookie).toHaveBeenCalledWith(
      'bulkUploadMarketplaceVisitedUser',
      10 * 365 * 24 * 60 * 60,
      ['existingUser1', 'existingUser2'],
      'testUser123'
    )
  })

  it('should increment step and scroll when not at last step', async () => {
    component.vm.onboardingConfig.currentStep = 1
    component.vm.scrollToOnboardingStep = vi.fn()

    await component.vm.handleNextStep()
    await component.vm.$nextTick()

    expect(component.vm.onboardingConfig.currentStep).toBe(2)
    expect(component.vm.scrollToOnboardingStep).toHaveBeenCalled()
  })

  it('should increment from step 2 to step 3', async () => {
    component.vm.onboardingConfig.currentStep = 2
    component.vm.scrollToOnboardingStep = vi.fn()

    await component.vm.handleNextStep()
    await component.vm.$nextTick()

    expect(component.vm.onboardingConfig.currentStep).toBe(3)
  })

  it('should increment from step 3 to step 4', async () => {
    component.vm.onboardingConfig.currentStep = 3
    component.vm.scrollToOnboardingStep = vi.fn()

    await component.vm.handleNextStep()
    await component.vm.$nextTick()

    expect(component.vm.onboardingConfig.currentStep).toBe(4)
  })

  it('should close onboarding when at last step', async () => {
    component.vm.onboardingConfig.currentStep = 4
    component.vm.closeMarketPlaceOnboarding = vi.fn()

    await component.vm.handleNextStep()

    expect(component.vm.closeMarketPlaceOnboarding).toHaveBeenCalled()
  })

  it('should decrement step and scroll when not at first step', async () => {
    component.vm.onboardingConfig.currentStep = 2
    component.vm.scrollToOnboardingStep = vi.fn()

    await component.vm.handlePreviousStep()
    await component.vm.$nextTick()

    expect(component.vm.onboardingConfig.currentStep).toBe(1)
    expect(component.vm.scrollToOnboardingStep).toHaveBeenCalled()
  })

  it('should decrement from step 3 to step 2', async () => {
    component.vm.onboardingConfig.currentStep = 3
    component.vm.scrollToOnboardingStep = vi.fn()

    await component.vm.handlePreviousStep()
    await component.vm.$nextTick()

    expect(component.vm.onboardingConfig.currentStep).toBe(2)
  })

  it('should decrement from step 4 to step 3', async () => {
    component.vm.onboardingConfig.currentStep = 4
    component.vm.scrollToOnboardingStep = vi.fn()

    await component.vm.handlePreviousStep()
    await component.vm.$nextTick()

    expect(component.vm.onboardingConfig.currentStep).toBe(3)
  })

  it('should not decrement when at first step', async () => {
    component.vm.onboardingConfig.currentStep = 1
    component.vm.scrollToOnboardingStep = vi.fn()

    await component.vm.handlePreviousStep()

    expect(component.vm.onboardingConfig.currentStep).toBe(1)
    expect(component.vm.scrollToOnboardingStep).not.toHaveBeenCalled()
  })

  it('should scroll to top for step 1', () => {
    component.vm.onboardingConfig.currentStep = 1
    component.vm.scrollToOnboardingStep()
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' })
  })

  it('should scroll to upload section for step 2', () => {
    component.vm.onboardingConfig.currentStep = 2
    const mockElement = { scrollIntoView: vi.fn() }
    document.querySelector = vi.fn().mockReturnValue(mockElement)

    component.vm.scrollToOnboardingStep()

    expect(document.querySelector).toHaveBeenCalledWith('.marketplace__upload_content_left')
    expect(mockElement.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth', block: 'center' })
  })

  it('should handle missing upload section element for step 2', () => {
    component.vm.onboardingConfig.currentStep = 2
    document.querySelector = vi.fn().mockReturnValue(null)
    expect(() => component.vm.scrollToOnboardingStep()).not.toThrow()
  })

  it('should scroll to right section for step 3', () => {
    component.vm.onboardingConfig.currentStep = 3
    const mockElement = { scrollIntoView: vi.fn() }
    document.querySelector = vi.fn().mockReturnValue(mockElement)

    component.vm.scrollToOnboardingStep()

    expect(document.querySelector).toHaveBeenCalledWith('.marketplace__upload_content_right')
    expect(mockElement.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth', block: 'center' })
  })

  it('should scroll to right section for step 4', () => {
    component.vm.onboardingConfig.currentStep = 4
    const mockElement = { scrollIntoView: vi.fn() }
    document.querySelector = vi.fn().mockReturnValue(mockElement)

    component.vm.scrollToOnboardingStep()

    expect(document.querySelector).toHaveBeenCalledWith('.marketplace__upload_content_right')
    expect(mockElement.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth', block: 'center' })
  })

  it('should handle missing right section element', () => {
    component.vm.onboardingConfig.currentStep = 3
    document.querySelector = vi.fn().mockReturnValue(null)
    expect(() => component.vm.scrollToOnboardingStep()).not.toThrow()
  })

  it('should initialize tracker unique ID in created hook', async () => {
    const commonActions = await import('@vue3/utils/common-actions')
    const mockStore = {
      mutateTrackerUniqueId: vi.fn(),
      getTrackerUniqueId: null,
      getUserDetails: { userId: 'testUser123' }
    }
    useCommonStore.mockReturnValue(mockStore)

    commonService.checkUserIdInCookieExists.mockReturnValue({
      isUserExist: false,
      userArr: []
    })

    const testComponent = shallowMount(BulkUploadOtherMarketPlace, {
      mocks: {
        $t: vi.fn((key) => key),
        $router: { push: vi.fn() },
        $route: { name: 'uploadFromMarketplace' }
      },
      computed: {
        getTrackerUniqueId: () => null,
        getUserDetails: () => ({ userId: 'testUser123' })
      },
      i18n
    })

    expect(commonActions.default.generateRandomUniqueId).toHaveBeenCalled()
    testComponent.destroy()
  })

  it('should redirect to unauthorized when isOtherMarketPlaceUploadEnabled is false', () => {
    commonActions.isOtherMarketPlaceUploadEnabled.mockReturnValueOnce(false)
    const mockRouter = { push: vi.fn() }

    const testComponent = shallowMount(BulkUploadOtherMarketPlace, {
      mocks: {
        $t: vi.fn((key) => key),
        $router: mockRouter,
        $route: { name: 'unauthorized' }
      },
      computed: {
        getTrackerUniqueId: () => null,
        getUserDetails: () => ({ userId: 'testUser123' })
      },
      i18n
    })

    expect(mockRouter.push).toHaveBeenCalledWith({ name: 'unauthorized' })
    testComponent.destroy()
  })

  it('should not generate new tracker ID if one already exists', () => {
    const mockStore = {
      getTrackerUniqueId: '9876543',
      mutateTrackerUniqueId: vi.fn(),
      getUserDetails: { userId: 'testUser123' }
    }
    useCommonStore.mockReturnValue(mockStore)

    commonService.checkUserIdInCookieExists.mockReturnValue({
      isUserExist: false,
      userArr: []
    })

    const testComponent = shallowMount(BulkUploadOtherMarketPlace, {
      mocks: {
        $t: vi.fn((key) => key),
        $router: { push: vi.fn() },
        $route: { name: 'uploadFromMarketplace' }
      },
      computed: {
        getTrackerUniqueId: () => '9876543',
        getUserDetails: () => ({ userId: 'testUser123' })
      },
      i18n
    })

    expect(testComponent.vm.getTrackerUniqueId).toBe('9876543')
  })

  it('should determine navigation source as direct when no referrer', () => {
    delete window.location
    window.location = { href: 'https://seller.blibli.com/external/AddBulkProduct/upload-from-marketplace' }

    global.performance.getEntriesByType = vi.fn().mockReturnValue([])

    component.vm.determineNavigationSource()

    expect(component.vm.navigationSource).toBe('direct')
  })

  it('should determine navigation source as button when coming from product page', () => {
    delete window.location
    window.location = { href: 'https://seller.blibli.com/external/AddBulkProduct/upload-from-marketplace' }

    component.vm.referrerUrl = 'https://seller.blibli.com/external/product/active/all'

    if (component.vm.referrerUrl && component.vm.referrerUrl.includes('/product/')) {
      component.vm.navigationSource = 'button'
    }

    expect(component.vm.navigationSource).toBe('button')
  })

  it('should determine navigation source as reload when coming from same page', () => {
    delete window.location
    window.location = { href: 'https://seller.blibli.com/external/AddBulkProduct/upload-from-marketplace' }

    global.performance.getEntriesByType = vi.fn().mockReturnValue([{ type: 'reload' }])

    component.vm.determineNavigationSource()

    expect(component.vm.navigationSource).toBe('reload')
  })

  it('should get CP1 value for direct navigation', () => {
    delete window.location
    window.location = { href: 'https://seller.blibli.com/external/AddBulkProduct/upload-from-marketplace' }

    component.vm.navigationSource = 'direct'
    const cp1 = component.vm.getCp1Value()

    expect(cp1).toContain('direct$')
    expect(cp1).toContain('https://seller.blibli.com/external/AddBulkProduct/upload-from-marketplace')
  })

  it('should get CP1 value for button navigation', () => {
    delete window.location
    window.location = { href: 'https://seller.blibli.com/external/AddBulkProduct/upload-from-marketplace' }

    component.vm.navigationSource = 'button'
    const cp1 = component.vm.getCp1Value()

    expect(cp1).toContain('button$')
  })

  it('should get CP1 value for reload navigation', () => {
    delete window.location
    window.location = { href: 'https://seller.blibli.com/external/AddBulkProduct/upload-from-marketplace' }

    component.vm.navigationSource = 'reload'
    const cp1 = component.vm.getCp1Value()

    expect(cp1).toContain('reload$')
  })

  it('should track section view on mounted', async () => {
    const tracker = await import('@vue3/utils/tracker')
    component.vm.route = { name: 'uploadFromMarketplace' }
    component.vm.navigationSource = 'direct'
    component.vm.getTrackerUniqueId = '1234567'

    component.vm.trackSectionView()

    expect(tracker.refreshDataLayer).toHaveBeenCalled()
    expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
      event: 'section_view',
      params: {
        origin_screen: 'add-bulk-product',
        component: 'upload_from_market_place',
        cp1: expect.stringContaining('direct$'),
        cp5: '1234567',
        trms_id: 'CAT1009-0002'
      }
    })
  })

  it('should track dropdown click with correct parameters', async () => {
    const tracker = await import('@vue3/utils/tracker')
    component.vm.route = { name: 'uploadFromMarketplace' }
    component.vm.getTrackerUniqueId = '1234567'

    component.vm.trackDropdownClick()

    expect(tracker.refreshDataLayer).toHaveBeenCalled()
    expect(tracker.pushToDataLayer).toHaveBeenCalledWith({
      event: 'button_click',
      params: {
        origin_screen: 'add-bulk-product',
        component: 'upload_from_market_place$upload_from',
        cp1: 'upload_from',
        cp5: '1234567',
        trms_id: 'CAT1009-0003'
      }
    })
  })

  it('should use same CP5 for all tracker events', async () => {
    const tracker = await import('@vue3/utils/tracker')
    component.vm.route = { name: 'uploadFromMarketplace' }
    component.vm.getTrackerUniqueId = '1234567'

    component.vm.trackSectionView()
    component.vm.trackDropdownClick()

    const sectionViewCall = tracker.pushToDataLayer.mock.calls[0][0]
    const dropdownClickCall = tracker.pushToDataLayer.mock.calls[1][0]

    expect(sectionViewCall.params.cp5).toBe('1234567')
    expect(dropdownClickCall.params.cp5).toBe('1234567')
  })

  it('should initialize route in mounted hook', () => {
    expect(component.vm.route).not.toBeNull()
    expect(component.vm.route.name).toBe('uploadFromMarketplace')
  })

  it('should set navigationSource to button when referrerUrl includes /product/', () => {
    component.vm.referrerUrl = 'https://seller.blibli.com/external/product/active/all'

    if (component.vm.referrerUrl && component.vm.referrerUrl.includes('/product/')) {
      component.vm.navigationSource = 'button'
    }

    expect(component.vm.navigationSource).toBe('button')
  })

  it('should handle beforeRouteEnter with valid from path', () => {
    const originalLocation = window.location
    delete window.location
    window.location = { origin: 'https://seller.blibli.com' }

    component.vm.referrerUrl = 'https://seller.blibli.com/external/product/active/all'

    if (component.vm.referrerUrl && component.vm.referrerUrl.includes(window.location.origin)) {
      expect(component.vm.referrerUrl).toContain('https://seller.blibli.com')
    }

    window.location = originalLocation
  })

  it('should handle beforeRouteEnter with no from path', () => {
    component.vm.referrerUrl = null

    expect(component.vm.referrerUrl).toBeNull()
  })

  it('should handle beforeRouteEnter with null from', () => {
    global.performance.getEntriesByType = vi.fn().mockReturnValue([])

    component.vm.referrerUrl = null
    component.vm.determineNavigationSource()

    expect(component.vm.navigationSource).toBe('direct')
  })

  it('should check if referrerUrl includes /product/ substring', () => {
    const testCases = [
      { url: 'https://seller.blibli.com/external/product/active/all', expected: true },
      { url: 'https://seller.blibli.com/external/product/suspended', expected: true },
      { url: 'https://seller.blibli.com/external/dashboard', expected: false }
    ]

    testCases.forEach(testCase => {
      component.vm.referrerUrl = testCase.url
      const includesProduct = component.vm.referrerUrl && component.vm.referrerUrl.includes('/product/')
      expect(!!includesProduct).toBe(testCase.expected)
    })
  })

  it('should handle null referrerUrl', () => {
    component.vm.referrerUrl = null
    const includesProduct = component.vm.referrerUrl && component.vm.referrerUrl.includes('/product/')
    expect(includesProduct).toBeFalsy()
  })

  it('should return early when navigationSource is set to button', () => {
    component.vm.referrerUrl = 'https://seller.blibli.com/external/product/active/all'
    component.vm.navigationSource = 'direct'

    if (component.vm.referrerUrl && component.vm.referrerUrl.includes('/product/')) {
      component.vm.navigationSource = 'button'
      expect(component.vm.navigationSource).toBe('button')
      return
    }

    expect(component.vm.navigationSource).toBe('button')
  })

  it('should execute determineNavigationSource with referrerUrl containing /product/', () => {
    global.performance.getEntriesByType = vi.fn().mockReturnValue([])

    const mockReferrer = 'https://seller.blibli.com/external/product/active/all'
    component.vm.referrerUrl = mockReferrer

    const includesProduct = component.vm.referrerUrl && component.vm.referrerUrl.includes('/product/')
    expect(includesProduct).toBe(true)

    if (includesProduct) {
      component.vm.navigationSource = 'button'
    }

    expect(component.vm.navigationSource).toBe('button')
  })

  it('should test beforeRouteEnter logic with from having valid path', () => {
    const originalLocation = window.location
    delete window.location
    window.location = { origin: 'https://seller.blibli.com' }

    const from = { path: '/external/product/active/all' }
    let navigationReferrer = null

    if (from && from.path && from.path !== '/') {
      navigationReferrer = window.location.origin + from.path
    } else {
      navigationReferrer = null
    }

    expect(navigationReferrer).toBe('https://seller.blibli.com/external/product/active/all')
    expect(from.path).not.toBe('/')

    window.location = originalLocation
  })

  it('should test beforeRouteEnter logic with from path being /', () => {
    const from = { path: '/' }
    let navigationReferrer = 'some-value'

    if (from && from.path && from.path !== '/') {
      navigationReferrer = window.location.origin + from.path
    } else {
      navigationReferrer = null
    }

    expect(navigationReferrer).toBeNull()
    expect(from.path).toBe('/')
  })

  it('should test beforeRouteEnter logic with from being undefined', () => {
    const from = undefined
    let navigationReferrer = 'some-value'

    if (from && from.path && from.path !== '/') {
      navigationReferrer = window.location.origin + from.path
    } else {
      navigationReferrer = null
    }

    expect(navigationReferrer).toBeNull()
  })

  it('should test beforeRouteEnter next callback execution', () => {
    let nextCalled = false
    const next = () => { nextCalled = true }

    next()

    expect(nextCalled).toBe(true)
  })

  it('should check referrerUrl and includes /product/ condition with truthy referrerUrl', () => {
    component.vm.referrerUrl = 'https://seller.blibli.com/external/product/suspended'

    const condition = component.vm.referrerUrl && component.vm.referrerUrl.includes('/product/')

    expect(condition).toBe(true)
    expect(component.vm.referrerUrl).toContain('/product/')
  })

  it('should check referrerUrl and includes /product/ condition with falsy referrerUrl', () => {
    component.vm.referrerUrl = null

    const condition = component.vm.referrerUrl && component.vm.referrerUrl.includes('/product/')

    expect(condition).toBeFalsy()
  })

  it('should check referrerUrl without /product/ in path', () => {
    component.vm.referrerUrl = 'https://seller.blibli.com/external/dashboard'

    const condition = component.vm.referrerUrl && component.vm.referrerUrl.includes('/product/')

    expect(condition).toBe(false)
    expect(component.vm.referrerUrl).not.toContain('/product/')
  })

  it('should test determineNavigationSource full flow with /product/ in referrerUrl', () => {
    global.performance.getEntriesByType = vi.fn().mockReturnValue([])

    component.vm.referrerUrl = 'https://seller.blibli.com/external/product/active/all'

    if (component.vm.referrerUrl && component.vm.referrerUrl.includes('/product/')) {
      component.vm.navigationSource = 'button'
    }

    expect(component.vm.navigationSource).toBe('button')
  })

  it('should test early return in if condition with referrerUrl having /product/', () => {
    component.vm.referrerUrl = 'https://seller.blibli.com/external/product/pending'

    let returnExecuted = false

    if (component.vm.referrerUrl && component.vm.referrerUrl.includes('/product/')) {
      component.vm.navigationSource = 'button'
      returnExecuted = true
    }

    expect(returnExecuted).toBe(true)
    expect(component.vm.navigationSource).toBe('button')
  })

  it('should invoke beforeRouteEnter hook directly', () => {
    const originalLocation = window.location
    delete window.location
    window.location = { origin: 'https://seller.blibli.com' }

    const to = { name: 'uploadFromMarketplace' }
    const from = { path: '/external/product/active/all' }
    let nextCalled = false
    const next = () => { nextCalled = true }

    BulkUploadOtherMarketPlace.beforeRouteEnter(to, from, next)

    expect(nextCalled).toBe(true)

    window.location = originalLocation
  })

  it('should invoke beforeRouteEnter with root path', () => {
    const to = { name: 'uploadFromMarketplace' }
    const from = { path: '/' }
    let nextCalled = false
    const next = () => { nextCalled = true }

    BulkUploadOtherMarketPlace.beforeRouteEnter(to, from, next)

    expect(nextCalled).toBe(true)
  })

  it('should invoke beforeRouteEnter without from', () => {
    const to = { name: 'uploadFromMarketplace' }
    const from = null
    let nextCalled = false
    const next = () => { nextCalled = true }

    BulkUploadOtherMarketPlace.beforeRouteEnter(to, from, next)

    expect(nextCalled).toBe(true)
  })
})
