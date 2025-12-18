import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import {flow1Store} from '@vue3/store/module/flow1-store'
import { setActivePinia, createPinia } from 'pinia'
import ProductInfoMobileView from '@vue3/components/RA-Product/js/mobile/product-info-mobile-view.js'

setActivePinia(createPinia())

describe('ProductInfoMobileView', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ProductInfoMobileView, {})
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('getImagePath', () => {
    expect(ProductInfoMobileView.name).toEqual('ProductInfoMobileView')
  }),

  it('toggleSizeChartPreviewPopup', () => {
    component.vm.toggleSizeChartPreviewPopup()
    expect(component.vm.openPreviewPopup).toBeTruthy()
  }),

  it('checkSizeAttrPresent else', () => {
    expect(component.vm.checkSizeAttrPresent).toBeFalsy()
  }),
  
  it('checkSizeAttrPresent', () => {
    const flow1Stores = flow1Store()
    flow1Stores.categoryData = {
      catalog: {
        catalogCode: '10001',
        catalogType: 'MASTER_CATALOG',
        id: '41591a5a-daad-11e4-b9d6-1681e6b88ec1',
        name: 'MASTER CATALOG'
      },
      categoryAttributes: [{
        attributeCode: 'BR-M036969',
        attributeType: 'DEFINING_ATTRIBUTE',
        basicView: true,
        description: 'QnJhbmQgKFByZWRlZmluZWQp',
        descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
        id: '176cff65-5e57-4458-920d-2d120d471d22',
        mainAttributeFlag: false,
        mainDefiningAttribute: false,
        name: 'Brand',
        nameEnglish: 'Brand ENGLISH 3',
        screeningMandatory: false,
        searchAble: true,
        sequence: 0,
        skuValue: false,
        usp: true,
        variantCreatingUI: false,
        variantCreation: false,
        mandatory: true
      }],
      sizeAttribute: true,
      categoryCode: 'AP-1000005',
      childCount: 0,
      defaultDescription: 'PHA+dGVzdGluZ2IgOTg0OTM4OTQ8L3A+',
      description: null,
      descriptionEnglish: 'bnVsbA==',
      display: false,
      id: '1c76df0b-8439-409b-a834-af58c36bdb4b',
      internalActivationInterval: null,
      logisticAdjustment: 1,
      masterCategoryReference: null,
      name: 'apple',
      nameEnglish: null,
      needIdentity: true,
      parentCategoryId: '2d12d31f-dcf5-41e6-981b-f7cf35a2c0dc',
      salesCategoryReference: null,
      sequence: 1,
      shippingResponses: [{
        ageLimit: null,
        deliveredByMerchant: false,
        directFlight: false,
        id: '2894bb19-9306-4911-8858-41e283b2fd94',
        specialHandling: true
      }],
      shortDescription: 'abcd',
      state: null,
      viewable: false,
      warranty: false
    }
    expect(component.vm.checkSizeAttrPresent).toBeFalsy()
  })
})
