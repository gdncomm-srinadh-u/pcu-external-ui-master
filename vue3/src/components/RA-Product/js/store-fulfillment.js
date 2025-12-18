import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {flow1Store} from '@vue3/store/module/flow1-store'

import BliIconSiLocationWarehouse from '@blibli/blue-dls-library-icon/dist/LocationWarehouse'
import BliIconSiCircleInfo from '@blibli/blue-dls-library-icon/dist/CircleInfo'
import BliIconSiEdit from '@blibli/blue-dls-library-icon/dist/Edit'
import BliIconSiLocation from '@blibli/blue-dls-library-icon/dist/Location'
import BliSwitch from '@blibli/blue.switch/dist/switch/blue/Switch'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliCheckbox from '@blibli/blue.checkbox/dist/checkbox/blue/Checkbox'

import raProductConstants from '@vue3/app-constants/ra-product-constants'
import MultiPickupPopup from '@vue3/components/RA-Product/MultiPickupPopup'
import SinglePickupPopup from '@vue3/components/RA-Product/SinglePickupPopup'
import validationObject from '@vue3/app-constants/validation-object.js'
import commonConstants from '@vue3/app-constants/common-constants'
import commonActions from '@vue3/utils/common-actions.js'
import productFieldTracker from '@vue3/utils/product-field-tracker.js'
import MobileTooltip from '@vue3/components/RA-Product/mobile/MobileTooltip'
import DlsDialogBox from '@vue3/components/common/DLSDialogBox'
import pickupPointService from '@vue3/utils/RA-Utils/pickup-point-service'
import variantListObj from '@vue3/app-constants/variant-list-obj.js'
import productDetailsService from '@vue3/utils/RA-Utils/product-details-service'
import accessibility from '@vue3/directives/accessibility'

export default {
  name: 'StoreFulfillment',
  props: ['freeSampleValue', 'selectedPickupPointsList', 'pageName', 'isNeedCorrection', 'isArchived',
    'pickupPointDetailsByPPCodes', 'previousSelectedPickupPoint', 'allPickupPointsData',
    'updatePickupPointObj', 'fbbPickupPointDetailsByPPCodes', 'selectedFbbPickupPointsList',
    'openMultiPickupPointPopup', 'initalFbbPickupPointLength', 'b2cActivated', 'updateCncFlag'],
  data () {
    return {
      pickupPointObj: {},
      totalselectedPickupPoints: this.selectedPickupPointsList.length,
      totalselectedFbbPickupPoints: this.selectedFbbPickupPointsList.length,
      isMainPickupChecked: false,
      isMultiPickupPopupOpen: false,
      isSinglePickupPopupOpen: false,
      allPickupPointsInfo: {},
      singlePickupPopupDetails: {},
      defaultPickupPointCode: '',
      pickupPointsValidationState: {},
      pickupDetails: {},
      fbbPickupDetails: {},
      updateSinglePickup: 0,
      defaultPickupResponse: {},
      dialogData: {},
      isDlsDialogBoxOpen: false,
      visibleModal: true,
      tooltip: {
        message: '',
        title: ''
      },
      showTooltip: false,
      pickupPointDetailsByPPCodesData: JSON.parse(JSON.stringify(this.pickupPointDetailsByPPCodes)),
      fbbPickupPointDetailsByPPCodesData: JSON.parse(JSON.stringify(this.fbbPickupPointDetailsByPPCodes)),
      pickupPointItemsRes: {},
      isFbbPickupPoint: false,
      isB2cActivatedProduct: this.b2cActivated,
      fbbPickupPointMap: {},
      selectedFbbPickupPoints: [],
      l5PageSize: commonConstants.l5PageSize,
      selectedPickupPointRefreshCount: 0,
      previousSelectedPickupPointCopy: [],
      disableCnc: false
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getBusinessPartner','getFeatureSwitchData', 'getFbbPickupPointList']),
    ...mapState(productDetailStore, ['getItemSkuInfo']),

    isB2bSeller () {
      return commonActions.isOnlyB2bSeller()
    },
    isPureB2bSeller () {
      return commonActions.isPureB2bSeller()
    },
    isAnyShippingTogglePresent () {
      return Object.values(this.pickupPointObj).some(obj => obj.isShown)
    },
    getSeletedPickupPointDetails () {
      let fbbPickupPointCount = 0
      let regularPickupPointCount = 0
      for (let i = 0; i < this.previousSelectedPickupPoint.length; i++) {
        if (this.previousSelectedPickupPoint[i].fbbActivated) {
          fbbPickupPointCount++
        } else {
          regularPickupPointCount++
        }
      }
      return {fbbPickupPointCount, regularPickupPointCount}
    },
    checkMultiPickupEnabled () {
      return commonActions.checkMultiPickupEnabled()
    },
    isAnyPickupPointNotAccessible () {
      const consolidatedPickupPoints = productDetailStore().getItemSkuInfo.pickupPointCodes.concat(productDetailStore().getItemSkuInfo.fbbPickupPointCodes)
      return commonActions.isAnyPickupPointNotAccessible(consolidatedPickupPoints)
    },
    isInstoreSeller () {
      return commonActions.isInstoreSwitchEnabled()
    },
    isOnlyDistributionPPSelected () {
      return this.isRanchMarketEnabled && validationObject.pickupPointIds.every(pp => pp.distribution === true)
    },
    isRanchMarketEnabled () {
      return commonActions.isRanchMarketEnabled()
    }
  },
  created () {
    this.pickupPointObj = JSON.parse(JSON.stringify(raProductConstants.pickupPoints))
    this.init()
  },
  mounted () {
    if (this.pageName !== 'edit') {
      this.allPickupPointsInfo = JSON.parse(JSON.stringify(this.allPickupPointsData))
    }
    this.formPickupAddressByFlow()
    if (this.isFbbSeller()) {
      this.formFbbPickupAddressByFlow()
    }
  },
  watch: {
    freeSampleValue (newVal) {
      if (newVal) {
        this.pickupPointObj.regular.value = false
        this.pickupPointObj.cnc.value = false
        this.pickupPointObj.offlineToOnline.value = false
      }
      this.$emit('save-default-shipping-config', {pickupPointObj: this.pickupPointObj})
    },
    updatePickupPointObj () {
      this.formAddressForMultiPp()
      this.formFbbPickupAddressByFlow()
    },
    openMultiPickupPointPopup () {
      if (this.openMultiPickupPointPopup) {
        this.togglePickupPointPopup()
      }
    },
    b2cActivated (newVal) {
      this.isB2cActivatedProduct = newVal
      this.updateDefaultShippingConfig(this.isB2cActivatedProduct)
    },  
    updateCncFlag () {
      this.updateCncToggle()
    }
  },
  methods: {
    isPureInstoreProduct () {
      return commonActions.isInstoreSwitchEnabled() && validationObject.salesOption.instore && !validationObject.salesOption.b2cActivated
    },
    formPickupAddressByFlow () {
      if (this.pageName === 'edit' && productDetailStore().getItemSkuInfo && productDetailStore().getItemSkuInfo.pickupPointCodes && productDetailStore().getItemSkuInfo.pickupPointCodes.length === 1) {
        this.formPickupAddress(productDetailStore().getItemSkuInfo.pickupPointCodes[0])
      } else if (this.pageName !== 'edit' && validationObject.pickupPointIds.length) {
        if (!this.checkMultiPickupPointEnabled()) {
          this.formPickupAddress(validationObject.pickupPointIds[0])
        } else {
          this.formAddressForMultiPp()
        }
      } else {
        // No action
      }
    },
    formFbbPickupAddressByFlow () {
      if (this.pageName === 'edit' && productDetailStore().getItemSkuInfo && 
        productDetailStore().getItemSkuInfo.fbbPickupPointCodes && productDetailStore().getItemSkuInfo.fbbPickupPointCodes.length === 1) {
        this.formFbbPickupAddress(productDetailStore().getItemSkuInfo.fbbPickupPointCodes[0])
      } else if ((this.pageName !== 'edit' && Object.keys(validationObject.fbbPickupPointIds).length) ||
        (this.pageName === 'edit' && !this.getItemSkuInfo.fbbActivated)) {
        this.formFbbPickupAddress(validationObject.fbbPickupPointIds)
      } else {
        // No action
      }
    },
    formAddressForMultiPp () {
      if (this.isFbbSeller() && this.pickupPointObj.fbb.value) {
        this.formFbbPickupAddressByFlow()
      }
      if (validationObject.pickupPointIds) {
        if (validationObject.pickupPointIds.length > 1) {
          this.totalselectedPickupPoints = validationObject.pickupPointIds.length
        } else {
          this.formPickupAddress(validationObject.pickupPointIds[0])
        }
      }
    },
    updateDefaultShippingConfig (newVal) {
      if (this.disableL3TogglesWhenB2cIsInactive() && commonActions.checkMultiPickupEnabled()) {
        this.pickupPointObj.regular.value = newVal
        this.pickupPointObj.cnc.value = newVal
        this.pickupPointObj.offlineToOnline.value = newVal
        this.pickupPointObj.fbb.value = (this.getBusinessPartner.company.merchantType === 'TC' || this.getBusinessPartner.company.merchantType === 'TD') || newVal
        this.$emit('save-default-shipping-config', {pickupPointObj: this.pickupPointObj})
      }
    },
    disableL3TogglesWhenB2cIsInactive() {
      return (commonActions.isInstoreSwitchEnabled() || this.isB2bSeller) && !this.isB2cActivatedProduct
    },
    init () {
      // conditions for cnc, shipping, fbb, instore have to be added
      this.pickupPointsValidationState = validationObject.pickupPointsValidationState
      validationObject.pickupPointsValidationState = this.pickupPointsValidationState
      if (this.pageName === 'edit') {
        this.previousSelectedPickupPointCopy = JSON.parse(JSON.stringify(this.previousSelectedPickupPoint))
      }
      this.toggleShippingOptions()
      this.updateDefaultShippingConfig(this.isB2cActivatedProduct)
    },
    toggleShippingOptions () {
      if (this.pageName !== 'edit' && this.pageName !== 'copyProduct') {
        const {regular, cnc, offlineToOnline, fbb} = this.getBusinessPartner.productSettings || {regular: false, cnc: false, offlineToOnline: false, fbb: false}
        this.pickupPointObj.regular.value = regular
        this.pickupPointObj.cnc.value = cnc
        this.pickupPointObj.offlineToOnline.value = offlineToOnline
        this.pickupPointObj.fbb.value = fbb
      } else {
        this.pickupPointObj.offlineToOnline.value = this.getItemSkuInfo.off2OnChannelActive
        this.pickupPointObj.cnc.value = this.getItemSkuInfo.cncActivated
        this.pickupPointObj.regular.value = this.getItemSkuInfo.online
        // need to change flags based on actual response
        this.pickupPointObj.fbb.value = this.getItemSkuInfo.fbbActivated
        this.updateCncToggle()
      }
      if (!this.checkMultiPickupPointEnabled()) {
        this.pickupPointObj.cnc.isShown = false
        this.pickupPointObj.regular.isShown = false
        this.pickupPointObj.fbb.isShown = false
      } else {
        if (this.getBusinessPartner.productSettings === null && this.pageName !== 'edit') {
          this.pickupPointObj.regular.value = true
        }
      }
      this.setDefaultConfig(true)
    },
    updateCncToggle () {
      if (this.getFeatureSwitchData.bopisCNCRestrictionFeatureSwitch && validationObject.shipping.productType.value === 3) {
        this.pickupPointObj.cnc.value = false
        this.disableCnc = true
      } else {
        this.disableCnc = false
      }
    },
    checkMultiPickupPointEnabled () {
      return (useCommonStore().getFeatureSwitchData.multiPickupPointEnabled && (useCommonStore().getBusinessPartner.company.cncActivated || (useCommonStore().getBusinessPartner.multiDefaultAddressFlag &&
        (useCommonStore().getBusinessPartner.company.merchantType === 'CM' || useCommonStore().getBusinessPartner.company.merchantType === 'CC')))) || commonActions.isMppForWHEnabled()
    },
    togglePickupPointPopup (isFbb = null) {
      productFieldTracker.trackFieldBlur('select_pickup_point')
      if (this.pageName === 'edit') {
        // this.previousSelectedPickupPointCopy = JSON.parse(JSON.stringify(this.previousSelectedPickupPoint))
      }
      if (this.checkMultiPickupPointEnabled() || isFbb) {
        this.isFbbPickupPoint = isFbb
        this.toggleMultiPickupPopup(isFbb)
      } else {
        this.callGetPickupPoints(isFbb)
      }
    },
    callGetPickupPoints (isFbb) {
      const requestBody = JSON.parse(JSON.stringify(raProductConstants.pickupPointRequestBody))
      if (!this.getFeatureSwitchData.mppForWhEnabled) {
        requestBody.fbbActivated = isFbb
      }
      const params = JSON.parse(JSON.stringify(raProductConstants.pickupPointParams))
      this.getPickupPointsList({requestBody, params})
    },
    toggleMultiPickupPopup (isFbb) {
      if (this.pageName === 'edit' && this.pickupPointObj.fbb.value &&
      productDetailStore().getItemSkuInfo.fbbPickupPointCodes && productDetailStore().getItemSkuInfo.fbbPickupPointCodes.length) {
        this.callGetPickupPoints(isFbb)
      } else {
        this.isMultiPickupPopupOpen = !this.isMultiPickupPopupOpen
        // No action
      }
    },
    updateFbbPickupPointMap (fbbPickupPointMap) {
      this.fbbPickupPointMap = fbbPickupPointMap
    },
    getPickupPointDetailsForItems (pageNumber) {
      useCommonStore().mutateTextLoader(true)
      productDetailStore().getPickupPointInfo({
        params: {
          productSku: this.getItemSkuInfo.productSku,
          needCorrection: this.isNeedCorrection,
          page: pageNumber,
          size: 20,
          fbbActivated: this.pickupPointObj.fbb.value
        },
        successCB: this.getPickupPointDetailsForItemsSuccess
      })
    },
    getPickupPointDetailsForItemsSuccess (response) {
      this.pickupPointItemsRes = JSON.parse(JSON.stringify(response))
      this.pickupPointItemsRes.content = this.pickupPointItemsRes.content.map(pickup => {
        if (this.fbbPickupPointMap[pickup.itemSku]) {
          pickup.pickupPointCode = this.fbbPickupPointMap[pickup.itemSku].pickupPointCode
        }
        return pickup
      })
      if (this.checkIfAllVariantsHasSamePickupPoint() && this.selectedFbbPickupPoints.length) {
        for (let i = 0; i < this.pickupPointItemsRes.content.length; i++) {
          if (validationObject.fbbPickupPointIds.pickupPointId) {
            this.pickupPointItemsRes.content[i].pickupPointCode = validationObject.fbbPickupPointIds.pickupPointId
          }
        }
      }
      // get unique pickup point codes and pass in below function
      const uniqePickupPointCodes = [...new Set(this.pickupPointItemsRes.content.filter(res => res.pickupPointCode !== 'No FBB').map(res => res.pickupPointCode))]
      this.getPickupPointDataByCodes(uniqePickupPointCodes)
    },
    checkIfAllVariantsHasSamePickupPoint () {
      let samePickupPointForAll = true
      if (productDetailStore().getItemSkuInfo.fbbPickupPointCodes && productDetailStore().getItemSkuInfo.fbbPickupPointCodes.length > 1) {
        return false
      }
      for (let i = 1; i < this.pickupPointItemsRes.content.length; i++) {
        const firstItemPickupPoint = this.pickupPointItemsRes.content[0].pickupPointCode
        if (firstItemPickupPoint !== this.pickupPointItemsRes.content[i].pickupPointCode) {
          samePickupPointForAll = false
          break
        }
      }
      return samePickupPointForAll
    },
    getPickupPointDataByCodes (uniqePickupPointCodes) {
      if (uniqePickupPointCodes.length) {
        flow1Store().getPickupPointDetailsByCodes({
          requestBody: uniqePickupPointCodes,
          successCB: this.callOnPickupPointsDetailsSuccess,
          errorCB: this.callOnPickupPointsDetailsFailure,
          vm: this
        })
      } else {
        this.callOnPickupPointsDetailsSuccess()
      }
    },
    callOnPickupPointsDetailsSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      if (response) {
        this.pickupPointDetailsByPPCodesData = response
      }
      if (!commonActions.checkMultiPickupEnabled() && !this.isFbbSeller()) {
        this.formSinglePickupPopupData(this.pickupPointItemsRes)
        this.isSinglePickupPopupOpen = true
      } else if (this.isFbbSeller() && !this.pickupPointItemsRes.metadata.page) {
        this.isMultiPickupPopupOpen = true
      } else if (commonActions.isMppForWHEnabled()) { 
        this.isMultiPickupPopupOpen = true
      } else {
        // No action
      }
    },
    callOnPickupPointsDetailsFailure () {
      // if API get failed we will still show the popup but won't show selected pickup point
      useCommonStore().mutateTextLoader(false)
      this.isSinglePickupPopupOpen = true
    },
    formSinglePickupPopupData (response) {
      if (this.pageName !== 'edit') {
        this.singlePickupPopupDetails = pickupPointService.formPickupPointDetailsForFlow1(this.defaultPickupResponse)
        this.isSinglePickupPopupOpen = true
      } else {
        this.singlePickupPopupDetails = {
          content: response.content || [],
          metadata: response.metadata || {}
        }
      }
    },
    getPickupPointsList (requestData) {
      requestData.requestBody['businessPartnerCode'] = this.getBusinessPartner.businessPartnerCode
      requestData.requestBody['defaultAddress'] = null
      requestData.requestBody['productSku'] = productDetailStore().getItemSkuInfo.productSku || null
      useCommonStore().mutateTextLoader(true)
      useCommonStore().getPickupPointDetails({
        requestBody: requestData.requestBody,
        params: requestData.params,
        successCB: this.getPickupPointsListSuccess,
        vm: this,
        apiCallType: requestData.callType,
        isAppend: requestData.isAppend
      })
    },
    getPickupPointsListSuccess (response, apiCallType) {
      useCommonStore().mutateTextLoader(false)
      if (!response.metadata.page) {
        this.allPickupPointsInfo = {
          content: [],
          metadata: {}
        }
      }
      if (apiCallType !== 'dropDownCall') {
        this.allPickupPointsInfo = {
          content: response.content,
          metadata: response.metadata
        }
      } else {
        this.allPickupPointsInfo.content = [...this.allPickupPointsInfo.content, ...response.content]
        this.allPickupPointsInfo.metadata = response.metadata
      }
      if (response.content.length) {
        this.defaultPickupResponse = response.content.find(pickupPoint => pickupPoint.defaultAddress) || {}
      }
      if (this.pageName === 'edit') {
        let isPickupPointsPresent = false
        if (this.isFbbSeller() && this.pickupPointObj.fbb.value) {
          isPickupPointsPresent = productDetailStore().getItemSkuInfo.fbbPickupPointCodes && productDetailStore().getItemSkuInfo.fbbPickupPointCodes.length
        } else {
          isPickupPointsPresent = productDetailStore().getItemSkuInfo.pickupPointCodes && productDetailStore().getItemSkuInfo.pickupPointCodes.length
        }
        if (apiCallType !== 'dropDownCall' && isPickupPointsPresent && (!this.checkMultiPickupPointEnabled())) {
          this.getPickupPointDetailsForItems(0)
        } else {
          if (this.checkMultiPickupPointEnabled()) {
            this.isMultiPickupPopupOpen = true
          }
          useCommonStore().mutateTextLoader(false)
        }
      } else {
        useCommonStore().mutateTextLoader(false)
        if (apiCallType !== 'dropDownCall') {
          this.formSinglePickupPopupData()
        }
      }
    },
    getL4Items (l3version) {
      this.$emit('get-l4-items', l3version)
    },
    saveSelectedMutliPp (selectedPickupPoint) {
      this.isMultiPickupPopupOpen = false
      if (selectedPickupPoint.length > 1 || !selectedPickupPoint.length) {
        this.totalselectedPickupPoints = selectedPickupPoint.length
        this.pickupDetails = {}
      } else if (selectedPickupPoint.length === 1) {
        this.formPickupAddress({pickupPointId: selectedPickupPoint[0].code})
      } else {
        // Do nothing
      }
      this.previousSelectedPickupPointCopy = selectedPickupPoint
      this.$emit('save-selected-mutli-pickup', selectedPickupPoint)
      setTimeout(() => {
        this.$emit('save-selected-mutli-pickup', selectedPickupPoint)
      }, 100)
    },
    closePickupPointPopup (isUpdated) {
      this.isSinglePickupPopupOpen = false
      // SHEN-21953 - after save from singlePpPopup ppname and pp address is not updated
      // this.allPickupPointsInfo = {} 
      if (isUpdated) {
        this.$emit('update-price-stock')
      }
    },
    saveDefaultSettings (isDefaultPickupPoint) {
      this.$emit('save-default-settings', isDefaultPickupPoint)
      if (!commonActions.checkMultiPickupEnabled() && Object.keys(this.defaultPickupResponse).length) {
        this.$emit('update-single-pickup-default-address', this.defaultPickupPointCode || this.defaultPickupResponse.code)
      }
    },
    setDefaultSelectedPickupPoints (defaultPickupPoints) {
      this.$emit('default-selected-pickup-points', defaultPickupPoints)
    },
    checkToggleDataChanged (currentOption) {
      if (currentOption.key === 'ra_product.fbb_label') {
        return this.getItemSkuInfo.fbbActivated
      } else if (currentOption.key === 'ra_product.cnc_label') {
        return this.getItemSkuInfo.cncActivated
      } else if (currentOption.key === 'ra_product.shipping_label') {
        return this.getItemSkuInfo.online
      } else {
        return false
      }
    },
    setDefaultConfig (ignoreOnInitOfEdit, selectedToggle) {
      if (selectedToggle && selectedToggle.key === 'ra_product.fbb_label' && selectedToggle.value) {
        this.isDlsDialogBoxOpen = true
        this.dialogData = {
          type: 'info',
          title: this.$t('ra_product.consignment_form'),
          text: this.$t('ra_product.fbb_subtext'),
          confirmButtonText: this.$t('add-new-product.close'),
          confirmAction: this.closeFbbDialogBox,
          data: {ignoreOnInitOfEdit}
        }
      } else if (selectedToggle && selectedToggle.key === 'ra_product.fbb_label' && !selectedToggle.value) {
        this.isDlsDialogBoxOpen = true
        this.dialogData = {
          type: 'alert',
          title: this.$t('ra_product.fbb_label'),
          text: this.$t('ra_product.fbb_off_text'),
          cancelButtonText: this.$t('add-existing-product.product-data.cancel'),
          confirmButtonText: this.$t('ra_product.deactivate'),
          confirmAction: this.closeFbbDialogBox,
          data: {ignoreOnInitOfEdit}
        }
      } else if (this.getFeatureSwitchData.enableSchedulesAtL5 && selectedToggle && selectedToggle.key === 'ra_product.shipping_label' && !selectedToggle.value) {
        this.isDlsDialogBoxOpen = true
        this.dialogData = {
          type: 'alert',
          width: 'small',
          title: this.$t('schedule.shipping_warning_popup_title'),
          text: this.$t('schedule.shipping_warning_popup_text'),
          cancelButtonText: this.$t('add-existing-product.product-data.cancel'),
          confirmButtonText: this.$t('schedule.disable'),
          confirmAction: this.closeRegularDialogBox,
          data: {ignoreOnInitOfEdit}
        }
      } else {
        this.$emit('save-default-shipping-config', {pickupPointObj: this.pickupPointObj, ignoreOnInitOfEdit})
      }
    },
    closeFbbDialogBox (action) {
      this.isDlsDialogBoxOpen = false
      if (action.type === 'cancel') {
        this.pickupPointObj.fbb.value = true
      } else {
        if (this.pageName === 'edit') {
          this.updateProductItems()
        }
        this.$emit('save-default-shipping-config', {pickupPointObj: this.pickupPointObj, ignoreOnInitOfEdit: action.data.ignoreOnInitOfEdit, isFbbToggleUpdated: true})
      }
    },
    closeRegularDialogBox (action) {
      this.isDlsDialogBoxOpen = false
      if (action.type === 'cancel') {
        this.pickupPointObj.regular.value = true
      }
      this.$emit('save-default-shipping-config', {pickupPointObj: this.pickupPointObj, ignoreOnInitOfEdit: action.data.ignoreOnInitOfEdit})
    },
    updatePickupPoints (i, selectedPickupPointsMap, newlyAddedPickupPoints) {
      const itemPickupPoints = JSON.parse(JSON.stringify(validationObject.productItems[i].pickupPoints))
      const pickupPointCodes = validationObject.productItems[i]['fbbPickupPointCodes']
      for (let j = 0; j < itemPickupPoints.length; j++) {
        if (selectedPickupPointsMap[itemPickupPoints[j].pickupPointId]) {
          itemPickupPoints[j]['newlyAdded'] = selectedPickupPointsMap[itemPickupPoints[j].pickupPointId].newlyAdded
          itemPickupPoints[j]['deleted'] = selectedPickupPointsMap[itemPickupPoints[j].pickupPointId].deleted
        }
      }
      for (let k = 0; k < newlyAddedPickupPoints.length; k++) {
        if (!itemPickupPoints.find(pickup => pickup.pickupPointId === newlyAddedPickupPoints[k].pickupPointId) &&
          (!pickupPointCodes || pickupPointCodes.includes(itemPickupPoints.pickupPointId))) {
          const pickupPointObj = JSON.parse(JSON.stringify(variantListObj.pickupPointObj))
          itemPickupPoints.push({
            ...pickupPointObj,
            pickupPointName: newlyAddedPickupPoints[k].pickupPointName,
            pickupPointId: newlyAddedPickupPoints[k].pickupPointId,
            newlyAdded: newlyAddedPickupPoints[k].newlyAdded,
            deleted: newlyAddedPickupPoints[k].deleted,
            cncActivated: newlyAddedPickupPoints[k].cncActivated,
            delivery: newlyAddedPickupPoints[k].delivery,
            fbbActivated: newlyAddedPickupPoints[k].fbbActivated
          })
        }
      }
      const newlyAddedPickupPointsMap = {}
      for (let k = 0; k < newlyAddedPickupPoints.length; k++) {
        newlyAddedPickupPointsMap[newlyAddedPickupPoints[k].pickupPointId] = newlyAddedPickupPoints[k]
      }
      for (let k = 0; k < itemPickupPoints.length; k++) {
        if (newlyAddedPickupPointsMap[itemPickupPoints[k].pickupPointId] && !!Object.keys(newlyAddedPickupPointsMap[itemPickupPoints[k].pickupPointId]).length &&
            itemPickupPoints[k].newlyAdded && !itemPickupPoints[k].fbbActivated) {
          itemPickupPoints[k].tobeDeleted = true
        }
      }
      validationObject.productItems[i].pickupPoints = itemPickupPoints.filter(pickup => !pickup.tobeDeleted)
    },
    async getL4Details () {
      const totalL4Count = productDetailStore().getItemSkuInfo.itemCount
      const allSelectedPickupPoints = new Set([...productDetailStore().getItemSkuInfo.pickupPointCodes, ...productDetailStore().getItemSkuInfo.fbbPickupPointCodes])
      const totalPickupPoints = allSelectedPickupPoints.size
      const totalL5Count = totalPickupPoints * totalL4Count
      if (totalL5Count > this.l5PageSize) {
        const totalPages = Math.ceil(this.getItemSkuInfo.itemCount / this.l5PageSize)
        const result = []
        useCommonStore().mutateTextLoader(true)
        for (let i = 0; i < totalPages; i++) {
          const response = await this.getL4ItemList(i)
          result.push(...response.content)
        }
        useCommonStore().mutateTextLoader(false)
        const uniqueItemCount = productDetailsService.updateUniqueL4DataAtTop(result)
        const pickupPointObj = JSON.parse(JSON.stringify(variantListObj.pickupPointObj))
        // update L5 details based on pickup point operations Add/Remove
        if (!this.pickupPointObj.fbb.value) {
          for (let m = 0; m < uniqueItemCount; m++) {
            // Toggle off FBB, mark delete true for next page pp
            const pickupPoints = []
            if (this.getFeatureSwitchData.mppForWhEnabled) {
              const pickupPointCodes = [...validationObject.productItems[m].pickupPointCodes, ...validationObject.productItems[m].fbbPickupPointCodes]
              const pickupPointCodeDetails = [...this.pickupPointDetailsByPPCodesData, ...this.fbbPickupPointDetailsByPPCodesData]
              for (let q = 0; q < pickupPointCodes.length; q++) {
                const matchedFbbPP = pickupPointCodeDetails.find(item => (item.code === pickupPointCodes[q]) && item.fbbActivated)
                if (matchedFbbPP) {
                  pickupPoints.push({
                    ...pickupPointObj,
                    pickupPointName: matchedFbbPP.name,
                    pickupPointId: matchedFbbPP.code,
                    fbbActivated: true,
                    deleted: true
                  })
                }
              }
            } else {
              if (validationObject.productItems[m].fbbPickupPointCodes.length) {
                pickupPoints.push({
                  ...pickupPointObj,
                  pickupPointName: '',
                  pickupPointId: validationObject.productItems[m].fbbPickupPointCodes[0],
                  fbbActivated: true,
                  deleted: true
                })
              }
            }
            validationObject.productItems[m].isNextPageItem = true
            validationObject.productItems[m].pickupPoints = JSON.parse(JSON.stringify(pickupPoints))
          }
          for (let n = uniqueItemCount; n < validationObject.productItems.length; n++) {
            // Toggle off FBB, mark delete true for current page pp
            const fbbL5 = validationObject.productItems[n].pickupPoints.filter(item => item.fbbActivated)
            for (let j = fbbL5.length - 1; j >= 0; j--) {
              if (validationObject.productItems[n].pickupPoints[j].newlyAdded) {
                validationObject.productItems[n].pickupPoints.splice(j, 1)
              } else {
                validationObject.productItems[n].pickupPoints[j]['deleted'] = true
              }
            }
            if (!validationObject.productItems[n]['pickupPoints'].length) {
              validationObject.productItems[n]['pickupPoints'].push({...pickupPointObj})
            }
          }
        } else {
          const pickupPoints = []
          if (this.getFeatureSwitchData.mppForWhEnabled) {
            const defaultFbbs = this.allPickupPointsData.content.filter(item => item.fbbActivated && item.defaultAddress)
            for (let k = 0; k < defaultFbbs.length; k++) {
              const pickupPointObj = JSON.parse(JSON.stringify(variantListObj.pickupPointObj))
              const pickupPoint = {pickupPointId: defaultFbbs[k].code, pickupPointName: defaultFbbs[k].name, cncActivated: defaultFbbs[k].cncActivated, fbbActivated: true}
              pickupPoints.unshift({
                ...pickupPointObj,
                pickupPointName: pickupPoint.pickupPointName,
                pickupPointId: pickupPoint.pickupPointId,
                fbbActivated: true,
                newlyAdded: true
              })
            }
          } else {
            const pickupPointObj = JSON.parse(JSON.stringify(variantListObj.pickupPointObj))
            if (validationObject.fbbPickupPointIds.isDifferentLocations) {
              const defaultFbb = this.getFbbPickupPointList.content.find(item => item.defaultAddress)
              if (defaultFbb) {
                pickupPoints.push({
                  ...pickupPointObj,
                  pickupPointName: defaultFbb.name,
                  pickupPointId: defaultFbb.code,
                  newlyAdded: true,
                  fbbActivated: true
                })
              } else {
                const firstFbbPickupPoint = this.getFbbPickupPointList.content[0]
                if (firstFbbPickupPoint) {
                  pickupPoints.push({
                    ...pickupPointObj,
                    pickupPointName: firstFbbPickupPoint.name,
                    pickupPointId: firstFbbPickupPoint.code,
                    newlyAdded: true,
                    fbbActivated: true
                  })
                }
              }
            } else {
              pickupPoints.push({
                ...pickupPointObj,
                pickupPointName: validationObject.fbbPickupPointIds.pickupPointName,
                pickupPointId: validationObject.fbbPickupPointIds.pickupPointId,
                newlyAdded: true,
                fbbActivated: true
              })
            }
          }
          for (let k = 0; k < uniqueItemCount; k++) {
            let matchedPickupPoints = pickupPoints
            validationObject.productItems[k].isNextPageItem = true
            validationObject.productItems[k].pickupPoints = JSON.parse(JSON.stringify(matchedPickupPoints))
          }
        }
        const selectedPickupPointsMap = {}
        const newlyAddedPickupPoints = []
        const pickupPointId = validationObject.fbbPickupPointIds.pickupPointId
        const newAddedPickupPoint = {...validationObject.fbbPickupPointIds, newlyAdded: true, deleted: false}
        selectedPickupPointsMap[pickupPointId] = newAddedPickupPoint
        newlyAddedPickupPoints.push(newAddedPickupPoint)
        if (!uniqueItemCount) {
          for (let p = 0; p < validationObject.productItems.length; p++) {
            this.updatePickupPoints(p, selectedPickupPointsMap, newlyAddedPickupPoints)
          }
        } else {
          for (let p = uniqueItemCount; p < validationObject.productItems.length; p++) {
            this.updatePickupPoints(p, selectedPickupPointsMap, newlyAddedPickupPoints)
          }
        }
        // Removing variants which don't have any pickup points
        validationObject.productItems = validationObject.productItems.filter(item => item.pickupPoints.length)
        this.$emit('update-price-stock')
      }
    },
    getL4ItemList (page = 0) {
      const reqParam = {
        page,
        size: this.l5PageSize
      }
      const requestBody = {
        needRevision: this.isNeedCorrection,
        productSkus: [this.getItemSkuInfo.productSku]
      }
      return productDetailStore().getL4ListItems({
        params: reqParam,
        reqBody: requestBody,
        vm: this
      })
    },
    async updateProductItems () {
      for (let i = 0; i < validationObject.productItems.length; i++) {
        if (!this.pickupPointObj.fbb.value) {
          const fbbL5 = validationObject.productItems[i].pickupPoints.filter(item => item.fbbActivated)
          for (let j = fbbL5.length - 1; j >= 0; j--) {
            const fbbIndex = validationObject.productItems[i].pickupPoints.findIndex(pp => pp.pickupPointId === fbbL5[j].pickupPointId)
            if (fbbL5[j].newlyAdded) {
              validationObject.productItems[i].pickupPoints.splice(fbbIndex, 1)
            } else {
              validationObject.productItems[i].pickupPoints[fbbIndex]['newlyAdded'] = false
              validationObject.productItems[i].pickupPoints[fbbIndex]['deleted'] = true
            }
            this.previousSelectedPickupPointCopy = this.previousSelectedPickupPointCopy.filter(pickupPoint => !pickupPoint.fbbActivated)
          }
          if (validationObject.productItems[i].fbbPickupPointCodes && validationObject.productItems[i].fbbPickupPointCodes.length) {
            const pickupPointObj = JSON.parse(JSON.stringify(variantListObj.pickupPointObj))
            for (let w = 0; w < validationObject.productItems[i].fbbPickupPointCodes.length; w++) {
              if (!validationObject.productItems[i].pickupPoints.find(pp => pp.pickupPointId === validationObject.productItems[i].fbbPickupPointCodes[w])) {
                const pickupPointCodeDetails = [...this.pickupPointDetailsByPPCodesData, ...this.fbbPickupPointDetailsByPPCodesData]
                validationObject.productItems[i].pickupPoints.unshift({
                  ...pickupPointObj,
                  pickupPointName: pickupPointCodeDetails.find(pp => pp.code === validationObject.productItems[i].fbbPickupPointCodes[w])?.name,
                  pickupPointId: validationObject.productItems[i].fbbPickupPointCodes[w],
                  fbbActivated: true,
                  deleted: true
                })
              }
            }
          }
        } else {
          if (this.getFeatureSwitchData.mppForWhEnabled) {
            const defaultFbbs = this.allPickupPointsData.content.filter(item => item.fbbActivated && item.defaultAddress)
            for (let k = 0; k < defaultFbbs.length; k++) {
              const matchedIndex = validationObject.productItems[i].pickupPoints.findIndex(item => item.pickupPointId === defaultFbbs[k].code)
              if (matchedIndex > -1) {
                if (validationObject.productItems[i].pickupPoints[matchedIndex].deleted) {
                  if (validationObject.productItems[i].isNextPageItem && validationObject.productItems[i].pickupPoints.length === 1) {
                    validationObject.productItems[i].pickupPoints.splice(matchedIndex, 1)
                  } else {
                    validationObject.productItems[i].pickupPoints[matchedIndex]['deleted'] = false
                    if (!this.previousSelectedPickupPointCopy.length || !this.previousSelectedPickupPointCopy.find(pp => pp.code === defaultFbbs[k].code)) {
                      this.previousSelectedPickupPointCopy.push(defaultFbbs[k])
                    }
                  }
                }
                validationObject.pickupPointIds = validationObject.pickupPointIds.map(pp => {
                  if (pp.pickupPointId === defaultFbbs[k].code) {
                    pp.deleted = false
                  }
                  return pp
                })
              } else {
                const pickupPointObj = JSON.parse(JSON.stringify(variantListObj.pickupPointObj))
                const pickupPoint = {pickupPointId: defaultFbbs[k].code, pickupPointName: defaultFbbs[k].name, cncActivated: defaultFbbs[k].cncActivated, fbbActivated: true}
                if (!this.previousSelectedPickupPointCopy.length || !this.previousSelectedPickupPointCopy.find(pp => pp.code === defaultFbbs[k].code)) {
                  this.previousSelectedPickupPointCopy.push(defaultFbbs[k])
                }
                validationObject.productItems[i].pickupPoints.unshift({
                  ...pickupPointObj,
                  pickupPointName: pickupPoint.pickupPointName,
                  pickupPointId: pickupPoint.pickupPointId,
                  fbbActivated: true,
                  newlyAdded: true
                })
              }
            }
          } else {
            const defaultFbb = this.getFbbPickupPointList.content.length === 1 ? this.getFbbPickupPointList.content[0] : this.getFbbPickupPointList.content.find(item => item.defaultAddress)
            if (defaultFbb) {
              const pickupPointObj = JSON.parse(JSON.stringify(variantListObj.pickupPointObj))
              const pickupPoint = {pickupPointId: defaultFbb.code, pickupPointName: defaultFbb.name, cncActivated: defaultFbb.cncActivated, fbbActivated: true, distribution: defaultFbb.distribution}
              validationObject.fbbPickupPointIds = pickupPoint
              const matchedIndex = validationObject.productItems[i].pickupPoints.findIndex(item => item.pickupPointId === pickupPoint.pickupPointId)
              if (matchedIndex > -1) {
                if (validationObject.productItems[i].pickupPoints[matchedIndex].deleted) {
                  if (validationObject.productItems[i].isNextPageItem && validationObject.productItems[i].pickupPoints.length === 1) {
                    validationObject.productItems[i].pickupPoints.splice(matchedIndex, 1)
                  } else {
                    validationObject.productItems[i].pickupPoints[matchedIndex]['deleted'] = false
                  }
                }
              } else {
                validationObject.productItems[i].pickupPoints.unshift({
                  ...pickupPointObj,
                  pickupPointName: pickupPoint.pickupPointName,
                  pickupPointId: pickupPoint.pickupPointId,
                  fbbActivated: true,
                  newlyAdded: true
                })
              }
            }
          }
        }
      }
      const totalL4Count = this.getItemSkuInfo.itemCount
      const allSelectedPickupPoints = new Set([...productDetailStore().getItemSkuInfo.pickupPointCodes, ...productDetailStore().getItemSkuInfo.fbbPickupPointCodes])
      const totalPickupPoints = allSelectedPickupPoints.size
      const totalL5Count = totalPickupPoints * totalL4Count
      if (totalL5Count > this.l5PageSize && validationObject.productItems.length !== totalL4Count) {
        await this.getL4Details()
      } else {
        // Removing variant of non-current page, if newly added pickup point got removed back, so removing variants which don't have any pickup points
        validationObject.productItems = validationObject.productItems.filter(item => !(item.isNextPageItem && !item.pickupPoints.length))
        this.$emit('update-price-stock')
      }
    },
    updateDefaultAddress (pickupPointCode, selectedRadioIndex) {
      this.defaultPickupPointCode = pickupPointCode
      if (pickupPointCode) {
        this.$emit('update-single-pickup-default-address', pickupPointCode)
      }
      if (validationObject.productItems.length === 1) {
        this.formPickupAddress(validationObject.productItems[0].pickupPoints[0])
      } else if (!validationObject.productItems.length || !selectedRadioIndex) {
        this.formPickupAddress(validationObject.pickupPointIds[0])
      } else {
        this.pickupDetails = {}
        this.findSelectedPickupPoints()
      }
    },
    findSelectedPickupPoints () {
      const selectedItemPickupPoints = []
      for (let i = 0; i < validationObject.productItems.length; i++) {
        if (!selectedItemPickupPoints.includes(validationObject.productItems[i].pickupPoints[0].pickupPointId)) {
          selectedItemPickupPoints.push(validationObject.productItems[i].pickupPoints[0].pickupPointId)
        }
      }
      if (selectedItemPickupPoints.length > 1) {
        this.totalselectedPickupPoints = selectedItemPickupPoints.length
      } else {
        this.formPickupAddress({pickupPointId: selectedItemPickupPoints[0]})
      }
    },
    noPinPointPickupSelected (isPinPoint) {
      this.$emit('no-pin-point-pickup-selected', isPinPoint)
    },
    validPickupPoints (isValidPickupPoints) {
      if (this.getFeatureSwitchData.mppForWhEnabled) {
        this.selectedPickupPointRefreshCount = this.selectedPickupPointRefreshCount + 1
      }
      if (isValidPickupPoints) {
        validationObject.pickupPointsValidationState.isValid = isValidPickupPoints
      }
      this.$emit('valid-pickup-points', isValidPickupPoints)
    },
    formPickupAddress (pickupPointDetail) {
      this.pickupDetails = {}
      if (this.pageName === 'edit') {
        let pickUpPointData
        const pickupPoint = this.checkPickupPointData()
        if (pickupPoint) {
          if (this.allPickupPointsInfo && this.allPickupPointsInfo.content && this.allPickupPointsInfo.content.length) {
            pickUpPointData = this.allPickupPointsInfo.content.filter(pickup => pickup.code === pickupPoint)
          } else {
            pickUpPointData = this.pickupPointDetailsByPPCodesData.filter(item => item.code === pickupPoint)
          }
          if (pickUpPointData.length) {
            this.pickupDetails.name = pickUpPointData[0].name
            this.pickupDetails.address = this.formPickupDetailsObj(pickUpPointData[0])
          } else {
            this.pickupDetails = {}
          }
        } else {
          this.totalselectedPickupPoints = validationObject.pickupPointIds.length || this.selectedPickupPointsList.length
        }
      } else {
        this.formPickupAddressFlow1(pickupPointDetail)
      }
    },
    formFbbPickupAddress (pickupPointDetail) {
      this.fbbPickupDetails = {}
      if (this.pageName === 'edit' && productDetailStore().getItemSkuInfo.fbbActivated) {
        let pickUpPointData
        const pickupPoint = this.checkPickupPointData()
        if (pickupPoint.length) {
          if (this.getFbbPickupPointList && this.getFbbPickupPointList.content && this.getFbbPickupPointList.content.length) {
            pickUpPointData = this.getFbbPickupPointList.content.filter(pickup => pickup.code === pickupPoint)
          } else {
            pickUpPointData = this.fbbPickupPointDetailsByPPCodesData.filter(item => item.code === pickupPoint)
          }
          if (pickUpPointData.length) {
            this.fbbPickupDetails.name = pickUpPointData[0].name
            this.fbbPickupDetails.address = this.formPickupDetailsObj(pickUpPointData[0])
            this.fbbPickupDetails.defaultAddress = pickUpPointData[0].defaultAddress
          } else {
            this.fbbPickupDetails = {}
          }
        }
      } else {
        this.formFbbPickupAddressFlow1(pickupPointDetail)
      }
    },
    checkPickupPointData () {
      let firstItemPickupPoint = ''
      for (let i = 0; i < validationObject.productItems.length; i++) {
        firstItemPickupPoint = validationObject.productItems[0].pickupPoints.length ? validationObject.productItems[0].pickupPoints[0].pickupPointId : ''
        if (firstItemPickupPoint && firstItemPickupPoint !== validationObject.productItems[i].pickupPoints[0].pickupPointId) {
          return firstItemPickupPoint
        }
      }
      return firstItemPickupPoint
    },
    formPickupAddressFlow1 (pickupPointDetail) {
      if (this.allPickupPointsInfo.content && this.allPickupPointsInfo.content.length) {
        const selectedPp = this.allPickupPointsInfo.content.find(pickupPoint => pickupPoint.code === pickupPointDetail.pickupPointId) || {}
        if (Object.keys(selectedPp).length) {
          this.pickupDetails.name = selectedPp.name
          this.pickupDetails.address = this.formPickupDetailsObj(selectedPp)
        }
        this.defaultPickupResponse = this.allPickupPointsInfo.content.find(pickupPoint => pickupPoint.defaultAddress) || {}
      }
    },
    formFbbPickupAddressFlow1 (pickupPointDetail) {
      if (this.getFbbPickupPointList.content && this.getFbbPickupPointList.content.length) {
        const selectedPp = this.getFbbPickupPointList.content.find(pickupPoint => pickupPoint.code === pickupPointDetail.pickupPointId) || {}
        if (Object.keys(selectedPp).length) {
          this.fbbPickupDetails.name = selectedPp.name
          this.fbbPickupDetails.address = this.formPickupDetailsObj(selectedPp)
          this.fbbPickupDetails.defaultAddress = selectedPp.defaultAddress
        }
      }
    },
    formPickupDetailsObj (selectedPp) {
      let pickup = ''
      for (const key in commonConstants.addressArray) {
        if (selectedPp[commonConstants.addressArray[key]]) {
          pickup += `${selectedPp[commonConstants.addressArray[key]]} `
        }
      }
      return pickup
    },
    updatePickupPointFail (error) {
      this.$emit('update-pickup-point-fail', error)
    },
    goToPreviousPage () {
      this.dialogData = {
        type: 'alert',
        title: this.$t('ra_product.back_to_previous_page'),
        text: this.$t('ra_product.back_to_previous_page_text'),
        cancelButtonText: this.$t('ra_product.stay_on_this_page'),
        confirmButtonText: this.$t('ra_product.back_to_previous_page'),
        confirmAction: this.closeDialogBox
      }
      this.isDlsDialogBoxOpen = true
    },
    closeDialogBox (data) {
      this.isDlsDialogBoxOpen = false
      if (data.type === 'confirm') {
        // Add emit to close store fulfillment section
      }
    },
    showInfoTooltip (tooltipMsg, title) {
      this.showTooltip = true
      this.tooltip = {
        message: this.$t(tooltipMsg),
        title: this.$t(title)
      }
    },
    closeTooltip () {
      this.showTooltip = false
      this.tooltip = {
        message: '',
        title: ''
      }
    },
    savePickupPoint () {
      this.pickupPointsValidationState.isValid = true
      this.validPickupPoints(true)
    },
    saveSingleSelectedPickupPoint (selectedPp) {
      this.$emit('save-selected-pickup-point', selectedPp)
    },
    saveFbbPickupPoint (pickupPointDetails, fbbPickupPoints) {
      this.fbbPickupDetails = JSON.parse(JSON.stringify(pickupPointDetails))
      this.totalselectedFbbPickupPoints = fbbPickupPoints.content.length
      this.selectedFbbPickupPoints = JSON.parse(JSON.stringify(fbbPickupPoints.content))
      this.$emit('save-fbb-picup-point', fbbPickupPoints)
      this.formFbbPickupAddressByFlow()
    },
    isFbbSeller () {
      return commonActions.isFbbSeller()
    },
    getL4ListToUpdateFbb (l3version) {
      this.$emit('get-l4-list-to-update-fbb', l3version)
    },
    closeMultiPickupPopup (isUpdated) {
      this.isMultiPickupPopupOpen = false
      if (isUpdated) {
        this.$emit('update-price-stock')
      }
    },
    checkL3TogglesForPPAccess (option) {
      return commonActions.isPPAccessFeatureAndMultiPickupEnabled() && this.pageName === 'edit'
       && this.checkToggleDataChanged(option) && this.isAnyPickupPointNotAccessible
    },
    scrollToTop () {
      const element = document.getElementById('sales-option')
      if (element) {
        window.scrollTo(0, element.offsetTop)
      }
    }
  },
  components: {
    BliSwitch,
    BliBanner,
    BliTooltip,
    BliButton,
    BliCheckbox,
    BliIconSiLocationWarehouse,
    BliIconSiCircleInfo,
    BliIconSiEdit,
    BliIconSiLocation,
    MultiPickupPopup,
    SinglePickupPopup,
    MobileTooltip,
    DlsDialogBox
  },
  directives: {
    accessibility
  }
}
