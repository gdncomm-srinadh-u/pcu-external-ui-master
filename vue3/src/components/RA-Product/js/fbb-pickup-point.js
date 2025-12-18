import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'

import BliRadio from '@blibli/blue.radio/dist/radio/blue/Radio'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliTable from '@blibli/blue.table/dist/table/blue/Table'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'

import commonConstants from '@vue3/app-constants/common-constants'
import raProductConstants from '@vue3/app-constants/ra-product-constants.js'
import validationObject from '@vue3/app-constants/validation-object'
import FbbPickupPointDropdown from '@vue3/components/RA-Product/FbbPickupPointDropdown'
import variantListObj from '@vue3/app-constants/variant-list-obj.js'
import commonActions from '@vue3/utils/common-actions'
import DlsDialogBox from '@vue3/components/common/DLSDialogBox'
import productDetailsService from '@vue3/utils/RA-Utils/product-details-service'

export default {
  name: 'FbbPickupPoint',
  props: ['fbbPickupPointDetails', 'selectedFbbPPDetails', 'pageName', 'isNeedCorrection', 'pickupPointDetailsByPPCodes', 'isEditPickupPoint',
    'variantIndex', 'fbbPickupPointVariantMap', 'pageChanged'],
  data () {
    return {
      selectedRadioIndex: 0,
      selectedPickupName: {
        text: null,
        value: null
      },
      pickupPointAddress: '',
      itemAndPickupPointInfo: [],
      selectedFbbPP: {},
      titles: ['Variant name', 'Store/Warehouse'],
      contents: [],
      pageData: {
        startIndex: 0,
        endIndex: 0
      },
      currentPage: 1,
      pageNum: 1,
      pickupPointParams: JSON.parse(JSON.stringify(raProductConstants.pickupPointParams)),
      finalSelectedFbbPickupPoints: {
        samePickupPoint: {},
        differentPickupPoint: {}
      },
      updatedPickupPointList: {},
      isPageChanged: false,
      isPpPartialUpdateError: false,
      defaultPickupPointCode: '',
      fbbPickupPointMap: this.fbbPickupPointVariantMap,
      isDialogBoxOpen: false,
      dialogData: {},
      l5PageSize: commonConstants.l5PageSize,
      dropdownActive: []
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getFbbPickupPointList', 'getBusinessPartner']),
    ...mapState(productDetailStore, ['getItemSkuInfo']),

    showFooterComponent () {
      return (this.selectedRadioIndex &&
        (!!Object.keys(this.fbbPickupPointDetails.metadata).length && this.fbbPickupPointDetails.metadata.totalItems > this.pickupPointParams.size))
    }
  },
  created () {
    this.init()
    if (this.pageChanged) {
      this.selectedRadioIndex = 1
    }
  },
  methods: {
    init () {
      this.checkSelectedRadio()
      this.formVariantFbbPickupPointData()
      this.pageNum = this.fbbPickupPointDetails.metadata.page + 1
    },
    checkSelectedRadio () {
      if (this.pageName !== 'edit' && !this.isNeedCorrection) {
        if (this.fbbPickupPointDetails.content.length > 1) {
          this.checkIfAllVariantsHasSamePickupPoint()
        } else if (this.fbbPickupPointDetails.content?.length === 1) {
          this.selectedPickupPointCode = this.fbbPickupPointDetails.content[0].pickupPointCode
        } else {
          // Do nothing
        }
      } else {
        this.checkIfAllVariantsHasSamePickupPoint()
      }
    },
    checkIfAllVariantsHasSamePickupPoint () {
      if (this.pageName === 'edit' && this.getItemSkuInfo.fbbPickupPointCodes?.length > 1) {
        this.selectedRadioIndex = 1
      }
      for (let i = 1; i < this.fbbPickupPointDetails.content.length; i++) {
        const firstPickupPoint = this.fbbPickupPointDetails.content[0].pickupPointCode
        if (firstPickupPoint !== this.fbbPickupPointDetails.content[i].pickupPointCode) {
          this.selectedRadioIndex = 1
          break
        }
      }
    },
    changeRadioOption (selectedIndex) {
      this.selectedRadioIndex = selectedIndex
      if (selectedIndex === 0) {
        this.$emit('radio-changed-emit')
      }
    },
    formPickupAddress (location) {
      this.pickupPointAddress = ''
      for (const key in commonConstants.addressArray) {
        if (location[commonConstants.addressArray[key]]) {
          this.pickupPointAddress += `${location[commonConstants.addressArray[key]]} `
        }
      }
    },
    selectPickupPoint (pickupPoint) {
      this.selectedFbbPP = pickupPoint
      this.selectedPickupName.value = pickupPoint.code
      this.formPickupAddress(pickupPoint)
    },
    formVariantFbbPickupPointData () {
      if (this.fbbPickupPointDetails.content.length) {
        this.generateSelectedPickupPoints()
      }
      this.itemAndPickupPointInfo = []
      for (let i = 0; i < this.fbbPickupPointDetails.content.length; i++) {
        this.itemAndPickupPointInfo[i] = {}
        this.itemAndPickupPointInfo[i]['variantName'] = this.fbbPickupPointDetails.content[i].itemName || ''
        this.itemAndPickupPointInfo[i]['pickupPoint'] = this.fbbPickupPointDetails.content[i].pickupPointCode || ''
      }
      this.itemAndPickupPointInfo = JSON.parse(JSON.stringify(this.itemAndPickupPointInfo))
      if (this.pageName !== 'edit') {
        this.setPageData()
      } else {
        this.pageData = {
          startIndex: 0,
          endIndex: this.pickupPointParams.size
        }
      }
    },
    generateSelectedPickupPoints () {
      this.finalSelectedFbbPickupPoints = {
        samePickupPoint: {},
        differentPickupPoint: {}
      }
      if (this.fbbPickupPointDetails.content.length > 1) {
        for (let i = 0; i < this.fbbPickupPointDetails.content.length; i++) {
          this.finalSelectedFbbPickupPoints['differentPickupPoint'][i] = {
            pickupPointId: this.fbbPickupPointDetails.content[i].pickupPointCode || '',
            pickupPointName: this.getPickupPointName(i),
            itemSku: this.fbbPickupPointDetails.content[i].itemSku || '',
            fbbActivated: true
          }
        }
      }
      if (!this.selectedRadioIndex) {
        this.finalSelectedFbbPickupPoints['samePickupPoint'][0] = {
          pickupPointId: this.fbbPickupPointDetails.content[0].pickupPointCode,
          pickupPointName: this.getPickupPointName(0),
          fbbActivated: true
        }
      } else {
        const defaultAddress = useCommonStore().getFbbPickupPointList.content.filter(pickupPoint => pickupPoint.defaultAddress)
        if (defaultAddress.length) {
          this.finalSelectedFbbPickupPoints['samePickupPoint'][0] = {
            pickupPointId: defaultAddress[0].code,
            pickupPointName: defaultAddress[0].name,
            fbbActivated: true
          }
        }
      }
    },
    getPickupPointName (index) {
      let pickupPointName = this.fbbPickupPointDetails.content[index].pickupPointName
      if (this.fbbPickupPointDetails.content[index].pickupPointCode === 'No FBB') {
        pickupPointName = 'No FBB'
      }
      return pickupPointName
    },
    async saveWarehouseLocations () {
      commonActions.showDLSToaster(this, 'success', this.$t('product-detail.location-update-success'))
      if (this.pageName === 'edit') {
        const totalL4Count = this.getItemSkuInfo.itemCount
        const totalPickupPoints = this.getItemSkuInfo.pickupPointCodes?.length + this.getItemSkuInfo.fbbPickupPointCodes?.length
        const totalL5Count = totalPickupPoints * totalL4Count
        if (totalL5Count > this.l5PageSize) {
          await this.getL4Details(this.getItemSkuInfo.version)
        } else {
          this.savePickupPointsDataInProductItems()
        }
      } else {
        this.savePickupPointsDataInProductItems()
      }
      if (this.pageName === 'edit') {
        this.setPageData()
        this.updateFbbPickupPointMap()
        if (this.isPageChanged) {
          this.pageNum = this.currentPage - 1
          this.getPaginatedData()
        } else {
          this.closeFbbPickupPointPopup()
          this.$emit('get-l4-items', this.getItemSkuInfo.version)
        }
      }
    },
    closeFbbPickupPointPopup () {
      this.$emit('close-popup', this.pageName === 'edit')
    },
    savePickupPointsDataInProductItems () {
      let selectedFbbPp = []
      if (!validationObject.productItems.length && this.selectedRadioIndex === 0) {
        validationObject.fbbPickupPointIds = this.finalSelectedFbbPickupPoints['samePickupPoint'][0]
        selectedFbbPp = this.getFbbPickupPointList.content.filter(pickupPoint => pickupPoint.code === this.finalSelectedFbbPickupPoints['samePickupPoint'][0].pickupPointId)
      } else if (validationObject.productItems.length && this.selectedRadioIndex === 1) {
        validationObject.fbbPickupPointIds = {isDifferentLocations: true}
        for (const index in this.finalSelectedFbbPickupPoints['differentPickupPoint']) {
          this.setPickupPointInProductItems(index, this.finalSelectedFbbPickupPoints['differentPickupPoint'][index], true)
        }
        selectedFbbPp = this.getFbbPickupPointList.content.filter(pickupPoint => pickupPoint.code === this.finalSelectedFbbPickupPoints['differentPickupPoint'][0].pickupPointId)
      } else {
        validationObject.fbbPickupPointIds = this.finalSelectedFbbPickupPoints['samePickupPoint'][0]
        for (let i = 0; i < validationObject.productItems.length; i++) {
          this.setPickupPointInProductItems(i, this.finalSelectedFbbPickupPoints['samePickupPoint'][0])
        }
        selectedFbbPp = this.getFbbPickupPointList.content.filter(pickupPoint => pickupPoint.code === this.finalSelectedFbbPickupPoints['samePickupPoint'][0].pickupPointId)
      }
      this.updateFbbPickupPointMap()
      this.$emit('save-selected-fbb-pickup-point', selectedFbbPp)
      this.closeFbbPickupPointPopup()
    },
    updateFbbPickupPointMap () {
      if (this.selectedRadioIndex === 1) {
        for (const key in this.updatedPickupPointList) {
          this.fbbPickupPointMap[key] = this.updatedPickupPointList[key]
        }
        this.$emit('update-fbb-pickup-point-map', this.fbbPickupPointMap)
      }
    },
    getProductItemIndex (pickupPoint) {
      return validationObject.productItems.findIndex(productItem =>
        productItem.itemSku === pickupPoint.itemSku
      )
    },
    getItemPickupPoint (index) {
      let itemPickupPoint
      if (this.pageName === 'edit') {
        const fbbL5Index = validationObject.productItems[index]['pickupPoints'].findIndex(item => item.fbbActivated)
        if (fbbL5Index === -1) {
          itemPickupPoint = validationObject.productItems[index]['pickupPoints'][0]
        } else {
          itemPickupPoint = validationObject.productItems[index]['pickupPoints'][fbbL5Index]
        }
      } else {
        itemPickupPoint = validationObject.productItems[index]?.pickupPoints[0]
      }
      return itemPickupPoint
    },
    setPickupPointInProductItems (itemIndex, pickupPoint, isDifferentLocation) {
      let index = itemIndex
      if (isDifferentLocation && this.pageName === 'edit') {
        index = this.getProductItemIndex(pickupPoint)
      }
      if (index !== -1) {
        const pickupPointObj = JSON.parse(JSON.stringify(variantListObj.pickupPointObj))
        let itemPickupPoint = this.getItemPickupPoint(index)
        // for edit check if fbbActivated L5 present or not , if not present then go to first if in next function,
        // if it is present then go to that particular L5 and update existing one with deleted as true and unshift one more as new L5 with newly added as true
        if (pickupPoint.pickupPointId === 'No FBB') {
          validationObject.productItems[index]['itemUpdated'] = true
          if (itemPickupPoint.fbbActivated) {
            if (this.pageName !== 'edit' || itemPickupPoint.newlyAdded) {
              validationObject.productItems[index]['pickupPoints'].splice(0, 1)
            } else {
              validationObject.productItems[index]['pickupPoints'][0].deleted = true
            }
          }
          if (!validationObject.productItems[index]['pickupPoints'].length) {
            validationObject.productItems[index]['pickupPoints'].push({...pickupPointObj})
          }
        } else {
          this.updateProductItemsIfNoFbb(index, pickupPoint, pickupPointObj, itemPickupPoint)
        }
      }
    },
    updateProductItemsIfNoFbb (index, pickupPoint, pickupPointObj, itemPickupPoint = {}) {
      const newFbbAdded = !itemPickupPoint.fbbActivated && pickupPoint.fbbActivated
      if (newFbbAdded && validationObject.pickupPointIds.length) {
        validationObject.productItems[index]['itemUpdated'] = true
        validationObject.productItems[index].pickupPoints.unshift({...pickupPointObj,
          pickupPointName: pickupPoint.pickupPointName,
          pickupPointId: pickupPoint.pickupPointId,
          newlyAdded: this.pageName === 'edit',
          deleted: pickupPoint.deleted,
          cncActivated: pickupPoint.cncActivated,
          cncActive: false,
          fbbActivated: true
        })
      }
      if (itemPickupPoint.fbbActivated && itemPickupPoint.pickupPointId !== pickupPoint.pickupPointId) {
        if (this.pageName === 'edit') {
          if (itemPickupPoint['newlyAdded']) {
            validationObject.productItems[index].pickupPoints.splice(0, 1)
          }
          validationObject.productItems[index]['itemUpdated'] = true
          itemPickupPoint['newlyAdded'] = false
          itemPickupPoint['deleted'] = true
          const matchedIndex = validationObject.productItems[index].pickupPoints.findIndex(item => item.pickupPointId === pickupPoint.pickupPointId)
          if (matchedIndex > -1) {
            validationObject.productItems[index].pickupPoints[matchedIndex]['deleted'] = false
          } else {
            validationObject.productItems[index].pickupPoints.unshift({...pickupPointObj,
              pickupPointName: pickupPoint.pickupPointName,
              pickupPointId: pickupPoint.pickupPointId,
              newlyAdded: true,
              deleted: false,
              cncActivated: pickupPoint.cncActivated,
              cncActive: false,
              fbbActivated: true
            })
          }
        } else {
          this.updateFbbPickupPointItem(itemPickupPoint, pickupPoint, index)
        }
      } else if (newFbbAdded && validationObject.fbbPickupPointIds && validationObject.fbbPickupPointIds.isDifferentLocations) {
        this.updateFbbPickupPointItem(itemPickupPoint, pickupPoint, index)
      } else if (itemPickupPoint.fbbActivated && itemPickupPoint.pickupPointId === pickupPoint.pickupPointId) {
        const matchedIndex = validationObject.productItems[index].pickupPoints.findIndex(item => item.pickupPointId === pickupPoint.pickupPointId)
        validationObject.productItems[index].pickupPoints[matchedIndex]['deleted'] = undefined
      } else {
        // do nothing
      }
    },
    async getL4Details (l3Version) {
      const totalL4Count = this.getItemSkuInfo.itemCount
      const totalPages = Math.ceil(totalL4Count / this.l5PageSize)
      const result = []
      useCommonStore().mutateTextLoader(true)
      for (let i = 0; i < totalPages; i++) {
        const response = await this.getL4ItemList(i)
        result.push(...response.content)
      }
      useCommonStore().mutateTextLoader(false)
      let uniqueItemCount
      let pickupPoints = []
      const pickupPointObj = JSON.parse(JSON.stringify(variantListObj.pickupPointObj))
      if (this.selectedRadioIndex === 0) {
        uniqueItemCount = productDetailsService.updateUniqueL4DataAtTop(result)
      } else {
        uniqueItemCount = productDetailsService.updateMatchedFbbL4DataAtTop(result, this.updatedPickupPointList)
      }
      if (this.selectedRadioIndex === 0) {
        for (let i = 0; i < uniqueItemCount; i++) {
          pickupPoints = []
          if (this.finalSelectedFbbPickupPoints['samePickupPoint'][0].pickupPointId !== validationObject.productItems[i].fbbPickupPointCodes[0]) {
            pickupPoints.push({
              ...pickupPointObj,
              pickupPointName: this.finalSelectedFbbPickupPoints['samePickupPoint'][0].pickupPointName,
              pickupPointId: this.finalSelectedFbbPickupPoints['samePickupPoint'][0].pickupPointId,
              fbbActivated: true,
              newlyAdded: true
            })
            if (validationObject.productItems[i].fbbPickupPointCodes.length) {
              pickupPoints.push({
                ...pickupPointObj,
                pickupPointName: '',
                pickupPointId: validationObject.productItems[i].fbbPickupPointCodes[0],
                fbbActivated: true,
                deleted: true
              })
            }
          }
          let matchedPickupPoints = pickupPoints
          validationObject.productItems[i].isNextPageItem = true
          if (validationObject.productItems[i].fbbPickupPointCodes.length) {
            matchedPickupPoints = pickupPoints.filter(pp => !pp.deleted || (validationObject.productItems[i]['fbbPickupPointCodes'].includes(pp.pickupPointId)))
          }
          validationObject.productItems[i].pickupPoints = JSON.parse(JSON.stringify(matchedPickupPoints))
        }
        for (let i = uniqueItemCount; i < validationObject.productItems.length; i++) {
          const fbbIndex = validationObject.productItems[i].pickupPoints.findIndex(item => item.fbbActivated)
          if (fbbIndex !== -1) {
            if (validationObject.productItems[i].pickupPoints[fbbIndex]['newlyAdded']) {
              validationObject.productItems[i].pickupPoints.splice(fbbIndex, 1)
            } else {
              validationObject.productItems[i].pickupPoints[fbbIndex]['deleted'] = true
            }
          }
          const matchedIndex = validationObject.productItems[i].pickupPoints.findIndex(item => item.pickupPointId === this.finalSelectedFbbPickupPoints.samePickupPoint[0].pickupPointId)
          if (matchedIndex > -1) {
            validationObject.productItems[i].pickupPoints[matchedIndex]['deleted'] = false
          } else if (fbbIndex === -1 && matchedIndex === -1) {
            const ppObj = {
              ...pickupPointObj,
              pickupPointName: '',
              pickupPointId: validationObject.productItems[i].fbbPickupPointCodes[0],
              fbbActivated: true,
              deleted: true
            }
            validationObject.productItems[i].pickupPoints.unshift(JSON.parse(JSON.stringify(ppObj)))
          } else {
            const ppObj = {
              ...pickupPointObj,
              pickupPointName: this.finalSelectedFbbPickupPoints.samePickupPoint[0].pickupPointName,
              pickupPointId: this.finalSelectedFbbPickupPoints.samePickupPoint[0].pickupPointId,
              fbbActivated: true,
              newlyAdded: true
            }
            validationObject.productItems[i].pickupPoints.unshift(JSON.parse(JSON.stringify(ppObj)))
          }
        }
        this.savePickupPointsDataInProductItems()
      } else {
        this.updateDifferentPickupPointsForMoreThan50L4(uniqueItemCount)
      }
      if (!this.isPageChanged) {
        this.closeFbbPickupPointPopup()
        this.$emit('get-l4-items', l3Version)
      }
    },
    updateDifferentPickupPointsForMoreThan50L4 (uniqueItemCount) {
      let pickupPoints = []
      const pickupPointObj = JSON.parse(JSON.stringify(variantListObj.pickupPointObj))
      for (let i = 0; i < uniqueItemCount; i++) {
        if (this.updatedPickupPointList[validationObject.productItems[i].itemSku]) {
          if (this.updatedPickupPointList[validationObject.productItems[i].itemSku].pickupPointCode !== 'No FBB') {
            pickupPoints.push({
              ...pickupPointObj,
              pickupPointName: '',
              pickupPointId: this.updatedPickupPointList[validationObject.productItems[i].itemSku].pickupPointCode,
              fbbActivated: true,
              newlyAdded: true
            })
          }
          if (validationObject.productItems[i].fbbPickupPointCodes.length) {
            pickupPoints.push({
              ...pickupPointObj,
              pickupPointName: '',
              pickupPointId: validationObject.productItems[i].fbbPickupPointCodes[0],
              fbbActivated: true,
              deleted: true
            })
          }
        }
        let matchedPickupPoints = pickupPoints
        validationObject.productItems[i].isNextPageItem = true
        if (validationObject.productItems[i]['fbbPickupPointCodes'].length) {
          matchedPickupPoints = pickupPoints.filter(pp => !pp.deleted || (validationObject.productItems[i]['fbbPickupPointCodes'].includes(pp.pickupPointId)))
        }
        validationObject.productItems[i].pickupPoints = JSON.parse(JSON.stringify(matchedPickupPoints))
        pickupPoints = []
      }
      for (let i = uniqueItemCount; i < validationObject.productItems.length; i++) {
        if (this.updatedPickupPointList[validationObject.productItems[i].itemSku]) {
          const fbbIndex = validationObject.productItems[i].pickupPoints.findIndex(item => item.fbbActivated)
          if (fbbIndex !== -1) {
            if (validationObject.productItems[i].pickupPoints[fbbIndex]['newlyAdded']) {
              validationObject.productItems[i].pickupPoints.splice(0, 1)
            } else {
              validationObject.productItems[i].pickupPoints[fbbIndex]['deleted'] = validationObject.productItems[i].pickupPoints[fbbIndex].fbbActivated
            }
          }
          if (fbbIndex === -1 || this.updatedPickupPointList[validationObject.productItems[i].itemSku]['pickupPointCode'] !== 'No FBB') {
            const matchedIndex = validationObject.productItems[i].pickupPoints.findIndex(item => item.pickupPointId === this.updatedPickupPointList[validationObject.productItems[i].itemSku].pickupPointCode)
            if (matchedIndex === -1) {
              validationObject.productItems[i].pickupPoints.unshift({
                ...pickupPointObj,
                pickupPointName: '',
                pickupPointId: this.updatedPickupPointList[validationObject.productItems[i].itemSku].pickupPointCode,
                fbbActivated: true,
                newlyAdded: true
              })
            } else {
              const newlyAddedIndex = validationObject.productItems[i].pickupPoints.findIndex(item => item.newlyAdded && item.fbbActivated)
              const deletedIndex = validationObject.productItems[i].pickupPoints.findIndex(item => item.deleted && item.fbbActivated)
              if (newlyAddedIndex !== -1) {
                validationObject.productItems[i].pickupPoints.splice(newlyAddedIndex, 1)
              }
              if (deletedIndex !== -1) {
                validationObject.productItems[i].pickupPoints[deletedIndex].deleted = false
              }
            }
          }
        }
      }
    },
    getL4ItemList (page) {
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
    updateFbbPickupPointItem (itemPickupPoint, pickupPoint, index) {
      validationObject.productItems[index]['itemUpdated'] = true
      validationObject.productItems[index]['markDefaultAddress'] = pickupPoint.defaultAddress
      if (this.pageName !== 'edit' && (itemPickupPoint['fbbActivated'] || itemPickupPoint.pickupPointId === null)) {
        itemPickupPoint['pickupPointUpdated'] = true
        itemPickupPoint['fbbActivated'] = pickupPoint.fbbActivated
        itemPickupPoint['pickupPointId'] = pickupPoint.pickupPointId
        itemPickupPoint['pickupPointName'] = pickupPoint.pickupPointName
      } else {
        validationObject.productItems[index]['pickupPointUpdated'] = true
        validationObject.productItems[index]['fbbActivated'] = pickupPoint.fbbActivated
        validationObject.productItems[index]['pickupPointId'] = pickupPoint.pickupPointId
        validationObject.productItems[index]['pickupPointName'] = pickupPoint.pickupPointName
      }
    },
    setPageData () {
      if (this.pageNum <= Math.ceil(this.fbbPickupPointDetails.metadata.totalItems / this.pickupPointParams.size)) {
        this.pageData.startIndex = this.pickupPointParams.size * (this.pageNum - 1)
        this.pageData.endIndex = (this.pickupPointParams.size * this.pageNum)
        this.itemAndPickupPointInfo = JSON.parse(JSON.stringify(this.itemAndPickupPointInfo))
      }
    },
    updatePickupPoint (data) {
      if (!this.fbbPickupPointDetails.content.length || this.selectedRadioIndex === 0) {
        this.selectedPickupPointCode = data.pickupPoint.code
        this.finalSelectedFbbPickupPoints['samePickupPoint'][0] = {
          pickupPointId: data.pickupPoint.code,
          pickupPointName: data.pickupPoint.name,
          defaultAddress: data.isMarkedDefault,
          fbbActivated: true
        }
      } else if (this.fbbPickupPointDetails.content.length && this.selectedRadioIndex === 1) {
        this.finalSelectedFbbPickupPoints['differentPickupPoint'][data.index] = {
          pickupPointId: data.pickupPoint.code,
          pickupPointName: data.pickupPoint.name,
          defaultAddress: data.isMarkedDefault,
          itemSku: data.itemSku,
          fbbActivated: true
        }
        this.itemAndPickupPointInfo[data.index]['pickupPoint'] = data.pickupPoint.code
      } else {
        // Nothing
      }
      if (data.itemSku) {
        const originalPickupPoint = this.fbbPickupPointDetails.content.find(location => location.itemSku === data.itemSku)
        const changedPickupPoint = JSON.parse(JSON.stringify(originalPickupPoint || {}))
        if (Object.keys(changedPickupPoint).length) {
          changedPickupPoint.pickupPointCode = data.pickupPoint.code
        }
        this.addToUpdatedPickupPoints(changedPickupPoint, originalPickupPoint)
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
    getPickupPointInfo (requestData) {
      this.$emit('get-pickup-point-list', requestData)
    },
    changePage (pageNo) {
      if (this.pageName === 'edit') {
        if (Object.keys(this.updatedPickupPointList).length) {
          this.currentPage = pageNo
          this.isPageChanged = true
          this.saveWarehouseLocations()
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
    getPaginatedData () {
      this.updatedPickupPointList = {}
      this.isPageChanged = false
      this.$emit('get-pickup-point-item-mapping', this.pageNum)
    }
  },
  components: {
    BliRadio,
    BliButton,
    BliTable,
    BliBanner,
    BliPagination,
    FbbPickupPointDropdown,
    DlsDialogBox
  }
}
