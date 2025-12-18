import { vitest, expect } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'

import { useCommonStore } from '@vue3/store/module/common-store'
import { flow1Store } from '@vue3/store/module/flow1-store'

import { createTestingPinia } from '@pinia/testing'
import categoryObj from '@vue3/app-constants/category-data'
import brandObj from '@vue3/app-constants/brand-data'
import validationObj from '@vue3/app-constants/validation-object'
import ApiParamsService from '@vue3/utils/get-api-params-service'

describe('get-api-params-service.js', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ApiParamsService, {
      mocks: {
        preventDefault: () => false
      },
      global: {
        plugins: [
          createTestingPinia()
        ]
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('catalogType', () => {
    expect(ApiParamsService.catalogType()).toEqual('MASTER_CATALOG')
  })

  it('subCategoryParams', () => {
    categoryObj.catalogData.id = 'test'
    const subcatId = flow1Store()
    subcatId.createNewProduct.subCatId = 'testingId'
    let result = {
      catalogType: 'MASTER_CATALOG',
      catalogId: useCommonStore().catalogData.id,
      filterType: 'ACTIVE',
      parentId: 'testingId'
    }
    expect(ApiParamsService.subCategoryParams()).toEqual(result)
  })

  it('topCategoryParams', () => {
    const productName = flow1Store()
    productName.createNewProduct.productName = 'testProduct'
    let result = {
      keyword: 'testProduct',
      size: 5
    }
    expect(ApiParamsService.topCategoryParams()).toEqual(result)
  })

  it('catAttrDataParams', () => {
    const subcatId = flow1Store()
    subcatId.createNewProduct.subCatId = 'testingId'
    expect(ApiParamsService.catAttrDataParams()).toEqual('testingId')
  })

  it('brandListSearch', () => {
    brandObj.availableBrands.brandListSearchValue = 'test1'
    brandObj.availableBrands.markForDelete = false
    brandObj.availableBrands.page = 10
    brandObj.availableBrands.size = 20
    let result = {
      brandName: 'test1',
      markForDelete: false,
      page: 10,
      size: 20
    }
    expect(ApiParamsService.brandListSearch()).toEqual(result)
    expect(component.vm.mounted).toEqual(undefined)
  })

  it('brandSuggestionsParams', () => {
    brandObj.page = 1
    brandObj.size = 10
    brandObj.searchFlag = true
    brandObj.value = 'test1'
    let result = {
      page: 1,
      size: 10,
      isSearch: true,
      value: 'test1'
    }
    expect(ApiParamsService.brandSuggestionsParams()).toEqual(result)
  })

  it('generateShippingWeightParams', () => {
    validationObj['productDimension']['length'].value = 10
    validationObj['productDimension']['width'].value = 10
    validationObj['productDimension']['height'].value = 10
    validationObj['productDimension']['weight'].value = 10
    const selectedCatCode = flow1Store()
    selectedCatCode.createNewProduct.selectedCatCode = 'testingCode'
    let result = {
      length: 10,
      width: 10,
      height: 10,
      weight: 10,
      categoryCode: 'testingCode'
    }
    expect(ApiParamsService.generateShippingWeightParams()).toEqual(result)
  })

  it('newBrandRequest', () => {
    brandObj.brand = {
      brandName: 'testingBrand',
      brandDescription: 'testingBrand',
      imageLogo: {
        name: 'logofile',
        file: new File(['dummy content'], 'example.png', {type: 'image/png'})
      },
      profileBanner: {
        name: 'profileLogo',
        file: new File(['dummy content'], 'example.png', {type: 'image/png'})
      }
    }
    ApiParamsService.newBrandRequest()
  })
})
