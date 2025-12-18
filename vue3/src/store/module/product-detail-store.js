import {defineStore} from 'pinia'
import {ref, computed} from 'vue'

import productDetailService from '@vue3/api/product-detail-service'
import commonActions from '@vue3/utils/common-actions'
import {useCommonStore} from '@vue3/store/module/common-store'

export const productDetailStore = defineStore('productDetailStore', () => {
  // State using ref()
  const isProductSync = ref(false)
  const itemSkuDetail = ref({})
  const itemBasicDetailsByProductSku = ref([])
  const defaultPickupPointsForEditToAddInNewVariant = ref([])
  const itemBasicDetailsByProductSkuItemsMap = ref({})
  const itemBasicDetailsByProductSkuItemCodeMap = ref({})
  const itemDistributionSkuCodeMap = ref({})
  const l4itemsListMap = ref({})
  const productVariants = ref({
    content: [],
    metadata: {}
  })
  const productItemPickupPoint = ref({
    content: [],
    metadata: {}
  })
  const warehouseStockPickupPointList = ref([])
  const warehousePickupPointData = ref([])
  const pickupPointMapping = ref({
    content: [],
    metadata: {}
  })
  const productItemL4List = ref({
    content: [],
    metadata: {}
  })
  const isPromoActive = ref(false)
  const isPickupPointUpdate = ref(false)
  const currentPageItemSkuMap = ref({})
  const distributionMetaData = ref({})

  // Mutations
  const mutateProductSyncState = (boolVal) => {
    isProductSync.value = boolVal
  }

  const mutateItemSkuDetail = (skuDetail) => {
    itemSkuDetail.value = skuDetail
  }

  const mutateItemSkuPromoDetail = (skuDetail) => {
    itemSkuDetail.value.promoLabels = skuDetail.promoLabels
    itemSkuDetail.value.activeFreeSamplePromo = skuDetail.activeFreeSamplePromo
  }

  const mutateItemBasicDetailsByProductSku = (itemSkuList) => {
    itemBasicDetailsByProductSku.value = itemSkuList
  }

  const mutateItemBasicDetailsByProductSkuItemsMap = (itemSkuMap) => {
    itemBasicDetailsByProductSkuItemsMap.value = itemSkuMap
  }
  const mutateItemBasicDetailsByProductSkuItemCodeMap = (itemCodeMap) => {
    itemBasicDetailsByProductSkuItemCodeMap.value = itemCodeMap
  }
  const mutateDistributionSkuCodeMap = (itemCodeMap) => {
    itemDistributionSkuCodeMap.value = itemCodeMap
  }
  const mutateProductVariants = (productVariantsData) => {
    productVariants.value = productVariantsData
  }

  const mutateIsPromoActive = (boolVal) => {
    isPromoActive.value = boolVal
  }

  const mutateCurrentPageItemSkuMap = (itemSkuMapForCurrentPage) => {
    currentPageItemSkuMap.value = itemSkuMapForCurrentPage
  }

  const mutateIsPickupPointUpdate = (boolVal) => {
    isPickupPointUpdate.value = boolVal
  }

  const mutateProductItemPickupPoint = (productItemPickupPointDetails) => {
    productItemPickupPoint.value = productItemPickupPointDetails
  }

  const mutateWarehouseStockPickupPoints = (pickupPoints) => {
    warehouseStockPickupPointList.value = pickupPoints
  }

  const mutateWarehousePickupPointData = (ppData) => {
    warehousePickupPointData.value = ppData
  }

  const mutateProductItemL4List = (data) => {
    productItemL4List.value = data
  }

  const mutatePickupPointMapping = (response) => {
    pickupPointMapping.value = response
  }

  const mutateDefaultPickupPointsForEditToAddInNewVariant = (pickupPoints) => {
    defaultPickupPointsForEditToAddInNewVariant.value = pickupPoints
  }

  const mutateProductItemL4ListMap = (l4ItemMap) => {
    l4itemsListMap.value = l4ItemMap
  }
  const mutateDistributionMetaData = (metaData) => {
    distributionMetaData.value = metaData
  }

  // Actions
  const getL3SkuDetails = ({productSku, isNeedCorrection, successCB, vm}) => {
    productDetailService.getL3SkuDetails(productSku, isNeedCorrection,
      response => {
        mutateDistributionSkuCodeMap({})
        mutateItemSkuDetail(response.body.value)
        mutateProductSyncState(response.body.value.synchronize)
        successCB(response)
      }, error => {
        commonActions.apiFailureDLSToaster(error, vm)
      })
  }

  const syncProduct = ({params, successCB, errorCB}) => {
    productDetailService.syncProduct(params,
      response => {
        if (response.body.success) {
          mutateProductSyncState(true)
          successCB()
        }
      }, error => {
        errorCB(error)
      }
    )
  }

  const unSyncProduct = ({params, successCB, errorCB}) => {
    productDetailService.unSyncProduct(params,
      response => {
        if (response.body.success) {
          mutateProductSyncState(false)
          successCB()
        }
      }, error => {
        errorCB(error)
      }
    )
  }

  const getPredefinedAttributeValues = ({attributeCode, successCB}) => {
    productDetailService.getPredefinedAttributeValues(attributeCode,
      response => {
        successCB && successCB(response)
      }, error => {
        commonActions.toasterOnApiFail(error)
      }
    )
  }

  const generateShippingWeightDim = ({category, successCB}) => {
    productDetailService.generateShippingWeightDim(category,
      response => {
        successCB(response.body.value)
      }, error => {
        commonActions.toasterOnApiFail(error)
      }
    )
  }

  const updateImageRequest = ({imageData, successCB}) => {
    productDetailService.updateImageRequest(imageData,
      response => {
        successCB(response.body)
      }, error => {
        commonActions.toasterOnApiFail(error)
      }
    )
  }

  const getProductVariants = ({params, requestBody, successCB, errorCB}) => {
    productDetailService.getProductVariants(params,
      requestBody,
      response => {
        mutateProductVariants(response.body)
        successCB && successCB()
      }, error => {
        errorCB && errorCB(error)
      }
    )
  }

  const updateProductVariants = ({requestBody, successCB, errorCB}) => {
    productDetailService.updateProductVariants(requestBody, response => {
      successCB && successCB(response)
    }, error => {
      errorCB && errorCB(error)
    })
  }

  const getAllUpcCodeImages = ({params, successCB}) => {
    productDetailService.getAllUpcCodeImages(params,
      response => {
        successCB(response.body.value)
      }, error => {
        commonActions.toasterOnApiFail(error)
      }
    )
  }

  const isProductNameEditable = ({productSku, successCB, errorCB}) => {
    productDetailService.isProductNameEditable(productSku,
      response => {
        successCB(response.body.value)
      }, error => {
        errorCB(error)
        commonActions.toasterOnApiFail(error)
      }
    )
  }

  const getPickupPointInfo = ({params, successCB}) => {
    productDetailService.getPickupPointInfo(params,
      response => {
        if (commonActions.isFbbSeller() && response.body.content && response.body.content.length) {
          for (let i = 0; i < response.body.content.length; i++) {
            if (response.body.content[i].pickupPointCode === null) {
              response.body.content[i].pickupPointCode = 'No FBB'
            }
          }
        }
        mutatePickupPointMapping(response.body)
        successCB(response.body)
      }, error => {
        commonActions.toasterOnApiFail(error)
      }
    )
  }

  const updatePickupPointInfo = ({data, successCB, errorCB}) => {
    productDetailService.updatePickupPointInfo(data,
      response => {
        successCB(response.body)
      }, error => {
        errorCB(error)
      }
    )
  }

  const updateDimensionShipment = ({data, successCB, errorCB}) => {
    productDetailService.updateDimensionShipment(data,
      response => {
        successCB(response.body)
      }, error => {
        errorCB(error)
      }
    )
  }

  const editProductInfoDetails = ({requestData, successCB, errorCB}) => {
    productDetailService.editProductInfoDetails(requestData,
      response => {
        successCB(response)
      }, error => {
        errorCB(error)
      }
    )
  }

  const getL5ProductHistory = ({params, reqBody, successCB, errorCB}) => {
    productDetailService.getL5ProductHistory(params, reqBody,
      response => {
        successCB(response.body)
      }, error => {
        errorCB(error)
      }
    )
  }

  const getVendorNotes = ({productCode, successCB, vm}) => {
    productDetailService.getVendorNotes(productCode, response => {
      successCB(response.body.value)
    }, error => {
      commonActions.apiFailureDLSToaster(error, vm)
    })
  }

  const updateVendorNotes = ({productCode, vendorNotes, successCB, vm}) => {
    productDetailService.updateVendorNotes(productCode, vendorNotes, response => {
      successCB(response)
    }, error => {
      commonActions.apiFailureDLSToaster(error, vm)
    })
  }

  const submitToReview = ({data, successCB, errorCB}) => {
    productDetailService.submitToReview(data, response => {
      successCB(response)
    }, error => {
      errorCB(error)
    })
  }

  const getReservedStockData = ({itemSku, pickupPointCode, params, successCB, vm}) => {
    productDetailService.getReservedStockData(itemSku, pickupPointCode, params,
      response => {
        successCB(response.body.value)
      },
      error => {
        commonActions.apiFailureDLSToaster(error, vm)
      }
    )
  }

  const getCogsValue = ({skuCode, successCB, vm}) => {
    productDetailService.getCogsValue(skuCode,
      response => {
        successCB(response.body.value)
      }, error => {
        commonActions.apiFailureDLSToaster(error, vm)
      }
    )
  }

  const setScheduleTimes = (scheduleObj) => {
    scheduleObj.startDate = commonActions.getSingleDateForCalender(scheduleObj.startDateTime)
    scheduleObj.endDate = commonActions.getSingleDateForCalender(scheduleObj.endDateTime)
    scheduleObj.startTime = ''
    scheduleObj.endTime = ''
    if(scheduleObj.startDateTime) {
      scheduleObj.startTime = commonActions.getFormattedTimePicker(scheduleObj.startDateTime)
    }
    if(scheduleObj.endDateTime) {
      scheduleObj.endTime = commonActions.getFormattedTimePicker(scheduleObj.endDateTime)
    }
  }

  const getProductItemPickupPoint = ({params, reqBody, index, successCB, vm}) => {
    params = {...params, onlyDefaultViewConfig: false}
    productDetailService.getProductItemPickupPoint(params, reqBody,
      response => {
        if (useCommonStore().getFeatureSwitchData?.enableSchedulesAtL5 && !reqBody.needCorrection) {
          for (let i = 0; i < response.body.content.length; i++) {
            const defaultConfig = response.body.content[i].viewConfigs.find(item => item.channelId === 'DEFAULT')
            if (!defaultConfig.buyableSchedule) {
              defaultConfig.buyableSchedule = {}
            }
            if (!defaultConfig.discoverableSchedule) {
              defaultConfig.discoverableSchedule = {}
            }
            setScheduleTimes(defaultConfig.buyableSchedule)
            setScheduleTimes(defaultConfig.discoverableSchedule)
          }
        }
        const currentPageItemSkuMapLocal = {}
        for (let i = 0; i < response.body.content.length; i++) {
          currentPageItemSkuMapLocal[response.body.content[i].itemSku] = true
        }
        mutateCurrentPageItemSkuMap(currentPageItemSkuMapLocal)
        if (commonActions.isWarehouseSellerDeletionEligible()) {
          const warehouseStockPickupPoints = []
          const warehousePPData = []
          for (let i = 0; i < response.body.content.length; i++) {
            if (response.body.content[i].availableStockLevel1 && !warehouseStockPickupPoints.includes(response.body.content[i].pickupPointCode)) {
              warehouseStockPickupPoints.push(response.body.content[i].pickupPointCode)
            }
            if (response.body.content[i].availableStockLevel1) {
              warehousePPData.push(response.body.content[i])
            }
          }
          mutateWarehouseStockPickupPoints(warehouseStockPickupPoints)
          mutateWarehousePickupPointData(warehousePPData)
        }
        mutateProductItemPickupPoint(response.body)
        successCB(response.body, index)
      }, error => {
        commonActions.apiFailureDLSToaster(error, vm)
      }
    )
  }

  const getL4ItemList = ({params, reqBody, successCB, vm, isFromBundle}) => {
    productDetailService.getL4ItemList(params, reqBody,
      response => {
        successCB(response.body)
        if (isFromBundle) {
          mutateProductItemL4List(response.body)
          const res = JSON.parse(JSON.stringify(response.body.content))
          let l4ItemMap = {}
          for (let i = 0; i < res.length; i++) {
            l4ItemMap[res[i].itemSku] = res[i]
          }
          mutateProductItemL4ListMap(l4ItemMap)
        }
      }, error => {
        commonActions.apiFailureDLSToaster(error, vm)
      }
    )
  }

  const getL4ListItems = ({params, reqBody, vm}) => {
    return new Promise((resolve, reject) => {
      productDetailService.getL4ItemList(params, reqBody,
        response => {
          resolve(response.body)
        }, error => {
          commonActions.apiFailureDLSToaster(error, vm)
          reject(error)
        }
      )
    })
  }

  const updatePriceStockVariantsInfo = ({reqBody, page, successCB, errorCB}) => {
    productDetailService.updatePriceStockVariantsInfo(reqBody,
      response => {
        successCB && successCB(response.body, page)
      }, error => {
        errorCB && errorCB(error)
      }
    )
  }

  const getItemBasicDetailsByProductSku = ({productSku, vm}) => {
    return new Promise((resolve, reject) => {
      productDetailService.getItemBasicDetailsByProductSku({productSku}, response => {
        const itemSkuList = response.body.content
        for (let i = 0; i < itemSkuList.length; i++) {
          const variantCreationAttributeMap = {}
          for (let j = 0; j < itemSkuList[i].itemAttributes.length; j++) {
            if (itemSkuList[i].itemAttributes[j].variantCreation) {
              variantCreationAttributeMap[itemSkuList[i].itemAttributes[j].attributeCode] = itemSkuList[i].itemAttributes[j].value
            }
          }
          itemSkuList[i].variantCreationAttributeMap = variantCreationAttributeMap
        }
        mutateItemBasicDetailsByProductSku(itemSkuList)
        const itemSkuMap = {}
        const itemCodeMap = {}
        for (let i = 0; i < itemSkuList.length; i++) {
          itemSkuMap[itemSkuList[i].itemSku] = itemSkuList[i]
          itemCodeMap[itemSkuList[i].itemCode] = itemSkuList[i]
        }
        mutateItemBasicDetailsByProductSkuItemsMap(itemSkuMap)
        mutateItemBasicDetailsByProductSkuItemCodeMap(itemCodeMap)
        resolve()
      }, error => {
        commonActions.apiFailureDLSToaster(error, vm)
        reject()
      })
    })
  }

  const updateProductDetails = ({reqBody, successCB, errorCB}) => {
    productDetailService.updateProductDetails(reqBody,
      response => {
        successCB && successCB(response)
      }, error => {
        errorCB && errorCB(error)
      }
    )
  }

  const appealInProgressProduct = ({reqBody, successCB, errorCB}) => {
    productDetailService.appealInProgressProduct(reqBody,
      response => {
        successCB && successCB(response)
      }, error => {
        errorCB && errorCB(error)
      }
    )
  }

  const validatePickupPointDeletion = ({reqBody, successCB, errorCB}) => {
    productDetailService.validatePickupPointDeletion(reqBody,
      response => {
        successCB && successCB(response.body.content)
      }, error => {
        errorCB && errorCB(error)
      }
    )
  }

  const validateDeletionByItemCodes = (vm, itemCodes) => {
    return new Promise((resolve, reject) => {
      productDetailService.validateDeletionByItemCodes(itemCodes,
        response => {
          resolve(response.body?.content)
        }, error => {
          commonActions.apiFailureDLSToaster(error, vm)
          reject()
        }
      )
    })
  }

  const getUpcStatus = ({reqBody, successCB, errorCB}) => {
    productDetailService.getUpcStatus(reqBody,
      response => {
        successCB && successCB(response)
      }, error => {
        errorCB && errorCB(error)
      }
    )
  }
  const getDistributionDetails = ({productCode, params, successCB, errorCB}) => {
    productDetailService.getDistributionDetails(productCode, params,
      response => {
        const distributionData = (response?.body?.content || []).reverse()
        const distributionSkuCodeMap = {}
        for (let i = 0; i < distributionData.length; i++) {
          const item = distributionData[i];
          distributionSkuCodeMap[item.skuCode] = {
            distributionItemInfoRequest: item.distributionItemInfoResponse,
            dimensionsAndUOMRequest: item.dimensionsAndUomResponse,
            isDimensionsAndUOMRequestExist: true,
            itemName: item.itemName,
            skuCode: item.skuCode
          }
        }
        mutateDistributionSkuCodeMap(distributionSkuCodeMap)
        mutateDistributionMetaData(response?.body?.metadata)
        successCB && successCB(response)
      }, error => {
        errorCB && errorCB(error)
      }
    )
  }
  const updateDistributionDetails = ({productCode, reqBody, successCB, errorCB}) => {
    productDetailService.updateDistributionDetails(productCode, reqBody,
      response => {
        successCB && successCB(response)
      }, error => {
        errorCB && errorCB(error)
      }
    )
  }

  // Getters using computed
  const getIsProductSync = computed(() => isProductSync.value)
  const getItemSkuInfo = computed(() => itemSkuDetail.value)
  const getItemBasicDetailsByProductSkus = computed(() => itemBasicDetailsByProductSku.value)
  const getItemBasicDetailsByProductSkuItemsMap = computed(() => itemBasicDetailsByProductSkuItemsMap.value)
  const getItemBasicDetailsByProductSkuItemCodeMap = computed(() => itemBasicDetailsByProductSkuItemCodeMap.value)
  const getItemDistributionSkuCodeMap = computed(() => itemDistributionSkuCodeMap.value)
  const getDefaultPickupPointsForEditToAddInNewVariant = computed(() => defaultPickupPointsForEditToAddInNewVariant.value)
  const getIsPromoActive = computed(() => isPromoActive.value)
  const getProductsVariants = computed(() => productVariants.value)
  const getIsPickupPointUpdate = computed(() => isPickupPointUpdate.value)
  const getProductItemL4List = computed(() => productItemL4List.value)
  const getL5Variants = computed(() => productItemPickupPoint.value)
  const getWarehouseStockPickupPoints = computed(() => warehouseStockPickupPointList.value)
  const getWarehousePickupPointData = computed(() => warehousePickupPointData.value)
  const getCurrentPageItemSkuMap = computed(() => currentPageItemSkuMap.value)
  const getPickupPointMapping = computed(() => pickupPointMapping.value)
  const getL4itemsListMap = computed(() => l4itemsListMap.value)
  const getDistributionMetaData = computed(() => distributionMetaData.value)

  return {
    // State
    isProductSync,
    itemSkuDetail,
    itemBasicDetailsByProductSku,
    defaultPickupPointsForEditToAddInNewVariant,
    itemBasicDetailsByProductSkuItemsMap,
    itemBasicDetailsByProductSkuItemCodeMap,
    itemDistributionSkuCodeMap,
    l4itemsListMap,
    productVariants,
    productItemPickupPoint,
    warehouseStockPickupPointList,
    warehousePickupPointData,
    pickupPointMapping,
    productItemL4List,
    isPromoActive,
    isPickupPointUpdate,
    currentPageItemSkuMap,
    distributionMetaData,

    // Mutations
    mutateProductSyncState,
    mutateItemSkuDetail,
    mutateItemSkuPromoDetail,
    mutateItemBasicDetailsByProductSku,
    mutateItemBasicDetailsByProductSkuItemsMap,
    mutateItemBasicDetailsByProductSkuItemCodeMap,
    mutateDistributionSkuCodeMap,
    mutateProductVariants,
    mutateIsPromoActive,
    mutateCurrentPageItemSkuMap,
    mutateIsPickupPointUpdate,
    mutateProductItemPickupPoint,
    mutateProductItemL4List,
    mutateWarehouseStockPickupPoints,
    mutateWarehousePickupPointData,
    mutatePickupPointMapping,
    mutateDefaultPickupPointsForEditToAddInNewVariant,
    mutateProductItemL4ListMap,
    mutateDistributionMetaData,

    // Actions
    getL3SkuDetails,
    syncProduct,
    unSyncProduct,
    getPredefinedAttributeValues,
    generateShippingWeightDim,
    updateImageRequest,
    getProductVariants,
    updateProductVariants,
    getAllUpcCodeImages,
    isProductNameEditable,
    getPickupPointInfo,
    updatePickupPointInfo,
    updateDimensionShipment,
    editProductInfoDetails,
    getL5ProductHistory,
    getVendorNotes,
    updateVendorNotes,
    submitToReview,
    getReservedStockData,
    getCogsValue,
    getProductItemPickupPoint,
    getL4ItemList,
    getL4ListItems,
    updatePriceStockVariantsInfo,
    getItemBasicDetailsByProductSku,
    updateProductDetails,
    appealInProgressProduct,
    validatePickupPointDeletion,
    validateDeletionByItemCodes,
    getUpcStatus,
    getDistributionDetails,
    updateDistributionDetails,

    // Getters
    getIsProductSync,
    getItemSkuInfo,
    getItemBasicDetailsByProductSkus,
    getItemBasicDetailsByProductSkuItemsMap,
    getItemBasicDetailsByProductSkuItemCodeMap,
    getItemDistributionSkuCodeMap,
    getDefaultPickupPointsForEditToAddInNewVariant,
    getIsPromoActive,
    getProductsVariants,
    getIsPickupPointUpdate,
    getProductItemL4List,
    getL5Variants,
    getWarehouseStockPickupPoints,
    getWarehousePickupPointData,
    getCurrentPageItemSkuMap,
    getPickupPointMapping,
    getL4itemsListMap,
    getDistributionMetaData
  }
})
