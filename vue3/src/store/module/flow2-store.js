import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import externalService from '@vue3/api/external-service'

export const flow2Store = defineStore('flow2Store', () => {
  // State
  const addExistingProduct = ref({
    productDeatils: {},
    barcode: '',
    shippingDetails: {},
    attributeValues: {},
    estimatedPriceDetails: {},
    validationFlag: false,
    itemResponseLength: 0,
    isProductDetails: false,
    isGuaranteeFlag: false,
    isPriceFlag: false,
    isUserFlag: false,
    isShippingFlag: false,
    isUpcCode: false
  })

  const sizeTypeNotSelectedError = ref(false)
  const originalProductData = ref(null)
  const updatedImagesFlag = ref(false)

  // Actions
  const mutateResetFlow2Store = (obj) => {
    addExistingProduct.value = obj
  }

  const mutateProductDetails = (details) => {
    addExistingProduct.value.productDeatils = details
  }

  const mutateShippingDetails = (shippingDetails) => {
    addExistingProduct.value.shippingDetails = shippingDetails
  }

  const mutateAttributeValues = (attributeValues) => {
    addExistingProduct.value.attributeValues = attributeValues
  }

  const mutateEstimatedPriceDetails = (priceDetails) => {
    addExistingProduct.value.estimatedPriceDetails = priceDetails
  }

  const mutateValidationFlag = (isValid) => {
    addExistingProduct.value.validationFlag = isValid
  }

  const mutateIsPriceFlag = (boolVal) => {
    addExistingProduct.value.isPriceFlag = boolVal
  }

  const mutateItemResponseLength = (length) => {
    addExistingProduct.value.itemResponseLength = length
  }

  const mutateIsProductDetails = (isProductDetails) => {
    addExistingProduct.value.isProductDetails = isProductDetails
  }

  const mutateIsGuaranteeFlag = (boolVal) => {
    addExistingProduct.value.isGuaranteeFlag = boolVal
  }

  const mutateIsShippingFlag = (boolVal) => {
    addExistingProduct.value.isShippingFlag = boolVal
  }

  const mutateIsUpcCodeFlag = (boolVal) => {
    addExistingProduct.value.isUpcCode = boolVal
  }

  const mutateOriginalProductData = (obj) => {
    originalProductData.value = obj
  }

  const mutateImagesFlag = (boolVal) => {
    updatedImagesFlag.value = boolVal
  }

  const mutateSizeTypeNotSelectedError = (boolVal) => {
    sizeTypeNotSelectedError.value = boolVal
  }

  const getProductDetails = ({ productId, success, failure }) => {
    externalService.getProductDetails(
      response => {
        if (response.body.success && response.body.value) {
          mutateProductDetails(response.body.value)
          mutateItemResponseLength(response.body.value.productItemResponses.length)
          mutateIsProductDetails(true)
        } else {
          mutateProductDetails({})
        }
        success(response)
      }, error => {
        failure(error)
      }, productId
    )
  }

  const getShippingDetails = ({success, failure}) => {
    externalService.getShippingDetails(
      response => {
        if (response.body.success) {
          mutateShippingDetails(response.body.value)
        } else {
          mutateShippingDetails({})
        }
        success(response)
      }, error => {
        failure(error)
      }
    )
  }

  const getAttributeValues = ({ attributeCode, success, failure }) => {
    externalService.getAttributeValues(
      response => {
        if (response.body.success) {
          const responseObj = JSON.parse(JSON.stringify(response.body.content))
          mutateAttributeValues(responseObj)
        } else {
          mutateAttributeValues({})
        }
        success()
      }, error => {
        failure(error)
      }, attributeCode
    )
  }

  const setBarCode = ({success, failure}) => {
    externalService.generateBarCode(
      response => {
        success(response)
      }, error => {
        failure(error)
      }
    )
  }

  const getEstimatedPriceDetails = ({success, failure, data}) => {
    externalService.getEstimatedPrice(
      response => {
        if (response.body.success) {
          mutateEstimatedPriceDetails(response.body.content)
        } else {
          mutateEstimatedPriceDetails({})
        }
        success()
      }, error => {
        failure(error)
      }, data
    )
  }

  const createProduct = ({success, failure, data}) => {
    externalService.createExistigProduct(
      response => {
        success(response)
      }, error => {
        failure(error)
      }, data
    )
  }

  // Computed (formerly getters)
  const productDetails = computed(() => addExistingProduct.value.productDeatils)
  const shippingDetails = computed(() => addExistingProduct.value.shippingDetails)
  const attributeValues = computed(() => addExistingProduct.value.attributeValues)
  const estimatedPriceDetails = computed(() => addExistingProduct.value.estimatedPriceDetails)
  const getIsValidateObject = computed(() => addExistingProduct.value.validationFlag)
  const getItemResponseLength = computed(() => addExistingProduct.value.itemResponseLength)
  const getProductDetailsFlag = computed(() => addExistingProduct.value.isProductDetails)
  const getIsGuaranteeFlag = computed(() => addExistingProduct.value.isGuaranteeFlag)
  const getIsPriceFlag = computed(() => addExistingProduct.value.isPriceFlag)
  const getFlow2StoreState = computed(() => addExistingProduct.value)
  const getIsShippingFlag = computed(() => addExistingProduct.value.isShippingFlag)
  const getIsUpcCodeStatus = computed(() => addExistingProduct.value.isUpcCode)
  const getOriginalProductData = computed(() => originalProductData.value)
  const getUpdatedImagesFlag = computed(() => updatedImagesFlag.value)
  const getSizeTypeNotSelectedError = computed(() => sizeTypeNotSelectedError.value)

  return {
    // State
    addExistingProduct,
    sizeTypeNotSelectedError,
    originalProductData,
    updatedImagesFlag,

    // Actions
    mutateResetFlow2Store,
    mutateProductDetails,
    mutateShippingDetails,
    mutateAttributeValues,
    mutateEstimatedPriceDetails,
    mutateValidationFlag,
    mutateIsPriceFlag,
    mutateItemResponseLength,
    mutateIsProductDetails,
    mutateIsGuaranteeFlag,
    mutateIsShippingFlag,
    mutateIsUpcCodeFlag,
    mutateOriginalProductData,
    mutateImagesFlag,
    mutateSizeTypeNotSelectedError,
    getProductDetails,
    getShippingDetails,
    getAttributeValues,
    setBarCode,
    getEstimatedPriceDetails,
    createProduct,

    // Computed
    productDetails,
    shippingDetails,
    attributeValues,
    estimatedPriceDetails,
    getIsValidateObject,
    getItemResponseLength,
    getProductDetailsFlag,
    getIsGuaranteeFlag,
    getIsPriceFlag,
    getFlow2StoreState,
    getIsShippingFlag,
    getIsUpcCodeStatus,
    getOriginalProductData,
    getUpdatedImagesFlag,
    getSizeTypeNotSelectedError
  }
})
