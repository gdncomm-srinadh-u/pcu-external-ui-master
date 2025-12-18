import validationObject from '@vue3/app-constants/validation-object.js'
import raProductConstants from '@vue3/app-constants/ra-product-constants'

const formPickupPointDetailsForFlow1 = function (defaultPickupResponse, isFbb, isEditAtL4) {
  const singlePickupPopupDetails = {
    content: [],
    metadata: {
      page: 0,
      size: 20
    }
  }
  let pickupPointData = JSON.parse(JSON.stringify(raProductConstants.singlePickupPointRequest))
  if (validationObject.productItems.length) {
    singlePickupPopupDetails.metadata['totalItems'] = validationObject.productItems.length
    for (let i = 0; i < validationObject.productItems.length; i++) {
      singlePickupPopupDetails.content.push(formPickupPointDetailsForMultiVariant(isFbb, isEditAtL4, i, defaultPickupResponse))
    }
  } else {
    const pickupPointIds = (isFbb ? validationObject.fbbPickupPointIds : validationObject.pickupPointIds[0]) || {}
    if (Object.keys(pickupPointIds).length) {
      pickupPointData.pickupPointCode = pickupPointIds.pickupPointId
      pickupPointData.pickupPointName = pickupPointIds.pickupPointName
      singlePickupPopupDetails.content.push(pickupPointData)
      singlePickupPopupDetails.metadata['totalItems'] = singlePickupPopupDetails.content.length
    }
  }
  return singlePickupPopupDetails
}
const formPickupPointDetailsForMultiVariant = function (isFbb, isEditAtL4, index, defaultPickupResponse) {
  let pickupPointData = JSON.parse(JSON.stringify(raProductConstants.singlePickupPointRequest))
  pickupPointData.itemName = validationObject.productItems[index].generatedItemName
  pickupPointData.itemSku = validationObject.productItems[index].itemSku
  if (isFbb && !validationObject.productItems[index].pickupPoints[0].fbbActivated && validationObject.fbbPickupPointIds['isDifferentLocations']) {
    if (isEditAtL4) {
      pickupPointData.pickupPointCode = ''
      pickupPointData.pickupPointName = ''
    } else {
      pickupPointData.pickupPointCode = 'No FBB'
      pickupPointData.pickupPointName = 'No FBB'
    }
  } else {
    if (isFbb) {
      pickupPointData.pickupPointCode = (validationObject.productItems[index].pickupPoints[0].fbbActivated ? validationObject.productItems[index].pickupPoints[0].pickupPointId : '') || defaultPickupResponse.code
      pickupPointData.pickupPointName = (validationObject.productItems[index].pickupPoints[0].fbbActivated ? validationObject.productItems[index].pickupPoints[0].pickupPointName : '') || defaultPickupResponse.name
    } else {
      pickupPointData.pickupPointCode = validationObject.productItems[index].pickupPoints[0].pickupPointId || defaultPickupResponse.code
      pickupPointData.pickupPointName = validationObject.productItems[index].pickupPoints[0].pickupPointName || defaultPickupResponse.name
    }
  }
  return pickupPointData
}
export default {
  formPickupPointDetailsForFlow1
}
