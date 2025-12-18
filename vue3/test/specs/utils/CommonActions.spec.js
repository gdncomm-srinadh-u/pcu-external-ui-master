import { vitest, expect, vi } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'

import { useCommonStore } from '@vue3/store/module/common-store'
import { flow1Store } from '@vue3/store/module/flow1-store'

// import { createTestingPinia } from '@pinia/testing'
import commonActions from '@vue3/utils/common-actions.js'
import productScoringRules from '@vue3/app-constants/product-scoring-rules.js'
import { JSDOM } from 'jsdom'

import i18n from '@vue3/i18n'
import { setActivePinia, createPinia } from 'pinia'

setActivePinia(createPinia())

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

var sweetAlert = {
  show: true,
  type: 'success',
  title: null,
  text: null,
  showCancelBtn: true,
  cancelBtnText: null,
  cancelBtnFn: null,
  confirmBtnText: null,
  confirmBtnFn: null,
  showLink: false,
  linkText: null,
  linkFn: null
}

describe('common-actions.js', () => {
  let component
  beforeEach(() => {
    component = shallowMount(commonActions, {
      mocks: {
        preventDefault: () => false,
        $toast: {
          open: vi.fn()
        }
      },
      i18n,
      // global: {
      //   plugins: [
      //     [createTestingPinia()],
      //   ]
      // }
    })
    component.vm.$eventManager = {
      emit: vi.fn()
    }
    window.open = vi.fn()
    vitest.resetModules()
    vitest.clearAllMocks()
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.runOnlyPendingTimers()
    vi.useRealTimers()
  })

  it('action resetSweetAlert', () => {
    const store = useCommonStore()
    store.setSweetALertVal(sweetAlert)
    commonActions.resetSweetAlert()
    expect(store.sweetAlert.show).toEqual(false)
    expect(store.sweetAlert.type).toEqual(null)
    expect(component.vm.mounted).toEqual(undefined)
  })

  it('action resetToaster', () => {
    var toaster = {
      show: true,
      type: 'success',
      text: 'success message'
    }
    useCommonStore().mutateToaster(toaster)
    commonActions.resetToaster()
    expect(useCommonStore().sweetAlert.show).toEqual(false)
    expect(useCommonStore().sweetAlert.type).toEqual(null)
  })

  it('action showToaster', () => {
    var toast = {
      show: true,
      type: null,
      text: null
    }
    const store = useCommonStore()
    store.toaster = toast
    commonActions.showToaster('error', 'error message')
    expect(useCommonStore().getToaster.show).toEqual(true)
    vi.useFakeTimers()
    commonActions.resetToaster()
    expect(useCommonStore().getNewToaster.show).toEqual(false)
    vi.runAllTimers()
  })

  it('action showNewToaster', () => {
    var toast = {
      show: true,
      type: null,
      text: null
    }
    const store = useCommonStore()
    store.mutateNewToaster(toast)
    commonActions.showNewToaster('error', 'error message')
    expect(useCommonStore().getNewToaster.show).toEqual(true)
    vi.useFakeTimers()
    vi.runAllTimers()
  })

  it('action showSweetAlertsForStep3', () => {
    commonActions.showSweetAlertsForStep3('message')
  })

  it('action cartesianProduct', () => {
    let arr = [[2, 3], [4, 5]]
    commonActions.cartesianProduct(arr)
  })

  it('action scrollToTop', () => {
    const dom = new JSDOM()
    global.document = dom.window.document
    global.window = dom.window
    // global.scrollTo = vi.fn()
    global.window.window.scrollTo = vi.fn()
    document.cookie = document.cookie = 'Static-Base-Url="https://static-uata.gdn-app.com"'
    commonActions.scrollToTop()
  })

  it('action categoryConversion', () => {
    let item = {
      'name': 'Warna',
      'nameEnglish': 'color',
      'description': 'Warna',
      'descriptionEnglish': 'Color variant'
    }
    commonActions.categoryConversion(item)
  })

  it('action isColorAttrPresent', () => {
    commonActions.isColorAttrPresent()
  })

  it('action isColorAttrPresent', () => {
    let item = [{
      'name': 'Warna',
      'nameEnglish': 'color',
      'description': 'Warna',
      'descriptionEnglish': 'Color variant'
    }]
    flow1Store().mutateProductItemAttrData(item)
    commonActions.isColorAttrPresent()
  })

  it('action restrictedKeys', () => {
    let event = {
      keyCode: 123,
      'preventDefault': function () {}
    }
    commonActions.restrictedKeys(event)
  })

  it('action resetProductData', () => {
    commonActions.resetProductData()
  })

  it('action resetProductData', () => {
    const duplicateProduct = flow1Store()
    duplicateProduct.isDuplicateProduct = true
    commonActions.resetProductData(true)
    expect(flow1Store().getIsDuplicateProduct).toBe(true)
  })

  it('action attributeConversion with key name', () => {
    let key = 'name'
    let item = {
      'name': 'Warna',
      'nameEnglish': 'color',
      'description': 'Warna',
      'descriptionEnglish': 'Color variant'
    }
    expect(commonActions.attributeConversion(key, item)).toEqual('Warna')
  })

  it('action attributeConversion with key description', () => {
    let key = 'description'
    let item = {
      'name': 'Warna',
      'nameEnglish': 'color',
      'description': 'Warna',
      'descriptionEnglish': 'Color variant'
    }
    expect(commonActions.attributeConversion(key, item)).toEqual('Warna')
  })

  it('action attributeConversion with key description and lang is english', () => {
    i18n.global.locale.value = 'en'
    let key = 'description'
    let item = {
      'name': 'Warna',
      'nameEnglish': 'color',
      'description': 'Warna',
      'descriptionEnglish': 'Color variant'
    }
    expect(commonActions.attributeConversion(key, item)).toEqual('Color variant')
  })

  it('action attributeConversion with key name', () => {
    let key = 'name'
    let item = {
      'name': 'Warna',
      'nameEnglish': 'color',
      'description': 'Warna',
      'descriptionEnglish': 'Color variant'
    }
    expect(commonActions.attributeConversion(key, item)).toEqual('color')
  })

  it('action categoryConversion', () => {
    let item = {
      'name': 'Warna',
      'nameEnglish': 'color',
      'description': 'Warna',
      'descriptionEnglish': 'Color variant'
    }
    commonActions.categoryConversion(item)
  })

  it('action attributeConversion with key description and lang is english without nameEnglish', () => {
    let key = 'description'
    let item = {
      'name': 'Warna',
      'description': 'Warna'
    }
    expect(commonActions.attributeConversion(key, item)).toEqual('Warna')
  })

  it('action attributeConversion with key name without nameEnglish', () => {
    let key = 'name'
    let item = {
      'name': 'Warna',
      'description': 'Warna',
      'descriptionEnglish': 'Color variant'
    }
    expect(commonActions.attributeConversion(key, item)).toEqual('Warna')
  })

  it('action categoryConversion without nameEnglish', () => {
    let item = {
      'name': 'Warna',
      'description': 'Warna',
      'descriptionEnglish': 'Color variant'
    }
    commonActions.categoryConversion(item)
  })

  it('setStepsValidationObj', () => {
    let step = {}
    let validationObj = {}
    commonActions.setStepsValidationObj(step, validationObj)
  })

  it('convertToNum', () => {
    let val = '122'
    commonActions.convertToNum(val)
  })

  it('convertToNum', () => {
    let val = 12
    commonActions.convertToNum(val)
  })

  it('action restrictedKeys with key code 91', () => {
    let event = {
      charCode: 91,
      'preventDefault': function () {}
    }
    commonActions.restrictedKeys(event)
  })

  it('action restrictedKeys with key code 125', () => {
    let event = {
      charCode: 125,
      'preventDefault': function () {}
    }
    commonActions.restrictedKeys(event)
  })

  it('action restrictedKeys with key code 93', () => {
    let event = {
      charCode: 93,
      'preventDefault': function () {}
    }
    commonActions.restrictedKeys(event)
  })

  it('action restrictedKeys with key code 40', () => {
    let event = {
      charCode: 40,
      'preventDefault': function () {}
    }
    commonActions.restrictedKeys(event)
  })

  it('action restrictedKeys with key code 41', () => {
    let event = {
      charCode: 41,
      'preventDefault': function () {}
    }
    commonActions.restrictedKeys(event)
  })

  it('action restrictedKeys with key code 94', () => {
    let event = {
      charCode: 94,
      'preventDefault': function () {}
    }
    commonActions.restrictedKeys(event)
  })

  it('action restrictedKeys with key code 58', () => {
    let event = {
      charCode: 58,
      'preventDefault': function () {}
    }
    commonActions.restrictedKeys(event)
  })

  it('action restrictedKeys with key code 219', () => {
    let event = {
      charCode: 219,
      'preventDefault': function () {}
    }
    commonActions.restrictedKeys(event)
  })

  it('action restrictedKeys with key code 221', () => {
    let event = {
      charCode: 221,
      'preventDefault': function () {}
    }
    commonActions.restrictedKeys(event)
  })

  it('action restrictedKeys with key code 57', () => {
    let event = {
      charCode: 57,
      'preventDefault': function () {}
    }
    commonActions.restrictedKeys(event)
  })

  it('action restrictedKeys with key code 48', () => {
    let event = {
      charCode: 48,
      'preventDefault': function () {}
    }
    commonActions.restrictedKeys(event)
  })

  it('action restrictedKeys with key code 54', () => {
    let event = {
      charCode: 54,
      'preventDefault': function () {}
    }
    commonActions.restrictedKeys(event)
  })

  it('action restrictedKeys with key code 186', () => {
    let event = {
      charCode: 186,
      'preventDefault': function () {}
    }
    commonActions.restrictedKeys(event)
  })

  it('action restrictedKeys with key code 186', () => {
    let event = {
      charCode: 0,
      'preventDefault': function () {}
    }
    commonActions.restrictedKeys(event)
  })

  it('getImgPath with active false', () => {
    commonActions.getImgPath('appleNew', false)
  })

  it('getDataFromCookie if key is null', () => {
    expect(commonActions.getDataFromCookie()).toBeUndefined()
  })

  it('decodeDescription', () => {
    commonActions.decodeDescription()
  })

  it('createHash', () => {
    commonActions.createHash('')
  })

  it('debounce', () => {
    vi.useFakeTimers()
    const callOnDebounce = vi.fn()
    const debounce = commonActions.debounce(callOnDebounce, 0)
    setTimeout(() => {
      debounce()
    }, 100)
    vi.runAllTimers()
  })

  it('getConvertedPrice for lang en', () => {
    expect(commonActions.getConvertedPrice(10)).toEqual('10')
  })

  it('getConvertedPrice for lang in', () => {
    expect(commonActions.getConvertedPrice(10)).toEqual('10')
  })

  it('getUserDetails', () => {
    const userDetail = useCommonStore()
    expect(userDetail.userData).toBeUndefined()
  })

  it('formatPeriod', () => {
    const promo = {startDate: '10-29-2021', endDate: '11-29-2021'}
    expect(['10/29/2021 - 11/29/2021', '29/10/2021 - 29/11/2021']).toContain(commonActions.formatPeriod(promo))
  })

  it('showCannotUploadProductPopUp without onboarding fields', () => {
    let userDetail = {
      'customFields': {
        'type': 'VENDOR'
      }
    }
    const store = useCommonStore()
    useCommonStore().userDetails = userDetail
    expect(commonActions.showCannotUploadProductPopUp()).toEqual(false)
  })
  it('showCannotUploadProductPopUp wit onboarding fields and pickuppoint is not filled', () => {
    let userDetail = {
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'onboardingSteps': ['PICKUP-POINT']
      }
    }
    const store = useCommonStore()
    useCommonStore().userDetails = userDetail
    expect(commonActions.showCannotUploadProductPopUp()).toEqual(true)
  })
  it('showCannotUploadProductPopUp wit onboarding fields and pickuppoint is not filled', () => {
    let userDetail = {
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'onboardingSteps': ['PAYMENT-AND-LEGAL']
      }
    }
    const store = useCommonStore()
    useCommonStore().userDetails = userDetail
    expect(commonActions.showCannotUploadProductPopUp()).toEqual(true)
  })

  it('showCannotUploadProductPopUp wit onboarding fields and payment legal is in progress', () => {
    let userDetail = {
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'postliveStatus': 'LEGAL_REVIEW'
      }
    }
    const store = useCommonStore()
    useCommonStore().userDetails = userDetail
    expect(commonActions.showCannotUploadProductPopUp()).toEqual(true)
  })

  it('showCannotUploadProductPopUp wit onboarding process done', () => {
    let userDetail = {
      'customFields': {
        'onboardingStatus': null,
        'postliveStatus': 'APPROVED'
      }
    }
    const store = useCommonStore()
    useCommonStore().userDetails = userDetail
    expect(commonActions.showCannotUploadProductPopUp()).toEqual(false)
  })
  it('resetScoring', () => {
    commonActions.resetScoring()
    expect(productScoringRules.totalProductScore).toEqual(0)
  })
  it('imageUpload', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['Firefox'] // customized user agent
    })
    window.tinyMCE = {
      execCommand: function () {}
    }
    expect(commonActions.uploadLocalImage()).toBeUndefined()
  })
  it('imageUpload', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['Chrome'] // customized user agent
    })
    window.tinyMCE = {
      execCommand: function () {}
    }
    expect(commonActions.uploadLocalImage()).toBeUndefined()
  })
  it('pasteHandler', () => {
    global.window.clipboardData = {}
    expect(commonActions.pasteHandler({msConvertURL: false})).toBeUndefined()
  })
  it('pasteHandler', () => {
    global.window.clipboardData = {item: {type: 'image'}}
    expect(commonActions.pasteHandler({msConvertURL: false})).toBeUndefined()
  })
  it('pasteHandler', () => {
    global.window.clipboardData = {item: {type: 'text'}}
    expect(commonActions.pasteHandler({msConvertURL: false})).toBeUndefined()
  })
  it('pasteHandler without any data', () => {
    global.window.clipboardData = null
    expect(commonActions.pasteHandler({msConvertURL: false})).toBeUndefined()
  })
  it('pasteHandler', () => {
    const event = {
      clipboardData: {items: {type: 'text'}},
      msConvertURL: false
    }
    expect(commonActions.pasteHandler(event)).toBeUndefined()
  })
  it('pasteHandler', () => {
    const event = {
      clipboardData: {items: [{type: 'image'}], files: [{name: 'abc.png'}]},
      msConvertURL: true
    }
    expect(commonActions.pasteHandler(event)).toBeUndefined()
  })
  it('pasteHandler', () => {
    const event = {
      clipboardData: {items: [{type: 'text'}], files: [{name: 'abc.png'}]},
      msConvertURL: false
    }
    expect(commonActions.pasteHandler(event)).toBeUndefined()
  })
  it('pasteHandler', () => {
    const event = {
      clipboardData: {items: [{type: 'image'}], files: []},
      msConvertURL: true
    }
    expect(commonActions.pasteHandler(event)).toBeUndefined()
  })
  it('pasteHandler', () => {
    const event = {
      clipboardData: {item: {type: 'image'}},
      msConvertURL: false
    }
    expect(commonActions.pasteHandler(event)).toBeUndefined()
  })
  it('compareName', () => {
    expect(commonActions.compareName('Long dress ab cd', 'Long dress cd ab')).toBe(true)
    expect(commonActions.compareName('Long dress ab', 'Long dress cdef abcd')).toBe(false)
    expect(commonActions.compareName('Long dress ab', 'Long dress ab')).toBe(true)
    expect(commonActions.compareName('Long dress ab')).toBe(false)
  })

  it('getDateByFormatWithoutTime', () => {
    expect(commonActions.getDateByFormatWithoutTime('', 'DD-MM/YYYY')).toEqual('-')
  })

  it('getDateByFormatWithoutTime', () => {
    expect(['29-07-2021', '28-07-2021']).toContain(commonActions.getDateByFormatWithoutTime(1627491600000))
  })

  it('getDateByFormatWithoutTime', () => {
    expect(['29-07/2021', '28-07/2021']).toContain(commonActions.getDateByFormatWithoutTime(1627491600000, 'DD-MM/YYYY'))
  })

  it('getDateByFormatWithoutTime', () => {
    expect(['29/07/2021', '28/07/2021']).toContain(commonActions.getDateByFormatWithoutTime(new Date(1627491600000), 'DD/MM/YYYY'))
  })

  it('showApiFailureToaster', () => {
    expect(commonActions.showApiFailureToaster({$root: {$emit: function () {}}}, {body: {errorMessage: 'Something went wrong'}})).toBeUndefined()
  })

  it('getDate with date first', () => {
    expect(['28/07/2021 22:30:00', '29/07/2021 00:00:00']).toContain(commonActions.getDate(1627491600000, true))
  })

  it('getDate with month first', () => {
    expect(['07/28/2021 22:30:00', '07/29/2021 00:00:00']).toContain(commonActions.getDate(1627491600000, false))
  })

  it('getDateAndTime with date first', () => {
    expect(commonActions.getDateAndTime(1627491600000).date).toMatch(/07\/28\/2021|07\/29\/2021/)
  })

  it('redirectToPage', () => {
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
    vi.useFakeTimers()
    component.vm.$eventManager = {
      emit: vi.fn()
    }
    expect(commonActions.redirectToPage('pageURL', true, component.vm)).toBeUndefined()
    vi.runAllTimers()
  })

  it('emitSFSEvent', () => {
    global.window.__global_libs = {Web: {WebUtils: {
      WebUtils: {getEventManager: vi.fn()}
    }}}
    commonActions.emitSFSEvent()
    commonActions.emitSFSEvent(component.vm, 'PRODUCT_CREATE')
  })

  it('isFbbSeller', () => {
    const businessPartner = {
      activated: true,
      activationDate: null,
      businessPartnerCode: 'TOQ-15120',
      businessPartnerName: 'Toko QA TD',
      businessPartnerType: '1',
      id: '56931bd2e4b04e69cd0759a7',
      markForDelete: false,
      merchantStatus: 'ACTIVE',
      company: {
        merchantDeliveryType: 'PICKUP',
        merchantType: 'CC'
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    const businessPartnerDetail = useCommonStore()
    businessPartnerDetail.businessPartner = businessPartner
    businessPartnerDetail.featureSwitchData = {multiPickupPointEnabled: true}
    expect(commonActions.isFbbSeller()).toBeTruthy()
  })
  it('callTrackersForAppOnPageStart for ios', () => {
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
    navigator.__defineGetter__('userAgent', function () {
      return ['SellerIOS']
    })
    commonActions.getDeviceTypeForPdpView()
    expect(commonActions.callTrackersForAppOnPageStart()).toBeUndefined()
  })
  it('callTrackersForAppOnPageStart for mobileWeb', () => {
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
    navigator.__defineGetter__('userAgent', function () {
      return ['iPhone']
    })
    commonActions.getDeviceTypeForPdpView()
    expect(commonActions.callTrackersForAppOnPageStart()).toBeUndefined()
  })
  it('callTrackersForAppOnComponentLoad for ios', () => {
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
    navigator.__defineGetter__('userAgent', function () {
      return ['SellerIOS']
    })
    commonActions.getDeviceTypeForPdpView()
    expect(commonActions.callTrackersForAppOnComponentLoad()).toBeUndefined()
  })
  it('callTrackersForAppOnComponentLoad for mobileWeb', () => {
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
    navigator.__defineGetter__('userAgent', function () {
      return ['iPhone']
    })
    commonActions.getDeviceTypeForPdpView()
    expect(commonActions.callTrackersForAppOnComponentLoad()).toBeUndefined()
  })

  it('isBfbSeller', () => {
    const businessPartner = {
      activated: true,
      activationDate: null,
      businessPartnerCode: 'TOQ-15120',
      businessPartnerName: 'Toko QA TD',
      businessPartnerType: '1',
      id: '56931bd2e4b04e69cd0759a7',
      markForDelete: false,
      merchantStatus: 'ACTIVE',
      company: {
        merchantDeliveryType: 'PICKUP',
        merchantType: 'CC',
        salesChannel: ['BLIBLI FOR BUSINESS', 'BLIBLI']
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    const businessPartnerDetail = useCommonStore()
    businessPartnerDetail.businessPartner = businessPartner
    expect(commonActions.isB2bSeller()).toBeTruthy()
  })
  it('isOnlyB2bSeller', () => {
    const businessPartner = {
      activated: true,
      activationDate: null,
      businessPartnerCode: 'TOQ-15120',
      businessPartnerName: 'Toko QA TD',
      businessPartnerType: '1',
      id: '56931bd2e4b04e69cd0759a7',
      markForDelete: false,
      merchantStatus: 'ACTIVE',
      company: {
        merchantDeliveryType: 'PICKUP',
        merchantType: 'CC',
        salesChannel: ['BLIBLI FOR BUSINESS']
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    const businessPartnerDetail = useCommonStore()
    businessPartnerDetail.businessPartner = businessPartner
    expect(commonActions.isOnlyB2bSeller()).toBeTruthy()
  })
  it('isOnlyB2bSeller else', () => {
    const businessPartner = {
      activated: true,
      activationDate: null,
      businessPartnerCode: 'TOQ-15120',
      businessPartnerName: 'Toko QA TD',
      businessPartnerType: '1',
      id: '56931bd2e4b04e69cd0759a7',
      markForDelete: false,
      merchantStatus: 'ACTIVE',
      company: {
        merchantDeliveryType: 'PICKUP',
        merchantType: 'CC'
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    expect(commonActions.isOnlyB2bSeller()).toBeFalsy()
  })
  it('checkBundlingEligible', () => {
    const businessPartner = {
      activated: true,
      activationDate: null,
      businessPartnerCode: 'TOQ-15120',
      businessPartnerName: 'Toko QA TD',
      businessPartnerType: '1',
      id: '56931bd2e4b04e69cd0759a7',
      markForDelete: false,
      merchantStatus: 'ACTIVE',
      company: {
        merchantDeliveryType: 'PICKUP',
        merchantType: 'TD'
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    const businessPartnerDetail = useCommonStore()
    businessPartnerDetail.businessPartner = businessPartner
    businessPartnerDetail.featureSwitchData = {productBundlingEnabled: true, productBundlingEligibleMerchants: 'TD'}
    expect(commonActions.checkBundlingEligible()).toBeTruthy()
  })
  it('convertScientificNumberToNumber', () => {
    expect(commonActions.convertScientificNumberToNumber(1.23e-5)).toBe(0.0000123)
    expect(commonActions.convertScientificNumberToNumber(3.5e+10)).toBe(35000000000)
    expect(commonActions.convertScientificNumberToNumber(9.876e-3)).toBe(0.009876)
    expect(commonActions.convertScientificNumberToNumber(2.5e+3)).toBe(2500)
    expect(commonActions.convertScientificNumberToNumber(6.78e+25)).toBe('67800000000000000000000000')
    expect(commonActions.convertScientificNumberToNumber(3.21e-20)).toBe('0.0000000000000000000321')
  })
  it('convertDateToTimeStamp', () => {
    expect([1636655400000, 1636650000000]).toContain(commonActions.convertDateToTimeStamp('12/11/2021'))
  })
  it('bulkTemplateInfo1', () => {
    i18n.global.locale.value = 'en'
    const commonStore = useCommonStore()
    const JsonTemplate = "{ \"version\": \"1.1\", \"en\": \"You can now add variant images separately.\", \"id\": \"Sekarang Anda bisa menambah varian foto secara terpisah.\" }"
    commonStore.featureSwitchData = {bulkExcelVersioningDescription: JsonTemplate}
    const bulkTemplateInfoResult = commonActions.bulkTemplateInfo()
    expect(bulkTemplateInfoResult.description).toBe('You can now add variant images separately.')
    expect(bulkTemplateInfoResult.version).toBe("1.1")
  })
  it('bulkTemplateInfo', () => {
    i18n.global.locale.value = 'id'
    const commonStore = useCommonStore()
    const JsonTemplate = "{ \"version\": \"1.1\", \"en\": \"You can now add variant images separately.\", \"id\": \"Sekarang Anda bisa menambah varian foto secara terpisah.\" }"
    commonStore.featureSwitchData = {bulkExcelVersioningDescription: JsonTemplate}
    const bulkTemplateInfoResult = commonActions.bulkTemplateInfo()
    expect(bulkTemplateInfoResult.description).toBe('Sekarang Anda bisa menambah varian foto secara terpisah.')
    expect(bulkTemplateInfoResult.version).toBe("1.1")
  })
  it('formScheduleInfo', () => {
    i18n.global.locale.value = 'en'
    expect(commonActions.formScheduleInfo({startDateTime: 3798620520000, endDateTime: 3798966120000}, {startDateTime: 3798620520000, endDateTime: 3798966540000})).toMatch(/Online for shipping on 16 May 2090, 17:52|Online for shipping on 16 May 2090, 19:22/) //case 12, 13 - online on if case
    expect(commonActions.formScheduleInfo({startDateTime: 1716208140000, endDateTime: 3798966540000}, {startDateTime: 1716208140000, endDateTime: 3798966120000})).toMatch(/Online for shipping until 20 May 2090, 17:52|Online for shipping until 20 May 2090, 19:22/) //case 12, 13 - else if case
    expect(commonActions.formScheduleInfo({startDateTime: 1716208140000, endDateTime: 3798966120000}, {startDateTime: 1716208140000, endDateTime: 3798966540000})).toMatch(/Online for shipping until 20 May 2090, 17:52|Online for shipping until 20 May 2090, 19:22/) //case 12, 13 - else if case
    expect(commonActions.formScheduleInfo({startDateTime: 1716208140000, endDateTime: 3798966540000}, {startDateTime: 1716208140000, endDateTime: 1718349093307})).toMatch(/Buyable for shipping until 20 May 2090, 17:59|Buyable for shipping until 20 May 2090, 19:29/) //case 12, 13 - else
    expect(commonActions.formScheduleInfo({startDateTime: 1716208140000, endDateTime: 1718349093307}, {startDateTime: 1716208140000, endDateTime: 3798966120000})).toMatch(/Displayed for shipping until 20 May 2090, 17:52|Displayed for shipping until 20 May 2090, 19:22/) //case 12, 13 - else
    expect(commonActions.formScheduleInfo({startDateTime: 3798620520000, endDateTime: 3798966120000}, {startDateTime: 3798620520000, endDateTime: 3798966120000})).toMatch(/Online for shipping on 16 May 2090, 17:52|Online for shipping on 16 May 2090, 19:22/) //case 7 - online on
    expect(commonActions.formScheduleInfo({startDateTime: 3798620520000, endDateTime: 3798966120000}, {startDateTime: 3798620520000, endDateTime: 3798966120000})).toMatch(/Online for shipping on 16 May 2090, 17:52|Online for shipping on 16 May 2090, 19:22/) //case 7 - online on
    expect(commonActions.formScheduleInfo({startDateTime: 1716121140000, endDateTime: 3798966120000}, {startDateTime: 1716121140000, endDateTime: 3798966120000})).toMatch(/Online for shipping until 20 May 2090, 17:52|Online for shipping until 20 May 2090, 19:22/) //case 7 - online on
    expect(commonActions.formScheduleInfo({startDateTime: 3798620520000, endDateTime: 3798966120000}, {})).toMatch(/Buyable for shipping on 16 May 2090, 17:52|Buyable for shipping on 16 May 2090, 19:22/) // only buyable on
    expect(commonActions.formScheduleInfo({startDateTime: 1715776200000, endDateTime: 3798966120000}, {})).toMatch(/Buyable for shipping until 20 May 2090, 17:52|Buyable for shipping until 20 May 2090, 19:22/) // only buyable until
    expect(commonActions.formScheduleInfo({}, {startDateTime: 3798620520000, endDateTime: 3798966120000})).toMatch(/Displayed for shipping on 16 May 2090, 17:52|Displayed for shipping on 16 May 2090, 19:22/) // only display on
    expect(commonActions.formScheduleInfo({}, {startDateTime: 1715776200000, endDateTime: 3798966120000})).toMatch(/Displayed for shipping until 20 May 2090, 17:52|Displayed for shipping until 20 May 2090, 19:22/) // only display until
    expect(commonActions.formScheduleInfo({}, {})).toBe('');  // else case in formScheduleInfo
    expect(commonActions.formScheduleInfo({startDateTime: 3798620520000, endDateTime: 3798966120000}, {startDateTime: 3798706920000, endDateTime: 3798966120000})).toMatch(/Buyable for shipping on 16 May 2090, 17:52|Buyable for shipping on 16 May 2090, 19:22/)
    expect(commonActions.formScheduleInfo({startDateTime: 3798706920000, endDateTime: 3798966120000}, {startDateTime: 3798620520000, endDateTime: 3798966120000})).toMatch(/Displayed for shipping on 16 May 2090, 17:52|Displayed for shipping on 16 May 2090, 19:22/)
    expect(commonActions.formScheduleInfo({startDateTime: 1715864613016, endDateTime: 3798966120000}, {startDateTime: 3798966120001, endDateTime: 3798966120000})).toMatch(/Buyable for shipping until 20 May 2090, 17:52|Buyable for shipping until 20 May 2090, 19:22/)
    expect(commonActions.formScheduleInfo({startDateTime: 3798966120001, endDateTime: 3798966120000}, {startDateTime: 1715864613016, endDateTime: 3798966120000})).toMatch(/Displayed for shipping until 20 May 2090, 17:52|Displayed for shipping until 20 May 2090, 19:22/)
    expect(commonActions.formScheduleInfo({startDateTime: 1715864613016, endDateTime: 3798966120000}, {startDateTime: 3798620520000, endDateTime: 3798966110000})).toMatch(/Buyable for shipping until 16 May 2090, 17:52|Buyable for shipping until 16 May 2090, 19:22/) 
    expect(commonActions.formScheduleInfo({startDateTime: 1715864897328, endDateTime: 1715864994238}, {startDateTime: 3798706920000, endDateTime: 3798966120000})).toMatch(/Displayed for shipping on 17 May 2090, 17:52|Displayed for shipping on 17 May 2090, 19:22/)
    expect(commonActions.formScheduleInfo({startDateTime: 3798706920000, endDateTime: 3798966120000}, {startDateTime: 1715864897328, endDateTime: 1715864994238})).toMatch(/Buyable for shipping on 17 May 2090, 17:52|Buyable for shipping on 17 May 2090, 19:22/)
    expect(commonActions.formScheduleInfo({startDateTime: 1715864897328, endDateTime: 1715864994237}, {startDateTime: 1715864994238, endDateTime: 3798966120000})).toMatch(/Displayed for shipping until 20 May 2090, 17:52|Displayed for shipping until 20 May 2090, 19:22/)
    expect(commonActions.formScheduleInfo({startDateTime: 1715864897328, endDateTime: 1715864994238}, {startDateTime: 1715864994237, endDateTime: 3798966120000})).toMatch(/Buyable for shipping until 16 May 2024, 18:39|Buyable for shipping until 16 May 2024, 20:09/)
    expect(commonActions.formScheduleInfo({startDateTime: 1715864994237, endDateTime: 3798966120000}, {startDateTime: 1715864897328, endDateTime: 1715864994238})).toMatch(/Displayed for shipping until 16 May 2024, 18:39|Displayed for shipping until 16 May 2024, 20:09/)
  })
  it('bothDateCombinationScheduleInfo 2c', () => {
    expect(commonActions.bothDateCombinationScheduleInfo({online: 'Online', on: 'On', buyable: 'Buyable', until: 'Until', displayed: 'Displayed'}, 3798944340000, {startDateTime: 3798620520000, endDateTime: 3798966120000}, {startDateTime: 3798879540000, endDateTime: 3798966120000}, false)).toMatch(/Online for shipping Until 20 May 2090, 17:52|Online for shipping Until 20 May 2090, 19:22/)
  })
  it('isL5Accessible case 1', () => {
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'onboardingSteps': ['PAYMENT-AND-LEGAL']
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }],
      'modes': ['STORE', 'INTERNAL'],
      'pickupPoints': []
    }
    useCommonStore().userDetails = userDetails
    expect(commonActions.isL5Accessible('ABC-123')).toBeTruthy()
  })

  it('isL5Accessible case 2', () => {
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'onboardingSteps': ['PAYMENT-AND-LEGAL']
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }],
      'modes': ['STORE', 'INTERNAL'],
      'pickupPoints': ['ABC-123']
    }
    useCommonStore().userDetails = userDetails
    expect(commonActions.isL5Accessible('ABC-123')).toBeTruthy()
  })

  it('isL5Accessible case 2', () => {
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'onboardingSteps': ['PAYMENT-AND-LEGAL']
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }],
      'modes': ['STORE', 'INTERNAL'],
      'pickupPoints': ['ABC-123']
    }
    useCommonStore().userDetails = userDetails
    expect(commonActions.isL5Accessible('ABC-124')).toBeFalsy()
  })

  it('isPickupPointThresholdReached', () => {
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'onboardingSteps': ['PAYMENT-AND-LEGAL']
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }],
      'modes': ['STORE', 'INTERNAL'],
      'pickupPoints': ['ABC-123'],
      'userPicPickupPointCodeThreshold': 10
    }
    useCommonStore().userDetails = userDetails
    expect(commonActions.isPickupPointThresholdReached()).toBeFalsy()
  })

  it('isSellerBopisIneligible switch on', () => {
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'onboardingSteps': ['PAYMENT-AND-LEGAL']
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }],
      'modes': ['STORE'],
      'pickupPoints': ['ABC-123'],
      'userPicPickupPointCodeThreshold': 10
    }
    useCommonStore().userDetails = userDetails
    const businessPartner = {
      activated: true,
      activationDate: null,
      businessPartnerCode: 'TOQ-15120',
      businessPartnerName: 'Toko QA TD',
      businessPartnerType: '1',
      bopisFlag: false,
      id: '56931bd2e4b04e69cd0759a7',
      markForDelete: false,
      merchantStatus: 'ACTIVE',
      company: {
        merchantDeliveryType: 'PICKUP',
        merchantType: 'CM'
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    useCommonStore().businessPartner = businessPartner
    useCommonStore().featureSwitchData = {'bopisUnsupportedMerchantTypes': 'CM'}
    expect(commonActions.isSellerBopisIneligible()).toBeTruthy()
  })
  it('isSellerBopisIneligible switch off', () => {
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'onboardingSteps': ['PAYMENT-AND-LEGAL']
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }],
      'modes': ['STORE'],
      'pickupPoints': ['ABC-123'],
      'userPicPickupPointCodeThreshold': 10
    }
    useCommonStore().userDetails = userDetails
    const businessPartner = {
      activated: true,
      activationDate: null,
      businessPartnerCode: 'TOQ-15120',
      businessPartnerName: 'Toko QA TD',
      businessPartnerType: '1',
      'bopisFlag': true,
      id: '56931bd2e4b04e69cd0759a7',
      markForDelete: false,
      merchantStatus: 'ACTIVE',
      company: {
        merchantDeliveryType: 'PICKUP',
        merchantType: 'CC'
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    useCommonStore().businessPartner = businessPartner
    useCommonStore().featureSwitchData = {'bopisUnsupportedMerchantTypes': ''}
    expect(commonActions.isSellerBopisIneligible()).toBeFalsy()
  })

  it('isSellerBopisIneligible switch on', () => {
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'onboardingSteps': ['PAYMENT-AND-LEGAL']
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }],
      'modes': ['STORE'],
      'pickupPoints': ['ABC-123'],
      'userPicPickupPointCodeThreshold': 10
    }
    useCommonStore().userDetails = userDetails
    const businessPartner = {
      activated: true,
      activationDate: null,
      businessPartnerCode: 'TOQ-15120',
      businessPartnerName: 'Toko QA TD',
      businessPartnerType: '1',
      'bopisFlag': true,
      id: '56931bd2e4b04e69cd0759a7',
      markForDelete: false,
      merchantStatus: 'ACTIVE',
      company: {
        merchantDeliveryType: 'PICKUP',
        merchantType: 'CC'
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    useCommonStore().businessPartner = businessPartner
    useCommonStore().featureSwitchData = {'bopisUnsupportedMerchantTypes': 'CC'}
    flow1Store().mutateSelectedCnCategoryDetail({bopisEligible: false})
    expect(commonActions.isSellerBopisIneligible()).toBeTruthy()
  })

  it('getStatusData', () => {
    expect(commonActions.getStatusData('ACTIVE')).toEqual({color: 'green', prominence: ''})
    expect(commonActions.getStatusData('INACTIVE')).toEqual({color: 'gray', prominence: 'secondary'})
    expect(commonActions.getStatusData('REJECTED')).toEqual({color: 'red', prominence: ''})
    expect(commonActions.getStatusData('EXPIRED')).toEqual({color: 'red', prominence: 'secondary'})
    expect(commonActions.getStatusData('NEAR_EXPIRY')).toEqual({color: 'yellow', prominence: ''})
    expect(commonActions.getStatusData('NEED_REVISION')).toEqual({color: 'yellow', prominence: 'secondary'})
    expect(commonActions.getStatusData('IN_REVIEW')).toEqual({color: 'blue', prominence: 'secondary'})
    expect(commonActions.getStatusData('UPCOMING')).toEqual({color: 'gray', prominence: 'secondary'})
    expect(commonActions.getStatusData('someother')).toEqual('')
  })
  
  it('should copy the provided text to the clipboard', () => {
    const addEventListenerMock = vi.fn()
    const removeEventListenerMock = vi.fn()
    const execCommandMock = vi.fn()
    Object.defineProperty(document, 'addEventListener', { value: addEventListenerMock })
    Object.defineProperty(document, 'removeEventListener', { value: removeEventListenerMock })
    Object.defineProperty(document, 'execCommand', { value: execCommandMock })

    const mockEvent = {
      preventDefault: vi.fn(),
      clipboardData: {
        setData: vi.fn(),
      },
    }

    addEventListenerMock.mockImplementation((eventType, listener) => {
      if (eventType === 'copy') {
        listener(mockEvent)
      }
    })
    expect(commonActions.copyToClipboard('Copy to clipboard')).toBeUndefined()
  })

  it('isAnyChannelBuyableOrTeaser', () => {
    const data = {
      DEFAULT: {
        'display': false,
        'buyable': false
      },
      CNC: {
        'display': true,
        'buyable': false
      }
    }
    expect(commonActions.isAnyChannelBuyableOrTeaser(data)).toBeTruthy()
  })

  it('isInstoreSwitchEnabled', () => {
    const businessPartner = {
      company: {
        offlineToOnlineFlag: true
      }
    }
    const featureSwitchData = {
      instore2Enabled: true,
      bulkExcelVersioningDescription: "{ \"version\": \"1.1\", \"en\": \"You can now add variant images separately.\", \"id\": \"Sekarang Anda bisa menambah varian foto secara terpisah.\" }"
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    useCommonStore().mutateFeatureSwitchData(featureSwitchData)
    commonActions.bulkTemplateInfo()
    expect(commonActions.isInstoreSwitchEnabled()).toBeTruthy()
  })

  it('isInstoreSwitchEnabled', () => {
    const businessPartner = {
      company: {
        offlineToOnlineFlag: true
      }
    }
    const featureSwitchData = {
      instore2Enabled: false
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    useCommonStore().mutateFeatureSwitchData(featureSwitchData)
    expect(commonActions.bulkTemplateInfo()).toEqual({"description": undefined, "version": undefined})
  })

  it('validateAndSetData', () => {
    const configData = {
      DEFAULT: {
        buyable: false,
        display: false
      },
      CNC: {
        buyable: false,
        display: false
      }
    }
 
    const { statusName } = commonActions.validateAndSetData(configData)
    expect(statusName).toEqual('product-detail.offline')
  })

  it('validateAndSetData', () => {
    const configData = {
      DEFAULT: {
        buyable: true,
        display: true
      },
      CNC: {
        buyable: false,
        display: true
      }
    }
 
    const { statusName } = commonActions.validateAndSetData(configData)
    expect(statusName).toEqual('product-detail.teaser')
  })

  it('validateAndSetData', () => {
    const configData = {
      DEFAULT: {
        buyable: true,
        display: true
      },
      CNC: {
        buyable: true,
        display: false
      }
    }
    const { statusName } = commonActions.validateAndSetData(configData)
    expect(statusName).toEqual('product-detail.b2b')
  })

  it('validateAndSetData', () => {
    const configData = {
      DEFAULT: {
        buyable: false,
        display: true
      },
      CNC: {
        buyable: false,
        display: true
      }
    }
    const { statusName } = commonActions.validateAndSetData(configData)
    expect(statusName).toEqual('product-detail.teaser')
  })

  it('validateAndSetData', () => {
    const configData = {
      DEFAULT: {
        buyable: false,
        display: true
      },
      CNC: {
        buyable: true,
        display: false
      }
    }
    const { statusName } = commonActions.validateAndSetData(configData)
    expect(statusName).toEqual('product-detail.teaser')
  })

  it('validateAndSetData', () => {
    const configData = {
      DEFAULT: {
        buyable: false,
        display: false
      },
      CNC: {
        buyable: true,
        display: false
      }
    }
    const { statusName } = commonActions.validateAndSetData(configData)
    expect(statusName).toEqual('product-detail.b2b')
  })
  it('isBasicInfoBulkUpdateEligible if case', () => {
    const businessPartnerDetail = useCommonStore()
    const businessPartner = {
      activated: true,
      activationDate: null,
      businessPartnerCode: 'HUA-60021',
      businessPartnerName: 'Toko QA TD',
      businessPartnerType: '1',
      id: '56931bd2e4b04e69cd0759a7',
      markForDelete: false,
      merchantStatus: 'ACTIVE',
      company: {
        merchantDeliveryType: 'PICKUP',
        merchantType: 'CC'
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    businessPartnerDetail.businessPartner = businessPartner
    businessPartnerDetail.featureSwitchData = {basicInfoBulkUpdateEligibleSellers: 'CC'}
    expect(commonActions.isBasicInfoBulkUpdateEligible()).toBe(true)
  })
  it('isBasicInfoBulkUpdateEligible else case', () => {
    const businessPartnerDetail = useCommonStore()
    const businessPartner = {
      activated: true,
      activationDate: null,
      businessPartnerCode: 'HUA-60021',
      businessPartnerName: 'Toko QA TD',
      businessPartnerType: '1',
      id: '56931bd2e4b04e69cd0759a7',
      markForDelete: false,
      merchantStatus: 'ACTIVE',
      company: {
        merchantDeliveryType: 'PICKUP',
        merchantType: 'CC'
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    businessPartnerDetail.businessPartner = businessPartner
    businessPartnerDetail.featureSwitchData = {basicInfoBulkUpdateEligibleSellers: ''}
    expect(commonActions.isBasicInfoBulkUpdateEligible()).toBe(false)
  })

  it('showPreOrderInfo true case', () => {
    const commonStore = useCommonStore()
    commonStore.mutateFeatureSwitchData({ preOrderSwitch: true })
    commonStore.mutateUserDetails({ customFields: { isBlibliOMG: true } })
    commonStore.mutateBusinessPartner({ company: { merchantType: 'CM' } })
    expect(commonActions.showPreOrderInfo()).toBe(true)
  })

  it('showPreOrderInfo preOrderSwitch false case', () => {
    const commonStore = useCommonStore()
    commonStore.mutateFeatureSwitchData({ preOrderSwitch: false })
    commonStore.mutateUserDetails({ customFields: { isBlibliOMG: true } })
    commonStore.mutateBusinessPartner({ company: { merchantType: 'CM' } })
    expect(commonActions.showPreOrderInfo()).toBe(false)
  })

  it('showPreOrderInfo isBlibliOMG false case', () => {
    const commonStore = useCommonStore()
    commonStore.mutateFeatureSwitchData({ preOrderSwitch: true })
    commonStore.mutateUserDetails({ customFields: { isBlibliOMG: false } })
    commonStore.mutateBusinessPartner({ company: { merchantType: 'CM' } })
    expect(commonActions.showPreOrderInfo()).toBe(false)
  })

  it('showPreOrderInfo merchantType other than CM false case', () => {
    const commonStore = useCommonStore()
    commonStore.mutateFeatureSwitchData({ preOrderSwitch: true })
    commonStore.mutateUserDetails({ customFields: { isBlibliOMG: false } })
    commonStore.mutateBusinessPartner({ company: { merchantType: 'TD' } })
    expect(commonActions.showPreOrderInfo()).toBe(false)
  })

  it('showPreOrderInfo customFields not there in user api false case', () => {
    const commonStore = useCommonStore()
    commonStore.mutateFeatureSwitchData({ preOrderSwitch: true })
    commonStore.mutateUserDetails({})
    commonStore.mutateBusinessPartner({ company: { merchantType: 'TD' } })
    expect(commonActions.showPreOrderInfo()).toBe(undefined)
  })

  it('showPreOrderInfo company not there in business partner api false case', () => {
    const commonStore = useCommonStore()
    commonStore.mutateFeatureSwitchData({ preOrderSwitch: true })
    commonStore.mutateUserDetails({ customFields: { isBlibliOMG: true } })
    commonStore.mutateBusinessPartner({})
    expect(commonActions.showPreOrderInfo()).toBe(false)
  })
  
  it('checkAccessiblityBasedOnPageName flow1', () => {
    expect(commonActions.checkAccessiblityBasedOnPageName('flow1')).toBe(true)
  })
  it('checkAccessiblityBasedOnPageName edit no access', () => {
    let userDetail = {
      'customFields': {
        'type': 'VENDOR'
      },
      'accessibilities': [ {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA',
        'privilege': 'WRITE'
      }]
    }
    useCommonStore().userDetails = userDetail
    expect(commonActions.checkAccessiblityBasedOnPageName('edit', 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATAA')).toBe(false)
  })
  it('checkAccessiblityBasedOnPageName edit and has access', () => {
    let userDetail = {
      'customFields': {
        'type': 'VENDOR'
      },
      'accessibilities': [ {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA',
        'privilege': 'WRITE'
      }]
    }
    useCommonStore().userDetails = userDetail
    expect(commonActions.checkAccessiblityBasedOnPageName('edit', 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA')).toBe(true)
  })
  it('isRanchMarketEnabled true', () => {
    let userDetail = {modes: ['STORE', 'INTERNAL'], mode: {type: 'STORE'}}
    useCommonStore().userDetails = userDetail
    const businessPartnerDetail = useCommonStore()
    businessPartnerDetail.featureSwitchData = {ranchMarketEnabled: true}
    useCommonStore().mutateBusinessPartner({
      distributionSeller: true
    })
    expect(commonActions.isRanchMarketEnabled()).toBe(true)
  })
  it('isRanchMarketEnabled false', () => {
    let userDetail = {modes: ['STORE', 'INTERNAL'], mode: {type: 'STORE'}}
    useCommonStore().userDetails = userDetail
    const businessPartnerDetail = useCommonStore()
    businessPartnerDetail.featureSwitchData = {ranchMarketEnabled: false}
    expect(commonActions.isRanchMarketEnabled()).toBe(false)
  })
  it('isRanchMarketEnabled pure external', () => {
    let userDetail = {modes: ['STORE'], mode: {type: 'STORE'}}
    useCommonStore().userDetails = userDetail
    const businessPartnerDetail = useCommonStore()
    businessPartnerDetail.featureSwitchData = {ranchMarketEnabled: false}
    expect(commonActions.isRanchMarketEnabled()).toBe(false)
  })
  it('isSellerHavingPenalty with productConsequenceLimitation', () => {
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase1: true}
    useCommonStore().businessPartner = {productConsequenceLimitation: true}
    expect(commonActions.isSellerHavingPenalty()).toBe(true)
  })
  it('isSellerHavingPenalty without productConsequenceLimitation', () => {
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase1: true}
    useCommonStore().businessPartner = {productConsequenceLimitation: false}
    expect(commonActions.isSellerHavingPenalty()).toBe(false)
  })
  it('isSellerHavingPenaltyPhase2 with productConsequenceLimitation', () => {
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase2: true}
    useCommonStore().businessPartner = {productConsequenceLimitation: true}
    expect(commonActions.isSellerHavingPenaltyPhase2()).toBe(true)
  })
  it('isSellerHavingPenaltyPhase2 without productConsequenceLimitation', () => {
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase2: true}
    useCommonStore().businessPartner = {productConsequenceLimitation: false}
    expect(commonActions.isSellerHavingPenaltyPhase2()).toBe(false)
  })
  it('isPenaltySellerIncreasingStock with increase stock for pdp', () => {
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase2: true}
    useCommonStore().businessPartner = {productConsequenceLimitation: true}
    expect(commonActions.isPenaltySellerIncreasingStock({stock: {value: 11, oldValue: 10}, webSyncStock: false}, {availableStockLevel2: 10, webSyncStock: false}, true)).toBe(true)
  })
  it('isPenaltySellerIncreasingStock with increase stock for pdp with webSyncStock true', () => {
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase2: true}
    useCommonStore().businessPartner = {productConsequenceLimitation: true}
    expect(commonActions.isPenaltySellerIncreasingStock({warehouseStock: 11, stock: {value: 10, oldValue: 10}, webSyncStock: true}, {availableStockLevel1: 10, webSyncStock: true}, true)).toBe(true)
  })
  it('isPenaltySellerIncreasingStock without increase stock for pdp with webSyncStock true', () => {
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase2: true}
    useCommonStore().businessPartner = {productConsequenceLimitation: true}
    expect(commonActions.isPenaltySellerIncreasingStock({warehouseStock: 10, stock: {value: 10, oldValue: 10}, webSyncStock: true}, {availableStockLevel1: 10, webSyncStock: true}, true)).toBe(false)
  })
  it('isPenaltySellerIncreasingStock with increase stock', () => {
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase2: true}
    useCommonStore().businessPartner = {productConsequenceLimitation: true}
    expect(commonActions.isPenaltySellerIncreasingStock({availableStockLevel2: 11, webSyncStock: false}, {availableStockLevel2: 10, webSyncStock: false})).toBe(true)
  })
  it('isPenaltySellerIncreasingStock without increase stock', () => {
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase2: true}
    useCommonStore().businessPartner = {productConsequenceLimitation: true}
    expect(commonActions.isPenaltySellerIncreasingStock({availableStockLevel2: 10, webSyncStock: false}, {availableStockLevel2: 10, webSyncStock: false})).toBe(false)
  })
  it('isPenaltySellerIncreasingStock with increase stock and webSyncStock true', () => {
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase2: true}
    useCommonStore().businessPartner = {productConsequenceLimitation: true}
    expect(commonActions.isPenaltySellerIncreasingStock({availableStockLevel1: 11, webSyncStock: true}, {availableStockLevel1: 10, webSyncStock: true})).toBe(true)
  })
  it('isPenaltySellerIncreasingStock without increase stock and webSyncStock true', () => {
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase2: true}
    useCommonStore().businessPartner = {productConsequenceLimitation: true}
    expect(commonActions.isPenaltySellerIncreasingStock({availableStockLevel1: 10, webSyncStock: true}, {availableStockLevel1: 10, webSyncStock: true})).toBe(false)
  })
  it('isPenaltySellerIncreasingStock with switch off', () => {
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase2:   false}
    useCommonStore().businessPartner = {productConsequenceLimitation: true}
    expect(commonActions.isPenaltySellerIncreasingStock({availableStockLevel1: 10, webSyncStock: true}, {availableStockLevel1: 10, webSyncStock: true})).toBe(false)
    expect(commonActions.isPenaltySellerIncreasingStock({availableStockLevel2: 10, webSyncStock: false}, {availableStockLevel2: 10, webSyncStock: false})).toBe(false)
  })
  it('isPenaltySellerIncreasingStock with productConsequenceLimitation off', () => {
    useCommonStore().featureSwitchData = {sellerPenaltyEnabledPhase2:   true}
    useCommonStore().businessPartner = {productConsequenceLimitation: false}
    expect(commonActions.isPenaltySellerIncreasingStock({availableStockLevel1: 10, webSyncStock: true}, {availableStockLevel1: 10, webSyncStock: true})).toBe(false)
    expect(commonActions.isPenaltySellerIncreasingStock({availableStockLevel2: 10, webSyncStock: false}, {availableStockLevel2: 10, webSyncStock: false})).toBe(false)
  })
  it('navigateToPenaltyPage', () => {
    useCommonStore().sellerPenaltyInfo = {tickerAction: {url: 'https://www.google.com'}}
    commonActions.navigateToPenaltyPage()
    expect(window.open).toHaveBeenCalledWith('https://www.google.com', '_blank')
  })

  it('isDistributionL5ForAmphiUser', () => {
    let userDetail = {modes: ['STORE', 'INTERNAL'], mode: {type: 'STORE'}}
    useCommonStore().userDetails = userDetail
    expect(commonActions.isDistributionL5ForAmphiUser(true)).toBe(true)
  })

  it('isDistributionL5', () => {
    let userDetail = {modes: ['STORE'], mode: {type: 'STORE'}}
    useCommonStore().userDetails = userDetail
    expect(commonActions.isDistributionL5('edit', true)).toBe(true)
  })

  it('getEanUpcAllowedCharactersLimit with array in feature switch', () => {
    const commonStore = useCommonStore()
    commonStore.mutateFeatureSwitchData({eanUpcAllowedCharactersLimit: [1, 2, 3, 4, 5]})
    expect(commonActions.getEanUpcAllowedCharactersLimit()).toEqual([1, 2, 3, 4, 5])
  })

  it('getEanUpcAllowedCharactersLimit with string in feature switch', () => {
    const commonStore = useCommonStore()
    commonStore.mutateFeatureSwitchData({eanUpcAllowedCharactersLimit: '8,12,13,14'})
    expect(commonActions.getEanUpcAllowedCharactersLimit()).toEqual([8, 12, 13, 14])
  })

  it('getEanUpcAllowedCharactersLimit with string with spaces in feature switch', () => {
    const commonStore = useCommonStore()
    commonStore.mutateFeatureSwitchData({eanUpcAllowedCharactersLimit: ' 5 , 8 , 12 , 13 '})
    expect(commonActions.getEanUpcAllowedCharactersLimit()).toEqual([5, 8, 12, 13])
  })

  it('getEanUpcAllowedCharactersLimit with empty string in feature switch', () => {
    const commonStore = useCommonStore()
    commonStore.mutateFeatureSwitchData({eanUpcAllowedCharactersLimit: ''})
    expect(commonActions.getEanUpcAllowedCharactersLimit()).toEqual([0, 5, 8, 12, 13, 14, 15])
  })

  it('getEanUpcAllowedCharactersLimit with undefined in feature switch', () => {
    const commonStore = useCommonStore()
    commonStore.mutateFeatureSwitchData({eanUpcAllowedCharactersLimit: undefined})
    expect(commonActions.getEanUpcAllowedCharactersLimit()).toEqual([0, 5, 8, 12, 13, 14, 15])
  })

  it('getEanUpcAllowedCharactersLimit with null in feature switch', () => {
    const commonStore = useCommonStore()
    commonStore.mutateFeatureSwitchData({eanUpcAllowedCharactersLimit: null})
    expect(commonActions.getEanUpcAllowedCharactersLimit()).toEqual([0, 5, 8, 12, 13, 14, 15])
  })

  it('getEanUpcAllowedCharactersLimit with number in feature switch', () => {
    const commonStore = useCommonStore()
    commonStore.mutateFeatureSwitchData({eanUpcAllowedCharactersLimit: 123})
    expect(commonActions.getEanUpcAllowedCharactersLimit()).toEqual([0, 5, 8, 12, 13, 14, 15])
  })

  it('getEanUpcAllowedCharactersLimit without feature switch data', () => {
    const commonStore = useCommonStore()
    commonStore.mutateFeatureSwitchData({})
    expect(commonActions.getEanUpcAllowedCharactersLimit()).toEqual([0, 5, 8, 12, 13, 14, 15])
  })

  it('getEanUpcAllowedCharactersLimit with single number string', () => {
    const commonStore = useCommonStore()
    commonStore.mutateFeatureSwitchData({eanUpcAllowedCharactersLimit: '13'})
    expect(commonActions.getEanUpcAllowedCharactersLimit()).toEqual([13])
  })

  it('getEanUpcAllowedCharactersLimitInfoMsg with single value (English)', () => {
    const commonStore = useCommonStore()
    i18n.global.locale.value = 'en'
    commonStore.mutateFeatureSwitchData({eanUpcAllowedCharactersLimit: '13'})
    expect(commonActions.getEanUpcAllowedCharactersLimitInfoMsg()).toBe('13')
  })

  it('getEanUpcAllowedCharactersLimitInfoMsg with two values (English)', () => {
    const commonStore = useCommonStore()
    i18n.global.locale.value = 'en'
    commonStore.mutateFeatureSwitchData({eanUpcAllowedCharactersLimit: '8,12'})
    expect(commonActions.getEanUpcAllowedCharactersLimitInfoMsg()).toBe('8, and 12')
  })

  it('getEanUpcAllowedCharactersLimitInfoMsg with multiple values (English)', () => {
    const commonStore = useCommonStore()
    i18n.global.locale.value = 'en'
    commonStore.mutateFeatureSwitchData({eanUpcAllowedCharactersLimit: '8,12,13,14,15'})
    expect(commonActions.getEanUpcAllowedCharactersLimitInfoMsg()).toBe('8, 12, 13, 14, and 15')
  })

  it('getEanUpcAllowedCharactersLimitInfoMsg with array containing zero (English)', () => {
    const commonStore = useCommonStore()
    i18n.global.locale.value = 'en'
    commonStore.mutateFeatureSwitchData({eanUpcAllowedCharactersLimit: [0, 8, 12]})
    expect(commonActions.getEanUpcAllowedCharactersLimitInfoMsg()).toBe('8, and 12')
  })

  it('getEanUpcAllowedCharactersLimitInfoMsg with single value (Indonesian)', () => {
    const commonStore = useCommonStore()
    i18n.global.locale.value = 'id'
    commonStore.mutateFeatureSwitchData({eanUpcAllowedCharactersLimit: '13'})
    expect(commonActions.getEanUpcAllowedCharactersLimitInfoMsg()).toBe('13')
  })

  it('getEanUpcAllowedCharactersLimitInfoMsg with two values (Indonesian)', () => {
    const commonStore = useCommonStore()
    i18n.global.locale.value = 'id'
    commonStore.mutateFeatureSwitchData({eanUpcAllowedCharactersLimit: '8,12'})
    expect(commonActions.getEanUpcAllowedCharactersLimitInfoMsg()).toBe('8, dan 12')
  })

  it('getEanUpcAllowedCharactersLimitInfoMsg with multiple values (Indonesian)', () => {
    const commonStore = useCommonStore()
    i18n.global.locale.value = 'id'
    commonStore.mutateFeatureSwitchData({eanUpcAllowedCharactersLimit: '8,12,13,14,15'})
    expect(commonActions.getEanUpcAllowedCharactersLimitInfoMsg()).toBe('8, 12, 13, 14, dan 15')
  })

  it('getEanUpcAllowedCharactersLimitInfoMsg with default values (English)', () => {
    const commonStore = useCommonStore()
    i18n.global.locale.value = 'en'
    commonStore.mutateFeatureSwitchData({})
    expect(commonActions.getEanUpcAllowedCharactersLimitInfoMsg()).toBe('5, 8, 12, 13, 14, and 15')
  })
})
