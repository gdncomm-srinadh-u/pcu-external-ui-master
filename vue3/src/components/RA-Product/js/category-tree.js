import {mapState} from 'pinia'

import {flow1Store} from '@vue3/store/module/flow1-store'
import {useCommonStore} from '@vue3/store/module/common-store'

import i18n from '@vue3/i18n'
import categoryService from '@vue3/utils/category-attribute-service'
import commonActions from '@vue3/utils/common-actions.js'
import formTrackerData from '@vue3/utils/form-trackers-data.js'
import productFieldTracker from '@vue3/utils/product-field-tracker.js'
import productScoringRules from '@vue3/app-constants/product-scoring-rules.js'
import calculateProductScoring from '@vue3/utils/product-scoring/calculate-product-score-service'
import validationObj from '@vue3/app-constants/validation-object'
import raProductConstants from '@vue3/app-constants/ra-product-constants'
import DlsDialogBox from '@vue3/components/common/DLSDialogBox'
import ClickOutside from '@vue3/directives/click-outside.js'

import BliIconSiChevronDown from '@blibli/blue-dls-library-icon/dist/ChevronDown'
import BliIconSiChevronRight from '@blibli/blue-dls-library-icon/dist/ChevronRight'
import BliIconSiChevronLeft from '@blibli/blue-dls-library-icon/dist/ChevronLeft'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import BliIconSiAlert from '@blibli/blue-dls-library-icon/dist/Alert'
import BliIconSiCircleCheck from '@blibli/blue-dls-library-icon/dist/CircleCheck'
export default {
  name: 'CategoryTree',
  props: ['pageName', 'isNeedCorrection', 'orderStatus', 'isCategoryNeedRevision', 'isCategoryRevised'],
  data () {
    return {
      categoryTreeData: [],
      currentLevel: 0,
      hierarchy: [],
      showCategoryTree: false,
      topCategorySuggestions: [],
      showCategorySuggestions: true,
      selectedCategory: {},
      selectedTopCatSugg: null,
      validator: validationObj.productInfo.category,
      pageParams: raProductConstants.pickupPointParams,
      dialogData: {},
      isDlsDialogBoxOpen: false
    }
  },
  mounted () {
    if (this.isNeedCorrection || !this.isCategoryDisable) {
      this.getMasterCatalogData()
    }
  },
  computed: {
    ...mapState(flow1Store, ['getSelectedCatName', 'getIsDuplicateProduct', 'getProductSpecificationAttributes',
      'getCategoryData', 'getSelectedCatCode']),
    ...mapState(useCommonStore, ['getShowWarningAlert', 'getBusinessPartner', 'getCreateProductId',
      'getScoringRules', 'getLanguageKey', 'getFeatureSwitchData']),
    isCategoryDisable () {
      return this.pageName === 'edit' && (this.orderStatus || !this.getFeatureSwitchData?.brandAndCategoryEditFromExternalEnabled)
    },
    isCategoryValid () {
      return  !this.validator.isValid || (this.isCategoryNeedRevision && !this.isCategoryRevised && this.getFeatureSwitchData?.brandAndCategoryEditFromExternalEnabled)
    }
  },
  methods: {
    getCategoryDefiningAttributes (categoryAttributes) {
      if (!categoryAttributes || !Array.isArray(categoryAttributes)) {
        return []
      }
      return categoryAttributes.filter(item => 
        item.attributeType === 'DEFINING_ATTRIBUTE' || 
        (item.attributeType === 'DESCRIPTIVE_ATTRIBUTE' && item.variantCreation)
      )
    },
    compareDefiningAttributes (currentAttrs, newAttrs) {
      if (!currentAttrs || !newAttrs) {
        return false
      }
      const currentCodes = currentAttrs.map(attr => attr.attributeCode).sort()
      const newCodes = newAttrs.map(attr => attr.attributeCode).sort()
      return JSON.stringify(currentCodes) === JSON.stringify(newCodes)
    },
    resetSizeChartData () {
      validationObj.sizeChartCode = null
      validationObj.sizeChartName = null
      validationObj.sizeChartBusinessPartnerCode = null
      validationObj.sizeChartChanged = true
      flow1Store().mutateSelectedSizeChartCode(null)
    },
    trackCategorySelection (categoryData) {
      const categoryValue = categoryData.categoryName || ''
      productFieldTracker.trackFieldBlur('category', categoryValue)
    },
    getMasterCatalogData () {
      useCommonStore().mutateTextLoader(true)
      useCommonStore().getCatalogData({
        success: this.callOnSuccessOfCatalogData,
        vm: this
      })
    },
    callOnSuccessOfCatalogData () {
      useCommonStore().mutateTextLoader(false)
      this.getSubCategoryDetails(-1)
    },
    checkForCategorySuggestions () {
      if (!this.showCategoryTree) {
        this.getTopCategorySuggestions()
      } else {
        this.toggleCategoryTree()
      }
    },
    toggleCategorySuggestions (eventName) {
      this.showCategorySuggestions = !this.showCategorySuggestions
      formTrackerData.flow1('f1-s1-category-select-recommended', 'step1',
        'category-select-recommended', 'category-recommendation-position', [{'id': '',
          'cd_1': '',
          'cd_3': eventName,
          'cd_4': this.getCreateProductId}])
    },
    toggleCategoryTree () {
      this.showCategoryTree = !this.showCategoryTree
      if (this.showCategoryTree && !this.getSelectedCatCode) {
        this.currentLevel = 1
        this.resetSelection('hierarchy')
      }
    },
    hideCategoryTree () {
      this.showCategoryTree = false
    },
    getSubCategoryDetails (levelIndex, catid) {
      if (levelIndex > -1) {
        flow1Store().mutateSubCatId(catid)
        this.hierarchy[levelIndex] = catid
      }
      this.currentLevel = levelIndex + 1
      flow1Store().getSubcategoryData({
        success: this.getSubCategorySuccess,
        ignoreSubCatId: levelIndex === -1
      })
    },
    getSubCategorySuccess (response) {
      this.resetSelection()
      this.categoryTreeData[this.currentLevel] = response
      this.categoryTreeData = JSON.parse(JSON.stringify(this.categoryTreeData))
      const ele = document.getElementById('category-tree-dropdown')
      if (ele) {
        this.$nextTick(() => {
          ele.scrollLeft = ele.scrollWidth
        })
      }
    },
    updatevalidationObj (value) {
      this.validator.value = value
      this.validator.isValid = true
    },
    resetSelection (resetType) {
      if (this.categoryTreeData.length && this.categoryTreeData[this.currentLevel] && this.categoryTreeData[this.currentLevel].length) {
        if (resetType === 'hierarchy') {
          this.hierarchy.splice(0, this.categoryTreeData.length - 1)
        } else {
          this.hierarchy.splice(this.currentLevel, this.categoryTreeData.length - 1)
        }
        this.categoryTreeData.splice(this.currentLevel, this.categoryTreeData.length - 1)
        this.categoryTreeData = JSON.parse(JSON.stringify(this.categoryTreeData))
      }
    },
    updateCategoryDetails (subCatdata) {
      if (this.selectedTopCatSugg) {
        this.selectedTopCatSugg = null
      }
      flow1Store().mutateAttrDataFlag(false)
      flow1Store().mutateCategoryChangeFlag(true)
      flow1Store().mutateSelectedCatCode(subCatdata.categoryCode)
      flow1Store().mutateSelectedCnCategoryDetail(subCatdata)
      this.selectedCategory = subCatdata
      this.updatevalidationObj(subCatdata.id || subCatdata.categoryId)
      this.resetSizeChartData()
      categoryService.init(this.updateDependentComponents)
      this.getProductConfiguration()
      this.getProductScoringRules()
      calculateProductScoring.generateProductScore('category', this.validator.value)
      this.trackCategorySelection(subCatdata)
      this.toggleCategoryTree()
    },
    updateDependentComponents (subCatdata) {
      flow1Store().mutateSelectedCnCategoryDetail(subCatdata)
      if (this.pageName === 'edit') {
        this.$emit('category-changed')
      }
      this.$emit('update-dependent-componets')
    },
    selectCategory (selectedCategory, levelIndex, isRecommendations) {
      if (this.getIsDuplicateProduct) {
        const localeLangObj = i18n.global.messages.value[i18n.global.locale.value]['copy-product']
        this.dialogData = {
          type: 'alert',
          title: localeLangObj['category-warning-title'],
          text: localeLangObj['category-warning-text'],
          cancelButtonText: localeLangObj['cancel'],
          confirmButtonText: localeLangObj['category-warning-submit'],
          checkboxText: this.getShowWarningAlert ? localeLangObj['category-warning-checkbox'] : '',
          confirmAction: this.callOnChangeCategory,
          data: {selectedCategory, levelIndex, isRecommendations}
        }
        this.isDlsDialogBoxOpen = true
      } else if (this.pageName === 'edit' && !this.isCategoryDisable && this.getSelectedCatCode && 
          selectedCategory.categoryCode !== this.getSelectedCatCode) {
        // Check defining attributes before changing category in edit mode
        this.checkDefiningAttributesBeforeChange(selectedCategory, levelIndex, isRecommendations)
      } else {
        this.updateCategoryData(selectedCategory, levelIndex)
      }
    },
    checkDefiningAttributesBeforeChange (selectedCategory, levelIndex, isRecommendations) {
      const currentCategoryData = this.getCategoryData
      const currentDefiningAttrs = this.getCategoryDefiningAttributes(
        currentCategoryData?.categoryAttributes
      )
      // Store current subCatId, categoryData and defining attributes to restore/compare later
      const currentSubCatId = flow1Store().getSubCatId
      const storedCurrentCategoryData = JSON.parse(JSON.stringify(currentCategoryData))
      const storedCurrentDefiningAttrs = JSON.parse(JSON.stringify(currentDefiningAttrs))
      const newCategoryId = selectedCategory.id || selectedCategory.categoryId
      
      // Fetch new category attributes
      useCommonStore().mutateTextLoader(true)
      flow1Store().mutateSubCatId(newCategoryId)
      flow1Store().getCategoryAttr({
        data: {selectedCategory, levelIndex, isRecommendations, currentSubCatId, currentDefiningAttrs: storedCurrentDefiningAttrs, currentCategoryData: storedCurrentCategoryData},
        success: this.compareDefiningAttributesSuccess
      })
    },
    resetToCurrentCategory (data) {
      if (data.currentCategoryData) {
        flow1Store().mutateCategoryData(data.currentCategoryData)
      }
      if (data.currentSubCatId) {
        flow1Store().mutateSubCatId(data.currentSubCatId)
      }
    },
    compareDefiningAttributesSuccess (response, data) {
      useCommonStore().mutateTextLoader(false)
      // Validate response exists - if not, don't proceed with category change
      if (!response || !response.categoryAttributes) {
        // Restore previous category data
        this.resetToCurrentCategory(data)
        return
      } else {
        const currentDefiningAttrs = data.currentDefiningAttrs || []
        const newDefiningAttrs = this.getCategoryDefiningAttributes(response.categoryAttributes)
        const areAttributesSame = this.compareDefiningAttributes(currentDefiningAttrs, newDefiningAttrs)
        if (areAttributesSame) {
          if (this.isCategoryNeedRevision && this.getFeatureSwitchData?.brandAndCategoryEditFromExternalEnabled) {
            this.$emit('category-updated')
          }
          // Attributes are same, proceed with category change
          // categoryData is already set in store from getCategoryAttr call, so skip the duplicate call
          if (data.isRecommendations) {
            // For recommendations, use selectedTopCat to maintain tracking logic
            this.selectedTopCat(data.levelIndex, data.selectedCategory.id || data.selectedCategory.categoryId)
          } else {
            this.updateCategoryData(data.selectedCategory, data.levelIndex, response)
          }
        } else {
          // Attributes are different - restore categoryData and save the new category response for reuse
          const localeLangObj = i18n.global.messages.value[i18n.global.locale.value]['brand_and_category_edit']
          this.dialogData = {
            type: 'alert',
            title: localeLangObj['variant_type_change_title'],
            text: localeLangObj['variant_type_change_text'],
            cancelButtonText: localeLangObj['cancel'],
            confirmButtonText: localeLangObj['change'],
            confirmAction: this.callOnChangeCategoryWithDefiningAttrs,
            data: {selectedCategory: data.selectedCategory, levelIndex: data.levelIndex, isRecommendations: data.isRecommendations, currentCategoryData: data.currentCategoryData, currentSubCatId: data.currentSubCatId, newCategoryAttrResponse: response}
          }
          this.isDlsDialogBoxOpen = true
        }
      }
    },
    callOnChangeCategoryWithDefiningAttrs (info) {
      this.isDlsDialogBoxOpen = false
      if (info.type === 'confirm') {
        if (this.isCategoryNeedRevision && this.getFeatureSwitchData?.brandAndCategoryEditFromExternalEnabled) {
          this.$emit('category-updated')
        }
        flow1Store().mutateCategoryData(info.data.newCategoryAttrResponse)
        flow1Store().mutateSubCatId(info.data.selectedCategory.id || info.data.selectedCategory.categoryId)
        if (info.data.isRecommendations) {
          // For recommendations, use selectedTopCat to maintain tracking logic
          this.selectedTopCat(info.data.levelIndex, info.data.selectedCategory.id || info.data.selectedCategory.categoryId)
        } else {
          this.updateCategoryData(info.data.selectedCategory, info.data.levelIndex, info.data.newCategoryAttrResponse)
        }
      } else {
        this.resetToCurrentCategory(info.data)
      }
    },
    callOnChangeCategory (info) {
      this.isDlsDialogBoxOpen = false
      if (info.type === 'confirm') {
        useCommonStore().mutateShowWarningAlert(!info.checkboxSelected)
        if (info.data.isRecommendations) {
          formTrackerData.flow1('f1-s1-category-select-recommended', 'step1',
            'category-select-recommended', 'category-recommendation-position', [{'id': '',
              'cd_1': info.data.selectedCategory.categoryName,
              'cd_3': info.data.levelIndex + 1,
              'cd_4': this.getCreateProductId}])
        }
        this.updateCategoryData(info.data.selectedCategory, info.data.levelIndex)
      }
    },
    updateCategoryData (selectedCategory, levelIndex, categoryAttrResponse) {
      flow1Store().mutateSubCatId(selectedCategory.id || selectedCategory.categoryId)
      this.hierarchy[levelIndex] = selectedCategory.id || selectedCategory.categoryId
      this.hierarchy.splice(levelIndex + 1)
      this.categoryTreeData.splice(levelIndex + 1)
      this.hierarchy = JSON.parse(JSON.stringify(this.hierarchy))
      this.currentLevel = levelIndex + 1
      this.updateCategoryDetails(selectedCategory, categoryAttrResponse)
    },
    checkValidCategory (index) {
      const selectedCn = this.topCategorySuggestions[index]['categories'][this.topCategorySuggestions[index]['categories'].length - 1]
      if (this.selectedCategory.categoryCode !== selectedCn.categoryCode) {
        useCommonStore().mutateTextLoader(true)
        flow1Store().validateCategory({
          data: {index, selectedCategory: selectedCn},
          categoryId: selectedCn.categoryId,
          successCB: this.validateCategorySuccess
        })
      }
    },
    validateCategorySuccess (response, data) {
      useCommonStore().mutateTextLoader(false)
      if (!response.body.errorCode) {
        if (this.getIsDuplicateProduct && this.getShowWarningAlert) {
          this.selectCategory(data.selectedCategory, data.index, true)
        } else if (this.pageName === 'edit' && !this.isCategoryDisable && this.getSelectedCatCode && 
          data.selectedCategory.categoryCode !== this.getSelectedCatCode) {
          // Check defining attributes before changing category in edit mode (for recommendations)
          this.checkDefiningAttributesBeforeChange(data.selectedCategory, data.index, true)
        } else {
          this.selectedTopCat(data.index, data.selectedCategory.categoryId)
        }
      } else {
        const message = this.$t('add-new-product.invalid-cat-suggestions')
        commonActions.showDLSToaster(this, 'danger', message)
      }
    },
    getProductConfiguration () {
      const configurationDetails = [{
        merchantCode: this.getBusinessPartner.businessPartnerCode,
        categoryCode: this.selectedCategory.categoryCode
      }]
      flow1Store().getProductConfig({
        configuration: configurationDetails,
        success: this.getProductConfigSuccess,
        vm: this
      })
    },
    getProductConfigSuccess (response) {
      flow1Store().mutateProductConfig(response.body.content[0].reviewConfig)
    },
    selectedTopCat (index, selectedTopCatId) {
      // will modify this code after copy product functionality is integrated.
      // if (this.getIsDuplicateProduct && !this.getUndoOptionState.show) {
      //   this.$store.commit('mutateUndoOption', {show: true, clicked: false})
      // }
      this.selectedTopCatSugg = selectedTopCatId
      for (let j = 0; j < this.topCategorySuggestions[index]['categories'].length; j++) {
        if (j === this.topCategorySuggestions[index]['categories'].length - 1) {
          flow1Store().mutateSelectedCatCode(this.topCategorySuggestions[index]['categories'][j].categoryCode)
          flow1Store().mutateSubCatId(this.topCategorySuggestions[index]['categories'][j].categoryId)
          flow1Store().mutateSelectedCatObj(this.topCategorySuggestions[index]['categories'][j])
          this.selectedCategory = this.topCategorySuggestions[index]['categories'][j]
          formTrackerData.flow1('f1-s1-category-select-recommended', 'step1',
            'category-select-recommended', 'category-recommendation-position', [{'id': '',
              'cd_1': this.topCategorySuggestions[index]['categories'][j].categoryName,
              'cd_3': index + 1,
              'cd_4': this.getCreateProductId}])
        }
      }
      flow1Store().mutateAttrDataFlag(false)
      flow1Store().mutateCategoryChangeFlag(true)
      this.updatevalidationObj(selectedTopCatId)
      categoryService.init(this.updateDependentComponents)
      this.getProductConfiguration()
      this.getProductScoringRules()
      calculateProductScoring.generateProductScore('category', this.validator.value)
      this.trackCategorySelection(this.selectedCategory)
      this.toggleCategoryTree()
    },
    getTopCategorySuggestions () {
      if (validationObj.productInfo.productName.value) {
        useCommonStore().mutateTextLoader(true)
        flow1Store().getTopCatSuggestionsByPrdName({
          productName: validationObj.productInfo.productName.value,
          successCB: this.callOnTopCatSuggestionSuccess
        })
      } else {
        this.topCategorySuggestions = []
        this.toggleCategoryTree()
      }
    },
    callOnTopCatSuggestionSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      flow1Store().mutateSelectedTop5Cat(null)
      this.topCategorySuggestions = response
      this.toggleCategoryTree()
    },
    getProductScoringRules () {
      productScoringRules.isVariantAttrPresent = false
      useCommonStore().mutateTextLoader(true)
      useCommonStore().getProductScoringRules({
        categoryCode: this.getSelectedCatCode,
        successCB: this.scoringRulesSuccess,
        vm: this
      })
    },
    scoringRulesSuccess () {
      useCommonStore().mutateTextLoader(false)
      const scoringRulesObj = {}
      const scoringKeys = Object.keys(this.getScoringRules.productScoreRules)
      for (const i in scoringKeys) {
        if (productScoringRules.productScoringConsideredRules[scoringKeys[i]]) {
          scoringRulesObj[scoringKeys[i]] = productScoringRules.productScoringConsideredRules[scoringKeys[i]]
        } else {
          // for the rule not present in prev selected category but present in new category
          scoringRulesObj[scoringKeys[i]] = productScoringRules.globalProductScoringObj[scoringKeys[i]]
          this.updateFieldValues(scoringRulesObj, scoringKeys[i])
        }
      }
      productScoringRules.productScoringConsideredRules = scoringRulesObj
      calculateProductScoring.updateAllProductScore()
    },
    updateFieldValues (scoringRulesObj, ruleName) {
      const keys = Object.keys(scoringRulesObj[ruleName].fields)
      for (const i in keys) {
        if (validationObj.productInfo[keys[i]]) {
          scoringRulesObj[ruleName].fields[keys[i]] = validationObj.productInfo[keys[i]].value
        } else if (validationObj.nonMandatoryFieldObj.productInfo[keys[i]]) {
          scoringRulesObj[ruleName].fields[keys[i]] = validationObj.nonMandatoryFieldObj.productInfo[keys[i]].value
        } else {
          let requiredAttr = []
          if (ruleName === 'RECOMMENDED_ATTRIBUTE_RULE') {
            requiredAttr = this.getProductSpecificationAttributes.filter(attr => attr.skuValue || attr.basicView)
          } else if (ruleName === 'REMAINING_ATTRIBUTE_RULE') {
            requiredAttr = this.getProductSpecificationAttributes.filter(attr => !attr.basicView && !attr.skuValue)
          } else {
            // no action
          }
          if (requiredAttr.length) {
            scoringRulesObj[ruleName].attrCount = requiredAttr.length
            scoringRulesObj[ruleName].allAttr = JSON.parse(JSON.stringify(requiredAttr))
          }
        }
      }
    }
  },
  components: {
    DlsDialogBox,
    BliIconSiChevronDown,
    BliIconSiChevronRight,
    BliIconSiChevronLeft,
    BliTooltip,
    BliIconSiAlert,
    BliIconSiCircleCheck
  },
  directives: {
    'click-outside': ClickOutside
  }
}