import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'

import BliAccordions from '@blibli/blue.accordions/dist/accordions/blue/Accordions'
import BliAccordion from '@blibli/blue.accordions/dist/accordions/blue/Accordion'
import BliAccordionHeader from '@blibli/blue.accordions/dist/accordions/blue/AccordionHeader'
import BliAccordionContent from '@blibli/blue.accordions/dist/accordions/blue/AccordionContent'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliField from '@blibli/blue.field/dist/field/blue/Field'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliIconSiDelete from '@blibli/blue-dls-library-icon/dist/Delete'
import BliIconSiPlus from '@blibli/blue-dls-library-icon/dist/Plus'

import digitsonly from '@vue3/directives/digits-only'
import commonActions from '@vue3/utils/common-actions'
import {maxAllowedChildSku} from '@vue3/app-constants/bundling-constant'
import validationObj from '@vue3/app-constants/validation-object'
import ChildSkuSelectionPopup from '@vue3/components/RA-Product/product-bundling/ChildSkuSelectionPopup'
import ChangeSkuPopup from '@vue3/components/RA-Product/product-bundling/ChangeSkuPopup'

export default {
  name: 'bundleRecipe',
  props: ['pageName', 'bundleDetailsSectionCountKey', 'isNeedCorrection', 'isVariantUpdatedInEdit', 'selectedBundleRadio', 'selectedExistingProductData'],
  computed: {
    ...mapState(productDetailStore, ['getItemSkuInfo', 'getProductItemL4List', 'getItemBasicDetailsByProductSkuItemsMap', 'getL4itemsListMap'])
  },
  data () {
    return {
      validator: [],
      refreshRecipeCount: 0,
      openChildSkuPopup: false,
      selectedItemMap: {},
      openAccordionList: ['bundleAccordion'],
      variantIndex: null,
      recipeQuantityKey: 0,
      maxAllowedChildSku,
      bundleRecipeError: validationObj.bundleRecipeError,
      isChangeSkuPopup: false,
      selectedVariantObj: {},
      reqProductSku: ''
    }
  },
  watch: {
    bundleDetailsSectionCountKey () {
      this.openAccordionList = ['bundleAccordion']
      this.bundleRecipeError = validationObj.bundleRecipeError
      if (this.pageName === 'edit') {
        this.validator = validationObj.bundleRecipe
      }
    },
    selectedExistingProductData (newVal, oldVal) {
      if (newVal.productSku !== oldVal.productSku) {
        this.validator = []
        this.reqProductSku = newVal.productSku
        this.updateRecipeInfo(true)
      }
    }
  },
  created() {
    if (this.pageName !== 'edit' && this.pageName !== 'copyProduct') {
      this.validator = validationObj.productItems
    } else {
      // Data is already present no need to fetch it again
      this.updateRecipeInfo()
    }
  },
  methods: {
    updateRecipeInfo (isAPICallNeeded) {
      if (productDetailStore().getProductItemL4List.content.length && !isAPICallNeeded) {
        if (this.pageName === 'copyProduct') {
          this.validator = validationObj.productItems
        } else {
          this.validator = validationObj.bundleRecipe
          if (this.isVariantUpdatedInEdit) {
            const deletedProductItems = []
            for (let itemSku in productDetailStore().getItemBasicDetailsByProductSkuItemsMap) {
              if (!validationObj.productItems.find(item => item.itemSku === itemSku) && !productDetailStore().getItemBasicDetailsByProductSkuItemsMap[itemSku].presentInNextPage) {
                deletedProductItems.push({itemSku, itemCode: this.getItemBasicDetailsByProductSkuItemsMap[itemSku].itemCode})
              }
            }
            this.validator = this.validator.filter(l4 => !deletedProductItems.some(item => item.itemSku === l4.itemSku))
            validationObj.bundleRecipe = this.validator
          }
        }
        this.openAccordionList = ['bundleAccordion']
      } else {
        this.getL4ItemsWithBundleRecipes(true)
      }
    },
    isImagesPresent (index) {
      if (this.pageName !== 'edit') {
        return !!this.validator && this.validator[index] && this.validator[index].Images && this.validator[index].Images.length
      }
      return true
    },
    getMainImage (index) {
      if (this.pageName !== 'edit') {
        const mainImg = this.validator[index].Images.find(img => img.mainImages)
        if (mainImg) {
          return mainImg.src ? mainImg.src : commonActions.getImgPath(mainImg.locationPath, mainImg.activeLocation || mainImg.active)
        }
        return this.validator[index].Images[0]?.src
      } else {
        return commonActions.getImgPath(this.validator[index].mainImageUrl, this.validator[index].active)
      }
    },
    getRecipeImage (variantIndex, recipeIndex) {
      const mainImageUrl = this.validator[variantIndex]['bundleRecipe'][recipeIndex]['mainImageUrl']
      return commonActions.getImgPath(mainImageUrl, true)
    },
    removeChildSku (index, recipeIndex) {
      if (this.pageName === 'edit' && !this.validator[index].bundleRecipeEditable) {
        return
      }
      this.validator[index]['bundleRecipe'].splice(recipeIndex, 1)
      if (this.pageName === 'edit' && productDetailStore().getL4itemsListMap[this.validator[index].itemSku]?.bundleItemResponses?.length
        && !this.validator[index].bundleRecipe.length) {
        this.validator[index]['editRecipeError'] = true
      }
      this.refreshRecipeCount++
      this.updateBundleRecipeInValidationObject(index)
    },
    getL4ItemsWithBundleRecipes () {
      if ((this.pageName === 'edit' || this.pageName === 'copyProduct') && this.openAccordionList.length && !this.validator.length) {
        const requestBody = {
          needRevision: this.isNeedCorrection,
          productSkus: [this.reqProductSku || this.getItemSkuInfo.productSku]
        }
        useCommonStore().mutateTextLoader(true)
        productDetailStore().getL4ItemList({
          reqBody: requestBody,
          successCB: this.getL4ItemsWithBundleRecipesSuccess,
          vm: this,
          isFromBundle: true
        })
      }
    },
    getL4ItemsWithBundleRecipesSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      let res = JSON.parse(JSON.stringify(response.content))
      // Filtering out the response if any of the item is deleted in edit - SHEN-21334
      if (this.isVariantUpdatedInEdit) {
        const deletedProductItems = []
        for (let itemSku in this.getItemBasicDetailsByProductSkuItemsMap) {
          if (!validationObj.productItems.find(item => item.itemSku === itemSku) && !this.getItemBasicDetailsByProductSkuItemsMap[itemSku].presentInNextPage) {
            deletedProductItems.push({itemSku, itemCode: this.getItemBasicDetailsByProductSkuItemsMap[itemSku].itemCode})
          }
        }
        res = res.filter(l4 => !deletedProductItems.some(item => item.itemSku === l4.itemSku))
      }
      this.validator = res.map(item => {
        item.bundleRecipe = item.bundleItemResponses || []
        item.bundleRecipe.map(recipe => {
          recipe.isSelected = true
          recipe.productSku = recipe.itemSku.split('-').slice(0,-1).join('-')
          this.selectedItemMap[recipe.itemSku] = {...recipe, isSelected: true}
          return recipe
        })
        return item
      })
      if (this.pageName === 'copyProduct') {
        const recipeList = JSON.parse(JSON.stringify(this.validator))
        for (let i = 0; i < recipeList.length; i++) {
          const matchedIndex = validationObj.productItems.findIndex(item => item.generatedItemName === recipeList[i].generatedItemName)
          if (matchedIndex > -1) {
            validationObj.productItems[matchedIndex]['bundleRecipe'] = recipeList[i].bundleRecipe.filter(item => item.productStatus === 'ACTIVE')
          }
        }
        this.validator = validationObj.productItems
      } else {
        validationObj.bundleRecipe = JSON.parse(JSON.stringify(this.validator))
      }
      this.openAccordionList = ['bundleAccordion']
    },
    toggleChildSkuPopup (index) {
      this.variantIndex = index
      if (!this.openChildSkuPopup) {
        this.selectedItemMap = this.convertToMapByItemSku(this.validator[index]['bundleRecipe'])
      }
      this.openChildSkuPopup = !this.openChildSkuPopup
    },
    convertToMapByItemSku (bundleRecipe = []) {
      const tempMap = {}
      for (let i = 0; i < bundleRecipe.length; i++) {
        tempMap[bundleRecipe[i].itemSku] = bundleRecipe[i]
      }
      return tempMap
    },
    updateBundleRecipeInValidationObject (index, recipeIndex) {
      if (!isNaN(recipeIndex)) {
        this.validator[index]['bundleRecipe'][recipeIndex]['quantityErrorPresent'] = false
      }
      if (this.pageName === 'edit') {
        this.validator[index]['itemUpdated'] = true
        validationObj.bundleRecipe = JSON.parse(JSON.stringify(this.validator))
      } else if (!isNaN(recipeIndex)) {
        ++this.recipeQuantityKey
      }
    },
    updateSelectedItemMap (selectedItemMap) {
      if (this.variantIndex !== null && this.variantIndex !== undefined) {
        this.validator[this.variantIndex]['bundleRecipe'] = Object.values(selectedItemMap).filter(item => item.isSelected)
        this.validator[this.variantIndex]['editRecipeError'] = false
        this.bundleRecipeError = false
        validationObj.bundleRecipeError = false
      }
      this.updateBundleRecipeInValidationObject(this.variantIndex)
      this.toggleChildSkuPopup()
    },
    toggleChangeSkuPopup (selectedItem) {
      this.isChangeSkuPopup = !this.isChangeSkuPopup
      if (selectedItem) {
        this.updateSelectedSku(selectedItem)
      }
    },
    openChangeSkuPopup (itemCode, index, recipeIndex) {
      this.isChangeSkuPopup = true
      this.selectedVariantObj = {
        variantItemCode: itemCode,
        selectedVariantIndex: index,
        recipeIndex: recipeIndex
      }
    },
    updateSelectedSku (selectedItem) {
      this.validator[this.selectedVariantObj.selectedVariantIndex]['itemUpdated'] = true
      const quantity = this.validator[this.selectedVariantObj.selectedVariantIndex]['bundleRecipe'][this.selectedVariantObj.recipeIndex].quantity
      this.validator[this.selectedVariantObj.selectedVariantIndex]['bundleRecipe'][this.selectedVariantObj.recipeIndex] = {...selectedItem, quantity, sharedProduct: true, isSelected: true}
      validationObj.bundleRecipe = JSON.parse(JSON.stringify(this.validator))
      this.selectedItemMap[selectedItem.itemSku] = {...selectedItem, quantity, sharedProduct: true, isSelected: true}
    }
  },
  components: {
    BliAccordions,
    BliAccordion,
    BliAccordionHeader,
    BliAccordionContent,
    BliBadge,
    BliBanner,
    BliButton,
    BliField,
    BliTextField,
    BliIconSiDelete,
    BliIconSiPlus,
    ChildSkuSelectionPopup,
    ChangeSkuPopup
  },
  directives: {
    'digits-only': digitsonly
  }
}
