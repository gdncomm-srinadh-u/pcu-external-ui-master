import {useCommonStore} from '@vue3/store/module/common-store'
import productScoringRules from '@vue3/app-constants/product-scoring-rules.js'

let scoringRule = {}
let configuredScoringRule = {}

function generateProductScore (fieldName, fieldValue, attrId, attrName) {
  scoringRule = productScoringRules.productScoringConsideredRules
  configuredScoringRule = useCommonStore().getScoringRules.productScoreRules ? JSON.parse(JSON.stringify(useCommonStore().getScoringRules.productScoreRules)) : {}
  if (Object.keys(configuredScoringRule).length) {
    for (const rule in scoringRule) {
      if (fieldName in scoringRule[rule].fields) {
        if (fieldName === 'recommendedAttr' || fieldName === 'otherAttr') {
          let attributePresent
          if (productScoringRules.productScoringConsideredRules[rule].hasOwnProperty('allAttr')) {
            attributePresent = productScoringRules.productScoringConsideredRules[rule].allAttr.filter(item => item.id === attrId)
          }
          if ((attrId &&
            (productScoringRules.productScoringConsideredRules[rule].hasOwnProperty('allAttr') && attributePresent && attributePresent.length)) ||
            (!productScoringRules.productScoringConsideredRules[rule].hasOwnProperty('allAttr') && attrId)) {
            scoringRule[rule].fields[fieldName][attrId] = fieldValue
            calculateProductScoringObj[scoringRule[rule]['functionName']](rule)
          } else if (!attrId) {
            calculateProductScoringObj[scoringRule[rule]['functionName']](rule)
          }
        } else {
          scoringRule[rule].fields[fieldName] = fieldValue
          calculateProductScoringObj[scoringRule[rule]['functionName']](rule)
        }
      }
    }
  }
}

const updateTotalScore = function (ruleName, scoreFlag) {
  if (scoringRule[ruleName].scoreValue !== scoreFlag) {
    productScoringRules.totalProductScore += scoreFlag - scoringRule[ruleName].scoreValue
    productScoringRules.totalProductScore = parseFloat(productScoringRules.totalProductScore.toFixed(2))
  }
  scoringRule[ruleName].scoreValue = scoreFlag
}

function calculateMandatoryAttrScoring (ruleName) {
  let scoreFlag = 0
  scoringRule[ruleName].fields.description =
    scoringRule[ruleName].fields.description.replace(/[^\000-\177]/g, ' ')
  scoringRule[ruleName].fields.description =
    scoringRule[ruleName].fields.description.replace(/\r\n|\n|\r/gm, ' ')
  scoringRule[ruleName].fields.description =
    scoringRule[ruleName].fields.description.replace(/<.*?>|&\w+.;/ig, '')
  scoringRule[ruleName].fields.description = scoringRule[ruleName].fields.description.replace(/[^\w\s]/gi, '').trim()
  scoringRule[ruleName].fields.productName = scoringRule[ruleName].fields.productName.replace(/[^\w\s]/gi, '').trim()
  const eachFieldScore = configuredScoringRule[ruleName].maxScore / Object.keys(scoringRule[ruleName].fields).length
  for (const field in scoringRule[ruleName].fields) {
    if (scoringRule[ruleName].fields[field]) {
      scoreFlag += eachFieldScore
    }
  }
  if (scoringRule[ruleName].scoreValue !== scoreFlag) {
    productScoringRules.totalProductScore += scoreFlag - scoringRule[ruleName].scoreValue
  }
  scoringRule[ruleName].scoreValue = scoreFlag
}

function calculateProductTitleScoring (ruleName) {
  const ignoreSymbols = useCommonStore().getScoringRules.ignoreSymbols || []
  for (let i = 0; i < ignoreSymbols.length; i++) {
    scoringRule[ruleName].fields.productName = scoringRule[ruleName].fields.productName.split(ignoreSymbols[i]).join('')
    scoringRule[ruleName].fields.brand = scoringRule[ruleName].fields.brand.split(ignoreSymbols[i]).join('')
  }
  if (scoringRule[ruleName].fields.brand && scoringRule[ruleName].fields.productName.toLowerCase().includes(scoringRule[ruleName].fields.brand.toLowerCase())) {
    if (!scoringRule[ruleName].scoreValue) {
      productScoringRules.totalProductScore += configuredScoringRule[ruleName].maxScore
    }
    scoringRule[ruleName].scoreValue = configuredScoringRule[ruleName].maxScore
  } else {
    if (scoringRule[ruleName].scoreValue) {
      productScoringRules.totalProductScore -= configuredScoringRule[ruleName].maxScore
    }
    scoringRule[ruleName].scoreValue = 0
  }
}

function calculateDescriptionScoring (ruleName) {
  let desc = scoringRule[ruleName].fields.description
  let ruleConfig = []
  if (configuredScoringRule[ruleName].ruleConfig) {
    ruleConfig = configuredScoringRule[ruleName].ruleConfig
  }
  // To ignore ASCII Characters
  desc = desc.replace(/[^\000-\177]/g, ' ')
  desc = desc.replace(/\r\n|\n|\r/gm, ' ')
  // To ignore html tags
  desc = desc.replace(/<.*?>|&\w+.;/ig, '', '')
  let scoreFlag = 0
  if (desc.replace(/[^\w\s]/gi, '').trim().length) {
    for (let i = 0; i < ruleConfig.length; i++) {
      if (evaluateExp(ruleConfig[i].operator, desc.trim().split(/\s+/ig).length, ruleConfig[i].value) && scoreFlag <= ruleConfig[i].score) {
        scoreFlag = ruleConfig[i].score
      }
    }
  }
  if (scoringRule[ruleName].scoreValue !== scoreFlag) {
    productScoringRules.totalProductScore += scoreFlag - scoringRule[ruleName].scoreValue
  }
  scoringRule[ruleName].scoreValue = scoreFlag
}

const calculateAttributeScoring = function (ruleName, attrType) {
  let scoreFlag = 0
  let filledAttr = 0
  if (scoringRule[ruleName].attrCount) {
    const eachAttrScore = parseFloat((configuredScoringRule[ruleName].maxScore / scoringRule[ruleName].attrCount).toFixed(2))
    const attrDetails = scoringRule[ruleName].fields[attrType]
    for (const attr in attrDetails) {
      if (attrDetails[attr] && attrDetails[attr].replace(/[^A-Za-z 0-9]/g, '').trim().length) {
        filledAttr++
        scoreFlag += eachAttrScore
        scoreFlag = parseFloat(scoreFlag.toFixed(2))
      }
    }
    if (filledAttr === scoringRule[ruleName].attrCount) {
      scoreFlag = configuredScoringRule[ruleName].maxScore
    }
  } else {
    scoreFlag += configuredScoringRule[ruleName].maxScore
    scoreFlag = parseFloat(scoreFlag.toFixed(2))
  }
  return scoreFlag
}

const calculateRecommendedAttrScoring = function (ruleName) {
  if (scoringRule[ruleName].attrCount === Object.keys(scoringRule[ruleName].fields['recommendedAttr']).length) {
    checkRecommendedAttributes(ruleName)
  }
  const scoreFlag = calculateAttributeScoring(ruleName, 'recommendedAttr') || 0
  updateTotalScore(ruleName, scoreFlag)
  productScoringRules.productScoringConsideredRules[ruleName] = scoringRule[ruleName]
}

function checkRecommendedAttributes (ruleName) {
  const keys = Object.keys(scoringRule[ruleName].fields['recommendedAttr'])
  if (useCommonStore().getScoringRules.ignoreAttributes && useCommonStore().getScoringRules.ignoreAttributes.length) {
    for (let i = 0; i < keys.length; i++) {
      const attrName = scoringRule[ruleName].allAttr.find(attr => attr.id === keys[i])
      if (attrName) {
        let attrArray = []
        attrArray = useCommonStore().getScoringRules.ignoreAttributes.filter(attr => attr.attributeName === attrName.name)
        if (attrArray.length) {
          checkForIgnoreAttributes(ruleName, attrArray, attrName.id)
        }
      }
    }
  }
}

function checkForIgnoreAttributes (ruleName, attrArray, attrId) {
  // eg. inside if when we select No Warranty for Lama Garansi
  if (attrArray.length && attrArray[0].value === scoringRule[ruleName].fields['recommendedAttr'][attrId]) {
    for (let i = 0; i < attrArray[0].ignoreAttributeNames.length; i++) {
      let attr = []
      if (scoringRule[ruleName].allAttr) {
        attr = scoringRule[ruleName].allAttr.filter(attrEle => attrEle.name === attrArray[0].ignoreAttributeNames[i])
      }
      if (attr.length && attrArray[0].ignoreAttributeNames[i] === attr[0].name) {
        const attrId = attr[0].id
        if (scoringRule[ruleName].fields['recommendedAttr'].hasOwnProperty(attrId) && !scoringRule[ruleName].ignoreAttributeIds.includes(attrId)) {
          scoringRule[ruleName].attrCount--
          delete scoringRule[ruleName].fields['recommendedAttr'][attrId]
          scoringRule[ruleName].ignoreAttributeIds.push(attrId)
        }
      }
    }
  } else {
    // eg. inside else when we select Full Warranty for Lama Garansi
    for (let i = 0; i < attrArray[0].ignoreAttributeNames.length; i++) {
      let attr = []
      if (scoringRule[ruleName].allAttr) {
        attr = scoringRule[ruleName].allAttr.filter(attrEle => attrEle.name === attrArray[0].ignoreAttributeNames[i])
      }
      if (attr.length) {
        if (!scoringRule[ruleName].fields['recommendedAttr'].hasOwnProperty(attr[0].id)) {
          scoringRule[ruleName].ignoreAttributeIds.splice(attr[0].id, 1)
          scoringRule[ruleName].fields['recommendedAttr'][attr[0].id] = ''
          if (scoringRule[ruleName].attrCount < scoringRule[ruleName].allAttr.length) {
            scoringRule[ruleName].attrCount++
          }
        }
      }
    }
  }
}

function calculateOtherAttrScoring (ruleName) {
  const scoreFlag = calculateAttributeScoring(ruleName, 'otherAttr') || 0
  updateTotalScore(ruleName, scoreFlag)
}

function calculateEanupcScoring (ruleName) {
  if (scoringRule[ruleName].fields.eanupc.validUpcCounter && scoringRule[ruleName].fields.eanupc.totalVariants) {
    if (scoringRule[ruleName].fields.eanupc.validUpcCounter === scoringRule[ruleName].fields.eanupc.totalVariants) {
      if (!scoringRule[ruleName].scoreValue) {
        scoringRule[ruleName].scoreValue = configuredScoringRule[ruleName].maxScore
        productScoringRules.totalProductScore += configuredScoringRule[ruleName].maxScore
      }
    } else {
      if (scoringRule[ruleName].scoreValue) {
        scoringRule[ruleName].scoreValue = 0
        productScoringRules.totalProductScore -= configuredScoringRule[ruleName].maxScore
      }
    }
  } else {
    if (scoringRule[ruleName].scoreValue) {
      scoringRule[ruleName].scoreValue = 0
      productScoringRules.totalProductScore -= configuredScoringRule[ruleName].maxScore
    }
  }
}

function calculateUspScoring (ruleName) {
  let usp = scoringRule[ruleName].fields.usp
  let ruleConfig = []
  if (configuredScoringRule[ruleName].ruleConfig) {
    ruleConfig = configuredScoringRule[ruleName].ruleConfig
  }
  // To ignore ASCII Characters
  usp = usp.replace(/[^\000-\177]/g, ' ')
  usp = usp.replace(/\r\n|\n|\r/gm, '')
  // To ignore html tags
  usp = usp.replace(/<.*?>|&\w+.;/ig, '', '')
  // To ignore html tags
  usp = usp.replace(/<.*?>|&nbsp;/ig, '')
  // To ignore extra spaces
  usp = usp.replace(/\s+/ig, ' ')
  let scoreFlag = 0
  if (usp.replace(/[^\w\s]/gi, '').trim().length) {
    for (let i = 0; i < ruleConfig.length; i++) {
      if (evaluateExp(ruleConfig[i].operator, usp.trim().length, ruleConfig[i].value) && scoreFlag <= ruleConfig[i].score) {
        scoreFlag = ruleConfig[i].score
      }
    }
  }
  if (scoringRule[ruleName].scoreValue !== scoreFlag) {
    productScoringRules.totalProductScore += scoreFlag - scoringRule[ruleName].scoreValue
  }
  scoringRule[ruleName].scoreValue = scoreFlag
}

function calculateUrlScoring (ruleName) {
  const url = scoringRule[ruleName].fields.url
  if (url) {
    if (!scoringRule[ruleName].scoreValue) {
      productScoringRules.totalProductScore += configuredScoringRule[ruleName].maxScore
      scoringRule[ruleName].scoreValue = configuredScoringRule[ruleName].maxScore
    }
  } else {
    if (scoringRule[ruleName].scoreValue) {
      productScoringRules.totalProductScore -= configuredScoringRule[ruleName].maxScore
      scoringRule[ruleName].scoreValue = 0
    }
  }
}

function calculateImageScoring () {
  // Commenting this for now, will remove after discussing from backend.
}

const calculateCommonImageScoring = function (ruleName) {
  let scoreFlag = 0
  let ruleConfig = []
  if (ruleName in configuredScoringRule) {
    ruleConfig = configuredScoringRule[ruleName].ruleConfig
  }
  const imageData = scoringRule[ruleName].fields.commonImages
  if (imageData.length) {
    for (let j = 0; j < ruleConfig.length; j++) {
      if (evaluateExp(ruleConfig[j].operator, imageData.length, ruleConfig[j].value)) {
        scoreFlag += ruleConfig[j].score
        scoreFlag = parseFloat(scoreFlag.toFixed(2))
        break
      }
    }
  }
  updateTotalScore(ruleName, scoreFlag)
}

const calculateMutliVariantImageScoring = function (ruleName) {
  let scoreFlag = 0
  let ruleConfig = []
  if (ruleName in configuredScoringRule) {
    ruleConfig = configuredScoringRule[ruleName].ruleConfig
  }
  productScoringRules.totalProductScore -= scoringRule['SINGLE_VARIANT_IMAGE_RULE'].scoreValue
  scoringRule['SINGLE_VARIANT_IMAGE_RULE'] = {
    fields: {'singleVariantImages': {}},
    functionName: 'calculateSingleVariantImageScoring',
    scoreValue: 0
  }
  const imageData = JSON.parse(JSON.stringify(scoringRule[ruleName].fields.multiVariantImages))
  for (let i = 0; i < imageData.length; i++) {
    const images = imageData[i].Images || imageData[i].images
    const variantImages = images.filter(img => !img.commonImage && !img.markForDelete)
    for (let j = 0; j < ruleConfig.length; j++) {
      if (evaluateExp(ruleConfig[j].operator, variantImages.length, ruleConfig[j].value)) {
        scoreFlag += ruleConfig[j].score / scoringRule[ruleName].fields.multiVariantImages.length
        scoreFlag = parseFloat(scoreFlag.toFixed(2))
        break
      }
    }
  }
  updateTotalScore(ruleName, scoreFlag)
}

const calculateSingleVariantImageScoring = function (ruleName) {
  let scoreFlag = 0
  let ruleConfig = []
  if (ruleName in configuredScoringRule) {
    ruleConfig = configuredScoringRule[ruleName].ruleConfig
  }
  productScoringRules.totalProductScore -= scoringRule['MULTI_VARIANT_IMAGE_RULE'].scoreValue
  scoringRule['MULTI_VARIANT_IMAGE_RULE'] = {
    fields: {'multiVariantImages': {}},
    functionName: 'calculateMutliVariantImageScoring',
    scoreValue: 0
  }
  const imageData = JSON.parse(JSON.stringify(scoringRule[ruleName].fields.singleVariantImages))
  if (Object.keys(imageData).length && (imageData[0].Images || imageData[0].images)) {
    const images = imageData[0].Images || imageData[0].images
    const variantImages = images.filter(img => !img.commonImage && !img.markForDelete)
    if (variantImages.length) {
      for (let j = 0; j < ruleConfig.length; j++) {
        if (evaluateExp(ruleConfig[j].operator, variantImages.length, ruleConfig[j].value)) {
          scoreFlag += ruleConfig[j].score
          scoreFlag = parseFloat(scoreFlag.toFixed(2))
          break
        }
      }
    }
  }
  updateTotalScore(ruleName, scoreFlag)
}

function calculateVariantAttrScoring (ruleName) {
  if (scoringRule[ruleName].fields.variantAttr) {
    if (!scoringRule[ruleName].scoreValue) {
      scoringRule[ruleName].scoreValue = configuredScoringRule[ruleName].maxScore
      productScoringRules.totalProductScore += configuredScoringRule[ruleName].maxScore
    }
  } else {
    if (scoringRule[ruleName].scoreValue) {
      scoringRule[ruleName].scoreValue = 0
      productScoringRules.totalProductScore -= configuredScoringRule[ruleName].maxScore
    }
  }
}

function updateAllProductScore () {
  // On category change, all functions checked
  configuredScoringRule = JSON.parse(JSON.stringify(useCommonStore().getScoringRules.productScoreRules))
  scoringRule = productScoringRules.productScoringConsideredRules
  productScoringRules.totalProductScore = 0
  Object.keys(scoringRule).forEach(rule => {
    scoringRule[rule].scoreValue = 0
    calculateProductScoringObj[scoringRule[rule]['functionName']](rule)
  })
}

function evaluateExp (operator, firstVal, secondVal) {
  switch (operator) {
    case '>=':
      return firstVal >= secondVal
    case '<=':
      return firstVal <= secondVal
    case '<':
      return firstVal < secondVal
    case '>':
      return firstVal > secondVal
    case '==':
      return firstVal === secondVal
    case '!=':
      return firstVal !== secondVal
    default:
      return false
  }
}

const calculateProductScoringObj = {
  generateProductScore,
  calculateMandatoryAttrScoring,
  calculateProductTitleScoring,
  calculateDescriptionScoring,
  calculateRecommendedAttrScoring,
  calculateOtherAttrScoring,
  calculateUspScoring,
  calculateUrlScoring,
  calculateImageScoring,
  calculateVariantAttrScoring,
  calculateEanupcScoring,
  updateAllProductScore,
  evaluateExp,
  checkForIgnoreAttributes,
  calculateCommonImageScoring,
  calculateMutliVariantImageScoring,
  calculateSingleVariantImageScoring
}

export default calculateProductScoringObj
