import { defineStore } from 'pinia'
import { ref, reactive, computed } from 'vue'
import { useCommonStore } from '@vue3/store/module/common-store'

import productAssemblyService from '@vue3/api/product-assembly.service'
import commonAction from '@vue3/utils/common-actions'

export const productAssemblyStore = defineStore('productAssemblyStore', () => {
  // State
  const productAssemblyList = ref({ content: [], metadata: {} })
  const itemRecipeDetails = ref({ content: [], metadata: {} })
  const warehouseLocationList = ref([])

  // Actions
  const mutateItemRecipeDetails = (details) => {
    itemRecipeDetails.value = details
  }

  const mutateWarehouseLocationList = (list) => {
    warehouseLocationList.value = list
  }

  const getProductAssemblyListing = ({ requestBody, params, successCB, vm }) => {
    productAssemblyService.getProductAssemblyListing(
      requestBody,
      params,
      (response) => {
        useCommonStore().mutateTextLoader(false)
        successCB && successCB(response.body)
      },
      (error) => {
        commonAction.apiFailureDLSToaster(error, vm)
      }
    )
  }

  const getCancelOrRetryRequest = ({ requestBody, params, successCB, vm }) => {
    productAssemblyService.getCancelOrRetryRequest(
      requestBody,
      params,
      (response) => {
        successCB && successCB(response.body)
      },
      (error) => {
        commonAction.apiFailureDLSToaster(error, vm)
      }
    )
  }

  const getproductAssemblyHistory = ({ params, successCB, vm }) => {
    productAssemblyService.getproductAssemblyHistory(
      params,
      (response) => {
        successCB && successCB(response.body)
      },
      (error) => {
        commonAction.apiFailureDLSToaster(error, vm)
      }
    )
  }

  const getItemRecipeDetailsByItemSku = ({ params, requestBody, successCB, vm }) => {
    productAssemblyService.getItemRecipeDetailsByItemSku(
      params,
      requestBody,
      (response) => {
        mutateItemRecipeDetails(response.body)
        successCB && successCB()
      },
      (error) => {
        commonAction.apiFailureDLSToaster(error, vm)
      }
    )
  }

  const getWarehouseLocationList = ({ vm }) => {
    productAssemblyService.getWarehouseLocationList(
      (response) => {
        useCommonStore().mutateTextLoader(false)
        let res = JSON.parse(JSON.stringify(response.body.content))
        res = res.map(warehouse => {
          return {
            text: warehouse.warehouseName,
            code: warehouse.warehouseCode
          }
        })
        mutateWarehouseLocationList(res)
      },
      (error) => {
        commonAction.apiFailureDLSToaster(error, vm)
      }
    )
  }

  const getWarehouseStockByItemSku = ({ params, payload, successCB, vm, data }) => {
    productAssemblyService.getWarehouseStockByItemSku(
      params,
      payload,
      (response) => {
        successCB && successCB(response.body, data)
      },
      (error) => {
        commonAction.apiFailureDLSToaster(error, vm)
      }
    )
  }

  const createBundleRequest = ({ requestType, payload, successCB, vm }) => {
    productAssemblyService.createBundleRequest(
      requestType,
      payload,
      (_) => {
        const useCommonStores = useCommonStore()
        useCommonStores.mutateTextLoader(false)
        successCB && successCB()
      },
      (error) => {
        commonAction.apiFailureDLSToaster(error, vm)
      }
    )
  }

  const downloadExcelTemplate = ({ requestType, successCB, vm }) => {
    productAssemblyService.downloadExcelTemplate(
      requestType,
      (response) => {
        successCB && successCB(response.body)
      },
      (error) => {
        commonAction.apiFailureDLSToaster(error, vm)
      }
    )
  }

  const assemblyMassUploadExcel = ({ reqBody, requestType, successCB, errorCB }) => {
    productAssemblyService.assemblyMassUploadExcel(
      reqBody,
      requestType,
      () => {
        successCB && successCB()
      },
      (error) => {
        errorCB && errorCB(error)
      }
    )
  }

  const getItemCodeBasicDetail = ({ itemCode, params, successCB, vm }) => {
    productAssemblyService.getItemCodeBasicDetail(
      itemCode,
      params,
      (response) => {
        successCB && successCB(response.body)
      },
      (error) => {
        commonAction.apiFailureDLSToaster(error, vm)
      }
    )
  }

  // Getters
  const getItemRecipeDetails = computed(() => itemRecipeDetails.value)
  const getWarehouseLocationLists = computed(() => warehouseLocationList.value)

  return {
    productAssemblyList,
    itemRecipeDetails,
    warehouseLocationList,
    mutateItemRecipeDetails,
    mutateWarehouseLocationList,
    getProductAssemblyListing,
    getCancelOrRetryRequest,
    getproductAssemblyHistory,
    getItemRecipeDetailsByItemSku,
    getWarehouseLocationList,
    getWarehouseStockByItemSku,
    createBundleRequest,
    downloadExcelTemplate,
    assemblyMassUploadExcel,
    getItemCodeBasicDetail,
    getItemRecipeDetails,
    getWarehouseLocationLists
  }
})
