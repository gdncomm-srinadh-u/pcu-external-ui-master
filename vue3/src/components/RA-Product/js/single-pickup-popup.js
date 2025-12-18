import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'


import BliRadio from '@blibli/blue.radio/dist/radio/blue/Radio'
import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliTable from '@blibli/blue.table/dist/table/blue/Table'
import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'

import accessibility from '@vue3/directives/accessibility'
import PickupPointDropdown from '@vue3/components/RA-Product/PickupPointDropdown'
import DialogBox from '@vue3/components/common/DialogBox'
import DlsDialogBox from '@vue3/components/common/DLSDialogBox'
import commonConstants from '@vue3/app-constants/common-constants.js'
import validationObject from '@vue3/app-constants/validation-object.js'
import raProductConstants from '@vue3/app-constants/ra-product-constants.js'
import commonActions from '@vue3/utils/common-actions'

export default {
  name: 'SinglePickupPopup',
  props: ['readOnly', 'singlePickupPopupDetails', 'updateKey', 'isNeedCorrection',
    'pageName', 'allPickupPointsInfo', 'selectedDefaultPickupPointCode', 'pickupPointDetailsByPPCodes'],
  data () {
    return {
      selectedRadioIndex: 0,
      updatedPickupPointList: {},
      showError: [],
      dialogData: {},
      isDialogBoxOpen: false,
      pageNum: 1,
      isPageChanged: false,
      showErrorList: [],
      defaultPickupPointCode: this.selectedDefaultPickupPointCode,
      pickupPointModal: true,
      titles: ['Variant name', 'Store/Warehouse'],
      contents: [],
      pickupPointUrl: commonConstants.pickupPointPageUrl,
      itemsInfo: [],
      finalSelectedPickupPoint: {
        samePickupPoint: {},
        differentPickupPoint: {}
      },
      isError: false,
      selectedPickupPointCode: '',
      pickupPointParams: JSON.parse(JSON.stringify(raProductConstants.pickupPointParams)),
      showNoPinPointWarningMsg: false,
      pageData: {
        startIndex: 0,
        endIndex: 0
      },
      currentPage: 1,
      dropdownActive: []
    }
  },
  watch: {
    singlePickupPopupDetails: {
      handler () {
        if (this.pageName === 'edit' && this.singlePickupPopupDetails.metadata) {
          this.pageNum = this.singlePickupPopupDetails.metadata.page + 1
        }
        this.formVariantPickupPointData()
      },
      deep: true
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getBusinessPartner']),
    ...mapState(productDetailStore, ['getItemSkuInfo']),

    isDropdownActive() {
      return this.dropdownActive.some(active => active)
    }
  },
  created () {
    this.init()
  },
  methods: {
    init () {
      this.checkSelectedRadio()
      this.formVariantPickupPointData()
    },
    formVariantPickupPointData () {
      if (this.singlePickupPopupDetails.content.length) {
        this.generateSelectedPickupPoints()
      }
      this.itemsInfo = []
      for (let i = 0; i < this.singlePickupPopupDetails.content.length; i++) {
        this.itemsInfo[i] = {}
        this.itemsInfo[i]['variantName'] = this.singlePickupPopupDetails.content[i].itemName || ''
        this.itemsInfo[i]['pickupPoint'] = this.singlePickupPopupDetails.content[i].pickupPointCode || ''
      }
      this.itemsInfo = JSON.parse(JSON.stringify(this.itemsInfo))
      if (this.pageName !== 'edit') {
        this.setPageData()
      } else {
        this.pageData = {
          startIndex: 0,
          endIndex: this.pickupPointParams.size
        }
      }
    },
    setPageData () {
      if (this.pageNum <= Math.ceil(this.singlePickupPopupDetails.metadata.totalItems / this.pickupPointParams.size)) {
        this.pageData.startIndex = this.pickupPointParams.size * (this.pageNum - 1)
        this.pageData.endIndex = (this.pickupPointParams.size * this.pageNum)
        this.itemsInfo = JSON.parse(JSON.stringify(this.itemsInfo))
      }
    },
    generateSelectedPickupPoints () {
      this.finalSelectedPickupPoint = {
        samePickupPoint: {},
        differentPickupPoint: {}
      }
      if (this.singlePickupPopupDetails.content.length > 1) {
        for (let i = 0; i < this.singlePickupPopupDetails.content.length; i++) {
          this.finalSelectedPickupPoint['differentPickupPoint'][i] = {
            pickupPointId: this.singlePickupPopupDetails.content[i].pickupPointCode || '',
            pickupPointName: this.singlePickupPopupDetails.content[i].pickupPointName || '',
            itemSku: this.singlePickupPopupDetails.content[i].itemSku || ''
          }
        }
      }
      if (!this.selectedRadioIndex) {
        this.finalSelectedPickupPoint['samePickupPoint'][0] = {
          pickupPointId: this.singlePickupPopupDetails.content[0].pickupPointCode,
          pickupPointName: this.singlePickupPopupDetails.content[0].pickupPointName
        }
      } else {
        const defaultAddress = this.allPickupPointsInfo.content.filter(pickupPoint => pickupPoint.defaultAddress)
        if (defaultAddress.length) {
          this.finalSelectedPickupPoint['samePickupPoint'][0] = {
            pickupPointId: defaultAddress[0].code,
            pickupPointName: defaultAddress[0].name
          }
        }
      }
      this.finalSelectedPickupPoint = JSON.parse(JSON.stringify(this.finalSelectedPickupPoint))
    },
    checkSelectedRadio () {
      if (this.pageName !== 'edit' && !this.isNeedCorrection) {
        if (this.singlePickupPopupDetails.content.length > 1) {
          this.checkIfAllVariantsHasSamePickupPoint()
        } else if (this.singlePickupPopupDetails.content.length === 1) {
          this.selectedPickupPointCode = this.singlePickupPopupDetails.content[0].pickupPointCode
        } else {
          // Do nothing
        }
      } else {
        this.checkIfAllVariantsHasSamePickupPoint()
      }
    },
    checkIfAllVariantsHasSamePickupPoint () {
      if (this.pageName === 'edit' && this.getItemSkuInfo.pickupPointCodes.length > 1) {
        this.selectedRadioIndex = 1
      }
      for (let i = 1; i < this.singlePickupPopupDetails.content.length; i++) {
        const firstPickupPoint = this.singlePickupPopupDetails.content[0].pickupPointCode
        if (firstPickupPoint !== this.singlePickupPopupDetails.content[i].pickupPointCode) {
          this.selectedRadioIndex = 1
          break
        }
      }
    },
    findUniquePickupPoint () {
      if (this.singlePickupPopupDetails.content.length) {
        return this.singlePickupPopupDetails.content[0].pickupPointCode
      }
      return ''
    },
    closeWarehousePopup (isUpdate) {
      this.pickupPointModal = false
      this.$emit('close-pickup-point-popup', isUpdate)
    },
    changeRadioOption (index) {
      this.showError = []
      this.isError = false
      this.selectedRadioIndex = index
    },
    showFooterComponent () {
      return (this.selectedRadioIndex &&
        (!!Object.keys(this.singlePickupPopupDetails.metadata).length && this.singlePickupPopupDetails.metadata.totalItems > this.pickupPointParams.size))
    },
    isDataChanged () {
      if (this.selectedRadioIndex === 1) {
        this.defaultPickupPointCode = ''
        return !!Object.keys(this.updatedPickupPointList).length
      }
      const uniquePickupPoints = this.getItemSkuInfo && this.getItemSkuInfo.pickupPointCodes && this.getItemSkuInfo.pickupPointCodes.length
        ? this.getItemSkuInfo.pickupPointCodes : []
      return (Object.keys(this.finalSelectedPickupPoint['samePickupPoint']).length &&
        (this.finalSelectedPickupPoint['samePickupPoint'][0].pickupPointId !== this.findUniquePickupPoint())) ||
        this.defaultPickupPointCode || uniquePickupPoints.length > 1
      // if radioIndex 0 pre-selected & pickup is changed, if default address changed, or if radioIndex 1 pre-selected and we changed it to 0.
    },
    clickOnCancel () {
      if ((this.pageName === 'edit' || this.isNeedCorrection) && this.isDataChanged()) {
        this.openDialogBox('discard-changes')
      } else {
        this.closeWarehousePopup()
      }
    },
    openDialogBox (flagVal) {
      const isDiscardPopup = flagVal === 'discard-changes'
      this.dialogData = {
        type: 'alert',
        title: this.$t(`product-detail.${flagVal}-title`),
        text: this.$t(`product-detail.${flagVal}-message`),
        cancelButtonText: this.$t(`product-detail.${isDiscardPopup ? 'back' : 'save-to-continue-cancel'}`),
        confirmButtonText: this.$t(`product-detail.${isDiscardPopup ? 'discard' : 'save-to-continue-btn'}`),
        confirmAction: isDiscardPopup ? this.performDiscardAction : this.performSaveAction
      }
      this.pickupPointModal = false
      this.isDialogBoxOpen = true
    },
    performDiscardAction (data) {
      this.isDialogBoxOpen = false
      this.pickupPointModal = true
      if (data.type === 'confirm') {
        commonActions.showDLSToaster(this, 'success', this.$t('product-detail.discard_success_message'))
        this.closeWarehousePopup()
      }
    },
    performSaveAction (data) {
      this.isDialogBoxOpen = false
      this.pickupPointModal = true
      if (data.type === 'confirm') {
        // new loader to be added
        this.saveWarehouseLocations()
      }
    },
    getPaginatedData () {
      this.updatedPickupPointList = {}
      this.isPageChanged = false
      this.showErrorList = []
      this.$emit('get-pickup-point-info', this.pageNum)
    },
    updatePickupPoint (data) {
      if (!this.singlePickupPopupDetails.content.length || this.selectedRadioIndex === 0) {
        this.selectedPickupPointCode = data.pickupPoint.code
        this.finalSelectedPickupPoint['samePickupPoint'][0] = {
          pickupPointId: data.pickupPoint.code,
          pickupPointName: data.pickupPoint.name,
          defaultAddress: data.isMarkedDefault
        }
      } else if (this.singlePickupPopupDetails.content.length && this.selectedRadioIndex === 1) {
        this.finalSelectedPickupPoint['differentPickupPoint'][data.index] = {
          pickupPointId: data.pickupPoint.code,
          pickupPointName: data.pickupPoint.name,
          defaultAddress: data.isMarkedDefault,
          itemSku: data.itemSku
        }
        this.itemsInfo[data.index]['pickupPoint'] = data.pickupPoint.code
        this.showError[data.index] = false
        this.checkPinpointOfAllSelectedPp()
      } else {
        // Nothing
      }
      if (data.itemSku) {
        const originalPickupPoint = this.singlePickupPopupDetails.content.find(location => location.itemSku === data.itemSku)
        const changedPickupPoint = JSON.parse(JSON.stringify(originalPickupPoint || {}))
        if (Object.keys(changedPickupPoint).length) {
          changedPickupPoint.pickupPointCode = data.pickupPoint.code
        }
        this.addToUpdatedPickupPoints(changedPickupPoint, originalPickupPoint)
      }
    },
    checkPinpointOfAllSelectedPp () {
      let i
      const selectedPickupPoints = Object.keys(this.finalSelectedPickupPoint['differentPickupPoint'])
      for (i = 0; i < selectedPickupPoints.length; i++) {
        const ppData = this.allPickupPointsInfo.content.filter(item => item.code === this.finalSelectedPickupPoint['differentPickupPoint'][i].pickupPointId)
        if (ppData.length && (!ppData[0].geolocation || !ppData[0].geolocation.placeId)) {
          this.$emit('no-pickup-pin-point', true)
          break
        }
      }
      if (i === selectedPickupPoints.length) {
        this.$emit('no-pickup-pin-point', false)
      }
    },
    addToUpdatedPickupPoints (changedPickupPoint, originalPickupPoint) {
      if (originalPickupPoint) {
        if (originalPickupPoint.pickupPointCode === changedPickupPoint.pickupPointCode) {
          delete this.updatedPickupPointList[changedPickupPoint.itemSku]
        } else {
          this.updatedPickupPointList[changedPickupPoint.itemSku] = changedPickupPoint
        }
      }
    },
    validatePickupPoints () {
      if (this.selectedRadioIndex === 0) {
        this.showError[0] = !((Object.keys(this.finalSelectedPickupPoint['samePickupPoint']).length) &&
          this.finalSelectedPickupPoint['samePickupPoint'][0].pickupPointId)
      } else {
        let errorOccuredOnPage = false
        for (let i = 0; i < this.itemsInfo.length; i++) {
          if (!this.itemsInfo[i].pickupPoint) {
            this.showError[i] = true
            if (this.pageName !== 'edit' && !errorOccuredOnPage) {
              if (i === 0) {
                this.pageNum = 1
              } else {
                this.pageNum = Math.ceil(i / this.pickupPointParams.size)
              }
              this.setPageData()
              errorOccuredOnPage = true
            }
          }
        }
      }
      this.isError = this.showError.includes(true)
      this.$emit('valid-pickup-points', !this.isError)
      return !this.showError.includes(true)
    },
    saveWarehouseLocations () {
      let selectedPp = []
      if (this.pageName !== 'edit' && this.validatePickupPoints()) {
        if (!validationObject.productItems.length && this.selectedRadioIndex === 0) {
          validationObject.pickupPointIds = [this.finalSelectedPickupPoint['samePickupPoint'][0]]
          selectedPp = this.allPickupPointsInfo.content.filter(pickupPoint => pickupPoint.code === this.finalSelectedPickupPoint['samePickupPoint'][0].pickupPointId)
          this.closeWarehousePopup(true)
        } else if (validationObject.productItems.length && this.selectedRadioIndex === 1) {
          for (const index in this.finalSelectedPickupPoint['differentPickupPoint']) {
            this.setPickupPointInProductItems(index, this.finalSelectedPickupPoint['differentPickupPoint'][index], true)
          }
          selectedPp = this.allPickupPointsInfo.content.filter(pickupPoint => pickupPoint.code === this.finalSelectedPickupPoint['differentPickupPoint'][0].pickupPointId)
          validationObject.pickupPointIds = [{isDifferentLocations: true}]
          this.closeWarehousePopup()
        } else {
          validationObject.pickupPointIds = [this.finalSelectedPickupPoint['samePickupPoint'][0]]
          for (let i = 0; i < validationObject.productItems.length; i++) {
            this.setPickupPointInProductItems(i, this.finalSelectedPickupPoint['samePickupPoint'][0])
          }
          selectedPp = this.allPickupPointsInfo.content.filter(pickupPoint => pickupPoint.code === this.finalSelectedPickupPoint['samePickupPoint'][0].pickupPointId)
          this.closeWarehousePopup()
        }
        this.$emit('save-selected-pickup-point', selectedPp)
        this.$emit('update-default-address', this.defaultPickupPointCode, this.selectedRadioIndex)
      } else {
        this.validateAndSaveWarehouseForOtherFlows()
      }
    },
    savePickupPointsDataInProductItems () {
      if (!validationObject.productItems.length && this.selectedRadioIndex === 0) {
        validationObject.pickupPointIds = [this.finalSelectedPickupPoint['samePickupPoint'][0]]
      } else if (validationObject.productItems.length && this.selectedRadioIndex === 1) {
        validationObject.pickupPointIds = [{isDifferentLocations: true}]
        for (const index in this.finalSelectedPickupPoint['differentPickupPoint']) {
          this.setPickupPointInProductItems(index, this.finalSelectedPickupPoint['differentPickupPoint'][index], true)
        }
      } else {
        validationObject.pickupPointIds = [this.finalSelectedPickupPoint['samePickupPoint'][0]]
        for (let i = 0; i < validationObject.productItems.length; i++) {
          this.setPickupPointInProductItems(i, this.finalSelectedPickupPoint['samePickupPoint'][0])
        }
      }
      this.$emit('update-default-address', this.defaultPickupPointCode, this.selectedRadioIndex)
    },
    getProductItemIndex (pickupPoint) {
      return validationObject.productItems.findIndex(productItem =>
        productItem.itemSku === pickupPoint.itemSku
      )
    },
    setPickupPointInProductItems (itemIndex, pickupPoint, isDifferentLocation) {
      let index = itemIndex
      if (isDifferentLocation && this.pageName === 'edit') {
        index = this.getProductItemIndex(pickupPoint)
      }
      if (index !== -1) {
        const itemPickupPoint = validationObject.productItems[index]['pickupPoints'][0]
        if (itemPickupPoint.pickupPointId !== pickupPoint.pickupPointId) {
          validationObject.productItems[index]['itemUpdated'] = true
          validationObject.productItems[index]['markDefaultAddress'] = pickupPoint.defaultAddress
          itemPickupPoint['pickupPointUpdated'] = true
          itemPickupPoint['pickupPointId'] = pickupPoint.pickupPointId
          itemPickupPoint['pickupPointName'] = pickupPoint.pickupPointName
        }
      }
    },
    validateAndSaveWarehouseForOtherFlows () {
      if (this.validatePickupPoints()) {
        this.showSavePickupPointPopup()
      }
    },
    showSavePickupPointPopup () {
      if (this.selectedRadioIndex === 0 && !Object.keys(this.finalSelectedPickupPoint['samePickupPoint']).length) {
        this.showError[0] = true
      } else if (this.isDataChanged()) {
        this.dialogData = {
          type: 'alert',
          title: this.$t('ra_product.save_pickup_point_title'),
          text: this.$t('ra_product.save_pickup_point_text'),
          cancelButtonText: this.$t('add-existing-product.product-data.cancel'),
          confirmButtonText: this.$t('add-new-product.save'),
          confirmAction: this.saveWarehouseForOtherFlows
        }
        this.isDialogBoxOpen = true
        this.pickupPointModal = false
      } else {
        this.closeWarehousePopup()
      }
    },
    saveWarehouseForOtherFlows (action) {
      this.isDialogBoxOpen = false
      if (action.type === 'confirm') {
        this.showErrorList = []
        const requestData = {
          requestBody: this.formRequestData()
        }
        useCommonStore().mutateTextLoader(true)
        productDetailStore().updatePickupPointInfo({
          data: requestData,
          successCB: this.saveWarehouseLocationsSuccess,
          errorCB: this.saveWarehouseLocationsFail
        })
      } else {
        this.pickupPointModal = true
      }
    },
    saveWarehouseLocationsSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      this.pickupPointModal = this.isPageChanged
      if (response.value && response.value.variantsErrorList && response.value.variantsErrorList.length) {
        this.pickupPointSaveFailure(response.value.variantsErrorList)
      } else {
        commonActions.showDLSToaster(this, 'success', this.$t('product-detail.location-update-success'))
        this.savePickupPointsDataInProductItems()
        this.setPageData()
        if (this.isPageChanged) {
          this.pageNum = this.currentPage - 1
          this.getPaginatedData()
        } else {
          this.closeWarehousePopup()
          this.$emit('get-l4-items', response.value.l3version)
        }
      }
    },
    pickupPointSaveFailure (errorList) {
      if (this.selectedRadioIndex === 0 || (errorList.length === Object.keys(this.updatedPickupPointList).length)) {
        this.openErrorPopup()
      } else {
        for (const key in this.updatedPickupPointList) {
          const failedUpdateSku = errorList.find(variant => variant.itemSku === key)
          if (!failedUpdateSku) {
            delete this.updatedPickupPointList[key]
          } else {
            this.showErrorList.push(key)
            this.isError = this.showErrorList.length
          }
        }
      }
    },
    openErrorPopup () {
      this.dialogData = {
        type: 'danger',
        title: this.$t('product-detail.error-popup-title'),
        text: this.$t('product-detail.error-popup-message'),
        cancelButtonText: this.$t('product-detail.back'),
        confirmButtonText: this.$t('product-detail.try-again'),
        confirmAction: this.retrySavePickupPoints
      }
      this.isDialogBoxOpen = true
    },
    saveWarehouseLocationsFail (error) {
      useCommonStore().mutateTextLoader(false)
      const errorCodes = raProductConstants.singlePickupPointErrorCodes
      // emit for archived, suspended, rejected, or taken down error codes
      if (error && error.body && errorCodes.includes(error.body.errorCode)) {
        this.$emit('update-pickup-point-fail', error)
      } else {
        this.openErrorPopup()
      }
    },
    retrySavePickupPoints (data) {
      this.isDialogBoxOpen = false
      if (data.type === 'confirm') {
        this.saveWarehouseForOtherFlows(data)
      } else {
        this.pickupPointModal = true
      }
    },
    formRequestData () {
      const reqData = {
        defaultPickupPointCode: this.defaultPickupPointCode,
        productSku: this.getItemSkuInfo.productSku,
        markDefaultAddress: !!this.defaultPickupPointCode,
        businessPartnerCode: this.getBusinessPartner.businessPartnerCode,
        differentLocation: this.selectedRadioIndex === 1,
        needCorrection: this.isNeedCorrection
      }
      const locationArr = []
      if (this.selectedRadioIndex === 1) {
        for (const key in this.updatedPickupPointList) {
          locationArr.push(this.updatedPickupPointList[key])
        }
      } else {
        const pickupPointInfoObj = {
          createdBy: null,
          createdDate: null,
          id: null,
          itemName: this.singlePickupPopupDetails.content[0].itemName,
          itemSku: this.singlePickupPopupDetails.content[0].itemSku,
          pickupPointCode: '',
          storeId: null,
          updatedBy: null,
          updatedDate: null,
          version: null
        }
        pickupPointInfoObj['pickupPointCode'] = this.finalSelectedPickupPoint['samePickupPoint'][0].pickupPointId
        locationArr.push(pickupPointInfoObj)
      }
      reqData['itemsPickupPoint'] = locationArr
      return reqData
    },
    updateDefaultAddress (pickupPointCode) {
      this.defaultPickupPointCode = pickupPointCode
    },
    getPinPointPageUrl (code) {
      return commonConstants.editPinPointPageUrl(code)
    },
    changePage (pageNo) {
      if (this.pageName === 'edit') {
        if (Object.keys(this.updatedPickupPointList).length) {
          this.currentPage = pageNo
          this.isPageChanged = true
          this.validateAndSaveWarehouseForOtherFlows()
        } else {
          this.pageNum = pageNo - 1
          this.setPageData()
          this.getPaginatedData()
        }
      } else {
        this.pageNum = pageNo
        this.setPageData()
      }
    },
    getPickupPointInfo (requestData) {
      this.$emit('get-pickup-point-list', {requestBody: requestData.reqBody, params: requestData.params, callType: requestData.callType})
    },
    showNoPinPointWarning (isShowPinPointWarning) {
      this.showNoPinPointWarningMsg = isShowPinPointWarning
      this.$emit('no-pickup-pin-point', this.showNoPinPointWarningMsg)
    },
    updateDropdownStatus (value, index) {
      this.dropdownActive[index] = value
    }
  },
  components: {
    PickupPointDropdown,
    DialogBox,
    DlsDialogBox,
    BliRadio,
    BliModal,
    BliButton,
    BliTable,
    BliPagination,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliBanner
  },
  directives: {
    accessibility
  }
}
