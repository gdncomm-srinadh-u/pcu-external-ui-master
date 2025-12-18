import { mapState } from 'pinia'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {useCommonStore} from '@vue3/store/module/common-store'

import BliIconSiOrder from '@blibli/blue-dls-library-icon/dist/Order'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliField from '@blibli/blue.field/dist/field/blue/Field'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliIconSiChevronUp from '@blibli/blue-dls-library-icon/dist/ChevronUp'
import BliIconSiChevronDown from '@blibli/blue-dls-library-icon/dist/ChevronDown'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'

import validationObj from '@vue3/app-constants/validation-object'
import distributionObj from '@vue3/app-constants/distribution-object'
import allStepsValidation from '@vue3/utils/all-steps-validations-service'
import productConstants from '@vue3/app-constants/ra-product-constants'
import validationService from '@vue3/utils/validation-service'
import commonActions from '@vue3/utils/common-actions'

import DistributionTable from '@vue3/components/RA-Product/DistributionTable'

export default {
  name: 'DistributionSection',
  props: ['pageName', 'isMandatoryVariantCreationAttribute'],
  data () {
    return {
      validator: distributionObj.distributionData,
      isOpenDistributionTable: false,
      isDistributionDetailApiFail: false,
      distributionListingParams: JSON.parse(JSON.stringify(distributionObj.distributionListingParams)),
      totalDistributionItems: Object.keys(distributionObj.distributionData?.distributionItemMap).length || 0,
      updateDistributionTable: 0
    }
  },
  created () {
    if (!this.validator.distributionProductName.value && this.validator.distributionProductName.isValid) {
      this.validator.distributionProductName.value = JSON.parse(JSON.stringify(validationObj.productInfo.productName.value))
    }
    if ((this.pageName !== 'edit' && this.pageName !== 'view') || (this.pageName === 'edit' &&
      (!this.getItemSkuInfo?.distributionInfoResponse?.productName  || productDetailStore().getDistributionMetaData?.totalItems))) {
      this.isOpenDistributionTable = true
      if (this.totalDistributionItems > this.distributionListingParams.size) {
        this.distributionListingParams.page = 1
      }
    }
    if (this.pageName === 'edit') {
      // have to call get API on immediately landing on edit, to avoid save error, if in case the distribution section is not opened
      if (!Object.keys(this.getItemDistributionSkuCodeMap).length) {
        if (!this.isOpenDistributionTable) {
          this.isOpenDistributionTable = true
        }
        // Only call API if product already has distribution data, otherwise wait for price stock to generate it
        if (this.getItemSkuInfo?.distributionInfoResponse?.productName) {
          this.distributionListingParams.page = 1
          this.getDistributionDetails()
        }
      }
      this.distributionListingParams.page = (productDetailStore().getDistributionMetaData?.page || 0) + 1
      this.totalDistributionItems = productDetailStore().getDistributionMetaData?.totalItems
      if (Object.keys(this.getItemDistributionSkuCodeMap).length) {
        this.validator.distributionItemMap = JSON.parse(JSON.stringify(this.getItemDistributionSkuCodeMap))
      }
    }
  },
  computed: {
    ...mapState(productDetailStore, ['getItemDistributionSkuCodeMap', 'getItemSkuInfo'])
  },
  methods: {
    validateDataOnblur () {
      this.validator.distributionProductName.value = this.validator.distributionProductName.value.replace(/<\/?\s*a\s*[^>]*>/gi, '')
      this.validator.distributionProductName.value = this.validator.distributionProductName.value.replace(productConstants.emoticonsRegex, '')
      if (this.validator.distributionProductName.isValid) {
        this.validator.distributionProductName.isValid = !allStepsValidation.validateRestrictedKeywords(distributionObj.distributionData.distributionProductName.value)
      }
    },
    validateData (fieldName) {
      let regexValid = true
      if (fieldName === 'distributionProductName') {
        this.validator[fieldName].value = this.validator[fieldName].value.replace(productConstants.emoticonsRegex, '')
      } else {
        // it matches any string that starts with two letters. - distributionCategoryRegex
        const regex = /^[A-Za-z-]{2}/
        regexValid = regex.test(this.validator[fieldName].value)
      }
      const validationData = validationService.validateFieldData(this.validator[fieldName].name, this.validator[fieldName].value, 'isEmpty')
      this.validator[fieldName].isValid = fieldName === 'distributionCategory' ? regexValid && validationData['isValid'] : validationData['isValid']
    },
    toggleDistributionTable () {
      this.isOpenDistributionTable = !this.isOpenDistributionTable
      if (this.pageName === 'edit' && this.isOpenDistributionTable && !Object.keys(this.getItemDistributionSkuCodeMap).length) {
        this.distributionListingParams.page = 1
        this.getDistributionDetails()
      }
    },
    getDistributionDetails () {
      useCommonStore().mutateTextLoader(true)
      productDetailStore().getDistributionDetails({
        productCode: this.getItemSkuInfo.productCode,
        params: {
          needDistributionInfoResponse: false,
          page: this.distributionListingParams.page - 1,
          size: this.distributionListingParams.size
        },
        successCB: this.getDistributionDetailsOnSuccess,
        errorCB: this.getDistributionDetailsOnFail
      })
    },
    getDistributionDetailsOnSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      this.validator.distributionItemMap = JSON.parse(JSON.stringify(this.getItemDistributionSkuCodeMap))
      this.updateDistributionTable++
      this.totalDistributionItems = response?.body?.metadata?.totalItems
      this.isDistributionDetailApiFail = false
    },
    getDistributionDetailsOnFail () {
      useCommonStore().mutateTextLoader(false)
      this.isDistributionDetailApiFail = true
    },
    getPaginatedDistributionDetails () {
      if (this.pageName === 'edit') {
        if (productDetailStore().getDistributionMetaData.page !== this.distributionListingParams.page - 1) {
          Object.values(this.validator.distributionItemMap).forEach(item => !item.dimensionsAndUOMRequest?.length && (item.isDimensionsAndUOMRequestExist = false))
          if (Object.values(this.validator.distributionItemMap).every(item => item.dimensionsAndUOMRequest?.length)) {
            this.updateDistributionDetails()
          }
        }
      } else {
        this.updateDistributionTable++
      }
    },
    updateDistributionDetails () {
      useCommonStore().mutateTextLoader(true)
      productDetailStore().updateDistributionDetails({
        productCode: this.getItemSkuInfo.productCode,
        reqBody: {
          productSku: this.getItemSkuInfo.productSku,
          distributionInfoRequest: {
            productName: distributionObj.distributionData.distributionProductName.value,
            categoryName: distributionObj.distributionData.distributionCategory.value
          },
          productItems: this.formProductItems()
        },
        successCB: this.updateDistributionDetailsOnSuccess,
        errorCB: this.updateDistributionDetailsOnFail
      })
    },
    formProductItems () {
      const itemMap = distributionObj.distributionData.distributionItemMap
      return Object.keys(itemMap).map(skuCode => ({
        skuCode,
        distributionItemInfoRequest: itemMap[skuCode].distributionItemInfoRequest,
        dimensionsAndUOMRequest: itemMap[skuCode].dimensionsAndUOMRequest,
      }))
    },
    updateDistributionDetailsOnSuccess () {
      useCommonStore().mutateTextLoader(false)
      productDetailStore().mutateDistributionSkuCodeMap({})
      this.getDistributionDetails()
    },
    updateDistributionDetailsOnFail (error) {
      useCommonStore().mutateTextLoader(false)
      this.distributionListingParams.page = productDetailStore().getDistributionMetaData.page + 1
      commonActions.showToaster('danger', error?.body?.errorMessage)
    }
  },
  components: {
    BliIconSiOrder,
    BliBanner,
    BliField,
    BliTextField,
    DistributionTable,
    BliIconSiChevronUp,
    BliIconSiChevronDown,
    BliButton,
    BliPagination
  }
}
