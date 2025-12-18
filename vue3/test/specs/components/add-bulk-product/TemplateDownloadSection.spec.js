import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import TemplateDownloadSection from '@vue3/components/add-bulk-product/js/template-download-section.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import { JSDOM } from 'jsdom'
import {useCommonStore} from '@vue3/store/module/common-store'
setActivePinia(createPinia())
const { window } = new JSDOM()
global.window = window

global.window.URL.createObjectURL = function () {}
global.window.dataLayer = []
let businessPartner = {
  company: {
    merchantType: 'CM'
  },
  multiDefaultAddressFlag: true
}
const userDetails = {
  categories: ['123'],
  userId: 'cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb'
}
useCommonStore().mutateUserDetails(userDetails)

const subCatData = {
  'id': '1535233e-0e00-498d-9683-ae908018e57d',
  'name': 'abcd',
  'categoryCode': 'AB-1000013',
  'catalog': null,
  'parentCategoryId': null,
  'nameEnglish': 'abcd',
  'childCount': 0
}

vi.mock('@vue3/api/product-listing-service', () => ({
  getSubcategoryData: vi.fn((data, successCB, errorCB) => {
    successCB({
      body: {
        'success': true,
        'requestId': 'swathiampi@mailinator.com-3157445522592697090',
        'content': [{
          'id': '1535233e-0e00-498d-9683-ae908018e57d',
          'name': 'abcd',
          'categoryCode': 'AB-1000013',
          'sequence': 0,
          'shortDescription': null,
          'description': null,
          'defaultDescription': 'bmV3',
          'state': null,
          'display': false,
          'logisticAdjustment': 12,
          'warranty': false,
          'needIdentity': false,
          'activated': true,
          'viewable': false,
          'catalog': null,
          'parentCategoryId': null,
          'internalActivationInterval': 121,
          'nameEnglish': 'abcd',
          'descriptionEnglish': 'dGVzdA==',
          'childCount': 0
        }]
      }
    })
    errorCB({ body: { errorMessage: 'some error' } })
  }
  ),
  getCategoryListForGenericTemplate: vi.fn((params, successCB, errorCB) => {
    successCB({
      body: {
        'success': true,
        'requestId': 'parvej@mailinator.com-5142561121909844582',
        'content': [
          {
            'id': '336d38c5-4b35-4ae0-8463-5f220ddf7fa8',
            'storeId': null,
            'createdDate': null,
            'createdBy': null,
            'updatedDate': null,
            'updatedBy': null,
            'version': null,
            'categoryCode': 'JK-1000029',
            'categoryName': 'JKAllCombinationC1',
            'categoryEnglishName': 'JKAllCombinationC1',
            'parentCategory': '',
            'children': [
              {
                'id': 'dd7a00f9-b1b3-46fe-a9b4-1fe2b5338427',
                'categoryCode': 'JK-1000030',
                'categoryName': 'JKAllCombinationC2',
                'categoryEnglishName': 'JKAllCombinationC2',
                'parentCategory': '336d38c5-4b35-4ae0-8463-5f220ddf7fa8',
                'children': [
                  {
                    'id': 'b639ba77-77fc-4325-933a-6e919f826ff1',
                    'categoryCode': 'JK-1000031',
                    'categoryName': 'JKAllCombinationC3',
                    'categoryEnglishName': 'JKAllCombinationC3 EN',
                    'parentCategory': 'dd7a00f9-b1b3-46fe-a9b4-1fe2b5338427',
                    'children': null,
                    'genericTemplateEligible': false
                  },
                  {
                    'id': 'b4e52a24-1128-4acd-a31c-fb5077755a7d',
                    'categoryCode': 'JK-1000032',
                    'categoryName': 'JKAllCombinationC4',
                    'categoryEnglishName': 'JKAllCombinationC4 EN',
                    'parentCategory': 'dd7a00f9-b1b3-46fe-a9b4-1fe2b5338427',
                    'children': null,
                    'genericTemplateEligible': false
                  }
                ],
                'genericTemplateEligible': false
              }
            ],
            'genericTemplateEligible': false
          },
          {
            'id': '476a218f-91f1-4a37-92eb-844df2a48903',
            'storeId': null,
            'createdDate': null,
            'createdBy': null,
            'updatedDate': null,
            'updatedBy': null,
            'version': null,
            'categoryCode': 'PO-1000037',
            'categoryName': 'PostLiveAutomationCategoryConfig',
            'categoryEnglishName': 'PostLiveAutomationCategoryConfig EN',
            'parentCategory': '',
            'children': null,
            'genericTemplateEligible': false
          },
          {
            'id': 'c32ff6bd-5a32-47fa-97a3-4927862f7e05',
            'storeId': null,
            'createdDate': null,
            'createdBy': null,
            'updatedDate': null,
            'updatedBy': null,
            'version': null,
            'categoryCode': 'NE-1000429',
            'categoryName': 'New category for Cache check 1',
            'categoryEnglishName': 'New category for Cache check 1 EN',
            'parentCategory': '',
            'children': [
              {
                'id': '717c9e41-fbab-49c2-b399-985419163ba5',
                'categoryCode': 'NE-1000430',
                'categoryName': 'New category for Cache check 2',
                'categoryEnglishName': 'New category for Cache check 2 EN',
                'parentCategory': 'c32ff6bd-5a32-47fa-97a3-4927862f7e05',
                'children': null,
                'genericTemplateEligible': false
              }
            ],
            'genericTemplateEligible': false
          },
          {
            'id': '06a28377-9369-405e-8a97-8294b19bb19e',
            'storeId': null,
            'createdDate': null,
            'createdBy': null,
            'updatedDate': null,
            'updatedBy': null,
            'version': null,
            'categoryCode': 'A1-1000001',
            'categoryName': 'A1Master+Sales+Warna+Ukaran+CheckInSeoul',
            'categoryEnglishName': 'A1Master+Sales+Warna+Ukaran+CheckInSeoul EN',
            'parentCategory': '',
            'children': [
              {
                'id': 'd3206d59-b014-4862-ba82-633fe0dbe88b',
                'categoryCode': 'A2-1000001',
                'categoryName': 'A2Master+Sales+Warna+Ukaran+CheckInSeoul',
                'categoryEnglishName': 'A2Master+Sales+Warna+Ukaran+CheckInSeoul EN',
                'parentCategory': '06a28377-9369-405e-8a97-8294b19bb19e',
                'children': [
                  {
                    'id': '425c035f-0126-44c5-8346-4090eb2f2590',
                    'categoryCode': 'A3-1000001',
                    'categoryName': 'A3Master+Sales+Warna+Ukaran+CheckInSeoul',
                    'categoryEnglishName': 'A3Master+Sales+Warna+Ukaran+CheckInSeoul EN',
                    'parentCategory': 'd3206d59-b014-4862-ba82-633fe0dbe88b',
                    'children': null,
                    'genericTemplateEligible': false
                  }
                ],
                'genericTemplateEligible': false
              }
            ],
            'genericTemplateEligible': false
          },
          {
            'id': '7820e4f3-5a6f-4b4d-995e-b32c3fc13d80',
            'storeId': null,
            'createdDate': null,
            'createdBy': null,
            'updatedDate': null,
            'updatedBy': null,
            'version': null,
            'categoryCode': 'CA-1000810',
            'categoryName': 'CategoryDefiningWarna+UkaranC1',
            'categoryEnglishName': 'CategoryDefiningWarna+UkaranC1 EN',
            'parentCategory': '',
            'children': [
              {
                'id': 'bbfbd50d-875f-4ff0-899a-9ab8432e6601',
                'categoryCode': 'CA-1000811',
                'categoryName': 'CategoryDefiningWarna+UkaranC2',
                'categoryEnglishName': 'CategoryDefiningWarna+UkaranC2 EN',
                'parentCategory': '7820e4f3-5a6f-4b4d-995e-b32c3fc13d80',
                'children': [
                  {
                    'id': '5fbeda93-7f37-4825-aaff-cec5736d39b3',
                    'categoryCode': 'CA-1000812',
                    'categoryName': 'CategoryDefiningWarna+UkaranC3',
                    'categoryEnglishName': 'CategoryDefiningWarna+UkaranC3 EN',
                    'parentCategory': 'bbfbd50d-875f-4ff0-899a-9ab8432e6601',
                    'children': null,
                    'genericTemplateEligible': false
                  },
                  {
                    'id': '1a261743-a142-4f28-af43-b670a9c28671',
                    'categoryCode': 'CA-1000813',
                    'categoryName': 'CategoryDefiningWarna+UkaranC4',
                    'categoryEnglishName': 'CategoryDefiningWarna+UkaranC4 EN',
                    'parentCategory': 'bbfbd50d-875f-4ff0-899a-9ab8432e6601',
                    'children': null,
                    'genericTemplateEligible': false
                  }
                ],
                'genericTemplateEligible': false
              }
            ],
            'genericTemplateEligible': false
          },
          {
            'id': 'f07a3865-711c-44d6-9cc5-035e12992d0e',
            'storeId': null,
            'createdDate': null,
            'createdBy': null,
            'updatedDate': null,
            'updatedBy': null,
            'version': null,
            'categoryCode': 'RA-1000046',
            'categoryName': 'Raghav Master Test Category',
            'categoryEnglishName': 'Raghav Master Test Category EN',
            'parentCategory': '',
            'children': null,
            'genericTemplateEligible': false
          },
          {
            'id': 'd1e1465b-6254-4099-b66d-0da41ce8a2c4',
            'storeId': null,
            'createdDate': null,
            'createdBy': null,
            'updatedDate': null,
            'updatedBy': null,
            'version': null,
            'categoryCode': 'AL-1000041',
            'categoryName': 'All3TypesOfWarnaC1',
            'categoryEnglishName': 'All3TypesOfWarnaC1 EN',
            'parentCategory': '',
            'children': [
              {
                'id': 'a7174231-76ff-40aa-a131-91541d994171',
                'categoryCode': 'AL-1000042',
                'categoryName': 'All3TypesOfWarnaC2',
                'categoryEnglishName': 'All3TypesOfWarnaC2 EN',
                'parentCategory': 'd1e1465b-6254-4099-b66d-0da41ce8a2c4',
                'children': [
                  {
                    'id': 'a5d67e47-692d-49fd-89af-91960aac39b2',
                    'categoryCode': 'AL-1000043',
                    'categoryName': 'All3TypesOfWarnaC3',
                    'categoryEnglishName': 'All3TypesOfWarnaC3 EN',
                    'parentCategory': 'a7174231-76ff-40aa-a131-91541d994171',
                    'children': null,
                    'genericTemplateEligible': false
                  },
                  {
                    'id': '926721ac-7654-4a24-a84b-65558af158a9',
                    'categoryCode': 'AL-1000044',
                    'categoryName': 'All3TypesOfWarnaC4',
                    'categoryEnglishName': 'All3TypesOfWarnaC4 EN',
                    'parentCategory': 'a7174231-76ff-40aa-a131-91541d994171',
                    'children': null,
                    'genericTemplateEligible': false
                  }
                ],
                'genericTemplateEligible': false
              }
            ],
            'genericTemplateEligible': false
          },
          {
            'id': '377bc02e-9060-451b-a915-b1c3971926cc',
            'storeId': null,
            'createdDate': null,
            'createdBy': null,
            'updatedDate': null,
            'updatedBy': null,
            'version': null,
            'categoryCode': 'OT-1000012',
            'categoryName': 'OtherDefiningAttribute+OnlyPredefinedAttributeC1+NoDefiWarna',
            'categoryEnglishName': 'OtherDefiningAttribute+OnlyPredefinedAttributeC1+NoDefiWarna EN',
            'parentCategory': '',
            'children': [
              {
                'id': '92ce980f-7483-47d8-bd38-57cdbbdb0938',
                'categoryCode': 'OT-1000014',
                'categoryName': 'OtherDefiningAttribute+OnlyPredefinedAttributeC3',
                'categoryEnglishName': 'OtherDefiningAttribute+OnlyPredefinedAttributeC3 EN',
                'parentCategory': '377bc02e-9060-451b-a915-b1c3971926cc',
                'children': null,
                'genericTemplateEligible': false
              },
              {
                'id': '28fd35e5-c8d9-4c51-90fb-b3db2c407d3b',
                'categoryCode': 'OT-1000013',
                'categoryName': 'OtherDefiningAttribute+OnlyPredefinedAttributeC2',
                'categoryEnglishName': 'OtherDefiningAttribute+OnlyPredefinedAttributeC2 EN',
                'parentCategory': '377bc02e-9060-451b-a915-b1c3971926cc',
                'children': null,
                'genericTemplateEligible': false
              }
            ],
            'genericTemplateEligible': false
          },
          {
            'id': '642d2541-9f9e-4182-abbe-fb4802b1ec7e',
            'storeId': null,
            'createdDate': null,
            'createdBy': null,
            'updatedDate': null,
            'updatedBy': null,
            'version': null,
            'categoryCode': 'MA-1000113',
            'categoryName': 'MasterJK1',
            'categoryEnglishName': 'MasterJK1 EN',
            'parentCategory': '',
            'children': [
              {
                'id': '13dec2f4-8ec9-4c83-ae64-c387cc018386',
                'categoryCode': 'MA-1000114',
                'categoryName': 'MasterJK2',
                'categoryEnglishName': 'MasterJK2 EN',
                'parentCategory': '642d2541-9f9e-4182-abbe-fb4802b1ec7e',
                'children': [
                  {
                    'id': 'b3908475-ee5a-4bf8-8dd0-5196f7bcd02e',
                    'categoryCode': 'MA-1000115',
                    'categoryName': 'MasterJK3',
                    'categoryEnglishName': 'MasterJK3 EN',
                    'parentCategory': '13dec2f4-8ec9-4c83-ae64-c387cc018386',
                    'children': null,
                    'genericTemplateEligible': false
                  },
                  {
                    'id': '9a8167d5-a138-44fa-a17d-02c7e6c46bab',
                    'categoryCode': 'MA-1000118',
                    'categoryName': 'MasterJk5',
                    'categoryEnglishName': 'MasterJk5 EN',
                    'parentCategory': '13dec2f4-8ec9-4c83-ae64-c387cc018386',
                    'children': null,
                    'genericTemplateEligible': false
                  },
                  {
                    'id': '02a64463-b5ad-4a81-8ec7-b6964b7d6232',
                    'categoryCode': 'MA-1000117',
                    'categoryName': 'MasterJk4',
                    'categoryEnglishName': 'MasterJk4 EN',
                    'parentCategory': '13dec2f4-8ec9-4c83-ae64-c387cc018386',
                    'children': null,
                    'genericTemplateEligible': false
                  }
                ],
                'genericTemplateEligible': false
              }
            ],
            'genericTemplateEligible': false
          },
          {
            'id': '33021138-915e-42f4-8ca8-a84af4c28129',
            'storeId': null,
            'createdDate': null,
            'createdBy': null,
            'updatedDate': null,
            'updatedBy': null,
            'version': null,
            'categoryCode': 'FL-1000015',
            'categoryName': 'FlagCheck1',
            'categoryEnglishName': 'FlagCheck1 EN',
            'parentCategory': '',
            'children': null,
            'genericTemplateEligible': false
          }
        ]
      }
    })
    errorCB({ body: { errorMessage: 'some error' } })
  }),
  getCatalogData: vi.fn((success, errorHandler) => {
    success({
      body: {
        'errorMessage': null,
        'errorCode': null,
        'success': true,
        'requestId': 'ratan@mail.com-8612420352398145266',
        'content': [
          {
            'id': '41591a5a-daad-11e4-b9d6-1681e6b88ec1',
            'name': 'MASTER CATALOG',
            'catalogCode': '10001',
            'catalogType': 'MASTER_CATALOG'
          }
        ],
        'metadata': {
          'page': 0,
          'size': 0,
          'totalItems': null
        }
      }
    })
    errorHandler({body: {errorMessage: 'some error'}})
  }
  ),
  templateDownload: vi.fn((data, successCB, errorCB) => {
    successCB({
      body: {
        'success': true,
        'requestId': 'swathiampi@mailinator.com-3157445522592697090'
      }
    })
    errorCB({ body: { errorMessage: 'some error' } })
  }
  ),
  genericTemplateDownload: vi.fn((successCB, errorCB) => {
    successCB({
      body: {
        'requestId': 'yukianto.external@mailinator.com--3960521755958135570',
        'success': true,
        'value': {
          'filePath': '/filestore/mta/template/TOQ-15126/general_template.xlsm'
        }
      }
    })
    errorCB({ body: { errorMessage: 'some error' } })
  }),
  downloadMultiPpTemplate: vi.fn((successCB, errorCB) => {
    successCB({
      body: {
        'success': true
      }
    })
    errorCB({ body: { errorMessage: 'some error' } })
  })
}))

describe('TemplateDownloadSection', () => {
  let component
  beforeEach(() => {
    component = shallowMount(TemplateDownloadSection, {
      mocks: {
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      global: {
        plugins: [
          createTestingPinia()
        ]
      },
    })
    component.vm.$eventManager = {
      emit: vi.fn()
    }
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('callOnCatalogIdSuccess', () => {
    component.vm.callOnCatalogIdSuccess([{id: 'ABCDE'}])
    expect(component.vm.catalogId).toEqual('ABCDE')
  })

  it('callOnCatalogIdSuccess with empty categories in session', () => {
    const userDetails = {
      categories: [],
      userId: 'cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb'
    }
    useCommonStore().mutateUserDetails(userDetails)
    component.vm.callOnCatalogIdSuccess([{id: 'ABCDE'}])
    expect(component.vm.catalogId).toEqual('ABCDE')
  })

  it('getSubcategoryDetailsSuccess with parentIndex not -1', () => {
    component.vm.parentIndex = 2
    component.vm.categoryData = {'0': ['1234'], '1': ['1234'], '2': ['12345'], '3': ['12345']}
    component.vm.categorySelected = [{text: 'ab'}, {text: 'csd'}, {text: 'ef'}]
    component.vm.getSubcategoryDetailsSuccess(subCatData)
    expect(component.vm.categoryData['3']).toBeUndefined()
  })

  it('getSubcategoryDetailsSuccess with index < 2', () => {
    component.vm.parentIndex = 0
    component.vm.categoryData = {'0': ['1234'], '1': ['1234']}
    component.vm.categorySelected = [{text: 'ab'}]
    component.vm.getSubcategoryDetailsSuccess(subCatData)
    expect(component.vm.categoryData['1'].length).toEqual(0)
  })
  it('getSubcategoryDetailsSuccess else case', () => {
    component.vm.parentIndex = -1
    component.vm.categoryData = {'0': ['1234'], '1': ['1234']}
    component.vm.categorySelected = [{text: 'ab'}]
    component.vm.getSubcategoryDetailsSuccess(subCatData)
    expect(component.vm.getSubcategoryDetailsSuccess(subCatData)).toBeUndefined()
  })

  it('getSubcategoryDetails with parentIndex not -1', () => {
    component.vm.catalogId = 'ABCDE'
    component.vm.categorySelected = [{
      value: 0
    }]
    component.vm.categoryData = {
      '0': [{
        id: 'abc123',
        childCount: 2
      }]
    }
    component.vm.getSubcategoryDetails(0, 0)
    expect(component.vm.childCount).toEqual(2)
  })

  it('checkIsCategoryDisabled', () => {
    component.vm.categoryData = {
      '0': [],
      '1': ['abcd']
    }
    expect(component.vm.checkIsCategoryDisabled(1)).toBe(false)
  })

  it('downloadCategoryTemplate', () => {
    component.vm.selectedCatData = {
      name: 'Test Product'
    }
    const useCommonStores = useCommonStore()
    useCommonStores.languageKey = 'en'
    component.vm.selectedCatData.selectedCategoryCode = ['1234']
    component.vm.selectedCategoryName['en'] = ['Test Product']
    component.vm.downloadCategoryTemplate()
  })
  it('openCloseExcludedCategoryPopUp', () => {
    component.vm.isOpenExcludedCategoryPopUp = true
    expect(component.vm.getExcludedCategoryPopUp()).toBeUndefined()
  })
  it('downloadGenericTemplate', () => {
    component.vm.downloadGenericTemplate()
  })

  it('genericTemplateDownloadSuccess if case', () => {
    component.vm.genericTemplateDownloadSuccess({errorMessage: 'Unspecified error :Download is in progress'})
    expect(useCommonStore().showTextLoader).toBe(false)
  })
  it('genericTemplateDownloadSuccess else case', () => {
    expect(component.vm.genericTemplateDownloadSuccess({errorMessage: 'Unspecified error :Download is in progresss', value: {filePath: 'abc'}})).toBeUndefined()
  })

  it('checkCncMultipp', () => {
    const useCommonStores = useCommonStore()
    let businessPartners = {
      company: {
        merchantType: 'CM'
      },
      multiDefaultAddressFlag: true
    }
    useCommonStores.businessPartner = businessPartners
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    expect(component.vm.checkCncMultipp).toBe(true)
  })

  it('downloadMultiPpTemplate cncActivated en', () => {
    const businessPartner = {
      company: {
        'cncActivated': true
      }
    }
    const useCommonStores = useCommonStore()
    useCommonStore().mutateBusinessPartner(businessPartner)
    useCommonStores.languageKey = 'en'
    expect(component.vm.downloadMultiPpTemplate()).toBeUndefined()
  })

  it('seeTutorialTracker', () => {
    expect(component.vm.seeTutorialTracker()).toBeUndefined()
  })
  it('isCncMerchant', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    let businessPartners = {
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': false,
        merchantType: 'CC'
      },
      'productSettings': {
        'regular': false,
        'fbb': false,
        'offlineToOnline': false,
        'cnc': false
      },
      multiDefaultAddressFlag: true
    }
    useCommonStores.businessPartner = businessPartners
    expect(component.vm.isCncMerchant).toBeTruthy()
  })
  it('isCncMerchant - isMppForWHEnabled', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, mppForWhEnabled: true}
    let businessPartners = {
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': false,
        merchantType: 'TD'
      },
      'productSettings': {
        'regular': false,
        'fbb': false,
        'offlineToOnline': false,
        'cnc': false
      },
      multiDefaultAddressFlag: true
    }
    useCommonStores.businessPartner = businessPartners
    expect(component.vm.isCncMerchant).toBeTruthy()
  })
  it('setSelectedCatName', () => {
    component.vm.parentIndex = 0
    component.vm.childIndex = 0
    component.vm.categoryData = {0: [{name: 'qwe'}]}
    expect(component.vm.setSelectedCatName()).toBeUndefined()
  })
  it('resetCategoryDataNew', () => {
    component.vm.childCount = 1
    expect(component.vm.resetCategoryDataNew(0)).toBeUndefined()
  })
  it('callOnTemplateDownloadSuccess', () => {
    component.vm.selectedCatData = {
      name: 'Test Product'
    }
    component.vm.selectedCategoryName = {en: ['Test Product']}
    expect(component.vm.callOnTemplateDownloadSuccess({body: {}})).toBeUndefined()
  })
  it('callOnTemplateDownloadFailure', () => {
    component.vm.selectedCatData = {
      name: 'Test Product'
    }
    component.vm.selectedCategoryName = {en: ['Test Product']}
    expect(component.vm.callOnTemplateDownloadFailure({body: {}})).toBeUndefined()
  })
  it('excludedCategoryPopUpSuccess if case', () => {
    expect(component.vm.excludedCategoryPopUpSuccess({body: {}})).toBeUndefined()
  })
  it('excludedCategoryPopUpSuccess else case', () => {
    component.vm.isOpenExcludedCategoryPopUp = true
    component.vm.$options.watch.getLanguageKey.call(component.vm, 'en', 'en')
    expect(component.vm.excludedCategoryPopUpSuccess({body: {}})).toBeUndefined()
  })
  it('genericTemplateDownloadFailure else case', () => {
    component.vm.selectedCategoryName = {en: ['Test Product']}
    component.vm.categorySelected = [{0: ''}]
    component.vm.$options.watch.getLanguageKey.call(component.vm, 'en', 'id')
    expect(component.vm.genericTemplateDownloadFailure({body: {}})).toBeUndefined()
  })
  it('bulkTemplateVersion', () => {
    const commonStore = useCommonStore()
    const JsonTemplate = "{ \"version\": \"1.1\", \"en\": \"You can now add variant images separately.\", \"id\": \"Sekarang Anda bisa menambah varian foto secara terpisah.\" }"
    commonStore.featureSwitchData = {bulkExcelVersioningDescription: JsonTemplate}
    expect(component.vm.bulkTemplateVersion).toBe("1.1")
  })
  it('updateTemplateBanner', () => {
    component.vm.selectedRadioIndex = 0
    component.vm.$options.watch.selectedRadioIndex.call(component.vm, 0)
    expect(component.vm.updateTemplateBanner(0)).toBeUndefined()
  })
})
