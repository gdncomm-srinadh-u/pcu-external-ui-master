import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'

import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliCheckbox from '@blibli/blue.checkbox/dist/checkbox/blue/Checkbox'
import BliField from '@blibli/blue.field/dist/field/blue/Field'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliTable from '@blibli/blue.table/dist/table/blue/Table'
import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'
import BliDropdown from '@blibli/blue.dropdown/dist/dropdown/blue/Dropdown'
import BliDropdownTrigger from '@blibli/blue.dropdown/dist/dropdown/blue/DropdownTrigger'
import BliLists from '@blibli/blue.lists/dist/lists/blue/Lists'
import BliList from '@blibli/blue.lists/dist/lists/blue/List'
import BliTabs from '@blibli/blue.tabs/dist/tabs/blue/Tabs'
import BliTab from '@blibli/blue.tabs/dist/tabs/blue/Tab'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliIconSiSearch from '@blibli/blue-dls-library-icon/dist/Search'
import BliIconSiOpenNew from '@blibli/blue-dls-library-icon/dist/OpenNew'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'
import BliEmptyState from '@blibli/blue.empty-state/dist/empty-state/blue/EmptyState'
import BliSearchBar from '@blibli/blue.search-bar/dist/search-bar/blue/SearchBar'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'

import commonConstants from '@vue3/app-constants/common-constants'
import productDetailsService from '@vue3/utils/RA-Utils/product-details-service'
import raProductConstants from '@vue3/app-constants/ra-product-constants'
import validationObject from '@vue3/app-constants/validation-object'
import variantListObj from '@vue3/app-constants/variant-list-obj.js'
import DlsDialogBox from '@vue3/components/common/DLSDialogBox'
import commonActions from '@vue3/utils/common-actions'
import FbbPickupPoint from '@vue3/components/RA-Product/FbbPickupPoint'
import pickupPointService from '@vue3/utils/RA-Utils/pickup-point-service'
import accessibility from '@vue3/directives/accessibility'

export default {
  name: 'MultiPickupPopup',
  props: ['previousSelectedPickupPoint', 'pageName', 'isNeedCorrection', 'storeFulfillmentObj', 'isArchived',
    'pickupPointDetailsByPPCodes', 'isFbbPickupPoint', 'isEditPickupPoint', 'pickupPointItemsMappingRes',
    'initalFbbPickupPointLength', 'variantIndex', 'fbbPickupPointMap', 'fbbPickupPointDetailsByPPCodes'],
  data () {
    return {
      visibleModal: true,
      selectedPickupPoints: [],
      allPickupPoints: [],
      allPickupSelected: false,
      searchKey: '',
      tableHeadings: [this.$t('ra_product.pickup_point_heading'), this.$t('ra_product.cnc_heading')],
      totalPickupPoints: 0,
      pickupPointSelected: [],
      pickupPointUrl: commonConstants.pickupPointPageUrl,
      l5PageSize: commonConstants.l5PageSize,
      pageParams: {
        page: 0,
        size: 20
      },
      isDialogBoxOpen: false,
      dialogData: {},
      selectedTab: this.isFbbPickupPoint ? 1 : 0,
      fbbPickupPopupDetails: {
        content: [],
        metadata: {}
      },
      fbbDefaultAddress: {},
      // fbbSelectedPP: JSON.parse(JSON.stringify(this.selectedFbbPP)),
      pickupPointObj: JSON.parse(JSON.stringify(raProductConstants.pickupPoints)),
      updateFbbPpItemTable: 0,
      pageChanged: false,
      pickupPointFilterSelectedValue: [],
      tabList: [{
        name: 'ra_product.regualr_pickup_point'
      }, {
        name: 'ra_product.fbb_pickup_point'
      }]
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getBusinessPartner', 'getFbbPickupPointList', 'getFeatureSwitchData', 'getUserDetails']),
    ...mapState(productDetailStore, ['getItemSkuInfo', 'getWarehouseStockPickupPoints', 'getL5Variants']),

    getFbbPickupList () {
      this.fbbPickupPopupDetails = {
        content: this.pickupPointItemsMappingRes.content || this.fbbPickupPopupDetails.content || [],
        metadata: this.pickupPointItemsMappingRes.metadata || this.fbbPickupPopupDetails.metadata || {}
      }
      this.updateFbbPpItemTable++
      return this.fbbPickupPopupDetails
    },
    getSelectedPickupPointsLength () {
      if (!this.getFeatureSwitchData.mppForWhEnabled) {
        return this.selectedPickupPoints.filter(item => !item.deleted && !item.fbbActivated && (!commonActions.isPPAccessFeatureAndMultiPickupEnabled() || commonActions.isL5Accessible(item.code))).length
      } else {
        return this.selectedPickupPoints.filter(item => !item.deleted && (!commonActions.isPPAccessFeatureAndMultiPickupEnabled() || commonActions.isL5Accessible(item.code))).length
      }
    },
    pickupPointType () {
      const ppType = commonConstants.pickupPointTypeFilter
      if (!this.storeFulfillmentObj.fbb.value) {
        return ppType.filter(item => item !== 'fbb')
      } else if (!this.isCncMerchant) {
        return ppType.filter(item => item !== 'cnc')
      } else {
        return ppType
      }
    },
    isCncMerchant () {
      return commonActions.checkMultiPickupEnabled()
    },
    isShowPpTypeFilter () {
      if (this.pageName === 'flow1') {
        return this.storeFulfillmentObj.regular.value || this.storeFulfillmentObj.fbb.value
      }
      return true
    },
    checkAccessiblityBasedOnPageName () {
      return !commonActions.checkAccessiblityBasedOnPageName(this.pageName, 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA')
    },
    isRanchMarketEnabled () {
      return commonActions.isRanchMarketEnabled()
    }
  },
  created () {
    if (this.previousSelectedPickupPoint && this.previousSelectedPickupPoint.length) {
      this.selectedPickupPoints = JSON.parse(JSON.stringify(this.previousSelectedPickupPoint))
    }
    if (commonActions.checkMultiPickupEnabled() && (this.storeFulfillmentObj.fbb.isShown && !this.storeFulfillmentObj.fbb.value)
      && this.selectedPickupPoints.length) {
      this.selectedPickupPoints = this.selectedPickupPoints.filter(selectedPp => !selectedPp.fbbActivated)
    }
    this.getPickupPointDetails()
    if (this.isFbbSeller()) {
      this.setFbbDefaultAddress()
    }
  },
  methods: {
    isDistributionPPSelected (pickupPoint) {
      return this.isRanchMarketEnabled && this.pageName === 'edit' && pickupPoint.distribution && this.isExistingPP(pickupPoint.code)
    },
    isExistingPP (code) {
      const allSelectedPickupPoints = [...this.getItemSkuInfo.pickupPointCodes, ...this.getItemSkuInfo.fbbPickupPointCodes]
      return allSelectedPickupPoints.includes(code)
    },
    radioChangedEmit () {
      this.pageChanged = false
    },
    selectPickupPointFilter () {
      this.pageParams['page'] = 0
      this.getPickupPointDetails ()
    },
    getPickupPointDetails () {
      // remove c&c column if seller is not cnc
      const requestBody = raProductConstants.pickupPointRequestBody
      requestBody['businessPartnerCode'] = this.getBusinessPartner.businessPartnerCode
      if (this.pageName !== 'edit' && this.getBusinessPartner.company.cncActivated) {
        if (this.storeFulfillmentObj.cnc.value && !this.storeFulfillmentObj.regular.value) {
          requestBody['cncActivated'] = true
        } else {
          requestBody['cncActivated'] = null
        }
      }
      requestBody['defaultAddress'] = null
      if (commonActions.checkMultiPickupEnabled() && raProductConstants.pickupPoints.fbb.isShown &&
        !this.getFeatureSwitchData.mppForWhEnabled) {
        requestBody['fbbActivated'] = this.selectedTab === 1
      }
      if (this.pageName === 'edit' && commonActions.checkMultiPickupEnabled()) {
        requestBody['productSku'] = this.getItemSkuInfo.productSku
        requestBody['sortedBy'] = null
      }

      if (this.getFeatureSwitchData.mppForWhEnabled) {
        if (this.pickupPointFilterSelectedValue[0] === 'Regular') {
          requestBody['fbbActivated'] = false
          requestBody['cncActivated'] = false
        } else if (this.pickupPointFilterSelectedValue[0] === 'FBB') {
          requestBody['fbbActivated'] = true
          requestBody['cncActivated'] = null
        } else if (this.pickupPointFilterSelectedValue[0] === 'Click & collect') {
          requestBody['cncActivated'] = true
          requestBody['fbbActivated'] = null
        } else if (!commonActions.isMppForWHEnabled() && !this.storeFulfillmentObj.fbb.value) {
          requestBody['fbbActivated'] = false
        } else {
          requestBody['fbbActivated'] = null
          requestBody['cncActivated'] = null
        }
      }
      useCommonStore().mutateTextLoader(true)
      useCommonStore().getPickupPointDetails({
        requestBody,
        params: this.pageParams,
        successCB: this.getPickupPointDetailsSuccess,
        vm: this
      })
    },
    getPickupPointDetailsSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      this.pickupPointSelected = []
      this.pickupPointSelected.length = response.content.length
      this.pickupPointSelected.fill(false)
      this.totalPickupPoints = response.metadata.totalItems
      if (this.allPickupPoints.length) {
        this.allPickupPoints = []
      }
      for (let i = 0; i < response.content.length; i++) {
        this.allPickupPoints[i] = {}
        this.allPickupPoints[i]['pickupPoint'] = response.content[i]
        this.allPickupPoints[i]['cncStatus'] = response.content[i].cncActivated
        this.allPickupPoints[i]['fbbStatus'] = response.content[i].fbbActivated
        if (this.checkIfSelected(response.content[i])) {
          this.pickupPointSelected[i] = true
          this.selectPickupPoint(i)
        }
      }
      this.allPickupSelected = this.pickupPointSelected.every(selectedPp => selectedPp)
      if (this.pageName !== 'edit') {
        const defaultPickupPoints = response.content.map(pickupPoint => {
          if (pickupPoint.defaultAddress) {
            return pickupPoint.code
          } else {
            return null
          }
        }).filter(code => code)
        this.$emit('default-selected-pickup-points', defaultPickupPoints)
      }
    },
    checkIfSelected (pickup) {
      this.selectedPickupPoints.map(pickupPoint => {
        if (!pickupPoint.code) {
          pickupPoint.code = pickupPoint.pickupPointId
        }
        return pickupPoint
      })
      return this.selectedPickupPoints.find(item => item.code === pickup.code && !item.deleted)
    },
    changePage (page) {
      this.pageParams['page'] = page - 1
      this.getPickupPointDetails()
    },
    searchPickupPoint () {
      this.pageParams['page'] = 0
      raProductConstants.pickupPointRequestBody['keyword'] = this.searchKey
      this.getPickupPointDetails()
    },
    closePopup (isUpdated) {
      this.visibleModal = false
      raProductConstants.pickupPointRequestBody['keyword'] = ''
      this.$emit('close-pickup-point-popup', isUpdated)
    },
    isPartialSelected () {
      const selectedPp = this.pickupPointSelected.filter(selectedPp => selectedPp)
      const isPartial = !!(selectedPp.length && selectedPp.length !== this.allPickupPoints.length)
      if (!isPartial && !selectedPp.length && !Object.keys(validationObject.fbbPickupPointIds).length) {
        this.allPickupSelected = false
      } else {
        this.allPickupSelected = true
      }
      return isPartial
    },
    selectPickupPoint (index) {
      if (this.pickupPointSelected[index] && !this.checkIfSelected(this.allPickupPoints[index].pickupPoint)) {
        const matchedIndex = this.selectedPickupPoints.findIndex(pp => pp.code === this.allPickupPoints[index].pickupPoint.code)
        if (matchedIndex > -1) {
          this.selectedPickupPoints[matchedIndex]['deleted'] = null
        } else {
          this.selectedPickupPoints.push(this.allPickupPoints[index].pickupPoint)
        }
      } else if (!this.pickupPointSelected[index]) {
        const deletedCode = this.allPickupPoints[index].pickupPoint.code
        const deleteIndex = this.selectedPickupPoints.findIndex(selectedCode => selectedCode.code === deletedCode)
        if (deleteIndex > -1) {
          this.selectedPickupPoints.splice(deleteIndex, 1)
        }
      } else {
        // no action
      }
    },
    clickAllPickupcheckbox () {
      for (let i = 0; i < this.allPickupPoints.length; i++) {
        // if unchecked, remove selected pickup
        if (!this.getWarehouseStockPickupPoints.includes(this.allPickupPoints[i].pickupPoint.code) && !this.checkAccessiblityForEachPP(this.allPickupPoints[i].pickupPoint.code)) {
          this.pickupPointSelected[i] = this.allPickupSelected
          this.selectPickupPoint(i)
        }
        if (this.isRanchMarketEnabled && this.pageName === 'edit' && this.allPickupPoints[i].pickupPoint.distribution &&
          this.isExistingPP(this.allPickupPoints[i].pickupPoint.code) && !this.allPickupSelected) {
          this.pickupPointSelected[i] = true
          this.selectPickupPoint(i)
        }
      }
      this.isPartialSelected()
    },
    async saveSelectedPickupPoints () {
      this.$emit('savePickupPoint')
      this.isDialogBoxOpen = this.checkIfPickupPointsUnselected()
      if (this.isDialogBoxOpen) {
        this.visibleModal = false
        this.openDialogBox()
      } else {
        if (!this.isEditPickupPoint) {
          await this.updatePickupPointValidationObject()
        } else if (this.isEditPickupPoint && this.pageName === 'edit') {
          this.updatePickupPointVariant()
        } else if (this.isEditPickupPoint && this.pageName !== 'edit') {
          this.$emit('save-selected-pickup-point-l4', this.selectedPickupPoints)
        } else {
          // do nothing
        }
        raProductConstants.pickupPointRequestBody['keyword'] = ''
        this.$emit('save-selected-pickup-point', this.selectedPickupPoints)
      }
    },
    async updatePickupPointValidationObject () {
      if (this.pageName !== 'edit' && !this.isNeedCorrection && !this.isArchived) {
        let regularPP = this.selectedPickupPoints
        if (!this.getFeatureSwitchData.mppForWhEnabled) {
          regularPP = this.selectedPickupPoints.filter(item => !item.fbbActivated)
        }
        validationObject.pickupPointIds = regularPP.map(pickupPoint => {
          return {
            pickupPointId: pickupPoint.code,
            pickupPointName: pickupPoint.name,
            cncActivated: pickupPoint.cncActivated,
            fbbActivated: pickupPoint.fbbActivated,
            delivery: pickupPoint.delivery,
            distribution: pickupPoint.distribution
          }
        })
        // Changed from this.allPickupSelected because next page selected pickup point was not considered.(SHEN-25709)
        this.$emit('valid-pickup-points', !!this.selectedPickupPoints.length)
      } else {
        const totalL4Count = this.getItemSkuInfo.itemCount
        const allSelectedPickupPoints = new Set([...this.getItemSkuInfo.pickupPointCodes, ...this.getItemSkuInfo.fbbPickupPointCodes])
        const totalPickupPoints = allSelectedPickupPoints.size
        const totalL5Count = totalPickupPoints * totalL4Count
        if (totalL5Count > this.l5PageSize) {
          let regularPP = this.pickupPointDetailsByPPCodes
          if (!this.getFeatureSwitchData.mppForWhEnabled) {
            regularPP = this.pickupPointDetailsByPPCodes.filter(item => !item.fbbActivated)
          } else {
            regularPP = [...new Set([...this.pickupPointDetailsByPPCodes, ...this.fbbPickupPointDetailsByPPCodes])]
          }
          validationObject.pickupPointIds = regularPP.map(pickupPoint => {
            return {
              pickupPointId: pickupPoint.code,
              pickupPointName: pickupPoint.name,
              cncActivated: pickupPoint.cncActivated,
              fbbActivated: pickupPoint.fbbActivated,
              delivery: pickupPoint.delivery,
              distribution: pickupPoint.distribution
            }
          })
        }
        // To add newly added and deleted pp
        for (const [index, pickupPoint] of validationObject.pickupPointIds.entries()) {
          const defaultPickup = this.selectedPickupPoints.find(selectedPoint => selectedPoint.code === pickupPoint.pickupPointId)
          if (!defaultPickup) {
            validationObject.pickupPointIds[index]['deleted'] = true
          }
        }
        for (const selectedPickupPoint of this.selectedPickupPoints) {
          let selectedPickup = validationObject.pickupPointIds.find(pickupPoint => (pickupPoint.pickupPointId === selectedPickupPoint.code))
          if (!this.getFeatureSwitchData.mppForWhEnabled) {
            selectedPickup = validationObject.pickupPointIds.find(pickupPoint => (pickupPoint.pickupPointId === selectedPickupPoint.code) && !selectedPickupPoint.fbbActivated)
          }
          if (!selectedPickup) {
            if (!commonActions.isPPAccessFeatureAndMultiPickupEnabled() || commonActions.isL5Accessible(selectedPickupPoint.code))
            validationObject.pickupPointIds.push({
              pickupPointId: selectedPickupPoint.code,
              pickupPointName: selectedPickupPoint.name,
              cncActivated: selectedPickupPoint.cncActivated,
              delivery: selectedPickupPoint.delivery,
              newlyAdded: true,
              fbbActivated: selectedPickupPoint.fbbActivated,
              distribution: selectedPickupPoint.distribution
            })
          } else {
            for (let i = 0; i < validationObject.pickupPointIds.length; i++) {
              if ((selectedPickup.pickupPointId === validationObject.pickupPointIds[i].pickupPointId) && (this.getFeatureSwitchData.mppForWhEnabled || !validationObject.pickupPointIds[i].fbbActivated)) {
                validationObject.pickupPointIds[i].deleted = false
              }
            }
          }
        }
        // Removing pickup points which are newly added then removed
        if (!this.getFeatureSwitchData.mppForWhEnabled) {
          validationObject.pickupPointIds = validationObject.pickupPointIds.filter(pp => !(pp.deleted && pp.newlyAdded && !pp.fbbActivated))
        } else {
          validationObject.pickupPointIds = validationObject.pickupPointIds.filter(pp => !(pp.deleted && pp.newlyAdded))
        }
        if (validationObject.pickupPointIds.length && validationObject.pickupPointIds.every(pp => pp.deleted)) {
          this.$emit('valid-pickup-points', false)
        }

        // if any change is made in the pickup point popup
        if (this.isPickupPointsUpdated()) {
          await this.getL4Details()
        }

        // Removing variant of non-current page, if newly added pickup point got removed back, so removing variants which don't have any pickup points
        if (totalL5Count > this.l5PageSize) {
          validationObject.productItems = validationObject.productItems.filter(item => !(item.isNextPageItem && !item.pickupPoints.length))
        }
      }
    },
    isPickupPointsUpdated () {
      if (this.previousSelectedPickupPoint.length !== this.selectedPickupPoints.length) {
        return true
      } else {
        const matchedPP = this.selectedPickupPoints.filter(({code: previousPP}) => this.previousSelectedPickupPoint.find(({code: selectedPP}) => previousPP === selectedPP))
        return this.selectedPickupPoints.length !== matchedPP.length
      }
    },
    checkIfPickupPointsUnselected () {
      if (this.selectedPickupPoints.length < this.previousSelectedPickupPoint.length) {
        return true
      } else {
        for (let i = 0; i < this.previousSelectedPickupPoint.length; i++) {
          const isPickupPointUnselected = !this.selectedPickupPoints.some(pickupPoint => pickupPoint.code === this.previousSelectedPickupPoint[i].code ||
            pickupPoint.code === this.previousSelectedPickupPoint[i].pickupPointId)
          if (isPickupPointUnselected) {
            return true
          }
        }
      }
      return false
    },
    updatePickupPoints (i, selectedPickupPointsMap, newlyAddedPickupPoints) {
      const pickupPoints = validationObject.productItems[i].pickupPoints
      let pickupPointCodes = validationObject.productItems[i]['pickupPointCodes']
      if (this.getFeatureSwitchData.mppForWhEnabled && validationObject.productItems[i]['pickupPointCodes'] && validationObject.productItems[i]['fbbPickupPointCodes']) {
        pickupPointCodes = [...new Set([...validationObject.productItems[i]['pickupPointCodes'], ...validationObject.productItems[i]['fbbPickupPointCodes']])]
      }
      for (let j = 0; j < pickupPoints.length; j++) {
        if (selectedPickupPointsMap[pickupPoints[j].pickupPointId]) {
          pickupPoints[j]['newlyAdded'] = selectedPickupPointsMap[pickupPoints[j].pickupPointId].newlyAdded
          pickupPoints[j]['deleted'] = selectedPickupPointsMap[pickupPoints[j].pickupPointId].deleted
        }
      }
      for (let k = 0; k < newlyAddedPickupPoints.length; k++) {
        if (!pickupPoints.find(pickup => pickup.pickupPointId === newlyAddedPickupPoints[k].pickupPointId) &&
          (!newlyAddedPickupPoints[k].deleted || !pickupPointCodes || pickupPointCodes.includes(newlyAddedPickupPoints[k].pickupPointId))) {
          const pickupPointObj = JSON.parse(JSON.stringify(variantListObj.pickupPointObj))
          pickupPoints.push({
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
      for (let k = 0; k < pickupPoints.length; k++) {
        if (this.getFeatureSwitchData.mppForWhEnabled) {
          if (!newlyAddedPickupPointsMap[pickupPoints[k].pickupPointId] && pickupPoints[k].newlyAdded) {
            pickupPoints[k].tobeDeleted = true
          }
        } else {
          if (!newlyAddedPickupPointsMap[pickupPoints[k].pickupPointId] && pickupPoints[k].newlyAdded && !pickupPoints[k].fbbActivated) {
            pickupPoints[k].tobeDeleted = true
          }
        }
      }
      validationObject.productItems[i].pickupPoints = pickupPoints.filter(pickup => !pickup.tobeDeleted)
    },
    async getL4Details () {
      const totalL4Count = this.getItemSkuInfo.itemCount
      const allSelectedPickupPoints = new Set([...this.getItemSkuInfo.pickupPointCodes, ...this.getItemSkuInfo.fbbPickupPointCodes])
      const totalPickupPoints = allSelectedPickupPoints.size
      const totalL5Count = totalPickupPoints * totalL4Count
      if (totalL5Count > this.l5PageSize) {
        const totalPages = Math.ceil(totalL4Count / this.l5PageSize)
        const result = []
        useCommonStore().mutateTextLoader(true)
        for (let i = 0; i < totalPages; i++) {
          const response = await this.getL4ItemList(i)
          result.push(...response.content)
        }
        useCommonStore().mutateTextLoader(false)
        const uniqueItemCount = productDetailsService.updateUniqueL4DataAtTop(result)
        // update L5 details based on pickup point operations Add/Remove
        const pickupPoints = []
        for (let j = 0; j < validationObject.pickupPointIds.length; j++) {
          const pickupPointObj = JSON.parse(JSON.stringify(variantListObj.pickupPointObj))
          if (validationObject.pickupPointIds[j].newlyAdded || validationObject.pickupPointIds[j].deleted) {
            pickupPoints.push({
              ...pickupPointObj,
              pickupPointName: validationObject.pickupPointIds[j].pickupPointName,
              pickupPointId: validationObject.pickupPointIds[j].pickupPointId,
              newlyAdded: validationObject.pickupPointIds[j].newlyAdded,
              deleted: validationObject.pickupPointIds[j].deleted,
              cncActivated: validationObject.pickupPointIds[j].cncActivated,
              delivery: validationObject.pickupPointIds[j].delivery,
              fbbActivated: validationObject.pickupPointIds[j].fbbActivated
            })
          }
        }
        if (pickupPoints.length) {
          for (let i = 0; i < uniqueItemCount; i++) {
            let matchedPickupPoints = pickupPoints
            if (validationObject.productItems[i]['pickupPointCodes']) {
              if (this.getFeatureSwitchData.mppForWhEnabled) {
                const allSelectedPickupPointCodes = [...new Set([...validationObject.productItems[i]['pickupPointCodes'], ...validationObject.productItems[i]['fbbPickupPointCodes']])]
                matchedPickupPoints = pickupPoints.filter(pp => !pp.deleted || (allSelectedPickupPointCodes.includes(pp.pickupPointId)))
              } else {
                matchedPickupPoints = pickupPoints.filter(pp => !pp.deleted || (validationObject.productItems[i]['pickupPointCodes'].includes(pp.pickupPointId)))
              }
            }
            validationObject.productItems[i].isNextPageItem = true
            validationObject.productItems[i].pickupPoints = JSON.parse(JSON.stringify(matchedPickupPoints))
          }
        }
        const selectedPickupPointsMap = {}
        const newlyAddedPickupPoints = []
        for (let i = 0; i < validationObject.pickupPointIds.length; i++) {
          const pickupPointId = validationObject.pickupPointIds[i].pickupPointId
          selectedPickupPointsMap[pickupPointId] = validationObject.pickupPointIds[i]
          if ((validationObject.pickupPointIds[i].newlyAdded || validationObject.pickupPointIds[i].deleted)) {
            newlyAddedPickupPoints.push(validationObject.pickupPointIds[i])
          }
        }
        if (!uniqueItemCount) {
          for (let i = 0; i < validationObject.productItems.length; i++) {
            this.updatePickupPoints(i, selectedPickupPointsMap, newlyAddedPickupPoints)
          }
        } else {
          for (let i = uniqueItemCount; i < validationObject.productItems.length; i++) {
            this.updatePickupPoints(i, selectedPickupPointsMap, newlyAddedPickupPoints)
          }
        }
        flow1Store().mutateVariantList(validationObject.productItems)
      }
    },
    getL4ItemList (page = 0) {
      const reqParam = {
        page,
        size: this.l5PageSize
      }
      const requestBody = {
        needRevision: this.isNeedCorrection,
        productSkus: [productDetailStore().getItemSkuInfo.productSku]
      }
      return productDetailStore().getL4ListItems({
        params: reqParam,
        reqBody: requestBody,
        vm: this
      })
    },
    openDialogBox () {
      this.dialogData = {
        type: 'alert',
        title: this.$t('product-listing.dialog_property.save_changes_title'),
        text: this.$t('ra_product.pickup_point_unselect_test'),
        cancelButtonText: this.$t('add-new-product.cancel-btn'),
        confirmButtonText: this.$t('product-detail.save'),
        confirmAction: this.performActionOnUnselectPpPopup
      }
    },
    performActionOnUnselectPpPopup (data) {
      this.isDialogBoxOpen = false
      if (data.type === 'confirm') {
        if (commonActions.isWarehouseSellerDeletionEligible() && (this.pageName === 'edit' || this.isNeedCorrection) && this.getL5Variants.metadata.totalItems > 50) {
          const selectedPickupPointCodes = new Set(this.selectedPickupPoints.map(item => item.code))
          const unselectedPickupPointCodes = this.previousSelectedPickupPoint.filter(item => !selectedPickupPointCodes.has(item.code)).map(item => item.code)
          const reqBody = {
            unselectedPickupPointCodes: {pickupPointCodes: unselectedPickupPointCodes},
            productSku: this.getItemSkuInfo.productSku
          }
          useCommonStore().mutateTextLoader(true)
          productDetailStore().validatePickupPointDeletion ({
            reqBody,
            successCB: this.callOnValidatePickupPointDeletionSuccess,
            errorCB: this.callOnValidatePickupPointDeletionFailure
          })
        } else {
          this.updatePickPointData()
        }
      } else {
        this.visibleModal = true
      }
    },
    async updatePickPointData () {
      if (!this.isEditPickupPoint) {
        await this.updatePickupPointValidationObject()
      } else if (this.isEditPickupPoint && this.pageName === 'edit') {
        this.updatePickupPointVariant()
      } else if (this.isEditPickupPoint && this.pageName !== 'edit') {
        this.$emit('save-selected-pickup-point-l4', this.selectedPickupPoints)
      } else {
        // do nothing
      }
      this.visibleModal = false
      raProductConstants.pickupPointRequestBody['keyword'] = ''
      this.$emit('save-selected-pickup-point', this.selectedPickupPoints)
    },
    callOnValidatePickupPointDeletionSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      const warehousePickupPointCodes = response.filter(item => item.warehouseStockAvailable === true).map(item => item.pickupPointCode)
      if (warehousePickupPointCodes.length) {
        const warehousePickupPoints = this.previousSelectedPickupPoint.filter(item => warehousePickupPointCodes.includes(item.code))
        this.selectedPickupPoints = [...warehousePickupPoints, ...this.selectedPickupPoints]
        commonActions.showDLSToaster(this, 'danger', this.$t('warehouse_stock.pickup_point_error_toaster', {pickupPointCount: warehousePickupPointCodes.length}))
      }
      this.updatePickPointData()
    },
    callOnValidatePickupPointDeletionFailure (error) {
      useCommonStore().mutateTextLoader(false)
      const errorMessage = this.$te(`error-messages.${error.body.errorCode}`) ? this.$t(`error-messages.${error.body.errorCode}`) : error.body.errorMessage
      commonActions.showDLSToaster(this, 'danger', errorMessage)
    },
    getPinPointPageUrl (code) {
      return commonConstants.editPinPointPageUrl(code)
    },
    isFbbSeller () {
      return commonActions.isFbbSeller()
    },
    setFbbDefaultAddress () {
      if (this.pageName !== 'edit') {
        this.fbbDefaultAddress = this.getFbbPickupPointList.content.find(pickupPoint => pickupPoint.defaultAddress) || {}
      }
      // if we need this in parent file we need to emit this
      this.formFbbPickupDetails()
    },
    selectedFbbPickupPoint (pickupPoint) {
      const selectedPickupPointDetails = (this.pageName !== 'edit' || (this.pageName === 'edit' && !this.getItemSkuInfo.fbbActivated))
        ? pickupPointService.formPickupPointDetailsForFlow1(this.fbbDefaultAddress, true, this.isEditPickupPoint) : this.getFbbPickupList
      this.$emit('save-selected-fbb-pickup-point', pickupPoint, selectedPickupPointDetails)
    },
    formFbbPickupDetails () {
      this.fbbPickupPopupDetails = pickupPointService.formPickupPointDetailsForFlow1(this.fbbDefaultAddress, true, this.isEditPickupPoint)
    },
    getPickupPointList (requestData) {
      this.$emit('get-pickup-point-list', requestData)
    },
    updatePickupPointType (tabNumber) {
      this.selectedTab = tabNumber
      this.getPickupPointDetails()
    },
    updatePickupPointVariant () {
      const selectedPickupPointsCopy = JSON.parse(JSON.stringify(this.selectedPickupPoints))
      const selectedPickupPointCodes = this.selectedPickupPoints.map(pp => pp.code)
      const previousPP = JSON.parse(JSON.stringify(this.previousSelectedPickupPoint))
      for (let i = 0; i < previousPP.length; i++) {
        if (!selectedPickupPointCodes.includes(previousPP[i].code || previousPP[i].pickupPointId) && !previousPP[i].newlyAdded) {
          selectedPickupPointsCopy.push({
            ...previousPP[i],
            deleted: true
          })
        }
      }
      const previousPickupPointCodes = this.previousSelectedPickupPoint.map(pp => pp.code || pp.pickupPointId)
      for (let i = 0; i < this.selectedPickupPoints.length; i++) {
        if (!previousPickupPointCodes.includes(this.selectedPickupPoints[i].code)) {
          selectedPickupPointsCopy[i] = {
            ...selectedPickupPointsCopy[i],
            newlyAdded: true
          }
        }
      }

      this.$emit('save-selected-pickup-point-l4', selectedPickupPointsCopy)
    },
    validPickupPoints (isValidPickupPoints) {
      this.$emit('valid-pickup-points', isValidPickupPoints)
    },
    updatePickupPointFail (error) {
      this.$emit('update-pickup-point-fail', error)
    },
    getL4Items (l3version) {
      this.$emit('get-l4-list-to-update-fbb', l3version)
    },
    getPickupPointItemMapping (pageNum) {
      this.pageChanged = true
      this.$emit('get-pickup-point-item-mapping', pageNum)
    },
    updateFbbPickupPointMap (fbbPickupPointMap) {
      this.$emit('update-fbb-pickup-point-map', fbbPickupPointMap)
    },
    checkAccessiblityForEachPP (code) {
      return this.checkAccessiblityBasedOnPageName && 
        !(this.getItemSkuInfo?.pickupPointCodes?.includes(code) || this.getItemSkuInfo?.fbbPickupPointCodes?.includes(code)) 
    },
    checkAccessibiltyForAllCheckBox () {
      return this.checkAccessiblityBasedOnPageName && 
        !this.allPickupPoints.find(item => this.getItemSkuInfo?.pickupPointCodes?.includes(item.pickupPoint.code) || this.getItemSkuInfo?.fbbPickupPointCodes?.includes(item.pickupPoint.code)) 
    }
  },
  components: {
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliCheckbox,
    BliField,
    BliTextField,
    BliTable,
    BliDropdownTrigger,
    BliLists,
    BliPagination,
    DlsDialogBox,
    BliTab,
    BliTabs,
    BliButton,
    FbbPickupPoint,
    BliDropdown,
    BliList,
    BliIconSiSearch,
    BliIconSiOpenNew,
    BliBanner,
    BliBadge,
    BliEmptyState,
    BliSearchBar,
    BliTooltip
  },
  directives: {
    accessibility
  }
}
