import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import ExcludedCategoryPopUP from '@vue3/components/add-bulk-product/js/excluded-category-pop-up.js'
import i18n from '@vue3/i18n'
vi.mock('@vue3/api/product-listing-service', () => ({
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
  })
}))
describe('Footer', () => {
  let component
  global.open = vi.fn()
  beforeEach(() => {
    component = shallowMount(ExcludedCategoryPopUP, {
      i18n
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('closeExcludedCategoryPopUp', () => {
    expect(component.vm.closeExcludedCategoryPopUp()).toBeUndefined()
  })
  it('getCategoryName for en', () => {
    i18n.global.locale.value = 'en'
    expect(component.vm.getCategoryName({categoryName: 'ab', categoryEnglishName: 'ab EN'})).toEqual('ab EN')
  })
  it('getCategoryName for in', () => {
    i18n.global.locale.value = 'id'
    expect(component.vm.getCategoryName({categoryName: 'ab', categoryEnglishName: 'ab EN'})).toEqual('ab')
  })
  it('getCategoryName for en without english name', () => {
    i18n.global.locale.value = 'en'
    expect(component.vm.getCategoryName({categoryName: 'ab', categoryEnglishName: null})).toEqual('ab')
  })
})
