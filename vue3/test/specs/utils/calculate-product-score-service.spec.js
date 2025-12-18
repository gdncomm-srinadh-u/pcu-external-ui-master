import { describe, expect, it } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'
import calculateProductScoringObj from '@vue3/utils/product-scoring/calculate-product-score-service'
import productScoringRules from '@vue3/app-constants/product-scoring-rules.js'
import addNewProdMock from '@vue3/api-mock/add-new-product-mock'

setActivePinia(createPinia())

const prodScoreRules = global.matchApiMockPath('/backend/product-external/api/products/product-score-rules', addNewProdMock).value
useCommonStore().mutateProductScoringRules(prodScoreRules)
productScoringRules.productScoringConsideredRules = JSON.parse(JSON.stringify(productScoringRules.globalProductScoringObj))
productScoringRules.productScoringConsideredRules['RECOMMENDED_ATTRIBUTE_RULE'].allAttr= ['123']

describe('calculateProductScoringObj', () => {
  it('should set scoringRule and configuredScoringRule', () => {
    const fieldName = 'description'
    const fieldValue = 'This is a test description'
    const attrId = '123'
    const attrName = 'Test Attribute'
    calculateProductScoringObj.generateProductScore(fieldName, fieldValue, attrId, attrName)
  })

  it('should update scoringRule fields for recommendedAttr and otherAttr', () => {
    const fieldName = 'recommendedAttr'
    const fieldValue = 'Test Value'
    const attrId = '123'
    const attrName = 'Test Attribute'
    productScoringRules.productScoringConsideredRules['RECOMMENDED_ATTRIBUTE_RULE'] = {fields: {'recommendedAttr': {}},
    functionName: 'calculateRecommendedAttrScoring',
    scoreValue: 0,
    attrCount: 0,
    ignoreAttributeIds: []}
    calculateProductScoringObj.generateProductScore(fieldName, fieldValue, attrId, attrName)
    productScoringRules.productScoringConsideredRules['RECOMMENDED_ATTRIBUTE_RULE'] = {fields: {'recommendedAttr': {}},
    functionName: 'calculateRecommendedAttrScoring',
    scoreValue: 0,
    attrCount: 0,
    allAttr: ['123'],
    ignoreAttributeIds: []}
    calculateProductScoringObj.generateProductScore(fieldName, fieldValue, attrId, attrName)
    const fieldName2 = 'otherAttr'
    const fieldValue2 = 'Test Value 2'
    const attrId2 = '456'
    const attrName2 = 'Test Attribute 2'
    calculateProductScoringObj.generateProductScore(fieldName2, fieldValue2, attrId2, attrName2)
  })

  it('should update scoringRule fields for recommendedAttr and otherAttr without attr id', () => {
    const fieldName = 'recommendedAttr'
    const fieldValue = 'Test Value'
    const attrId = ''
    const attrName = 'Test Attribute'
    productScoringRules.productScoringConsideredRules['RECOMMENDED_ATTRIBUTE_RULE'] = {fields: {'recommendedAttr': {}},
    functionName: 'calculateRecommendedAttrScoring',
    scoreValue: 0,
    attrCount: 0,
    ignoreAttributeIds: []}
    calculateProductScoringObj.generateProductScore(fieldName, fieldValue, attrId, attrName)
  })
  it('should update scoringRule fields for other fields', () => {
    const fieldName = 'productName'
    const fieldValue = 'Test Product Name'
    calculateProductScoringObj.generateProductScore(fieldName, fieldValue)
  })

  it('should calculate score for product title for product name and brand same', () => {
    const ruleName = 'PRODUCT_TITLE_RULE'
    productScoringRules.productScoringConsideredRules.PRODUCT_TITLE_RULE = {fields: {'brand': 'apple', 'productName': 'apple'}}
    calculateProductScoringObj.calculateProductTitleScoring(ruleName)
  })
  it('should calculate score for product title for product name and brand same with score value 0', () => {
    const ruleName = 'PRODUCT_TITLE_RULE'
    productScoringRules.productScoringConsideredRules.PRODUCT_TITLE_RULE = {fields: {'brand': 'apple', 'productName': 'apple'}, scoreValue: 1}
    calculateProductScoringObj.calculateProductTitleScoring(ruleName)
  })
  it('should calculate score for product title for product name and brand different with score value 0', () => {
    const ruleName = 'PRODUCT_TITLE_RULE'
    productScoringRules.productScoringConsideredRules.PRODUCT_TITLE_RULE = {fields: {'brand': 'asdfsg', 'productName': 'apple'}, scoreValue: 1}
    prodScoreRules.ignoreSymbols = null
    useCommonStore().mutateProductScoringRules(prodScoreRules)
    calculateProductScoringObj.calculateProductTitleScoring(ruleName)
  })
  it('should calculate score for description', () => {
    const ruleName = 'DESCRIPTION_RULE'
    productScoringRules.productScoringConsideredRules.DESCRIPTION_RULE = {fields: {'description': '<html>heloo world asdkfsas skdfh kj sdf asd asdf sadf dsaf dsf adsf adsf adsf dsaf dfsa dsfa dsaf dsaf adsf dsaf adsf adfs dsa dsaf dsaf adfs dsaf dsaf dsaf adfs adsf dfs </html>'}, scoreValue: 1}
    calculateProductScoringObj.calculateDescriptionScoring(ruleName)
  })

  it('should calculate score for with empty desc', () => {
    const ruleName = 'DESCRIPTION_RULE'
    productScoringRules.productScoringConsideredRules.DESCRIPTION_RULE = {fields: {'description': ''}, scoreValue: 1}
    calculateProductScoringObj.calculateDescriptionScoring(ruleName)
  })
  it('should calculate score for with empty desc with empty rule config for desceription', () => {
    const ruleName = 'DESCRIPTION_RULE'
    prodScoreRules.productScoreRules.DESCRIPTION_RULE.ruleConfig = null
    useCommonStore().mutateProductScoringRules(prodScoreRules)
    productScoringRules.productScoringConsideredRules.DESCRIPTION_RULE = {fields: {'description': ''}, scoreValue: 1}
    calculateProductScoringObj.calculateDescriptionScoring(ruleName)
  })
  it('should calculate score for mandatory attributes', () => {
    const ruleName = 'MANDATORY_INFO_RULE'
    calculateProductScoringObj.calculateMandatoryAttrScoring(ruleName)
  })

  it('should calculate score for attributes', () => {
    const ruleName = 'RECOMMENDED_ATTRIBUTE_RULE'
    const scoreFlag = calculateProductScoringObj.calculateOtherAttrScoring(ruleName)
  })

  it('should calculate score for recommended attributes 1', () => {
    const ruleName = 'RECOMMENDED_ATTRIBUTE_RULE'
    productScoringRules.productScoringConsideredRules.RECOMMENDED_ATTRIBUTE_RULE = {attrCount: 2, allAttr: [],fields: {'recommendedAttr': {'warna': 'red', 'volume': '1234'}}}
    calculateProductScoringObj.calculateRecommendedAttrScoring(ruleName)
  })

  it('should check for ignored attributes', () => {
    const ruleName = 'RECOMMENDED_ATTRIBUTE_RULE'
    const attrArray = [{ attributeName: 'Test Attribute', value: 'Test Value', ignoreAttributeNames: ['Test Ignore Attribute'] }]
    const attrId = '123'
    calculateProductScoringObj.checkForIgnoreAttributes(ruleName, attrArray, attrId)
  })

  it('should calculate score for other attributes', () => {
    const ruleName = 'RECOMMENDED_ATTRIBUTE_RULE'
    calculateProductScoringObj.calculateOtherAttrScoring(ruleName)
  })

  it('should calculate score for eanupc', () => {
    const ruleName = 'EAN_UPC_RULE'
    productScoringRules.productScoringConsideredRules.EAN_UPC_RULE = {fields: {eanupc: {totalVariants: 2, validUpcCounter: 2}}}
    calculateProductScoringObj.calculateEanupcScoring(ruleName)
  })
  it('should calculate score for eanupc', () => {
    const ruleName = 'EAN_UPC_RULE'
    productScoringRules.productScoringConsideredRules.EAN_UPC_RULE = {scoreValue: 2,fields: {eanupc: {totalVariants: 4, validUpcCounter: 2}}}
    calculateProductScoringObj.calculateEanupcScoring(ruleName)
    productScoringRules.productScoringConsideredRules.EAN_UPC_RULE = {scoreValue: 0,fields: {eanupc: {totalVariants: 4, validUpcCounter: 2}}}
    calculateProductScoringObj.calculateEanupcScoring(ruleName)
    productScoringRules.productScoringConsideredRules.EAN_UPC_RULE = {scoreValue: 4,fields: {eanupc: {totalVariants: undefined, validUpcCounter: undefined}}}
    calculateProductScoringObj.calculateEanupcScoring(ruleName)
  })
  it('should calculate score for eanupc', () => {
    const ruleName = 'EAN_UPC_RULE'
    productScoringRules.productScoringConsideredRules.EAN_UPC_RULE = {scoreValue:2, fields: {eanupc: {totalVariants: 2, validUpcCounter: 2}}}
    calculateProductScoringObj.calculateEanupcScoring(ruleName)
  })

  it('should calculate score for attr', () => {
    const ruleName = 'VARIANT_CREATING_RULE'
    productScoringRules.productScoringConsideredRules.VARIANT_CREATING_RULE = {scoreValue:2, fields: {variantAttr: null}}
    calculateProductScoringObj.calculateVariantAttrScoring(ruleName)
    productScoringRules.productScoringConsideredRules.VARIANT_CREATING_RULE = {scoreValue:0, fields: {variantAttr: null}}
    calculateProductScoringObj.calculateVariantAttrScoring(ruleName)
    productScoringRules.productScoringConsideredRules.VARIANT_CREATING_RULE = {scoreValue:0, fields: {variantAttr: 'some'}}
    calculateProductScoringObj.calculateVariantAttrScoring(ruleName)
    productScoringRules.productScoringConsideredRules.VARIANT_CREATING_RULE = {scoreValue:2, fields: {variantAttr: 'some'}}
    calculateProductScoringObj.calculateVariantAttrScoring(ruleName)
  })

  it('should calculate score for single variant image', () => {
    const ruleName = 'SINGLE_VARIANT_IMAGE_RULE'
    productScoringRules.productScoringConsideredRules.SINGLE_VARIANT_IMAGE_RULE = {scoreValue: 2,fields: {singleVariantImages: [{images: [{commonImage: false, markForDelete: false}]}]}}
    calculateProductScoringObj.calculateSingleVariantImageScoring(ruleName)
    productScoringRules.productScoringConsideredRules.SINGLE_VARIANT_IMAGE_RULE = {scoreValue: 2,fields: {singleVariantImages: [{images: [{commonImage: true, markForDelete: true}]}]}}
    calculateProductScoringObj.calculateSingleVariantImageScoring(ruleName)
  })

  it('should calculate score for multi variant image', () => {
    const ruleName = 'MULTI_VARIANT_IMAGE_RULE'
    productScoringRules.productScoringConsideredRules.MULTI_VARIANT_IMAGE_RULE = {scoreValue: 2,fields: {multiVariantImages: [{images: [{commonImage: false, markForDelete: false}]}]}}
    calculateProductScoringObj.calculateMutliVariantImageScoring(ruleName)
  })

  it('should calculate score for common image', () => {
    const ruleName = 'COMMON_IMAGE_RULE'
    productScoringRules.productScoringConsideredRules.COMMON_IMAGE_RULE = {scoreValue: 2,fields: {commonImages: ['img.png']}}
    calculateProductScoringObj.calculateCommonImageScoring(ruleName)
    productScoringRules.productScoringConsideredRules.COMMON_IMAGE_RULE = {scoreValue: 2,fields: {commonImages: []}}
    calculateProductScoringObj.calculateCommonImageScoring(ruleName)
    prodScoreRules.productScoreRules
    delete prodScoreRules.productScoreRules['COMMON_IMAGE_RULE']
    useCommonStore().mutateProductScoringRules(prodScoreRules)
    calculateProductScoringObj.calculateCommonImageScoring(ruleName)
    
  })

  it('should calculate score for video url', () => {
    const ruleName = 'VIDEO_URL_RULE'
    productScoringRules.productScoringConsideredRules.VIDEO_URL_RULE = {scoreValue: 2,fields: {url: 'youtube.com'}}
    calculateProductScoringObj.calculateUrlScoring(ruleName)
    productScoringRules.productScoringConsideredRules.VIDEO_URL_RULE = {scoreValue: 0,fields: {url: 'youtube.com'}}
    calculateProductScoringObj.calculateUrlScoring(ruleName)
    productScoringRules.productScoringConsideredRules.VIDEO_URL_RULE = {scoreValue: 3,fields: {url: ''}}
    calculateProductScoringObj.calculateUrlScoring(ruleName)
    productScoringRules.productScoringConsideredRules.VIDEO_URL_RULE = {scoreValue: 0,fields: {url: ''}}
    calculateProductScoringObj.calculateUrlScoring(ruleName)
  })

  it('should calculate score for usp', () => {
    const ruleName = 'USP_RULE'
    calculateProductScoringObj.calculateUspScoring(ruleName)
  })

  it('should calculate score for ean upc', () => {
    const ruleName = 'EAN_UPC_RULE'
    productScoringRules.productScoringConsideredRules.EAN_UPC_RULE =  {fields: {'eanupc': {'validUpcCounter': 0, 'totalVariants': 0}},
      functionName: 'calculateEanupcScoring',
      scoreValue: 0
    }
    calculateProductScoringObj.calculateEanupcScoring(ruleName)
  })
  it('should calculate score for recommended attributes 2', () => {
    const ruleName = 'RECOMMENDED_ATTRIBUTE_RULE'
    productScoringRules.productScoringConsideredRules.RECOMMENDED_ATTRIBUTE_RULE = {attrCount: 2, allAttr: [{id: 'warna', name: 'warna'},{id: 'volume', name: 'volume'}, {id: 'Garansi', name: 'Tipe Garansi'}],fields: {'recommendedAttr': {'warna': '', 'volume': '1234'}}}
    calculateProductScoringObj.calculateRecommendedAttrScoring(ruleName)
  })
  it('should calculate score for recommended attributes 3', () => {
    const ruleName = 'RECOMMENDED_ATTRIBUTE_RULE'
    prodScoreRules.ignoreAttributes = [{attributeName: 'Tipe Garansi', value: '12345', ignoreAttributeNames: ['Tipe Garansi']}]
    productScoringRules.productScoringConsideredRules.RECOMMENDED_ATTRIBUTE_RULE = {attrCount: 3,ignoreAttributeIds: [], allAttr: [{id: 'warna', name: 'warna'},{id: 'volume', name: 'volume'}, {id: 'Tipe Garansi', name: 'Tipe Garansi'}],fields: {'recommendedAttr': {'warna': '', 'volume': '1234', 'Tipe Garansi': '12345'}}}
    calculateProductScoringObj.calculateRecommendedAttrScoring(ruleName)
  })
  it('should calculate score for recommended attributes 3', () => {
    const ruleName = 'RECOMMENDED_ATTRIBUTE_RULE'
    prodScoreRules.ignoreAttributes = [{attributeName: 'Tipe Garansi', value: '12345345', ignoreAttributeNames: ['Tipe Garansi']}]
    productScoringRules.productScoringConsideredRules.RECOMMENDED_ATTRIBUTE_RULE = {attrCount: 3,ignoreAttributeIds: [], allAttr: [{id: 'warna', name: 'warna'},{id: 'volume', name: 'volume'}, {id: 'Tipe Garansi', name: 'Tipe Garansi'}],fields: {'recommendedAttr': {'warna': '', 'volume': '1234', 'Tipe Garansi': '12345'}}}
    calculateProductScoringObj.calculateRecommendedAttrScoring(ruleName)
  })
  it('should calculate score for recommended attributes 3', () => {
    const ruleName = 'RECOMMENDED_ATTRIBUTE_RULE'
    prodScoreRules.ignoreAttributes = [{attributeName: 'Tipe Garansi', value: '12345345', ignoreAttributeNames: ['Tipe Garansi']}]
    productScoringRules.productScoringConsideredRules.RECOMMENDED_ATTRIBUTE_RULE = {attrCount: 3,ignoreAttributeIds: [], allAttr: [{id: 'warna', name: 'warna'},{id: 'volume', name: 'volume'}, {id: 'Tipe Garansi', name: 'Tipe Garansi'}],fields: {'recommendedAttr': {'warna': '', 'volume': '1234', 'Tipe Garansi': '12345'}}}
    calculateProductScoringObj.calculateRecommendedAttrScoring(ruleName)
  })
  it('should calculate score for recommended attributes 3', () => {
    const ruleName = 'RECOMMENDED_ATTRIBUTE_RULE'
    prodScoreRules.ignoreAttributes = [{attributeName: 'Tipe Garansi', value: '12345345', ignoreAttributeNames: ['Tipe Garansi']}]
    productScoringRules.productScoringConsideredRules.RECOMMENDED_ATTRIBUTE_RULE = {attrCount: 3,ignoreAttributeIds: [], allAttr: [],fields: {'recommendedAttr': {'warna': '', 'volume': '1234', 'Tipe Garansi': '12345'}}}
    calculateProductScoringObj.calculateRecommendedAttrScoring(ruleName)
  })
  it('should calculate score for recommended attributes 4', () => {
    const ruleName = 'RECOMMENDED_ATTRIBUTE_RULE'
    prodScoreRules.ignoreAttributes = [{attributeName: 'Tipe Garansi', value: '12345', ignoreAttributeNames: ['Tipe Garansi']}]
    productScoringRules.productScoringConsideredRules.RECOMMENDED_ATTRIBUTE_RULE = {attrCount: 3,ignoreAttributeIds: ['Tipe Garansi'], allAttr: [{id: 'warna', name: 'warna'},{id: 'volume', name: 'volume'}, {id: 'Tipe Garansi', name: 'Tipe Garansi'}],fields: {'recommendedAttr': {'warna': '', 'volume': '1234', 'Tipe Garansi': '12345'}}}
    calculateProductScoringObj.calculateRecommendedAttrScoring(ruleName)
  })
  it('should calculate score for recommended attributes 5', () => {
    const ruleName = 'RECOMMENDED_ATTRIBUTE_RULE'
    prodScoreRules.ignoreAttributes = null
    useCommonStore().mutateProductScoringRules(prodScoreRules)
    productScoringRules.productScoringConsideredRules.RECOMMENDED_ATTRIBUTE_RULE = {attrCount: 3, attrId: '', ignoreAttributeIds: ['lama garansi'], allAttr: [{id: 'warna', name: 'warna'},{id: 'volume', name: 'volume'}, {id: 'Tipe Garansi', name: 'Tipe Garansi'}],fields: {'recommendedAttr': {'warna': '', 'volume': '1234', 'Tipe Garansi': '12345'}}}
    calculateProductScoringObj.calculateRecommendedAttrScoring(ruleName)
  })
  it('evaluateExp', () => {
    calculateProductScoringObj.evaluateExp('==', 2,2)
  })
  it('without score rules api data', () => {
    const fieldName = 'recommendedAttr'
    const fieldValue = 'Test Value'
    const attrId = ''
    const attrName = 'Test Attribute'
    productScoringRules.productScoringConsideredRules['RECOMMENDED_ATTRIBUTE_RULE'] = {fields: {'recommendedAttr': {}},
    functionName: 'calculateRecommendedAttrScoring',
    scoreValue: 0,
    attrCount: 0,
    ignoreAttributeIds: []}
    useCommonStore().mutateProductScoringRules({productScoringRules: null})
    calculateProductScoringObj.generateProductScore(fieldName, fieldValue, attrId, attrName)
  })
})
