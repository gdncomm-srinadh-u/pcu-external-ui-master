import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import ScoreProgressBar from '@vue3/components/RA-Product/js/score-progress-bar.js'
import productScoringRules from '@vue3/app-constants/product-scoring-rules.js'
import addNewProdMock from '@vue3/api-mock/add-new-product-mock'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import validationObject from '@vue3/app-constants/validation-object.js'
import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'

setActivePinia(createPinia())
const useCommonStores = useCommonStore()
const prodScoreRules = global.matchApiMockPath('/backend/product-external/api/products/product-score-rules', addNewProdMock).value
useCommonStores.productScoringRules = prodScoreRules
productScoringRules.productScoringConsideredRules = JSON.parse(JSON.stringify((productScoringRules.globalProductScoringObj)))
productScoringRules.scoringRulesOrder = ['MANDATORY_INFO_RULE',
  'RECOMMENDED_ATTRIBUTE_RULE',
  'PRODUCT_TITLE_RULE',
  'DESCRIPTION_RULE',
  'USP_RULE',
  'VARIANT_CREATING_RULE',
  'IMAGE_RULE',
  'REMAINING_ATTRIBUTE_RULE',
  'DIMENSION_RULE'
]
productScoringRules.productScoringConsideredRules['RECOMMENDED_ATTRIBUTE_RULE'].attrCount = 1
productScoringRules.productScoringConsideredRules['REMAINING_ATTRIBUTE_RULE'].attrCount = 1
productScoringRules.isVariantAttrPresent = true

describe('ScoreProgressBar', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ScoreProgressBar, {
      global: {
        plugins: [
          createTestingPinia()
        ]
      },
      propsData: {
        categoryCode: '',
        pageName: 'view'
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('calculateScorePercent', () => {
    productScoringRules.productScoringConsideredRules['MANDATORY_INFO_RULE'].scoreValue = 15
    component.vm.scorePercent = 'width: 0%'
    expect(component.vm.scorePercent).toEqual('width: 0%')
    component.vm.scoringRulesArr.length = 8
    expect(component.vm.scoringRulesArr.length).toEqual(8)
  })

  it('created with getSelectedCatCode & attributes', () => {
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.selectedCatCode = 'ABC-1234'
    const useCommonStores = useCommonStore()
    const prodScoreRules = global.matchApiMockPath('/backend/product-external/api/products/product-score-rules', addNewProdMock).value
    useCommonStores.productScoringRules = prodScoreRules
    component.vm.init()
    component.vm.scoringRulesArr.length = 8
    expect(component.vm.scoringRulesArr.length).toEqual(8)
  })

  it('checkForAttributes with no attributes', () => {
    component.vm.scoringRulesArr = productScoringRules.scoringRulesOrder
    productScoringRules.productScoringConsideredRules['RECOMMENDED_ATTRIBUTE_RULE'].attrCount = 0
    productScoringRules.productScoringConsideredRules['REMAINING_ATTRIBUTE_RULE'].attrCount = 0
    productScoringRules.isVariantAttrPresent = false
    component.vm.checkForAttributes()
    expect(component.vm.scoringRulesArr.length).toEqual(6)
  })
  it('openScoringTooltip with no categoryCode', () => {
    const spy = vi.spyOn(component.vm, 'callScoringRulesAPI')
    component.vm.hideProgressBar = true
    component.vm.openScoringTooltip()
    expect(spy).toHaveBeenCalledTimes(0)
  })

  it('openScoringTooltip with categoryCode', () => {
    const spy = vi.spyOn(component.vm, 'callScoringRulesAPI')
    component.vm.hideProgressBar = true
    component.vm._props.categoryCode = 'Category Code Cn'
    component.vm.isTooltipOpen = false
    component.vm.openScoringTooltip()
    expect(spy).toHaveBeenCalledTimes(1)
  })

  it('openScoringTooltip with tooltip open', () => {
    const spy = vi.spyOn(component.vm, 'callScoringRulesAPI')
    component.vm.hideProgressBar = true
    component.vm._props.categoryCode = 'Category Code Cn'
    component.vm.isTooltipOpen = true
    component.vm.openScoringTooltip()
    expect(spy).toHaveBeenCalledTimes(1)
  })

  it('callScoringRulesApiSuccess', () => {
    component.vm.isTooltipOpen = false
    component.vm._props.productScore = {
      'DESCRIPTION_RULE': 0,
      'EAN_UPC_RULE': 0,
      'IMAGE_RULE': 18,
      'MANDATORY_INFO_RULE': 15,
      'PRODUCT_TITLE_RULE': 0,
      'RECOMMENDED_ATTRIBUTE_RULE': 20,
      'REMAINING_ATTRIBUTE_RULE': 0,
      'TOTAL_SCORE': 65,
      'USP_RULE': 5,
      'VARIANT_CREATING_RULE': 5,
      'VIDEO_URL_RULE': 2
    }
    const useCommonStores = useCommonStore()
    const prodScoreRules = global.matchApiMockPath('/backend/product-external/api/products/product-score-rules', addNewProdMock).value
    useCommonStores.productScoringRules = prodScoreRules
    component.vm.callScoringRulesApiSuccess()
    expect(component.vm.isTooltipOpen).toBe(true)
  })

  it('hideScoringTooltip', () => {
    component.vm.isTooltipOpen = true
    component.vm.hideScoringTooltip()
    expect(component.vm.isTooltipOpen).toBe(false)
  })

  it('getScoreValue', () => {
    validationObject.productItems = [{
      generateItemName: 'abc'
    }, {
      generateItemName: 'bcd'
    }]
    productScoringRules.productScoringConsideredRules['IMAGE_RULE'] = {
      fields: {'images': {}},
      functionName: 'calculateImageScoring',
      scoreValue: 0
    },
    productScoringRules.productScoringConsideredRules['VIDEO_URL_RULE'] = {
      fields: {'url': ''},
      functionName: 'calculateUrlScoring',
      scoreValue: 0
    }
    productScoringRules.productScoringConsideredRules['COMMON_IMAGE_RULE'] = {
      fields: {'commonImages': {}},
      functionName: 'calculateCommonImageScoring',
      scoreValue: 0
    }
    productScoringRules.productScoringConsideredRules['MANDATORY_INFO_RULE'] = {
      fields: {'productName': '', 'brand': '', 'description': '', 'category': ''},
      functionName: 'calculateMandatoryAttrScoring',
      scoreValue: 0
    }
    expect(component.vm.getScoreValue('IMAGE_RULE')).toBe(false)
    expect(component.vm.getScoreValue('REMAINING_ATTRIBUTE_RULE')).toBe(false)
  })
  it('getScoreValue IMAGE_RULE else condition for scoringRulesObj', () => {
    validationObject.productItems = [{
      generateItemName: 'abc'
    }]
    productScoringRules.productScoringConsideredRules['VIDEO_URL_RULE'] = {
      fields: {'url': ''},
      functionName: 'calculateUrlScoring',
      scoreValue: 0
    }
    component.vm._props.pageName = 'edit'
    expect(component.vm.getScoreValue('IMAGE_RULE')).toBe(false)
  })

  it('getScoreValue IMAGE_RULE else condition for scoringRulesObj', () => {
    validationObject.productItems = [{
      generateItemName: 'abc'
    },
    {
      generateItemName: 'bcd'
    }]
    productScoringRules.productScoringConsideredRules['VIDEO_URL_RULE'] = {
      fields: {'url': ''},
      functionName: 'calculateUrlScoring',
      scoreValue: 0
    }
    component.vm._props.pageName = 'edit'
    expect(component.vm.getScoreValue('IMAGE_RULE')).toBe(false)
  })
  it('getScoreValue IMAGE_RULE else condition for productScoreRules', () => {
    productScoringRules.productScoringConsideredRules['VIDEO_URL_RULE'] = {
      scoreValue: 2
    }
    expect(component.vm.getScoreValue('IMAGE_RULE')).toBe(false)
  })
  it('getScoreValue REMAINING_ATTRIBUTE_RULE else condition for scoringRulesObj', () => {
    productScoringRules.productScoringConsideredRules['EAN_UPC_RULE'] = null
    expect(component.vm.getScoreValue('REMAINING_ATTRIBUTE_RULE')).toBe(false)
  })
  it('getScoreValue REMAINING_ATTRIBUTE_RULE else condition for productScoreRules', () => {
    expect(component.vm.getScoreValue('REMAINING_ATTRIBUTE_RULE')).toBe(false)
  })

  it('init with no scoring rules', () => {
    const useCommonStores = useCommonStore()
    const prodScoreRules = global.matchApiMockPath('/backend/product-external/api/products/product-score-rules', addNewProdMock).value
    useCommonStores.productScoringRules = prodScoreRules
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.selectedCatCode = ''
    component.vm.init()
    component.vm.calculateCriteriaCount
    expect(component.vm.getScorePercent()).toBeUndefined()
  })

  it('getScoreValue with empty object', () => {
    productScoringRules.productScoringConsideredRules = {}
    expect(component.vm.getScoreValue()).toBeFalsy()
  })

  it('returnLabelColor', () => {
    component.vm.totalScore = -1
    expect(component.vm.returnLabelColor).toEqual('')
    component.vm.totalScore = 101
    expect(component.vm.returnLabelColor).toEqual('')
    component.vm.totalScore = 27
    expect(component.vm.returnLabelColor).toEqual('red')
    component.vm.totalScore = 55
    expect(component.vm.returnLabelColor).toEqual('yellow')
    component.vm.totalScore = 79
    expect(component.vm.returnLabelColor).toEqual('green')
    component.vm.totalScore = 90
    expect(component.vm.returnLabelColor).toEqual('blue')
  })
  it('toggleCriteriaMobile', () => {
    expect(component.vm.toggleCriteriaMobile()).toBeUndefined()
  })
})
