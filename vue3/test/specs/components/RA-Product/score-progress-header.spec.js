import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import ScoreProgressHeader from '@vue3/components/RA-Product/js/score-progress-header.js'
import i18n from '@vue3/i18n'
import {useCommonStore} from '@vue3/store/module/common-store'
import commonService from '@vue3/utils/common-service.js'
import { getOriginScreen } from '@vue3/utils/tracker.js'

setActivePinia(createPinia())
global.window.dataLayer = []

vi.mock('@vue3/utils/tracker.js', () => ({
  getOriginScreen: vi.fn(),
  refreshDataLayer: vi.fn(),
  pushToDataLayer: vi.fn(),
  getComponentName: vi.fn()
}))

document.cookie = document.cookie = 'creationTutorialVisitedUser=[]'
document.cookie = document.cookie = 'multipPpTutorialVisitedUser=[]'
describe('ScoreProgressHeader', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ScoreProgressHeader, {
      i18n,
      mocks: {
        $router: []
      },
      propsData: {
        pageName: 'edit',
        isNeedCorrection: true,
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('mounted', () => {
    const userData = {
      'username': 'swati_s_qa2@mailinator.com',
      'userId': 'cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD'
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }]
    }
    const commonStore = useCommonStore()
    commonStore.userDetails = userData
    const businessPartners = {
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
        merchantType: 'TD',
        salesChannel: ['BLIBLI FOR BUSINESS'],
        cncActivated: true
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    commonStore.businessPartner = businessPartners
    commonStore.featureSwitchData = {multiPickupPointEnabled: true, mppForWhEnabled: true}
    expect(typeof ScoreProgressHeader.name).toEqual('string')
  })
  it('redirection for search page goToSearch', () => {
    expect(component.vm.goToSearch()).toBeUndefined()
  })
  it('closeMultiPPOnBoarding', () => {
    component.vm.showMultiPPTooltip = true
    component.vm.closeMultiPPOnBoarding()
    expect(component.vm.showMultiPPTooltip).toBeFalsy()
  })
  it('redirection for search page goToMassUpload All', () => {
    getOriginScreen.mockReturnValue('add-product')
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {'unifiedBulkUploadSwitch': false, 'productScoreSwitch': true, restrictedKeyword: 'alcohol,guns'}
    useCommonStores.keywordValidationList = [{keywordId: 'KEY_101', keyword: 'alcohol'}, {keywordId: 'KEY_102', keyword: 'guns'}]
    component.vm.$router = []
    component = shallowMount(ScoreProgressHeader, {
      i18n,
      mocks: {
        $router: [],
      },
      propsData: {
        pageName: 'edit',
        isNeedCorrection: true,
      }
    })
    expect(component.vm.goToMassUpload()).toBeUndefined()
    expect(component.vm.$router[0].name).toEqual('All')
  })
  it('redirection for search page goToMassUpload AddBulkProduct', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {'unifiedBulkUploadSwitch': true, 'productScoreSwitch': true, restrictedKeyword: 'alcohol,guns'}
    useCommonStores.keywordValidationList = [{keywordId: 'KEY_101', keyword: 'alcohol'}, {keywordId: 'KEY_102', keyword: 'guns'}]
    component = shallowMount(ScoreProgressHeader, {
      i18n,
      mocks: {
        $router: [{name: 'uploadTemplate'}],
      },
      propsData: {
        pageName: 'edit',
        isNeedCorrection: true,
      }
    })
    component.vm.goToMassUpload()
    expect(component.vm.$router[0].name).toEqual('uploadTemplate')
  })
  it('getIsPDP for edit', () => {
    component.vm._props.pageName = 'edit'
    expect(component.vm.getIsPDP).toBeTruthy()
  })
  it('getIsPDP for need revision', () => {
    component.vm._props.isNeedCorrection = true
    expect(component.vm.getIsPDP).toBeTruthy()
  })
  it('getIsPDP for need revision false', () => {
    const userData = {
      'username': 'swati_s_qa2@mailinator.com',
      'userId': 'cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD'
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }]
    }
    const commonStore = useCommonStore()
    commonStore.userDetails = userData
    document.cookie = document.cookie = 'creationTutorialVisitedUser=["cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb4", "cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb"]'
    component.vm._props.pageName = 'flow1'
    component.vm._props.isNeedCorrection = false
    expect(component.vm.getIsPDP).toBeFalsy()
  })
  it('init else condition', () => {
    component.vm._props.showMassUploadTooltip = true
    component.vm.$options.watch.showMassUploadTooltip.call(component.vm, true)
    component.vm.$options.watch.showMassUploadTooltip.call(component.vm, false)
    document.cookie = document.cookie = 'multipPpTutorialVisitedUser=["cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb"]'
    commonService.setValuesInCookie('multipPpTutorialVisitedUser', (10 * 365 * 24 * 60 * 60), 'EDE4B0BA9889DAADF98099779F4B5B39A24AC64ECAC593CA1BD25E70B950A9C8')
    component.vm.checkToshowMultiPPTooltip()
    component.vm.pageName = 'edit'
    component.vm.getFeatureSwitchData.orderStatusSwitch = false
  })
})
