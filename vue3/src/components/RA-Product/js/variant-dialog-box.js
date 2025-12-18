import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {flow2Store} from '@vue3/store/module/flow2-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'

import BliField from '@blibli/blue.field/dist/field/blue/Field'
import BliSearchBar from '@blibli/blue.search-bar/dist/search-bar/blue/SearchBar'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliSwitch from '@blibli/blue.switch/dist/switch/blue/Switch'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import BliIconSiChevronUp from '@blibli/blue-dls-library-icon/dist/ChevronUp'
import BliIconSiCross from '@blibli/blue-dls-library-icon/dist/Cross'
import BliIconSiChevronDown from '@blibli/blue-dls-library-icon/dist/ChevronDown'
import BliIconSiSearch from '@blibli/blue-dls-library-icon/dist/Search'
import BliIconSiPlus from '@blibli/blue-dls-library-icon/dist/Plus'
import BliRadio from '@blibli/blue.radio/dist/radio/blue/Radio'
import BliLists from '@blibli/blue.lists/dist/lists/blue/Lists'
import BliList from '@blibli/blue.lists/dist/lists/blue/List'
import BliDropdown from '@blibli/blue.dropdown/dist/dropdown/blue/Dropdown'
import BliDropdownTrigger from '@blibli/blue.dropdown/dist/dropdown/blue/DropdownTrigger'
import SellerPenaltyBanner from '@vue3/components/common/SellerPenaltyBanner'

import formTrackerData from '@vue3/utils/form-trackers-data.js'
import calculateProductScoring from '@vue3/utils/product-scoring/calculate-product-score-service'
import productScoringRules from '@vue3/app-constants/product-scoring-rules.js'
import commonActions from '@vue3/utils/common-actions.js'
import varientListObj from '@vue3/app-constants/variant-list-obj.js'
import distributionObject from '@vue3/app-constants/distribution-object.js'
import familyColorObj from '@vue3/app-constants/family-color-palette.js'
import validationObj from '@vue3/app-constants/validation-object'
import DlsDialogBox from '@vue3/components/common/DLSDialogBox'
import productConstants from '@vue3/app-constants/ra-product-constants'
import ClickOutside from '@vue3/directives/click-outside.js'
import commonService from '@vue3/utils/common-service'

export default {
  name: 'VariantDialogBox',
  props: ['previouslySelectedVariant', 'defaultShippingConfig', 'currentPageVariantItemMap', 'pageName', 'previouslyAddedVariants', 'familyColorGroupMapPropData'],
  data () {
    return {
      showListIndex: null,
      visibleModal: true,
      colorFamilyKey: '',
      familyColorValues: familyColorObj.familyColorPalette,
      searchStr: {},
      allAttrValues: {},
      familyColorAttrCode: {},
      seletedAttrValues: {},
      selectedColorFamily: {},
      colorValidationObj: {},
      definingMandatoryObj: {},
      productItemAttributes: [],
      getProductItemAttributesList: [],
      variantList: [],
      variantsNameList: [],
      dialogData: {},
      isDialogBoxOpen: false,
      isVariantRegenerate: false,
      refreshVariantObj: 0,
      newlyAddedVariantsforWarehouseMerchantInEdit: {},
      deletedAttributeValueMap: {},
      existingAttrValues: [],
      deletedAttributesMap: {},
      showWarningTickerOnVariantCombinationUpdate: false,
      updateSelectedColorFamilyDebounceFn: '',
      familyColorGroupMap: JSON.parse(JSON.stringify(this.familyColorGroupMapPropData)),
      isDelAttrOrValThere: false,
      isValueTypeChanged: false,
      isWareHouseWarningCheckBoxChecked: false,
      isWarehouseStockPresent: false, // this we are using to disable all the actions in dialog box
      isWarehouseStockPresentForMoreThan50L5s: false, // this we will be using for more than 50 L5s in edit
      isValidSizeType: true,
      dropdownActive: [],
      attributeErrorList: new Set(),
      updatedVariantList: [] // this we are using to compare current variants with the existing variants in case more of than 50 L5's for edit case
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getBusinessPartner', 'getFeatureSwitchData', 'getPickupPointList', 'getLanguageKey']),
    ...mapState(productDetailStore, ['getItemSkuInfo', 'getL5Variants', 'getItemBasicDetailsByProductSkuItemsMap', 'getDefaultPickupPointsForEditToAddInNewVariant', 'getWarehousePickupPointData']),
    ...mapState(flow1Store, ['getProductItemAttributes', 'getAttrAllValues', 'getVariantList', 'getColorValidationObj', 'getSelectedAttrValues', 'getSelectedColorFamily',
      'getFamilyColorAttrCode', 'getDefiningAttributeValidationObj', 'getCategoryData', 'getIsSizeAttributeError']),
    ...mapState(flow2Store, ['getSizeTypeNotSelectedError']),
    isWarehouseMerchant () {
      return (this.getBusinessPartner.company && this.getBusinessPartner.company.inventoryFulfillment === 'BL')
    },
    isInternalDeletedPresent () {
      return this.pageName === 'edit' && !!(Object.keys(this.deletedAttributeValueMap).length || Object.keys(this.deletedAttributesMap).length)
    },
    isDeletedValuePresent () {
      return this.pageName === 'edit' && Object.keys(this.deletedAttributeValueMap).length > 1
    },
    isDeletedAttrPresent () {
      return this.pageName === 'edit' && Object.keys(this.deletedAttributesMap).length > 1
    },
    isSaveDisable () {
      for (let i = 0; i < this.productItemAttributes.length; i++) {
        if (this.productItemAttributes[i].selected && this.seletedAttrValues[this.productItemAttributes[i].attributeCode] &&
          this.seletedAttrValues[this.productItemAttributes[i].attributeCode].values && !this.seletedAttrValues[this.productItemAttributes[i].attributeCode].values.length) {
          return true
        }
      }
    },
    isDropdownActive() {
      return this.dropdownActive.some(active => active)
    },
    showSizeAttributeError () {
      return this.getIsSizeAttributeError && commonService.showSizeAttributeError(this.seletedAttrValues)
    },
    checkAccessiblityBasedOnPageName () {
      return !commonActions.checkAccessiblityBasedOnPageName(this.pageName, 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA')
    },
    isSellerHavingPenaltyPhase2 () {
      return commonActions.isSellerHavingPenaltyPhase2()
    }
  },
  watch: {
    getCategoryChangeFlag: {
      handler (newVal, oldVal) {
        // When category changes with different variant attributes, reinitialize only in non-edit flows
        // In edit mode, keep existing selections as is
        if (newVal && !oldVal && this.pageName !== 'edit' && this.visibleModal) {
          this.$nextTick(() => {
            this.init()
          })
        }
      },
      immediate: false
    },
  },
  created () {
    this.init()
    if (this.pageName === 'edit') {
      if (this.isWarehouseMerchant && Object.keys(this.previouslyAddedVariants).length) {
        this.newlyAddedVariantsforWarehouseMerchantInEdit = this.previouslyAddedVariants
      }
      this.attrOrAttrValDelByBlibli()
      // in edit case, if no family color values are there, then those should be in the start, for that calling the below method
    }
    if (this.pageName !== 'flow1') {
      if (this.familyColorGroupMap && this.familyColorGroupMap['No family color']) {
        this.reArrangeFamilyColorGroupMap()
      }
    }
    this.updateSelectedColorFamilyDebounceFn = commonActions.debounce(this.updateSelectedColorFamily, 700)
  },
  mounted () {
    this.triggerSizeAttributeDropdown()
  },
  methods: {
    triggerSizeAttributeDropdown () {
      if (this.pageName === 'edit' && this.productItemAttributes.length) {
        const definingSelectedAttr = this.productItemAttributes.filter(attr => attr.attributeType === 'DEFINING_ATTRIBUTE' && attr.selected)
        for (let i = 0; i < definingSelectedAttr.length; i++) {
          try {
            const attrIndex = this.productItemAttributes.findIndex(attr => (attr.attributeType === 'DEFINING_ATTRIBUTE' && attr.selected && definingSelectedAttr[i].attributeCode === attr.attributeCode))
            this.$refs[`devDropdownFloat${attrIndex}`][0].toggleActiveStatus()
            setTimeout(() => {
              this.$refs[`devDropdownFloat${attrIndex}`][0].close()
            })
          } catch (e) {
            console.error('Error in variant-dialog-box - triggerSizeAttributeDropdown ', e)
          }
        }
      }
    },
    attrOrAttrValDelByBlibli () {
      this.existingAttrValues = []
      for (const key in this.getAttrAllValues) {
        for (let i = 0; i < this.getAttrAllValues[key].length; i++) {
          this.existingAttrValues.push(`${key}_${this.getAttrAllValues[key][i].value}`)
        }
      }
      const existingAttrCodes = []
      for (let i = 0; i < flow1Store().getCategoryData.categoryAttributes?.length; i++) {
        if (this.getCategoryData.categoryAttributes[i].variantCreation) {
          // removed if check because it contains one attribute code only once in categories api
          existingAttrCodes.push(this.getCategoryData.categoryAttributes[i].attributeCode)
        }
      }
      for (let j = 0; j < this.getItemSkuInfo.attributes?.length; j++) {
        if (this.getItemSkuInfo.attributes[j].variantCreation) {
          if (!existingAttrCodes.includes(this.getItemSkuInfo.attributes[j].attributeCode)) {
            if (!this.deletedAttributesMap[this.getItemSkuInfo.attributes[j].attributeCode]) {
              this.deletedAttributesMap[this.getItemSkuInfo.attributes[j].attributeCode] = []
            }
            this.deletedAttributesMap[this.getItemSkuInfo.attributes[j].attributeCode].push(this.getItemSkuInfo.attributes[j])
          } else {
            if (!this.existingAttrValues.includes(`${this.getItemSkuInfo.attributes[j].attributeCode}_${this.getItemSkuInfo.attributes[j].values[0]}`) &&
              this.getItemSkuInfo.attributes[j].attributeType === 'DEFINING_ATTRIBUTE') {
              if (!this.deletedAttributeValueMap[this.getItemSkuInfo.attributes[j].attributeCode]) {
                this.deletedAttributeValueMap[this.getItemSkuInfo.attributes[j].attributeCode] = []
              }
              this.deletedAttributeValueMap[this.getItemSkuInfo.attributes[j].attributeCode].push(this.getItemSkuInfo.attributes[j])
            }
          }
        }
      }
      this.removeDeletedAttributeFromView()
      this.setWarehouseStockPresentFlag()
    },
    removeDeletedAttributeFromView () {
      const deletedAttrKeys = Object.keys(this.deletedAttributesMap)
      if (deletedAttrKeys.length) {
        const firstDeletedAttr = this.deletedAttributesMap[deletedAttrKeys[0]]
        if (this.seletedAttrValues[firstDeletedAttr[0].attributeCode] && !this.seletedAttrValues[firstDeletedAttr[0].attributeCode].values.length) {
          this.deletedAttributesMap = {}
        }
      }
      const deletedAttributeValueMapKeys = Object.keys(this.deletedAttributeValueMap)
      if (deletedAttributeValueMapKeys.length) {
        const firstDeletedAttrValue = this.deletedAttributeValueMap[deletedAttributeValueMapKeys[0]]
        if (this.seletedAttrValues[firstDeletedAttrValue[0].attributeCode] && !this.seletedAttrValues[firstDeletedAttrValue[0].attributeCode].values.includes(firstDeletedAttrValue[0].values[0])) {
          this.deletedAttributeValueMap = {}
        }
      }
    },
    isDisableSizeAttrDropdown (attr) {
      return (this.pageName!=='flow1' && this.isSizeTypeNotSelected(attr)) || this.isWarehouseStockPresent
    },
    isSizeTypeNotSelected (attr) {
      return !!(this.getFeatureSwitchData.sizeChartPhase1 && attr.sizeAttribute && attr.valueTypes.length && attr.selected && !this.seletedAttrValues[attr.attributeCode].selectedSizeTypeValue
      && this.getSizeValueTypes(attr).length)
    },
    isSizeTypeErrorPresent (attr) {
      const isError = this.getSizeTypeNotSelectedError && this.isSizeTypeNotSelected(attr)
      if (isError) {
        this.attributeErrorList.add(attr.attributeCode)
      } else {
        this.attributeErrorList.delete(attr.attributeCode)
      }
      return isError
    },
    showAttrList (attrCode, index) {
      this.selectedAttrCode = attrCode
      this.showListIndex = index
    },
    hideAttrList () {
      this.searchStr[this.selectedAttrCode] = ''
      this.selectedAttrCode = null
      this.showListIndex = null
    },
    clearSearchText (attributeCode) {
      this.searchStr[attributeCode] = ''
      this.colorValidationObj[attributeCode].isValid = true
      this.colorValidationObj[attributeCode].value = '-'
    },
    resetVariantDataOnCategoryChange (clearValidationObj = false) {
      if (clearValidationObj) {
        validationObj.productItems = []
        validationObj.mobileProductItems = []
        distributionObject.distributionData.distributionItemMap = {}
      }
      flow1Store().mutateVariantList([])
      this.variantList = []
      this.variantsNameList = []
      this.seletedAttrValues = {}
      flow1Store().mutateSelectedAttrValues({})
      this.definingMandatoryObj = {}
      flow1Store().mutateDefiningValidationObj({})
      this.selectedColorFamily = {}
      flow1Store().mutateSelectedColorFamily({})
      this.deletedAttributeValueMap = {}
      this.deletedAttributesMap = {}
      this.newlyAddedVariantsforWarehouseMerchantInEdit = {}
      this.isDelAttrOrValThere = false
      for (let i = 0; i < this.getProductItemAttributesList.length; i++) {
        this.getProductItemAttributesList[i].selected = this.getProductItemAttributesList[i].mandatory || false
      }
      // Initialize selected attribute values only for new category's attributes (all empty)
      for (let i = 0; i < flow1Store().getProductItemAttributes.length; i++) {
        if (flow1Store().getProductItemAttributes[i].name === 'Family Colour') {
          this.familyColorAttrCode = flow1Store().getProductItemAttributes[i].attributeCode
        } else {
          this.seletedAttrValues[flow1Store().getProductItemAttributes[i].attributeCode] = {
            values: [],
            attrCode: flow1Store().getProductItemAttributes[i].attributeCode,
            name: flow1Store().getProductItemAttributes[i].name
          }
        }
      }
      flow1Store().mutateSelectedAttrValues(JSON.parse(JSON.stringify(this.seletedAttrValues)))
      this.allAttrValues = JSON.parse(JSON.stringify(this.getAttrAllValues))
      this.createColorValidationObj()
    },
    init () {
      this.getProductItemAttributesList = JSON.parse(JSON.stringify(flow1Store().getProductItemAttributes))
      this.definingMandatoryObj = JSON.parse(JSON.stringify(this.getDefiningAttributeValidationObj)) || {}
      this.getProductItemAttributesList = this.getProductItemAttributesList.filter(attr => attr.name !== 'Family Colour')
      if (this.getCategoryChangeFlag && this.pageName === 'edit' && this.getFeatureSwitchData.brandAndCategoryEditFromExternalEnabled) {
        this.resetVariantDataOnCategoryChange(true)
      } else {
        this.seletedAttrValues = JSON.parse(JSON.stringify(flow1Store().getSelectedAttrValues))
        this.variantList = JSON.parse(JSON.stringify(flow1Store().getVariantList))
        this.variantsNameList = flow1Store().getVariantList.map(variant => variant.generatedItemName)
        this.verifySelectedAttribute()
        this.selectedColorFamily = JSON.parse(JSON.stringify(this.getSelectedColorFamily))
        this.allAttrValues = JSON.parse(JSON.stringify(this.getAttrAllValues))
        this.createColorValidationObj()
        if (Object.keys(this.seletedAttrValues).length === 0 && this.seletedAttrValues.constructor === Object) {
          for (let i = 0; i < flow1Store().getProductItemAttributes.length; i++) {
            if (flow1Store().getProductItemAttributes[i].name === 'Family Colour') {
              this.familyColorAttrCode = flow1Store().getProductItemAttributes[i].attributeCode
            } else {
              this.seletedAttrValues[flow1Store().getProductItemAttributes[i].attributeCode] = {}
              this.seletedAttrValues[flow1Store().getProductItemAttributes[i].attributeCode].values = []
              this.seletedAttrValues[flow1Store().getProductItemAttributes[i].attributeCode].attrCode = this.getProductItemAttributes[i].attributeCode
              this.seletedAttrValues[flow1Store().getProductItemAttributes[i].attributeCode].name = this.getProductItemAttributes[i].name
            }
          }
        } else {
          for (let i = 0; i < flow1Store().getProductItemAttributes.length; i++) {
            if (flow1Store().getProductItemAttributes[i].name === 'Family Colour') {
              this.familyColorAttrCode = flow1Store().getProductItemAttributes[i].attributeCode
            } else if (!this.seletedAttrValues[flow1Store().getProductItemAttributes[i].attributeCode] && this.pageName === 'edit' && this.getFeatureSwitchData.brandAndCategoryEditFromExternalEnabled) {
              // Initialize new attributes when category changes
              this.seletedAttrValues[flow1Store().getProductItemAttributes[i].attributeCode] = {
                values: [],
                attrCode: flow1Store().getProductItemAttributes[i].attributeCode,
                name: flow1Store().getProductItemAttributes[i].name
              }
            }
          }
        }
      }
      this.setDefiningAttribute()
      if (this.getFeatureSwitchData.sizeChartPhase1) {
        this.setSizeTypeValue()
      }
      this.setWarehouseStockPresentFlag()
    },
    setWarehouseStockPresentFlag () {
      this.isWarehouseStockPresent = this.isWarehouseStockPresentForMoreThan50L5s || (!!this.getWarehousePickupPointData.length && this.isInternalDeletedPresent)
    },
    isAttrContainsWHStock (attributeCode, attrvalue) {
      const isWarehouseStockPresent = this.getWarehousePickupPointData.some(data => data.attributesMap[attributeCode] === attrvalue)
      return this.pageName === 'edit' && (this.isWarehouseStockPresent || isWarehouseStockPresent)
    },
    isAttrContainsWHStockByAttrCode (attributeCode) {
      return this.isWarehouseStockPresent || this.getWarehousePickupPointData.find(data => data.attributesMap[attributeCode])
    },
    isValueDisabled (attr, value) {
      return this.pageName === 'edit' && (
        (!this.existingAttrValues.includes(`${attr.attributeCode}_${value}`) 
          && attr.attributeType === 'DEFINING_ATTRIBUTE')
        || this.isAttrContainsWHStock(attr.attributeCode, value) || (this.checkAccessiblityBasedOnPageName && this.seletedAttrValues[attr.attributeCode]?.values?.length === 1))
    },
    setSizeTypeValue () {
      if (this.pageName === 'flow1') {
        const sizeAttrs = this.getProductItemAttributesList.filter(itemAttr => itemAttr.sizeAttribute
          && itemAttr.valueTypes.length)
        for (let i = 0; i < sizeAttrs.length; i++) {
          if (sizeAttrs[i].attributeCode === this.seletedAttrValues[sizeAttrs[i].attributeCode]?.attrCode
              && !this.seletedAttrValues[sizeAttrs[i].attributeCode]?.selectedSizeTypeValue) {
            this.seletedAttrValues[sizeAttrs[i].attributeCode].selectedSizeTypeValue = sizeAttrs[i].valueTypes[0]
          }
        }
      }
    },
    setDefiningAttribute () {
      this.productItemAttributes = []
      const getDefiningAttributeValidationObj = this.definingMandatoryObj
      // If category changed and NOT in edit mode, ensure all non-mandatory attributes are deselected
      const isCategoryChangeReset = this.getCategoryChangeFlag && this.pageName !== 'edit'
      for (let i = 0; i < this.getProductItemAttributesList.length; i++) {
        this.productItemAttributes.push(this.getProductItemAttributesList[i])
        if (this.getProductItemAttributesList[i].mandatory) {
          this.getProductItemAttributesList[i].selected = true
          let value = []
          if (getDefiningAttributeValidationObj &&
            getDefiningAttributeValidationObj[this.getProductItemAttributesList[i].attributeCode] &&
            getDefiningAttributeValidationObj[this.getProductItemAttributesList[i].attributeCode].value.length) {
            value = getDefiningAttributeValidationObj[this.getProductItemAttributesList[i].attributeCode].value
          }
          this.definingMandatoryObj[this.getProductItemAttributesList[i].attributeCode] = {
            value,
            isValid: true,
            name: this.getProductItemAttributesList[i].attributeCode
          }
        } else {
          // For non-mandatory attributes: if category changed in non-edit mode, always set to not selected
          // Otherwise (including edit mode), keep existing selection state
          if (isCategoryChangeReset) {
            this.getProductItemAttributesList[i].selected = false
          } else if (this.getProductItemAttributesList[i].name &&
              this.seletedAttrValues[this.getProductItemAttributesList[i].attributeCode] &&
              this.seletedAttrValues[this.getProductItemAttributesList[i].attributeCode]['values'].length) {
            this.getProductItemAttributesList[i].selected = true
          } else {
            this.getProductItemAttributesList[i].selected = false
          }
        }
      }
      this.setDefiningValidationObj(getDefiningAttributeValidationObj)
    },
    setDefiningValidationObj (definingAttributeValidationObj) {
      let getDefiningAttributeValidationObj = definingAttributeValidationObj
      if (!this.$route.query.productSKU || this.getCategoryChangeFlag) {
        getDefiningAttributeValidationObj = this.definingMandatoryObj
        const onlyVariantAttributes = this.getProductItemAttributesList.filter(attr =>
          attr.attributeType !== 'PREDEFINED_ATTRIBUTE'
        )
        if (productScoringRules.productScoringConsideredRules['VARIANT_CREATING_RULE']) {
          productScoringRules.productScoringConsideredRules['VARIANT_CREATING_RULE'].allAttr = onlyVariantAttributes
        }
      }
      if (Object.keys(getDefiningAttributeValidationObj).length) {
        this.definingMandatoryObj = getDefiningAttributeValidationObj
      }
      this.createVariant()
    },
    closeDelDialogBox ({data: actionData, checkboxSelected, type}) {
      this.isDialogBoxOpen = false
      if (type === 'confirm') {
        this.isDelAttrOrValThere = true
        for (const key in this.deletedAttributeValueMap) {
          for (let i = 0; i < this.deletedAttributeValueMap[key].length; i++) {
            const attributeCode = this.deletedAttributeValueMap[key][i].attributeCode
            const value = this.deletedAttributeValueMap[key][i].values[0]
            if (!this.isAttrContainsWHStock(attributeCode, value)) {
              this.removeSelectedAttrValue(this.deletedAttributeValueMap[key][i].attributeName, this.deletedAttributeValueMap[key][i].values[0],
                this.deletedAttributeValueMap[key][i].attributeCode, undefined, actionData.data.isDeleteSelectedValue)
            }
          }
        }
        for (const key in this.deletedAttributesMap) {
          for (let i = 0; i < this.deletedAttributesMap[key].length; i++) {
            const attributeCode = this.deletedAttributesMap[key][i].attributeCode
            const value = this.deletedAttributesMap[key][i].values[0]
            if (!this.isAttrContainsWHStock(attributeCode, value)) {
              this.removeSelectedAttribute(this.deletedAttributesMap[key][i])
            }
          }
        }
        this.deletedAttributesMap = {}
        switch (actionData.key) {
          case 'attribute-update':
            this.updateProductItemAttributes(actionData.data)
            break
          case 'remove-attribute-value':
            this.showWareHouseMerchantWarningPopUp(actionData.data.attrName, actionData.data.value, actionData.data.attributeCode, actionData.data.isWarningTicker, undefined, actionData.data.isDeleteSelectedValue)
            break
          case 'add-attribute-value':
            this.addNewVariantValue(actionData.data.value, actionData.data.name, actionData.data.attributeCode, actionData.data.familyColor)
            break
          case 'select-unselect-attribute-value':
            if (!this.seletedAttrValues[actionData.data.attributeCode].values.includes(actionData.data.attrValue) && this.isWarehouseMerchant) {
              // we are pushing the value again because in validateDefiningAttr method we are splicing the value, without the confirmation of the warehouse popup
              this.seletedAttrValues[actionData.data.attributeCode].values.push(actionData.data.attrValue)
              this.showWareHouseMerchantWarningPopUp(actionData.data.attrName, actionData.data.attrValue, actionData.data.attributeCode, !actionData.data.event.target.checked, actionData.data.event.target, actionData.data.isDeleteSelectedValue)
            } else {
              // need event paramter if, internal deleted values are there and then we user uncheck any warna value form dropdown in edit variant popup, then we have to remove that from familyColorGroupMap, for that we need event to know unchecked or checked
              this.createVariant(actionData.data.event, actionData.data.attrValue, actionData.data.attrName, actionData.data.attributeCode)
            }
            break
          default: break
        }
        this.deletedAttributeValueMap = {}
      } else {
        switch (actionData.key) {
          case 'attribute-update':
            // Find the actual attribute in the array and toggle it
            const attrIndex = this.getProductItemAttributesList.findIndex(
              attr => attr.attributeCode === actionData.data.attributeCode
            )
            if (attrIndex !== -1) {
              this.getProductItemAttributesList[attrIndex].selected = !this.getProductItemAttributesList[attrIndex].selected
            }
            break
          case 'select-unselect-attribute-value':
            if (this.seletedAttrValues[actionData.data.attributeCode].values.includes(actionData.data.attrValue)) {
              this.seletedAttrValues[actionData.data.attributeCode].values.splice(
                this.seletedAttrValues[actionData.data.attributeCode].values.indexOf(actionData.data.attrValue), 1)
            } else {
              this.seletedAttrValues[actionData.data.attributeCode].values.push(actionData.data.attrValue)
            }
            break
          default: break
        }
      }
    },
    removeDeletedAttrValByBlibli (data, key) {
      this.dialogData = {
        type: 'alert',
        title: this.$t('ra_product.warning_popup_internal_del_variants_title'),
        text: this.$t('ra_product.warning_popup_internal_del_variants_text'),
        cancelButtonText: this.$t('product-listing.cancel'),
        confirmButtonText: this.$t('product-listing.delete'),
        confirmAction: this.closeDelDialogBox,
        data: {data, key}
      }
      this.isDialogBoxOpen = true
    },
    async createVariantWithNewValues (event, attrValue, attrName, attributeCode) {
      // need event paramter if, internal deleted values are there and then we user uncheck any warna value form dropdown in edit variant popup, then we have to remove that from familyColorGroupMap, for that we need event to know unchecked or checked
      await this.$nextTick()
      if (this.isInternalDeletedPresent) {
        this.removeDeletedAttrValByBlibli({event, attrValue, attrName, attributeCode, isDeleteSelectedValue: true}, 'select-unselect-attribute-value')
      } else {
        //Removed for SHEN-23298
        // if (event.target && !event.target.checked) {
          if (!this.seletedAttrValues[attributeCode]?.values.includes(attrValue)) {
          //   // we are pushing the value again because in validateDefiningAttr method we are splicing the value, without the confirmation of the warehouse popup
          //   this.seletedAttrValues[attributeCode]?.values.push(attrValue)
          this.showWareHouseMerchantWarningPopUp(attrName, attrValue, attributeCode, !event?.target?.checked, event?.target)
          }
        // }
        this.createVariant(event, attrValue, attrName, attributeCode)
      }
    },
    // this method is used to remove the value from the familyGroupMap
    updateFamilyColorGroupMap (attrValue) {
      for (const key in this.familyColorGroupMap) {
        if (this.familyColorGroupMap[key].includes(attrValue)) {
          const indexVal = this.familyColorGroupMap[key].indexOf(attrValue)
          this.familyColorGroupMap[key].splice(indexVal, 1)
          if (!this.familyColorGroupMap[key].length) {
            delete this.familyColorGroupMap[key]
          }
        }
      }
    },
    warehouseMerchantExistingValuesDisabled (name, value, code) {
      return this.pageName === 'edit' && this.isWarehouseMerchant && this.seletedAttrValues[code]?.values?.includes(value) && (!this.newlyAddedVariantsforWarehouseMerchantInEdit[name] ||
        (this.newlyAddedVariantsforWarehouseMerchantInEdit[name] && !this.newlyAddedVariantsforWarehouseMerchantInEdit[name].values.includes(value)))
    },
    createVariant (event, attrValue, attrName, attributeCode, familyColor, isFamilyColorUpdate) {
      if (attrName === 'Warna') {
        this.updateSelectedColorFamily(attrValue, familyColor, isFamilyColorUpdate)
        if (event && !event.target.checked) {
          this.updateFamilyColorGroupMap(attrValue)
        }
      }
      if (this.isWarehouseMerchant && this.pageName === 'edit') {
        if (!this.newlyAddedVariantsforWarehouseMerchantInEdit.hasOwnProperty(attrName)) {
          this.newlyAddedVariantsforWarehouseMerchantInEdit[attrName] = {
            'values': []
          }
        }
        this.newlyAddedVariantsforWarehouseMerchantInEdit[attrName].values.push(attrValue)
      }
      if (!Object.keys(this.definingMandatoryObj).length || this.validateVariant()) {
        const selectedValueArr = []
        const keys = Object.keys(this.seletedAttrValues)
        for (let i = 0; i < keys.length; i++) {
          selectedValueArr.push(
            this.generateCartesianProductData(this.seletedAttrValues[keys[i]].name, this.seletedAttrValues[keys[i]])
          )
        }
        const varientdata = commonActions.cartesianProduct(selectedValueArr)
        this.generateVarientList(varientdata)
        if (attributeCode && attrName) {
          formTrackerData.flow1('f1-s3-add-varient', 'step3', 'add-varient', null, [{id: '', 'cd_4': this.getCreateProductId}])
        }
      } else {
        this.variantList = []
        if (!attributeCode && attrName) {
          formTrackerData.flow1('f1-s3-remove-varient', 'step3', 'remove-varient', null, [{id: '', 'cd_4': this.getCreateProductId}])
        }
      }
      this.setSizeTypeValue()
      this.refreshVariantObj++
    },
    checkCalculateProductScore () {
      if ((!this.$route.query.productSKU || this.getCategoryChangeFlag)) {
        this.calculateProductScore()
      }
    },
    calculateProductScore () {
      if (!validationObj.productItems.length) {
        calculateProductScoring.generateProductScore('eanupc', {'validUpcCounter': 0, 'totalVariants': 0})
      } else {
        if (Object.keys(this.definingMandatoryObj).length) {
          calculateProductScoring.generateProductScore('variantAttr', true)
        } else {
          let selectedDefiningAttrValue = false
          for (const attr in this.seletedAttrValues) {
            selectedDefiningAttrValue = !!this.seletedAttrValues[attr].values.length
            if (selectedDefiningAttrValue) {
              break
            }
          }
          this.calculateVariantAttrScoring(selectedDefiningAttrValue)
        }
      }
      this.calculateVariantImageScore()
    },
    calculateVariantAttrScoring (selectedDefiningAttrValue) {
      if (selectedDefiningAttrValue) {
        calculateProductScoring.generateProductScore('variantAttr', true)
      } else {
        calculateProductScoring.generateProductScore('variantAttr', false)
      }
    },
    calculateVariantImageScore () {
      if (validationObj.productItems.length > 1) {
        calculateProductScoring.generateProductScore('multiVariantImages', validationObj.productItems)
      } else {
        calculateProductScoring.generateProductScore('singleVariantImages', validationObj.productItems)
      }
    },
    validateDefiningAttr (event, value, attributeCode) {
      if (this.definingMandatoryObj[attributeCode]) {
        if (this.seletedAttrValues[attributeCode]?.values?.includes(value)) {
          this.definingMandatoryObj[attributeCode] = {
            isValid: true,
            value: [...this.definingMandatoryObj[attributeCode].value, value],
            name: attributeCode
          }
        } else {
          this.definingMandatoryObj[attributeCode].value?.splice(0, 1)
          this.definingMandatoryObj[attributeCode] = {
            isValid: true,
            value: this.definingMandatoryObj[attributeCode].value,
            name: attributeCode
          }
          if (!this.definingMandatoryObj[attributeCode].value?.length) {
            this.definingMandatoryObj[attributeCode].isValid = false
          }
        }
      }
    },
    verifySelectedAttribute () {
      const toBeRemoved = []
      const keys = Object.keys(this.seletedAttrValues)
      for (let i = 0; i < keys.length; i++) {
        const attrCode = this.seletedAttrValues[keys[i]]['attrCode']
        const allAttValues = this.allAttrValues[attrCode]
        if (allAttValues) {
          const selectedVal = this.seletedAttrValues[keys[i]]['values']
          this.updateSelectedAttrValues(allAttValues, selectedVal, toBeRemoved)
        }
      }
    },
    updateSelectedAttrValues (allAttValues, selectedVal, toBeRemoved) {
      for (let j = 0; j < selectedVal.length; j++) {
        let k
        for (k = 0; k < allAttValues.length; k++) {
          if (allAttValues[k]['value'] === selectedVal[j]) {
            break
          }
        }
        if (k === allAttValues.length) {
          toBeRemoved.push(selectedVal[j])
        }
      }
      for (let x = 0; x < toBeRemoved.length; x++) {
        const removeIndex = selectedVal.indexOf(toBeRemoved[x])
        selectedVal.splice(removeIndex, 1)
      }
    },
    createColorValidationObj () {
      if (this.getColorValidationObj && !Object.keys(this.getColorValidationObj).length) {
        for (let i = 0; i < this.getProductItemAttributes.length; i++) {
          if (this.getProductItemAttributes[i].attributeType === 'DESCRIPTIVE_ATTRIBUTE') {
            this.colorValidationObj[this.getProductItemAttributes[i].attributeCode] = {
              isValid: true,
              value: '',
              name: this.getProductItemAttributes[i].attributeCode
            }
          }
        }
      }
    },
    updateAttributeToggle (attr) {
      if (this.isInternalDeletedPresent) {
        this.removeDeletedAttrValByBlibli({...attr, isDeleteSelectedValue: true}, 'attribute-update')
      } else {
        this.updateProductItemAttributes(attr)
      }
      this.getProductItemAttributesList = this.getProductItemAttributesList.map(attribute => {
        if (attribute.attributeCode === attr.attributeCode) {
          attribute.selected = attr.selected
        }
        return attribute
      })
    },
    updateProductItemAttributes (attr) {
      if (this.pageName === 'edit') {
        this.showWarningTickerOnVariantCombinationUpdate = true
      }
      this.productItemAttributes = JSON.parse(JSON.stringify(this.productItemAttributes))
      if (!attr.selected) {
        this.removeSelectedAttribute(attr)
      } else {
        this.createVariant()
      }
    },
    removeSelectedAttribute (attr) {
      this.seletedAttrValues[attr.attributeCode].values = []
      delete this.seletedAttrValues[attr.attributeCode].selectedSizeTypeValue
      if (attr.name === 'Warna') {
        this.selectedColorFamily = {}
        this.familyColorGroupMap = {}
        this.hideColorFamilyOption()
      }
      this.colorValidationObj[attr.attributeCode] = {
        isValid: true,
        value: '-'
      }
      this.createVariant()
    },
    decodeDescription (value) {
      if (value && commonActions.decodeDescription(value)) {
        return atob(value)
      }
      return value
    },
    getAttrList (attrCode, attrName, attr) {
      if (!this.searchStr[attrCode] && attrName === 'Warna') {
        return []
      } else if (!this.searchStr[attrCode] && attrName !== 'Warna') {
        if (this.getFeatureSwitchData.sizeChartPhase1 && attr && attr.sizeAttribute && this.seletedAttrValues[attrCode]?.selectedSizeTypeValue) {
          return this.allAttrValues[attrCode]?.filter(attr=> attr.valueType === this.seletedAttrValues[attrCode].selectedSizeTypeValue) || []
        }
        return this.allAttrValues[attrCode] || []
      } else {
        let attrValues = this.allAttrValues[attrCode] || []
        if (this.getFeatureSwitchData.sizeChartPhase1 && attr && attr.sizeAttribute && this.seletedAttrValues[attrCode]?.selectedSizeTypeValue) {
          attrValues = attrValues.filter(attr=> attr.valueType === this.seletedAttrValues[attrCode].selectedSizeTypeValue)
        }
        return attrValues.filter(item =>
          (item.value.substr(0, this.searchStr[attrCode].length).toUpperCase() === this.searchStr[attrCode].toUpperCase())
        )
      }
    },
    showColorFamilyOption (color) {
      this.colorFamilyKey = color
    },
    hideColorFamilyOption () {
      this.colorFamilyKey = null
    },
    generateCartesianProductData (attr, data) {
      const newArr = []
      for (let i = 0; i < data.values.length; i++) {
        newArr.push({
          value: data.values[i],
          attrName: attr,
          attrCode: data['attrCode'],
          valueType: data['selectedSizeTypeValue']
        })
      }
      if (newArr.length === 0) {
        return [{
          value: '',
          attrName: attr,
          attrCode: data['attrCode'],
          valueType: data['selectedSizeTypeValue']
        }]
      } else {
        return newArr
      }
    },
    validateVariant () {
      const keys = Object.keys(this.seletedAttrValues)
      for (let i = 0; i < keys.length; i++) {
        if (!this.seletedAttrValues[keys[i]].values.length && this.definingMandatoryObj[this.seletedAttrValues[keys[i]]['attrCode']]) {
          return false
        }
      }
      return true
    },
    getDefaultPickupPointList () {
      const pickupPoints = []
      const selectedPickupPoints = validationObj.pickupPointIds || []
      const fbbPickupPoint = validationObj.fbbPickupPointIds || {}
      if (selectedPickupPoints.length || fbbPickupPoint.fbbActivated) {
        for (let j = 0; j < selectedPickupPoints.length; j++) {
          if (this.pageName !== 'edit' || (this.pageName === 'edit' && !selectedPickupPoints[j].deleted)) {
            const pickupPointObj = JSON.parse(JSON.stringify(varientListObj.pickupPointObj))
            if (!commonActions.isPPAccessFeatureAndMultiPickupEnabled() || commonActions.isL5Accessible(selectedPickupPoints[j].pickupPointId)) {
              pickupPoints.push({
                ...pickupPointObj,
                pickupPointName: selectedPickupPoints[j].pickupPointName,
                pickupPointId: selectedPickupPoints[j].pickupPointId,
                newlyAdded: selectedPickupPoints[j].newlyAdded,
                deleted: selectedPickupPoints[j].deleted,
                cncActivated: selectedPickupPoints[j].cncActivated,
                delivery: selectedPickupPoints[j].delivery,
                distribution: selectedPickupPoints[j].distribution
              })
            }
          }
        }
        if (fbbPickupPoint.fbbActivated && this.defaultShippingConfig.fbb.value && this.pageName === 'edit') {
          const pickupPointObj = JSON.parse(JSON.stringify(varientListObj.pickupPointObj))
          if (!commonActions.isPPAccessFeatureAndMultiPickupEnabled() || commonActions.isL5Accessible(fbbPickupPoint.pickupPointId)) {
            pickupPoints.unshift({
              ...pickupPointObj,
              pickupPointId: fbbPickupPoint.pickupPointId,
              pickupPointName: fbbPickupPoint.pickupPointName,
              newlyAdded: true,
              fbbActivated: fbbPickupPoint.fbbActivated,
              distribution: fbbPickupPoint.distribution
            })
          }
        }
      } else {
        const pickupPointObj = JSON.parse(JSON.stringify(varientListObj.pickupPointObj))
        if (this.pageName === 'edit' && this.getDefaultPickupPointsForEditToAddInNewVariant.length
         && (!commonActions.isPPAccessFeatureAndMultiPickupEnabled() || commonActions.isL5Accessible(this.getDefaultPickupPointsForEditToAddInNewVariant[0].pickupPointId))) {
          const {code: pickupPointId, name: pickupPointName, cncActivated, delivery, distribution} = this.getDefaultPickupPointsForEditToAddInNewVariant[0]
          pickupPoints.push({
            ...pickupPointObj,
            pickupPointId,
            pickupPointName,
            cncActivated,
            delivery,
            distribution,
            newlyAdded: true
          })
        } else {
          pickupPoints.push(pickupPointObj)
        }
      }
      return pickupPoints
    },
    isDistributionPPSelected () {
      return commonActions.isDistributionPPSelected()
    },
    generateVarientList (data) {
      this.variantList = []
      for (let i = 0; i < data.length; i++) {
        const dummyVaraintList = JSON.parse(JSON.stringify(varientListObj.data))
        const distributionSkeletonObj = JSON.parse(JSON.stringify(distributionObject.distributionSkeletonObj))
        const pickupPointObj = this.getDefaultPickupPointList()
        let variantName = validationObj.productInfo.productName.value
        let oldVariantName = this.getItemSkuInfo.productName
        const attrMapObj = {}
        const attrValueTypeMapObj = {}
        for (let j = 0; j < data[i].length; j++) {
          variantName = `${variantName} ${data[i][j].value.trim()}`
          oldVariantName = `${oldVariantName} ${data[i][j].value.trim()}`
          variantName = variantName.trim()
          oldVariantName = oldVariantName.trim()
          dummyVaraintList[data[i][j]['attrName']] = data[i][j].value.trim()
          if (data[i][j].value) {
            attrMapObj[data[i][j].attrCode] = data[i][j].value
            const sizeAttr = this.productItemAttributes.filter(attr => attr.sizeAttribute && data[i][j].attrCode === attr.attributeCode)
            if (sizeAttr.length && data[i][j].valueType) {
              attrValueTypeMapObj[data[i][j].attrCode] = data[i][j].valueType
            }
          }
        }
        dummyVaraintList.generatedItemName = variantName
        dummyVaraintList.oldVariantName = oldVariantName
        dummyVaraintList.itemName = variantName
        dummyVaraintList.attributesMap = attrMapObj
        dummyVaraintList.attributesValueTypeMap = attrValueTypeMapObj
        dummyVaraintList.productType = validationObj.shipping.productType.value
        dummyVaraintList.pickupPoints = pickupPointObj
        this.variantList.push(JSON.parse(JSON.stringify(dummyVaraintList)))
      }
      this.updateValidationObj()
    },
    updateValidationObj () {
      let isVariantRegenerate = true 
      for (let z = 0; z < this.variantList.length; z++) {
        let noMatchFound = true
        for (let j = 0; j < validationObj.productItems.length; j++) {
          let variantItemName = this.variantList[z].oldVariantName ? this.variantList[z].oldVariantName : this.variantList[z].generatedItemName
          let validationItemName = validationObj.productItems[j].oldVariantName ? validationObj.productItems[j].oldVariantName : validationObj.productItems[j].generatedItemName
          if (commonActions.compareName(variantItemName, validationItemName)) {
            const newAttrMapValues = Object.values(this.variantList[z].attributesMap)
            const oldAttrMapValues = Object.values(validationObj.productItems[j].attributesMap)
            let sameAttributeValuesSelected = true
            if (newAttrMapValues.length === oldAttrMapValues.length) {
              for (let key in this.variantList[z].attributesMap) {
                if (validationObj.productItems[j].attributesMap[key] !== this.variantList[z].attributesMap[key]) {
                  sameAttributeValuesSelected = false
                  break
                }
              }
            }
            if ((newAttrMapValues.length === oldAttrMapValues.length && sameAttributeValuesSelected) || !productDetailStore().getCurrentPageItemSkuMap[this.variantList[z].itemSku]) {
              let isExistingVariant = true
              if (this.pageName === 'edit' && this.isDelAttrOrValThere) {
                const desiredItem = this.variantList[z].generatedItemName.replace(/\s+/g, ' ').trim()
                const item = Object.values(this.getItemBasicDetailsByProductSkuItemsMap).find(item => item.itemName === desiredItem)
                let variantCreationTrueValues = []
                if (item) {
                  variantCreationTrueValues = item.itemAttributes.filter(item => item.variantCreation === true).map(obj => obj.value)
                }
                const newVariantValues = Object.values(this.variantList[z].attributesMap)
                if (variantCreationTrueValues.length === newVariantValues.length) {
                  for (let k = 0; k < variantCreationTrueValues.length; k++) {
                    if (newVariantValues.includes(variantCreationTrueValues[k])) {
                      isExistingVariant = false
                    } else {
                      isExistingVariant = true
                    }
                  }
                }
              }
              if (this.pageName === 'edit' && this.isValueTypeChanged) {
                const newAttributesValueTypeMap = Object.values(this.variantList[z].attributesValueTypeMap || {})
                const sizeAttrKey = Object.keys(this.variantList[z].attributesValueTypeMap || {})
                const sizeTypeAttributes = this.getSelectedAttrValues[sizeAttrKey[0]]
                const isValueTypeBelongsToAnyPreviouslySelected = sizeTypeAttributes?.allSelectedSizeTypeValue?.includes(newAttributesValueTypeMap[0])
                if (isExistingVariant && newAttributesValueTypeMap[0] !== sizeTypeAttributes?.selectedSizeTypeValue && !isValueTypeBelongsToAnyPreviouslySelected) {
                  isExistingVariant = false
                }
              }
              if (isExistingVariant) {
                this.variantList[z] = JSON.parse(JSON.stringify(validationObj.productItems[j]))
                noMatchFound = false
                isVariantRegenerate = false
                // Add next page variant back if any newlyAdded or deleted pickup points are present
                if (this.variantList[z].itemSku && !productDetailStore().getCurrentPageItemSkuMap[this.variantList[z].itemSku]) {
                  const pickupPoints = this.variantList[z].pickupPoints || []
                  this.variantList[z].pickupPoints = pickupPoints.filter(pp => pp.newlyAdded || pp.deleted)
                }
                break
              }
            }
          }
        }
        if (noMatchFound && this.pageName === 'edit') {
          const defaultAddress = this.getPickupPointList.content.find(pickupPoint => pickupPoint.defaultAddress)
          this.checkIfVariantAlreadyExists(this.variantList[z])
          if (!commonActions.checkMultiPickupEnabled() && validationObj.pickupPointIds?.length && validationObj.pickupPointIds[0]?.isDifferentLocations) {
            this.variantList[z].pickupPoints[0].pickupPointId = defaultAddress ? defaultAddress.code : this.getL5Variants.content[0]?.pickupPointCode
            this.variantList[z].pickupPoints[0].pickupPointName = defaultAddress ? defaultAddress.name : this.getL5Variants.content[0]?.pickupPointName
          }
        }
      }
      if (this.variantList.length === 1 && this.pageName === 'edit' &&
        this.variantList[0].generatedItemName.trim() === validationObj.productInfo.productName.value.trim() &&
        productDetailStore().getL5Variants.content[0]?.itemName.trim() === this.variantList[0].generatedItemName.trim()) {
        delete this.variantList[0].newlyAddedItem
        this.variantList[0].itemSku = productDetailStore().getL5Variants.content[0].itemSku
      }
      this.isVariantRegenerate = isVariantRegenerate
      if (this.pageName === 'edit') {
        this.variantList.sort((a, b) => {
          if (this.variantsNameList.indexOf(a.generatedItemName) === -1) {
            return 1
          }
          const index = this.variantsNameList.indexOf(a.generatedItemName) - this.variantsNameList.indexOf(b.generatedItemName)
          return index > 1 ? 0 : index
        })
      }
      if (this.pageName === 'edit' && this.getL5Variants.metadata.totalItems > 50) {
        // Resetting presentInNextPage flag to false initially
        this.resetPresentInNextPageFlag()
        this.updatedVariantList = JSON.parse(JSON.stringify(this.variantList))
        for (var i = this.variantList.length - 1; i >= 0; i--) {
          const itemSkuMap = JSON.parse(JSON.stringify(this.getItemBasicDetailsByProductSkuItemsMap))
          for (let itemSku in itemSkuMap) {
            const itemName = this.variantList[i].oldVariantName ? this.variantList[i].oldVariantName : this.variantList[i].generatedItemName
            const isPPUpdated = this.variantList[i].pickupPoints?.some(pp => pp.newlyAdded || pp.deleted)
            // Don't splice next page variants which has any newlyAdded or deleted pickup points
            if (!this.currentPageVariantItemMap[itemSku] && commonActions.compareName(itemName, itemSkuMap[itemSku].itemName) && !isPPUpdated) {
              this.variantList.splice(i, 1)
              // if variant is present in next page then setting presentInNextPage to true
              itemSkuMap[itemSku]['presentInNextPage'] = true
              break
            }
          }
          productDetailStore().mutateItemBasicDetailsByProductSkuItemsMap(itemSkuMap)
        }
      }
    },
    checkIfVariantAlreadyExists (variant) {
      const itemSkuMap = JSON.parse(JSON.stringify(this.getItemBasicDetailsByProductSkuItemsMap))
      let isSkuFound = false
      for (let itemSku in itemSkuMap) {
        const newAttrMapValues = Object.values(variant.attributesMap || {})
        const oldAttrMapValues = Object.values(itemSkuMap[itemSku].variantCreationAttributeMap || {})
        if (commonActions.compareName(itemSkuMap[itemSku].itemName, variant.itemName)
          && newAttrMapValues.length === oldAttrMapValues.length) {
          for (let key in variant.attributesMap) {
            if (itemSkuMap[itemSku].variantCreationAttributeMap[key] !== variant.attributesMap[key]) {
              variant.itemSku = ''
              variant.newlyAddedItem = true
              break
            } else {
              variant.itemSku = itemSku
            }
          }
          if (this.getFeatureSwitchData.sizeChartPhase1) {
            const newAttributesValueTypeMap = Object.values(variant.attributesValueTypeMap || {})
            const sizeAttrKey = Object.keys(variant.attributesValueTypeMap || {})
            const sizeTypeAttributes = this.getSelectedAttrValues[sizeAttrKey[0]]
            if (newAttributesValueTypeMap[0] !== sizeTypeAttributes?.selectedSizeTypeValue) {
              variant.itemSku = ''
              variant.newlyAddedItem = true
            }
          }
          isSkuFound = true
          break
        } else {
          isSkuFound = false
        }
      }
      if (!isSkuFound) {
        variant.itemSku = ''
        variant.newlyAddedItem = true
      }
    },
    resetPresentInNextPageFlag () {
      const itemSkuMap = JSON.parse(JSON.stringify(this.getItemBasicDetailsByProductSkuItemsMap))
      for (let itemSku in itemSkuMap) {
        itemSkuMap[itemSku]['presentInNextPage'] = undefined
      }
      productDetailStore().mutateItemBasicDetailsByProductSkuItemsMap(itemSkuMap)
    },
    removeAttributeValue (attrName, value, attributeCode, isWarningTicker, isDeleteSelectedValue) {
      if (this.isInternalDeletedPresent) {
        this.removeDeletedAttrValByBlibli({attrName, value, attributeCode, isWarningTicker, isDeleteSelectedValue}, 'remove-attribute-value')
      } else {
        this.showWareHouseMerchantWarningPopUp(attrName, value, attributeCode, isWarningTicker, undefined, isDeleteSelectedValue)
      }
    },
    async showWareHouseMerchantWarningPopUp (attrName, value, attributeCode, isWarningTicker, event, isDeleteSelectedValue) {
      await this.$nextTick()
      if (this.isWarehouseMerchant && this.pageName === 'edit') {
        if (this.seletedAttrValues[attributeCode].values?.length > 1) {
          if (!this.isWareHouseWarningCheckBoxChecked) {
            this.dialogData = {
              type: 'alert',
              cancelButtonText: this.$t('product-listing.cancel'),
              confirmButtonText: this.$t('product-listing.delete'),
              confirmAction: this.closeWareHouseDelDialogBox,
              data: {attrName, value, attributeCode, isWarningTicker, event, isDeleteSelectedValue},
              title: this.$t('ra_product.warehouse_del_var_warning_popup_title'),
              text: this.$t('ra_product.warehouse_del_var_warning_popup_text'),
              checkboxText: this.$t('ra_product.warehouse_del_var_warning_popup_checkbox_text'),
            }
            this.isDialogBoxOpen = true
          } else {
            this.removeSelectedAttrValue(attrName, value, attributeCode, isWarningTicker, isDeleteSelectedValue)
          }
        } else {
          this.dialogData = {
            type: 'alert',
            cancelButtonText: this.$t('product-listing.cancel'),
            confirmButtonText: this.$t('product-listing.delete'),
            confirmAction: this.closeWareHouseDelDialogBox,
            data: {attrName, value, attributeCode, isWarningTicker, event, isDeleteSelectedValue},
            title: this.$t('ra_product.warehouse_del_last_var_warning_popup_title'),
            text: this.$t('ra_product.warehouse_del_last_var_warning_popup_text')
          }
          this.isDialogBoxOpen = true
        }
      } else {
        this.removeSelectedAttrValue(attrName, value, attributeCode, isWarningTicker, isDeleteSelectedValue)
      }
    },
    closeWareHouseDelDialogBox ({data: actionData, checkboxSelected, type}) {
      this.isDialogBoxOpen = false
      if (type === 'confirm') {
        if (actionData.attributeCode && this.seletedAttrValues[actionData.attributeCode] && this.seletedAttrValues[actionData.attributeCode].values?.length > 1) {
          this.isWareHouseWarningCheckBoxChecked = checkboxSelected
        }
        setTimeout(() => {
          this.removeSelectedAttrValue(actionData.attrName, actionData.value, actionData.attributeCode, actionData.isWarningTicker, actionData.isDeleteSelectedValue)
        }, 200)
      } else if (type === 'cancel' && !this.seletedAttrValues[actionData.attributeCode].values.includes(actionData.value)) {
        // we are pushing the value again because in validateDefiningAttr method we are splicing the value, because clicked on cancel
        this.seletedAttrValues[actionData.attributeCode].values.push(actionData.value)
      } else {
        // do nothing
      }
    },
    removeSelectedAttrValue (attrName, value, attributeCode, isWarningTicker, isDeleteSelectedValue) {
      if (isWarningTicker && this.pageName === 'edit') {
        this.showWarningTickerOnVariantCombinationUpdate = isWarningTicker
      }
      //Added condition for SHEN-23298
      if (isDeleteSelectedValue && attributeCode && this.seletedAttrValues[attributeCode]) {
        const matchedItemIndex = this.seletedAttrValues[attributeCode].values?.indexOf(value)
        if (matchedItemIndex !== -1 && matchedItemIndex !== undefined) {
          this.seletedAttrValues[attributeCode]?.values.splice(matchedItemIndex, 1)
        }
      }
      if (attrName === 'Warna' && Object.keys(this.familyColorGroupMap).length) {
        // removed few parameters and if else because, covering that functionality in this method "updateFamilyColorGroupMap"
        this.updateFamilyColorGroupMap(value)
      }
      if (attributeCode && this.definingMandatoryObj[attributeCode]) {
        this.definingMandatoryObj[attributeCode]['value'] = JSON.parse(JSON.stringify(this.seletedAttrValues[attributeCode]?.values || []))
        if (this.seletedAttrValues[attributeCode]?.values && !this.seletedAttrValues[attributeCode].values?.length) {
          this.definingMandatoryObj[attributeCode]['isValid'] = false
        }
      }
      this.createVariant('', value, attrName, '', '', true)
    },
    updateSelectedColorFamily (key, familyColor, isFamilyColorUpdate) {
      if (this.selectedColorFamily[key]) {
        delete this.selectedColorFamily[key]
      } else {
        this.selectedColorFamily[key.trim()] = {
          value: '',
          name: key.trim()
        }
      }
      let isColorMatched = false
      if (!familyColor) {
        for (const keyVal in this.familyColorValues) {
          if (key.toLowerCase() === this.familyColorValues[keyVal]['inName'].toLowerCase() || key.toLowerCase() === this.familyColorValues[keyVal]['enName'].toLowerCase()) {
            this.updateFamilyColor(key, keyVal, isFamilyColorUpdate)
            isColorMatched = true
          }
        }
        if (!isColorMatched) {
          this.updateFamilyColor(key, 'No family color', isFamilyColorUpdate)
        }
      } else {
        this.updateFamilyColor(key, familyColor, isFamilyColorUpdate)
      }
    },
    updateFamilyColor (key, value, isFamilyColorUpdate) {
      if (this.selectedColorFamily[key.trim()]) {
        this.selectedColorFamily[key.trim()].value = value
      } else {
        this.selectedColorFamily[key.trim()] = {
          value,
          name: key.trim()
        }
      }
      if (!isFamilyColorUpdate) {
        if (!this.familyColorGroupMap[value]) {
          this.familyColorGroupMap[value] = []
        }
        if (!this.familyColorGroupMap[value].includes(key)) {
          this.familyColorGroupMap[value].push(key)
        }
        // if familyColorGroupMap has 'No family color' values, then those should come 1st
        if (this.familyColorGroupMap['No family color']) {
          this.reArrangeFamilyColorGroupMap()
        }
      }
      this.refreshVariantObj++
      this.hideColorFamilyOption()
    },
    reArrangeFamilyColorGroupMap () {
      const noFamilyColorValue = this.familyColorGroupMap['No family color']
      delete this.familyColorGroupMap['No family color']
      this.familyColorGroupMap = {
        'No family color': noFamilyColorValue,
        ...this.familyColorGroupMap
      }
    },
    showPlaceholder (key = '') {
      if (this.selectedColorFamily[key.trim()] && this.selectedColorFamily[key.trim()].value) {
        return true
      }
      return false
    },
    showAddColorBtn (key, optionsList) {
      if (!key || !key.trim().length) {
        return false
      }
      const result = optionsList.filter(item => (item.value.toLowerCase().trim() === key.toLowerCase().trim())
      )
      return !result.length
    },
    addNewColor (key, attributeCode) {
      const data = {
        clrName: key,
        attrCode: attributeCode
      }
      flow1Store().addNewColor({
        data,
        success: this.addNewColorSuccess
      })
    },
    addNewColorSuccess (response) {
      let attrCode = response.url.split('/')
      attrCode = attrCode[attrCode.length - 2]
      this.allAttrValues[attrCode].push(response.body.value)
      this.searchStr[this.selectedAttrCode] = this.searchStr[this.selectedAttrCode].trim()
    },
    getAttrNewValues (attr) {
      return {
        value: this.searchStr[attr.attributeCode]?.trim(),
        name: attr.name,
        attributeCode: attr.attributeCode,
        familyColor: this.selectedColorFamily[this.searchStr[attr.attributeCode]?.trim()]?.value || ''
      }
    },
    isValidAttrValue (value, attributeCode) {
      return value?.length >= 2 && (this.colorValidationObj && (this.colorValidationObj.hasOwnProperty(attributeCode) && this.colorValidationObj[attributeCode].isValid))
    },
    addNewAttributeValue (attr) {
      const {value, name, attributeCode, familyColor} = this.getAttrNewValues(attr)
      if (this.isValidAttrValue(value, attributeCode)) {
        if (this.isInternalDeletedPresent) {
          this.removeDeletedAttrValByBlibli({value, name, attributeCode, familyColor, isDeleteSelectedValue: true}, 'add-attribute-value')
        } else {
          this.addNewVariantValue(value, name, attributeCode, familyColor)
        }
      }
    },
    addNewVariantValue (value, name, attributeCode, familyColor) {
      const valueAfterTrim = value.replace(/\s+/g, ' ')
      if (!this.compareColorValues(name, valueAfterTrim, attributeCode)) {
        if (!this.seletedAttrValues[attributeCode]) {
          this.seletedAttrValues[attributeCode] = {
            'values': []
          }
        }
        this.seletedAttrValues[attributeCode].values.push(valueAfterTrim)
        if (this.definingMandatoryObj[attributeCode]) {
          this.definingMandatoryObj[attributeCode]['value'] = this.seletedAttrValues[attributeCode].values
          this.definingMandatoryObj[attributeCode]['isValid'] = true
        }
        this.searchStr[attributeCode] = ''
        this.createVariant('', valueAfterTrim, name, attributeCode, familyColor)
        this.colorValidationObj[attributeCode] = {
          isValid: true,
          value: '-'
        }
      } else {
        this.colorValidationObj[attributeCode] = {
          isValid: false,
          value: ''
        }
        this.refreshVariantObj++
      }
    },
    checkValidation (value, attributeCode, type) {
      if (type === 'DESCRIPTIVE_ATTRIBUTE' && value && value.length) {
        this.colorValidationObj[attributeCode] = {
          value,
          isValid: true
        }
      }
    },
    validateInputText (attributeCode) {
      if (attributeCode && Object.keys(this.searchStr).length && this.searchStr[attributeCode]) {
        this.searchStr[attributeCode] =  this.searchStr[attributeCode]?.replace(productConstants.emoticonsRegex, '')
      }
    },
    compareColorValues (name, value, code) {
      if (this.seletedAttrValues[code]) {
        const result = this.seletedAttrValues[code]['values'].filter(item => item.toLowerCase().trim() === value.toLowerCase().trim())
        return !!result.length
      }
    },
    closeMaxVariantBox () {
      this.isDialogBoxOpen = false
    },
    setValidationObjBasedOnDeviceType () {
      if (commonActions.getDeviceType() === 'Web') {
        validationObj.productItems = JSON.parse(JSON.stringify(this.variantList))
      } else {
        validationObj.mobileProductItems = JSON.parse(JSON.stringify(this.variantList))
      }
    },
    validSizeTypeSelected () {
      if (this.getFeatureSwitchData.sizeChartPhase1 && (this.pageName !== 'flow1')) {
        const sizeAttr = this.getProductItemAttributesList.find(attr => attr.sizeAttribute)
        if (sizeAttr && sizeAttr.selected) {
          this.isValidSizeType = this.seletedAttrValues[sizeAttr.attributeCode].selectedSizeTypeValue
          return this.isValidSizeType
        }
      }
      return true
    },
    getDeletedItemCodes () {
      const deletedItemCodes = []
      for (let itemSku in this.getItemBasicDetailsByProductSkuItemsMap) {
        if (!this.updatedVariantList.some(item => item.itemSku === itemSku)) {
          deletedItemCodes.push(this.getItemBasicDetailsByProductSkuItemsMap[itemSku].itemCode)
        }
      }
      return deletedItemCodes
    },
    getIsWarehouseStockPresent (response) {
      if (response) {
        return response.some(res => res.warehouseStockAvailable)
      }
    },
    async validateWHStocks (data) {
      if (this.pageName === 'edit' && this.getL5Variants.metadata?.totalItems > 50 && commonActions.isWarehouseSellerDeletionEligible()) {
        try {
          const deletedItemCodes = this.getDeletedItemCodes()
          const validateDeletionByItemCodesResponse = await productDetailStore().validateDeletionByItemCodes(this, deletedItemCodes)
          const isWarehouseStockPresent = this.getIsWarehouseStockPresent(validateDeletionByItemCodesResponse)
          if (!isWarehouseStockPresent) {
            this.closeDialogBox(data)  
          } else {
            this.isWarehouseStockPresentForMoreThan50L5s = true
            // Reset variant dialog box
            this.init()
          }
        } catch (_) {
        }
      } else {
        this.closeDialogBox(data)
      }
    },
    getSelectedAttributeValueLength () {
      return Object.values(this.seletedAttrValues)
        .filter(attr => attr?.values?.length > 0)
        .reduce((acc, curr) => acc * curr.values.length, 1)
    },
    closeDialogBox (data) {
      if (data === 'confirm') {
        if (this.validateVariant()) {
          if (this.getFeatureSwitchData && this.getFeatureSwitchData.maxVariants &&
            this.getSelectedAttributeValueLength() > this.getFeatureSwitchData.maxVariants) {
            this.dialogData = {
              type: 'danger',
              title: this.$t('ra_product.variant_errors.max_variant_title'),
              text: this.$t('ra_product.variant_errors.max_variant_text'),
              confirmButtonText: this.$t('ra_product.variant_errors.edit_variant'),
              confirmAction: this.closeMaxVariantBox
            }
            this.isDialogBoxOpen = true
          } else {
            if (this.validSizeTypeSelected()) {
              this.setValidationObjBasedOnDeviceType()
              flow1Store().mutateSelectedAttrValues(this.seletedAttrValues)
              flow1Store().mutateDefiningValidationObj(this.definingMandatoryObj)
              flow1Store().mutateColorValidationObj(this.colorValidationObj)
              flow1Store().mutateSelectedColorFamily(this.selectedColorFamily)
              flow1Store().mutateFamilyColorAttrCode(this.familyColorAttrCode)
              flow1Store().mutateAllAttrValues(this.allAttrValues)
              if (this.isDistributionPPSelected()) {
                this.generateDistributionDetails()
              }
              flow1Store().mutateVariantList(this.variantList)
              flow2Store().mutateSizeTypeNotSelectedError(false) // making variant not selected as false
              this.checkCalculateProductScore()
              this.visibleModal = false
              this.$emit('update-family-color-group-map', this.familyColorGroupMap)
              const isNewVariantAdded = this.variantList.some(variant => variant.newlyAddedItem)
              this.$emit('close', this.variantList, this.isVariantRegenerate, this.showWarningTickerOnVariantCombinationUpdate || isNewVariantAdded)
              if (this.pageName === 'edit' && this.isWarehouseMerchant) {
                this.$emit('newly-added-variants-warehouse-merchant-edit', this.newlyAddedVariantsforWarehouseMerchantInEdit)
              }
            }
          }
        } else {
          commonActions.showDLSToaster(this, 'danger', this.$t('ra_product.variant_errors.fill_mandatory_field'))
        }
      } else {
        this.visibleModal = false
        this.$emit('close', this.previouslySelectedVariant, undefined, undefined, 'cancel')
      }
    },
    generateDistributionDetails () {
      for (let i = 0; i < this.variantList.length; i++) {
        const distributionSkeletonObj = JSON.parse(JSON.stringify(distributionObject.distributionSkeletonObj))
        if (!this.variantList[i].uniqueId) {
          let uniqueId = ''
          if (!this.variantList[i].skuCode) {
            uniqueId = commonActions.generateRandomUniqueId()
          } else {
            uniqueId = this.variantList[i].skuCode
          }
          // below matchedIdex is used to update the validationObj with uniqueId
          const matchedIndex = validationObj.productItems.findIndex(obj =>
            this.isAttributesMapEqual(obj.attributesMap, this.variantList[i].attributesMap)
          )
          if (matchedIndex !== -1) {
            validationObj.productItems[matchedIndex]['uniqueId'] = uniqueId
          }
          this.variantList[i]['uniqueId'] = uniqueId
          distributionSkeletonObj.skuCode = uniqueId
          distributionSkeletonObj.itemName = this.variantList[i].generatedItemName
          distributionObject.distributionData.distributionItemMap[uniqueId] = distributionSkeletonObj
        }
      }
      // deleting variant case - remove distribution entries that don't have matching variants in variantList
      for (let key in distributionObject.distributionData.distributionItemMap) {
        const itemName = distributionObject.distributionData.distributionItemMap[key].itemName
        const hasMatchingVariant = this.variantList.some(variant => 
          variant.generatedItemName === itemName
        )
        if (!hasMatchingVariant) {
          delete distributionObject.distributionData.distributionItemMap[key]
        }
      }
      this.$emit('load-distribution-section')
    },
    isAttributesMapEqual(map1, map2) {
      const keys1 = Object.keys(map1);
      const keys2 = Object.keys(map2);
      if (keys1.length !== keys2.length) return false;
    
      return keys1.every(key => map1[key] === map2[key]);
    },
    removeAttrValueOnSizeValueChange (attr) {
      this.$nextTick()
      const selectedAttrValues = JSON.parse(JSON.stringify(this.seletedAttrValues[attr.attributeCode]?.values || []))
      const removeSelectedValues = []
      const targetSelectedValueType = this.seletedAttrValues[attr.attributeCode]?.selectedSizeTypeValue
      for (let i = 0; i < selectedAttrValues.length; i++) {
        const selectedValue = this.getAttrAllValues[attr.attributeCode].find(attr => attr.value === selectedAttrValues[i] && attr.valueType === targetSelectedValueType)
        if (!selectedValue) {
          removeSelectedValues.push(selectedAttrValues[i])
        }
      }
      if (this.pageName !== 'flow1') {
        if (removeSelectedValues.length) {
          this.openSizeMismatchDialogBox(removeSelectedValues, attr)
        } else {
          this.isValidSizeType = true
          this.updatValueTypeInValidation(attr.attributeCode)
          this.isValueTypeChanged = true
          this.createVariant()
        }
      } else {
        if (removeSelectedValues.length) {
          for (let i = 0; i < removeSelectedValues.length; i++) {
            this.removeSelectedAttrValue(attr.name, removeSelectedValues[i], attr.attributeCode, false, true)
          }
        }
        this.updatValueTypeInValidation(attr.attributeCode)
      }
    },
    openSizeMismatchDialogBox(removeSelectedValues, attr) {
      let dialogHtmlText = ''
      for (let i = 0; i < removeSelectedValues.length; i++) {
        dialogHtmlText += `<li>${removeSelectedValues[i]}</li>`
      }
      const dialogtext = `${this.$t('size_chart.size_mismatch_text')}<br>${dialogHtmlText}`
      this.dialogData = {
        width: 'small',
        type: 'alert',
        title: this.$t('size_chart.size_mismatch'),
        text: dialogtext,
        cancelButtonText: this.$t('product-listing.cancel'),
        confirmButtonText: this.$t('size_chart.remove'),
        confirmAction: this.closeSizeMismatchDialogBox,
        data: {removeSelectedValues, attr}
      }
      this.isDialogBoxOpen = true
    },
    closeSizeMismatchDialogBox (dialogData) {
      this.isDialogBoxOpen = false
      const data = dialogData.data
      if (dialogData.type === 'confirm') {
        for (let i = 0; i < data.removeSelectedValues.length; i++) {
          this.removeSelectedAttrValue(data.attr.name, data.removeSelectedValues[i], data.attr.attributeCode, false, true)
        }
        this.updatValueTypeInValidation(data.attr.attributeCode)
        this.isValidSizeType = true
      } else {
        const sizeVariant = this.variantList.find(variant => Object.keys(variant.attributesMap)[0] === data.attr.attributeCode)
        let selectedSizeType = null
        for (let attr in this.getSelectedAttrValues) {
          if (attr === data.attr.attributeCode) {
            selectedSizeType = this.getSelectedAttrValues[attr].selectedSizeTypeValue
            break
          }
        }
        this.seletedAttrValues[data.attr.attributeCode].selectedSizeTypeValue = (sizeVariant && sizeVariant.attributesValueTypeMap) ? sizeVariant.attributesValueTypeMap[data.attr.attributeCode] : selectedSizeType
      }
      this.isValueTypeChanged = true
      this.createVariant()
    },
    updatValueTypeInValidation(attributeCode) {
      for (let i = 0; i < this.variantList.length; i++) {
        if (this.variantList[i].attributesValueTypeMap && this.variantList[i].attributesValueTypeMap[attributeCode]) {
          this.variantList[i].attributesValueTypeMap[attributeCode] = this.seletedAttrValues[attributeCode].selectedSizeTypeValue
        } else {
          this.variantList[i]['attributesValueTypeMap'] = {
            [attributeCode]: ''
          }
          this.variantList[i].attributesValueTypeMap[attributeCode] = this.seletedAttrValues[attributeCode].selectedSizeTypeValue
        }
        this.variantList[i].itemUpdated = true
      }
    },
    getSizeValueTypes (attribute) {
      //Filter value types and don't show in UI which has no value associated to it
      this.$nextTick()
      const attrValueTypes = new Set()
      if (this.allAttrValues && this.allAttrValues[attribute.attributeCode]) {
        this.allAttrValues[attribute.attributeCode].forEach(attrValue => {
          attrValueTypes.add(attrValue.valueType)
        })
        return [...attrValueTypes].filter(item => item)
      }
      return []
    }
  },
  components: {
    BliField,
    BliSearchBar,
    BliBanner,
    BliButton,
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliSwitch,
    BliTextField,
    BliTooltip,
    BliIconSiChevronUp,
    BliIconSiChevronDown,
    BliIconSiCross,
    BliIconSiSearch,
    BliIconSiPlus,
    BliRadio,
    BliLists,
    BliList,
    BliDropdown,
    BliDropdownTrigger,
    DlsDialogBox,
    SellerPenaltyBanner
  },
  directives: {
    ClickOutside
  }
}