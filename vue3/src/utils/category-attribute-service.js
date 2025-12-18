import {flow1Store} from '@vue3/store/module/flow1-store'
import {useCommonStore} from '@vue3/store/module/common-store'

import validationObj from '@vue3/app-constants/validation-object'
import SessionService from '@vue3/utils/session-storage-service'
import commonService from '@vue3/utils/common-service.js'
import distributionObj from '@vue3/app-constants/distribution-object'

let staticValidationObj
let previousAttrObj
let selectedColorFamily
let selectedAttrValues

const getStaticValidationObj = function (obj) {
  const newObj = {}
  const keys = Object.keys(obj)
  for (let i = 0; i < keys.length; i++) {
    const fieldName = ['productName', 'usp', 'description', 'category', 'brand']
    if (fieldName.includes(keys[i])) {
      newObj[keys[i]] = obj[keys[i]]
    }
  }
  return newObj
}

const getAllPreviousAttributes = function (obj) {
  const newObj = {}
  const tempObj = {}
  const keys = Object.keys(obj)
  for (let i = 0; i < keys.length; i++) {
    if (keys[i] === 'nonMandatoryFieldObj') {
      newObj[keys[i]] = obj[keys[i]]['productSpecification'] || {}
    } else if (keys[i] === 'productInfo') {
      for (const j in obj[keys[i]]) {
        if (j !== 'productName' && j !== 'usp' && j !== 'description' && j !== 'category' && j !== 'brand') {
          tempObj[j] = obj[keys[i]][j]
        }
      }
      newObj[keys[i]] = tempObj
    } else if (keys[i] === 'productSpecification') {
      newObj[keys[i]] = obj[keys[i]]
    } else {
      // no action
    }
  }
  newObj['selectedColorFamily'] = selectedColorFamily
  newObj['selectedAttrValues'] = selectedAttrValues
  return newObj
}

const generateValidationObj = function (needRevisionFlag, preserveVariants) {
  staticValidationObj = getStaticValidationObj(JSON.parse(JSON.stringify(validationObj.productInfo)))
  if (!needRevisionFlag && (flow1Store().getIsExistingProduct || flow1Store().getIsDuplicateProduct)) {
    previousAttrObj = getAllPreviousAttributes(JSON.parse(JSON.stringify(validationObj)))
  }
  validationObj.productSpecification = {}
  // In edit flow with switch on, preserve price and stock section variants
  if (!preserveVariants) {
    validationObj.productItems = []
  }
  validationObj.nonMandatoryFieldObj.productSpecification = {}
}
const init = function (callBack, updateAttrValues, needRevisionFlag, attrData) {
  if (!needRevisionFlag && (flow1Store().getIsExistingProduct || flow1Store().getIsDuplicateProduct)) {
    selectedColorFamily = flow1Store().getSelectedColorFamily
    selectedAttrValues = flow1Store().getSelectedAttrValues
  }
  // In edit flow with switch on, don't reset price and stock section variants
  // Check if we have existing product items (indicating edit mode) and switch is enabled
  const isEditWithSwitchOn = useCommonStore().getFeatureSwitchData?.brandAndCategoryEditFromExternalEnabled && validationObj.productItems?.length > 0
  sessionStorage.clear()
  SessionService.initilizeSession()
  if (!isEditWithSwitchOn) {
    flow1Store().mutateVariantList([])
    distributionObj.distributionData.distributionItemMap = {}
    flow1Store().mutateSelectedAttrValues({})
    flow1Store().mutateSelectedColorFamily({})
  }
  flow1Store().mutateDefiningValidationObj({})
  generateValidationObj(needRevisionFlag, isEditWithSwitchOn)
  commonService.init(true, staticValidationObj, callBack, updateAttrValues, needRevisionFlag, attrData, previousAttrObj)
}

export default {
  init
}
