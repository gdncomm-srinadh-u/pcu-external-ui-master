import { vi, vitest } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'
import { createTestingPinia } from '@pinia/testing'
import {productOptimisationStore} from '@vue3/store/module/product-optimisation-store'
import productOptimisationListing from '@vue3/pages/product-listing/product-optimisation/js/product-optimisation-listing.js'
import {useCommonStore} from '@vue3/store/module/common-store'
import { useRoute } from 'vue-router'
import commonService from '@vue3/utils/common-service.js'
import commonActions from '@vue3/utils/common-actions'
document.cookie = document.cookie = 'productOptimisationBanner=[]'

vi.mock('@vue3/api/product-optimisation-service.js', () => {
  return {
    default: {
      getProductOptimisationData: vi.fn((params, payload, successCB, errorCB) => {
        successCB({
          body: {
            "content": [{
              "productSku": "MIE-70185-00001",
              "productName": "product optimise test",
              "image": "url",
              "productScore": 20,
              "sellerCode": "MIE-70185",
              "suggestedDate": 1729836876000,
              "categoryCode": "c1",
              "categoryName": "c1name",
              "suggestions": [{
                "impact" : "Visibility",
                "suggestionType": "Specification Update",
                "suggestion_metadata": [
                    "Memory,RAM,Graphics"
                ],
                "feedbackType": true
              },
              {
                "impact" : "Visibility",
                "suggestionType": "Description Update",
                "suggestion_metadata": [
                    
                ],
                "feedbackType": true
              }]
            }],
            "metadata": {
              "page": 0,
              "size": 50,
              "totalItems": 14827
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getOptimiseProductCount: vi.fn((successCB, errorCB) => {
        successCB({
          body: {
            value: {
              "errorMessage": "",
              "errorCode": "",
              "success": true,
              "businessPartnerCode": "MIE-70185",
              "productCount": 12
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      updateSuggestionFeedback: vi.fn((paylod, successCB, errorCB) => {
        successCB({
          body: {
            "errorMessage": "",
            "errorCode": "",
            "success": true
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      })
    }
  }
})


describe('productOptimisationListing', () => {
  let component
  beforeEach(() => {
    component = shallowMount(productOptimisationListing, {
      global: {
        plugins: [
          createTestingPinia()
        ]
      },
      mocks: {
        $router: {
          resolve: function () {
            return {href: 'someurl'}
          }
        },
        $t: vi.fn()
      },
    })
    vi.mock('vue-router', () => ({
      useRoute: vi.fn()
    }))
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('closeBannerContent', () => {
    component.vm.closeBannerContent()
    expect(component.vm.showBannerContent).toEqual(false)
  })
  it('getProductOptimisations', () => {
    expect(component.vm.getProductOptimisations(true)).toBeUndefined()
  })
  it('getImagePath', () => {
    expect(component.vm.getImagePath('someimageurl')).toEqual('/images/source/someimageurl')
  })
  it('getDate', () => {
    expect(component.vm.getDate(1729836876000)).toEqual('25 October 2024')
  })
  it('getSuggestions', () => {
    component.vm.tableData = {
      "content": [{
        "productSku": "MIE-70185-00001",
        "productName": "product optimise test",
        "image": "url",
        "productScore": 20,
        "sellerCode": "MIE-70185",
        "suggestedDate": 1729836876000,
        "categoryCode": "c1",
        "categoryName": "c1name",
        "suggestions": [{
          "impact" : "Visibility",
          "impactEn": "Visibility",
          "suggestionDisplayName": "Specification Update",
          "suggestionDisplayNameEn": "Specification Update",
          "suggestionType": "Specification Update",
          "suggestion_metadata": [
              "Memory,RAM,Graphics"
          ],
          "feedbackType": true
        },
        {
          "impact" : "Visibility",
          "impactEn": "Visibility",
          "suggestionType": "Description Update",
          "suggestionDisplayName": "Description Update",
          "suggestionDisplayNameEn": "Description Update",
          "suggestion_metadata": [
              
          ],
          "feedbackType": true
        }]
      }],
      "metadata": {
        "page": 0,
        "size": 50,
        "totalItems": 14827
      }
    }
    expect(component.vm.getSuggestions(0)).toEqual({"Visibility":[
      {name: 'Specification Update', feedbackType: true},
      {name: 'Description Update', feedbackType: true}
    ]})
  })
  it('callOnProductOptimisationListSuccess if-keyword', () => {
    component.vm.optimisationListRequest.keyword = 'ab'
    component.vm.callOnProductOptimisationListSuccess({content: [], metadata: {}}, true)
    expect(component.vm.tableData.content).toEqual([])
  })
  it('callOnProductOptimisationListSuccess if-category', () => {
    component.vm.optimisationListRequest.categoryCode = 'ab'
    component.vm.callOnProductOptimisationListSuccess({content: [], metadata: {}})
    expect(component.vm.tableData.content).toEqual([])
  })
  it('callOnProductOptimisationListSuccess else-if', () => {
    component.vm.optimisationListRequest.keyword = ''
    component.vm.optimisationListRequest.categoryCode = ''
    productOptimisationStore().productOptimiseCounts = 12
    component.vm.callOnProductOptimisationListSuccess({content: [], metadata: {}})
    expect(component.vm.tableData.content).toEqual([])
  })
  it('callOnProductOptimisationListSuccess else', () => {
    component.vm.getProductOptimiseCounts = 0
    component.vm.optimisationListRequest.keyword = ''
    component.vm.optimisationListRequest.categoryCode = ''
    component.vm.callOnProductOptimisationListSuccess({content: [], metadata: {}})
    expect(component.vm.tableData.content).toEqual([])
  })

  it('callOnProductOptimisationListSuccess with contnet', () => {
    component.vm.getProductOptimiseCounts = 0
    component.vm.optimisationListRequest.keyword = ''
    component.vm.optimisationListRequest.categoryCode = ''
    component.vm.callOnProductOptimisationListSuccess({content: [{productSku: '12345', suggestions: [{impact: 'Impact Visibility', suggestionType: 'Specification Update', feedbackType: true}]}]}, true)
    expect(component.vm.tableData.content).toEqual([{productSku: '12345', suggestionsData: {'Impact Visibility': [{"name": "Specification Update", "feedbackType": true}]}, suggestions: [{impact: 'Impact Visibility', suggestionType: 'Specification Update', feedbackType: true}]}])
  })
  it('callOnProductOptimisationListSuccess with contnet and keyword', () => {
    component.vm.getProductOptimiseCounts = 12
    component.vm.optimisationListRequest.keyword = 'ab'
    component.vm.optimisationListRequest.categoryCode = 'ab'
    component.vm.callOnProductOptimisationListSuccess({content: [{productSku: '12345', suggestions: [{impact: 'Impact Visibility', suggestionType: 'Specification Update', feedbackType: true}]}]}, false)
    expect(component.vm.tableData.content).toEqual([{productSku: '12345', suggestionsData: {'Impact Visibility': [{"name": "Specification Update", "feedbackType": true}]}, suggestions: [{impact: 'Impact Visibility', suggestionType: 'Specification Update', feedbackType: true}]}])
  })
  it('callOnProductOptimisationListSuccess with contnet and categorycode', () => {
    component.vm.getProductOptimiseCounts = 12
    component.vm.optimisationListRequest.keyword = ''
    component.vm.optimisationListRequest.categoryCode = 'ab'
    component.vm.callOnProductOptimisationListSuccess({content: [{productSku: '12345', suggestions: [{impact: 'Impact Visibility', suggestionType: 'Specification Update', feedbackType: true}]}]}, false)
    expect(component.vm.tableData.content).toEqual([{productSku: '12345', suggestionsData: {'Impact Visibility': [{"name": "Specification Update", "feedbackType": true}]}, suggestions: [{impact: 'Impact Visibility', suggestionType: 'Specification Update', feedbackType: true}]}])
  })
  it('closeBannerContent', () => {
    component.vm.closeBannerContent()
    expect(component.vm.showBannerContent).toEqual(false)
  })
  it('updateSuggestionFeedbackContent if isUpvoted', () => {
    const isUpvoted = true
    const item = {
      suggestions: [{
        "impact" : "Visibility",
        "suggestionType": "Specification Update",
        "suggestion_metadata": [
            "Memory,RAM,Graphics"
        ],
        "feedbackType": true
      },
      {
        "impact" : "Visibility",
        "suggestionType": "Description Update",
        "suggestion_metadata": [
            
        ],
        "feedbackType": true
      }],
      productSku: '1',
      sellerCode: '2'
    }
    component.vm.updateSuggestionFeedbackContent(isUpvoted, item)
    expect(component.vm.isFeedbackActive).toEqual(true)
  })
  it('updateSuggestionFeedbackContent if !isUpvoted', () => {
    const isUpvoted = false
    const item = {
      suggestions: [{
        "impact" : "Visibility",
        "suggestionType": "Specification Update",
        "suggestion_metadata": [
            "Memory,RAM,Graphics"
        ],
        "feedbackType": true
      },
      {
        "impact" : "Visibility",
        "suggestionType": "Description Update",
        "suggestion_metadata": [
            
        ],
        "feedbackType": true
      }],
      productSku: '1',
      sellerCode: '2'
    }
    component.vm.updateSuggestionFeedbackContent(isUpvoted, item)
    expect(component.vm.isFeedbackActive).toEqual(true)
  })
  it('updateSuggestionFeedbackContent else isUpvoted', () => {
    const isUpvoted = true
    const item = {
      suggestions: [{
        "impact" : "Visibility",
        "suggestionType": "Specification Update",
        "suggestion_metadata": [
            "Memory,RAM,Graphics"
        ],
        "feedbackType": true
      }],
      productSku: null,
      sellerCode: null
    }
    component.vm.updateSuggestionFeedbackContent(isUpvoted, item)
    expect(component.vm.isFeedbackActive).toEqual(true)
  })
  it('updateSuggestionFeedbackContent else', () => {
    const isUpvoted = false
    const item = {
      suggestions: [{
        "impact" : "Visibility",
        "suggestionType": "Specification Update",
        "suggestion_metadata": [
            "Memory,RAM,Graphics"
        ],
        "feedbackType": true
      }],
      productSku: null,
      sellerCode: null
    }
    component.vm.updateSuggestionFeedbackContent(isUpvoted, item)
    expect(component.vm.isFeedbackActive).toEqual(true)
  })
  it('filterCallToUpdateList for pageNumber 2', () => {
    component.vm.pageNumber = 2
    component.vm.filterCallToUpdateList({categoryCode: 'AB-1235', keyword: ''})
    expect(component.vm.optimisationListRequest).toEqual({categoryCode: 'AB-1235', keyword: ''})
  })
  it('filterCallToUpdateList for pageNumber 1', () => {
    component.vm.pageNumber = 1
    component.vm.filterCallToUpdateList({categoryCode: 'AB-1235', keyword: ''})
    expect(component.vm.optimisationListRequest).toEqual({categoryCode: 'AB-1235', keyword: ''})
  })
  it('toggleSuggestionFeedback', () => {
    component.vm.toggleSuggestionFeedback()
    expect(component.vm.isFeedbackActive).toEqual(true)
  })
  it('submitOptimiseFeedback', () => {
    expect(component.vm.submitOptimiseFeedback()).toBeUndefined()
  })
  it('goToPdpPage', () => {
    component.vm.optimisationListRequest.keyword = 'ab'
    component.vm.optimisationListRequest.categoryCode = 'ab'
    expect(component.vm.goToPdpPage({productSku: '1234', categoryName: 'some'})).toBeUndefined()
  })
  it('goToPdpPage only with categoryCode', () => {
    component.vm.optimisationListRequest.keyword = ''
    component.vm.optimisationListRequest.categoryCode = 'ab'
    expect(component.vm.goToPdpPage({productSku: '1234', categoryName: 'some'})).toBeUndefined()
  })
  it('goToPdpPage only with keyword', () => {
    component.vm.optimisationListRequest.keyword = '324'
    component.vm.optimisationListRequest.categoryCode = ''
    expect(component.vm.goToPdpPage({productSku: '1234', categoryName: 'some'})).toBeUndefined()
  })
  it('callOnFeedBackSuccess', () => {
    component.vm.isFeedbackActive = true
    component.vm.callOnFeedBackSuccess()
    expect(component.vm.isFeedbackActive).toBeFalsy()
  })
  it('showOptimisationBanner', () => {
    commonService.setValuesInCookie('productOptimisationBanner', (10 * 365 * 24 * 60 * 60), 'EDE4B0BA9889DAADF98099779F4B5B39A24AC64ECAC593CA1BD25E70B950A9C8')
    component.vm.showOptimisationBanner()
    expect(component.vm.showOptimisationBannerData).toBeTruthy()
  })
  it('showOptimisationBanner else case', () => {
    component.vm.showOptimisationBannerData = false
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
    document.cookie = document.cookie = 'productOptimisationBanner=["cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb4", "cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb"]'
    component.vm.showOptimisationBanner()
    expect(component.vm.showOptimisationBannerData).toBeFalsy()
  })
  it('trackUserAction when route is undefined', () => {
    expect(component.vm.trackUserAction({})).toBeUndefined()
  })
  it('trackUserAction when route is defined', () => {
    useRoute.mockReturnValueOnce({ name: 'someRoute', matched: [{ name: 'product-listing' }] })
    component.vm.route = useRoute()
    expect(component.vm.trackUserAction({})).toBeUndefined()
  })
    it('isSellerHavingPenalty computed returns true', () => {
    vi.spyOn(commonActions, 'isSellerHavingPenalty').mockReturnValue(true)
    expect(component.vm.isSellerHavingPenalty).toBe(true)
  })
  it('isSellerHavingPenalty computed returns false', () => {
    vi.spyOn(commonActions, 'isSellerHavingPenalty').mockReturnValue(false)
    expect(component.vm.isSellerHavingPenalty).toBe(false)
  })
  it('goToAddProduct', () => {
    component = shallowMount(productOptimisationListing, {
      global: {
        plugins: [
          createTestingPinia()
        ]
      },
      mocks: {
        $router: [],
        $t: vi.fn()
      },
    })
    expect(component.vm.goToAddProduct()).toBeUndefined()
  })
})