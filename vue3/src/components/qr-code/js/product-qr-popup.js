import { mapState } from 'pinia'
import { useCommonStore } from '@vue3/store/module/common-store'
import { qrCodeStore } from '@vue3/store/module/qrcode-store'
import ProductQrPopupStep1 from '@vue3/components/qr-code/ProductQrPopupStep1'
import ProductQrPopupStep2 from '@vue3/components/qr-code/ProductQrPopupStep2'
import StoreQrPopupTemplate from '@vue3/components/qr-code/StoreQrPopupTemplate'
import promoteStore from '@vue3/app-constants/qr-code-constants.js'

import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliCheckbox from '@blibli/blue.checkbox/dist/checkbox/blue/Checkbox'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'
import BliPaginationInput from '@blibli/blue.pagination/dist/pagination/blue/PaginationInput'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import BliIconSiCircleInfo from '@blibli/blue-dls-library-icon/dist/CircleInfo'

export default {
  name: 'ProductQrPopup',
  data () {
    return {
      step: 1,
      productQRType: promoteStore.productQRType,
      productQRInstruction: promoteStore.productQRInstruction,
      selectedProductQrType: 'PRODUCT',
      productTableData: {},
      selectedProducts: {},
      productSku: '',
      isBulkQr: false,
      uploadFile: {
        data: null,
        name: null
      },
      l3Request: {
        searchKey: '',
        categoryCodes: [],
        pickupPointCodes: [],
        cncActivated: null
      },
      cncActivatedFlag: true,
      selectedFulfillmentType: JSON.parse(JSON.stringify(promoteStore.defaultFulfillmentData)),
      sizes: promoteStore.productQrsizes,
      showPrice: false,
      templateInfoObj: {},
      currentPage: 1,
      maxSelectedProductThreshold: false,
      l3ApiSuccess: false
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getBusinessPartner', 'getFeatureSwitchData']),
    getTotalPages () {
      return Math.ceil(this.productTableData.metadata.totalItems / this.productTableData.metadata.size)
    }
  },
  methods: {
    closeProductQr (data) {
      this.$emit('closeProductQr', data, this.isBulkQr ? 'BULK' : 'PRODUCT')
    },
    primaryAction () {
      if (this.step === 3) {
        const productReqObj = {
          selectedProducts: this.selectedProducts,
          showPrice: this.showPrice,
          templateInfoObj: this.templateInfoObj,
          cncActivated: this.cncActivatedFlag,
          selectedProductQrType: this.selectedProductQrType
        }
        if (this.isBulkQr) {
          productReqObj['file'] = this.uploadFile
        }
        this.closeProductQr(productReqObj)
      } else {
        this.step++
      }
    },
    secondaryAction () {
      this.showPrice = false
      this.l3Request = {
        searchKey: '',
        categoryCodes: [],
        pickupPointCodes: [],
        cncActivated: this.getCncActivatedForL3Req()
      }
      if (this.step === 2) {
        this.selectedProductQrType = 'PRODUCT'
        this.cncActivatedFlag = true
        this.selectedFulfillmentType = JSON.parse(JSON.stringify(promoteStore.defaultFulfillmentData))
        this.productTableData = {}
        this.selectedProducts = {}
        this.currentPage = 1
      }
      if (this.step === 1) {
        this.closeProductQr()
      } else {
        this.step--
        if (this.isBulkQr) {
          this.uploadFile = {
            data: null,
            name: null
          }
        }
      }
    },
    getProductLevelData () {
      const params = {
        page: this.currentPage - 1,
        size: this.selectedProductQrType === 'PRODUCT' ? promoteStore.qrL5size : promoteStore.qrL4L5CodeListSize
      }
      const payload = this.l3Request
      useCommonStore().mutateTextLoader(true)
      qrCodeStore().getProductQrL3Listing({
        params,
        payload,
        successCB: this.getProductLevelDataSuccess,
        errorCB: this.getProductLevelDataFailure,
        vm: this
      })
    },
    getProductLevelDataSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      this.l3ApiSuccess = true
      this.productTableData = JSON.parse(JSON.stringify(response.body))
    },
    getProductLevelDataFailure () {
      useCommonStore().mutateTextLoader(false)
      this.l3ApiSuccess = false
    },
    getCncActivatedForL3Req () {
      if (!this.getBusinessPartner.company.cncActivated) {
        return false
      }
      if (this.selectedProductQrType !== 'PICKUPPOINT' && this.selectedProductQrType !== 'ADD_TO_BAG') {
        return null
      } else {
        return this.cncActivatedFlag ? this.cncActivatedFlag : null
      }
    },
    getPaginatedData (pageNo) {
      this.setL3Request({ page: isNaN(pageNo) ? 0 : pageNo - 1 }, 'page')
    },
    setL3Request (data, filterName) {
      let isDefault = false
      switch (filterName) {
        case 'selectedProductQrOption': {
          this.selectedProductQrType = data[filterName]
          this.selectedFulfillmentType =  JSON.parse(JSON.stringify(promoteStore.defaultFulfillmentData))
          this.cncActivatedFlag = true
          this.l3Request.cncActivated = this.getCncActivatedForL3Req()
          this.selectedProducts = {}
          break
        }
        case 'cncActivated': {
          this.selectedFulfillmentType = [data[filterName]]
          this.cncActivatedFlag = data[filterName].value === 'C&C'
          this.l3Request.cncActivated = this.getCncActivatedForL3Req()
          this.selectedProducts = {}
          break
        }
        case 'categoryCodes': {
          this.l3Request.categoryCodes = data[filterName][0] === 'all' ? [] : data[filterName]
          break
        }
        case 'searchKey': {
          this.l3Request.searchKey = data[filterName]
          break
        }
        case 'pickupPointCodes': {
          this.l3Request.pickupPointCodes = data[filterName]
          break
        }
        case 'page': {
          break
        }
        default:
          isDefault = true
          break
      }
      if (!isDefault) {
        this.currentPage = data.page + 1
      }
      if (!this.isBulkQr) {
        this.getProductLevelData()
      }
    },
    getVariantData (productObj) {
      if (this.productTableData.content.length && this.productTableData.content[productObj.index].itemData &&
        this.productTableData.content[productObj.index].itemData.length) {
        this.productTableData.content[productObj.index].itemData = null
        return
      }
      const params = {
        productSku: productObj.productSku
      }
      if (this.selectedProductQrType === 'VARIANT') {
        params['fetchAllDetails'] = false
      } else {
        params['page'] = promoteStore.qrL5page
        params['cncActivated'] = !useCommonStore().getBusinessPartner.company.cncActivated ? false : this.cncActivatedFlag
        params['size'] = promoteStore.qrL5size
      }
      const dispatchCallName = this.selectedProductQrType === 'VARIANT' ? 'getProductQrL4Listing' : 'getProductQrL5Listing'
      useCommonStore().mutateTextLoader(true)
      qrCodeStore()[dispatchCallName]({
        params,
        successCB: this.getVariantDataSuccess,
        selectedIndex: productObj.index,
        vm: this
      })
    },
    getVariantDataSuccess (response, index) {
      useCommonStore().mutateTextLoader(false)
      this.productTableData.content[index].itemData = response.body.content
      this.productTableData.content = JSON.parse(JSON.stringify(this.productTableData.content))
      if (this.getProductSelectedStatus(this.productTableData.content[index]) &&
       !this.checkIfAnyItemAlreadySelected(this.productTableData.content[index])) {
        this.selectAllVariantItems(response.body.content)
      }
    },
    getProductSelectedStatus (productItem) {
      return !!this.selectedProducts[productItem.productSku]
    },
    checkIfAnyItemAlreadySelected (product) {
      return Object.keys(this.selectedProducts[product.productSku]['itemData']).length
    },
    selectAllVariantItems (items) {
      this.selectedProducts[items[0].productSku]['totalItemsCount'] = items.length
      for (let i = 0; i < items.length; i++) {
        this.selectItem(items[i], items.length, 'all')
      }
      this.selectedProducts = JSON.parse(JSON.stringify(this.selectedProducts))
    },
    selectItem (variantData, totalItems, callType) {
      let accessOrUpdateKey = variantData.itemSku
      if (this.selectedProductQrType === 'PICKUPPOINT' || this.selectedProductQrType === 'ADD_TO_BAG') {
        accessOrUpdateKey = `${accessOrUpdateKey}_${variantData.ppCode}`
      }
      if (this.getProductSelectedStatus(variantData)) {
        if (this.selectedProducts[variantData.productSku].itemData[accessOrUpdateKey]) {
          delete this.selectedProducts[variantData.productSku].itemData[accessOrUpdateKey]
          if (!this.checkIfAnyItemAlreadySelected(variantData)) {
            this.selectProduct(variantData, totalItems)
          }
        } else {
          this.selectedProducts[variantData.productSku].itemData[accessOrUpdateKey] = variantData
        }
        if (callType !== 'all') {
          this.selectedProducts = JSON.parse(JSON.stringify(this.selectedProducts))
        }
      } else {
        this.selectProductIfOnlyItemSelected(variantData, totalItems)
      }
    },
    selectProduct (product, totalItems) {
      if (this.selectedProducts[product.productSku]) {
        delete this.selectedProducts[product.productSku]
      } else {
        this.selectedProducts[product.productSku] = product
        this.selectedProducts[product.productSku]['itemData'] = {}
        if (totalItems) {
          this.selectedProducts[product.productSku]['totalItemsCount'] = totalItems
        }
      }
      this.selectedProducts = JSON.parse(JSON.stringify(this.selectedProducts))
    },
    setDataForMultiselectForL4 () {
      // filtering selected data on current page
      const selectedDataOnCurrPage = this.productTableData.content.filter((item) => this.selectedProducts[item.productSku]).map((item) => item.productSku)
      // if there then deleting those keys from selected data object and if not there inserting
      if (selectedDataOnCurrPage.length) {
        selectedDataOnCurrPage.forEach(key => {
          delete this.selectedProducts[key]
        })
      } else {
        this.setSelectedData()
      }
    },
    setSelectedData () {
      for (let i = 0; i < this.productTableData.content.length; i++) {
        if (Object.keys(this.selectedProducts).length >= parseInt(this.getFeatureSwitchData.qrSelectionThreshold, 10)) {
          return
        }
        this.productTableData.content[i].itemData = null
        this.selectedProducts[this.productTableData.content[i].productSku] = JSON.parse(JSON.stringify(this.productTableData.content[i]))
        this.selectedProducts[this.productTableData.content[i].productSku]['itemData'] = {}
      }
    },
    selectAllProducts () {
      const selectedItemsLength = Object.keys(this.selectedProducts).length
      if (selectedItemsLength) {
        this.setDataForMultiselectForL4()
      } else {
        this.setSelectedData()
      }
      this.selectedProducts = JSON.parse(JSON.stringify(this.selectedProducts))
    },
    selectProductIfOnlyItemSelected (productData, totalItems) {
      this.selectProduct(productData, totalItems)
      this.selectItem(productData, totalItems)
    },
    uploadedFile (file) {
      this.uploadFile = file
    },
    resetFilters () {
      this.currentPage = 1
      this.l3Request = {
        searchKey: '',
        categoryCodes: [],
        pickupPointCodes: []
      }
      this.getProductLevelData()
    },
    selectedProductQROption (boolVal) {
      this.isBulkQr = boolVal
    },
    selectTemplate (templateData) {
      this.templateInfoObj.isDarkTheme = templateData.selectedDisplayMode
      this.templateInfoObj.qrPerPage = templateData.selectedPerPage
      this.templateInfoObj.templateSize = templateData.selectedSize
    },
    maxSelectionThresholdReached (value) {
      this.maxSelectedProductThreshold = value
    }
  },
  components: {
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliPagination,
    BliPaginationInput,
    ProductQrPopupStep2,
    BliCheckbox,
    BliModalFooter,
    StoreQrPopupTemplate,
    ProductQrPopupStep1,
    BliButton,
    BliTooltip,
    BliIconSiCircleInfo
  }
}
