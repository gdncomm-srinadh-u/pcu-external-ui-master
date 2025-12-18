import commonAction from '@vue3/utils/common-actions'

import {useCommonStore} from '@vue3/store/module/common-store'

const getProductName = function (selectedSku, productList, keyWord) {
  const productData = productList.filter(item => item[keyWord] === selectedSku[selectedSku.length - 1])
  return productData.length ? productData[0].productName || productData[0].itemName : ''
}
const downloadExcelFile = function (fileData, name) {
  const blob = new Blob([fileData], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })
  const link = document.createElement('a')
  link.href = window.URL.createObjectURL(blob)
  link.download = name
  link.click()
}

const getActivePagesClassName = function (listingType) {
  const amphiUserClass = useCommonStore().isMode('STORE') && !useCommonStore().isMultiMode ? '-pure-external' : '-amphi-user'
  const b2bSeller = commonAction.isOnlyB2bSeller() ? '-b2b' : ''
  return listingType === 'active-product' ? `${listingType}-with-score${amphiUserClass}${b2bSeller}` : `${listingType}-with-score`
}

const getVariantTableClassName = function (isEdit) {
  const b2bSeller = commonAction.isOnlyB2bSeller() ? '-b2b' : ''
  const amphiUserClass = useCommonStore().isMode('STORE') && !useCommonStore().isMultiMode ? '-pure-external' : '-amphi-user'
  if (isEdit) {
    return `variant-section-edit${amphiUserClass}${b2bSeller}`
  } else {
    return `variant-section-view${amphiUserClass}${b2bSeller}`
  }
}

const updatedVersionForItem = function (tableData, updateType) {
  if (updateType === 'single') {
    if (tableData.version !== null) {
      tableData.version += 1
    }
  } else if (updateType === 'bulk') {
    for (const key in tableData) {
      if (tableData[key].version !== null) {
        tableData[key].version += 1
      }
    }
  } else {
    // no action
  }
  return tableData
}
const resetListingUpdateReqObj = function () {
  return {'itemSku': '',
    'prices': [{
      'channelId': 'DEFAULT',
      'discountAmount': null,
      'discountEndDate': null,
      'discountPercentage': null,
      'discountStartDate': null,
      'id': null,
      'price': null,
      'promotionName': null,
      'salePrice': null
    }],
    'deltaStock': null,
    'status': '',
    'wholesalePriceActivated': null,
    'off2OnActiveFlag': null,
    'synchronizeStock': null,
    'version': null,
    'pickupPointCode': '',
    'cncActivated': null,
    'scheduleRemoval': undefined}
}

const getSkuStatus = function (rowData, channelId = 'DEFAULT') {
  let status = ''
  if (rowData.itemPickupPointSummary && rowData.itemPickupPointSummary.viewConfigs &&
    rowData.itemPickupPointSummary.viewConfigs.length) {
    const channelIndex = rowData.itemPickupPointSummary.viewConfigs.findIndex(config => config.channelId === channelId)
    if (channelIndex !== -1) {
      if (rowData.itemPickupPointSummary.viewConfigs[channelIndex].buyable && rowData.itemPickupPointSummary.viewConfigs[channelIndex].display) {
        status = 'product-detail.online'
      } else if (!rowData.itemPickupPointSummary.viewConfigs[channelIndex].buyable && !rowData.itemPickupPointSummary.viewConfigs[channelIndex].display) {
        status = 'product-detail.offline'
      } else if (!rowData.itemPickupPointSummary.viewConfigs[channelIndex].buyable && rowData.itemPickupPointSummary.viewConfigs[channelIndex].display) {
        status = 'product-detail.teaser'
      } else {
        status = 'product-detail.b2b'
      }
    }
    return status
  }
}

const getIsOngoingPromo = function (variant) {
  const { itemCampaignActivated,
    merchantPromoDiscountActivated,
    promoBundling,
    activePromoBundlings
  } = variant
  return (itemCampaignActivated ||
    merchantPromoDiscountActivated ||
    (promoBundling && activePromoBundlings && activePromoBundlings.length))
}

const getIsRegisteredPromo = function (variant) {
  const { itemCampaignMapped,
    itemCampaignActivated,
    merchantPromoDiscount,
    merchantPromoDiscountActivated,
    promoBundling,
    activePromoBundlings
  } = variant
  return ((itemCampaignMapped && !itemCampaignActivated) ||
    (merchantPromoDiscount && !merchantPromoDiscountActivated) ||
    (promoBundling && (!activePromoBundlings || !activePromoBundlings.length)))
}

const showPriceCalculationMsg = function (itemValue) {
  // campaign/FlashSale but no promo discount
  const isCampaignOrFS = itemValue.itemCampaignMapped || itemValue.itemCampaignActivated
  return isCampaignOrFS && !itemValue.merchantPromoDiscount && !itemValue.merchantPromoDiscountActivated
}
const checkPriceConditions = function (campaignMinPrice, campaignMaxPrice, salePrice, isPriceAllowedWithInRange, isZeroPercentDiscount, originalSalePrice) {
  if (isPriceAllowedWithInRange && isZeroPercentDiscount) {
    return (salePrice < campaignMinPrice || salePrice > campaignMaxPrice) && salePrice !== originalSalePrice
  } else if (isPriceAllowedWithInRange) {
    return salePrice < campaignMinPrice || salePrice > campaignMaxPrice
  } else {
    return salePrice !== originalSalePrice
  }
}
const isPriceEditNotAllowed = function (item) {
  return item.priceEditDisabled || item.priceUpdateCriteria?.includes('NOT_ALLOWED')
}
const isPriceEditAllowed = function (item) {
  return !item.priceEditDisabled && !item.priceUpdateCriteria?.includes('NOT_ALLOWED')
}

const productListingUtils = {
  getProductName,
  downloadExcelFile,
  getActivePagesClassName,
  updatedVersionForItem,
  resetListingUpdateReqObj,
  getSkuStatus,
  getIsOngoingPromo,
  getIsRegisteredPromo,
  showPriceCalculationMsg,
  getVariantTableClassName,
  checkPriceConditions,
  isPriceEditNotAllowed,
  isPriceEditAllowed
}

export default productListingUtils
