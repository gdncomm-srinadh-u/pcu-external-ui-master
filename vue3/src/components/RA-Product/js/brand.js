import {mapState} from 'pinia'

import {flow1Store} from '@vue3/store/module/flow1-store'
import {useCommonStore} from '@vue3/store/module/common-store'

import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import BliField from '@blibli/blue.field/dist/field/blue/Field'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliIconSiSearch from '@blibli/blue-dls-library-icon/dist/Search'
import BliLists from '@blibli/blue.lists/dist/lists/blue/Lists'
import BliList from '@blibli/blue.lists/dist/lists/blue/List'

import brandObj from '@vue3/app-constants/brand-data'
import BrandPopUp from '@vue3/components/RA-Product/PopUp'
import commonActions from '@vue3/utils/common-actions.js'
import validationObj from '@vue3/app-constants/validation-object'
import validationService from '@vue3/utils/validation-service'
import ClickOutside from '@vue3/directives/click-outside'
import formTrackerData from '@vue3/utils/form-trackers-data.js'
import productFieldTracker from '@vue3/utils/product-field-tracker.js'
import calculateProductScoring from '@vue3/utils/product-scoring/calculate-product-score-service'
// import RequestBrandMobile from '@/components/RA-Product/mobile/RequestBrandMobile'
import i18n from '@vue3/i18n'


export default {
  name: 'brandFeild',
  props: ['pageName', 'selectedBrandFromMobile', 'orderStatus', 'isBrandNeedRevision', 'isBrandRevised'],
  data () {
    return {
      brandName: '',
      brandCallFlag: false,
      brandSuggestions: [],
      showBrandPopUp: false,
      showBrandSuggestions: false,
      showAddBrandbtnFlag: false,
      validator: {},
      callOnDebounce: '',
      currentItem: -1,
      currentHeight: 0,
      totalItems: 0,
      visibleModal: true,
      commonActions
    }
  },
  watch: {
    getUndoOptionState (newVal, oldVal) {
      if (oldVal.clicked && !newVal.clicked) {
        this.generateBrandValidator()
      }
    }
  },
  created () {
    this.generateBrandValidator()
    this.callOnDebounce = commonActions.debounce(this.getBrandSuggestions, 300)
    if (this.selectedBrandFromMobile) {
      this.brandValidation(this.selectedBrandFromMobile)
      this.brandCallFlag = true
      this.getBrandSuggestions()
    }
  },
  computed: {
    ...mapState(flow1Store, ['getInvalidBrandStatus', 'getUndoOptionState']),
    ...mapState(useCommonStore, ['getCreateProductId', 'getFeatureSwitchData']),
    
    getCurrentLang () {
      return i18n.global.locale.value
    },
    isBrandDisable () {
      return this.pageName === 'edit' && (this.orderStatus || !this.getFeatureSwitchData.brandAndCategoryEditFromExternalEnabled)
    },
    isBrandValid () {
      return this.isBrandNeedRevision && !this.isBrandRevised && this.getFeatureSwitchData?.brandAndCategoryEditFromExternalEnabled
    }
  },
  methods: {
    hideBrandSuggestions () {
      this.showBrandSuggestions = false
      this.currentItem = -1
    },
    notAllowedKeys (event) {
      commonActions.restrictedKeys(event)
      if (event.keyCode !== 13) {
        this.currentItem = -1
      }
    },
    getBrandSuggestions (event) {
      flow1Store().mutateInvalidBrandStatus(true)
      this.validator.isSelected = false
      if (this.validator.value.length <= brandObj.brandCharacterLimit) {
        this.showBrandSuggestions = false
      }
      let invalidKeys
      if (event) {
        const charCodeBool = [219, 221, 57, 48, 54, 186]
        invalidKeys = charCodeBool.includes(event.keyCode)
      }
      if ((this.validator.value.length >= brandObj.brandCharacterLimit) && !invalidKeys) {
        this.showBrandSuggestions = true
        brandObj.searchFlag = this.brandCallFlag
        brandObj.value = this.validator.value.trim()
        this.brandCallFlag = false
        formTrackerData.flow1('f1-s1-search-brand-enter', 'step1', 'search-brand-enter', null, [{'id': '', 'cd_1': brandObj.value, 'cd_4': this.getCreateProductId}])
        flow1Store().getBrandSuggestions({
          params: {
            page: brandObj.page,
            size: brandObj.size,
            isSearch: brandObj.searchFlag,
            value: brandObj.value
          },
          success: this.callOnBrandSuggestionsSuccess
        })
      }
    },
    callOnBrandSuggestionsSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      this.brandSuggestions = response.content
      this.totalItems = response.metadata.totalItems
      this.currentItem = -1
      this.currentHeight = 0
      this.showAddBrandbtnFlag = this.showAddBrandButton(this.validator.value.toLowerCase())
      const listOfProtectedBrands = this.brandSuggestions.filter(item => item.protectedBrand)
      if (listOfProtectedBrands.length) {
        listOfProtectedBrands.forEach(item => {
          flow1Store().validateBrand({
            brandCode: item['predefinedAllowedAttributeCode'],
            successCB: this.getBrandStatusSuccess,
            vm: this
          })
        })
      }
    },
    hideAddBrandPopUp () {
      this.validator.value = commonActions.createCopyOfObj(brandObj.value)
      this.showBrandPopUp = false
      if (brandObj.newBrandRequest) {
        this.callAfterCreatingNewBrand()
      }
      brandObj.newBrandRequest = false
    },
    callAfterCreatingNewBrand () {
      flow1Store().mutateInvalidBrandStatus(true)
      useCommonStore().mutateTextLoader(true)
      setTimeout(function () {
        this.getBrandSuggestions()
        this.visibleModal = commonActions.getDeviceType() !== 'Web'
      }.bind(this), 5000)
    },
    showBrandComponent () {
      formTrackerData.flow1('f1-s1-add-brand-click', 'step1', 'add-brand-click', null, [{'id': '', 'cd_4': this.getCreateProductId}])
      this.showBrandPopUp = true
      brandObj.addBrandPopUpFlags.showAddBrandComponent = true
      flow1Store().mutateAddBrandComponentFlags(commonActions.createCopyOfObj(brandObj.addBrandPopUpFlags))
      if (commonActions.getDeviceType() !== 'Web') {
        this.visibleModal = false
        this.$router.push({
          query: {
            ...this.$route.query,
            section: 'request-brand'
          }
        })
      }
    },
    selectBrand (selectedBrand) {
      let brandObj = selectedBrand
      if (!brandObj) {
        brandObj = {
          brandApprovalStatus: 'APPROVED',
          id: '',
          predefinedAllowedAttributeCode: this.getFeatureSwitchData.noBrandAttributeCode,
          protectedBrand: false,
          sequence: null,
          value: 'no brand'
        }
      }
      if (!(selectedBrand?.protectedBrand && selectedBrand?.isValidBrand === false)) {
        this.validator.isSelected = true
        flow1Store().mutateSelectedBrandData(brandObj)
        if (this.pageName === 'edit') {
          this.$emit('brand-changed')
        }
        this.brandValidation(brandObj.value)
        this.showBrandSuggestions = false
        productFieldTracker.trackFieldBlur('brand', brandObj.value)
        if (commonActions.getDeviceType !== 'Web') {
          this.$emit('selectedBrandMobile', brandObj)
          this.closeBrandList()
        }
      }
    },
    getBrandStatusSuccess (response, brandCode) {
      const brandIndex = this.brandSuggestions.findIndex(item => item.predefinedAllowedAttributeCode === brandCode)
      if (brandIndex !== -1 && response && Object.keys(response.value).length) {
        this.brandSuggestions[brandIndex]['isValidBrand'] = response.value.authorised
      }
      this.brandSuggestions = commonActions.createCopyOfObj(this.brandSuggestions)
    },
    getSuggestedBrandValue (keyword, value) {
      const decodedValue = (value)
      if (decodedValue) {
        return `<span class='highlight'>${decodedValue.slice(0, keyword.length)}</span>${decodedValue.slice(keyword.length)}`
      } else {
        return null
      }
    },
    showAddBrandButton (searchString) {
      let start = 0
      let end = this.brandSuggestions.length - 1
      while (start <= end) {
        const mid = Math.floor((start + end) / 2)
        if (this.brandSuggestions[mid].value.toLowerCase() === searchString) {
          return true
        } else if (this.brandSuggestions[mid].value.toLowerCase() < searchString) {
          start = mid + 1
        } else {
          end = mid - 1
        }
      }
      return false
    },
    generateBrandValidator () {
      this.validator = validationObj['productInfo']['brand']
    },
    brandValidation (brandName) {
      if (!brandName) {
        this.validator.isSelected = false
      } else {
        this.validator.value = brandName
      }
      this.validateData()
    },
    validateData () {
      const validationData = validationService.validateFieldData('brand', this.validator.value, 'isEmpty')
      this.validator['isValid'] = validationData['isValid']
      validationObj['productInfo']['brand'].value = this.validator.value
      validationObj['productInfo']['brand'].isValid = validationData['isValid']
      validationObj['productInfo']['brand'].isSelected = this.validator.isSelected
      calculateProductScoring.generateProductScore('brand', this.validator.isSelected ? this.validator.value : '')
      if (this.isBrandNeedRevision && this.getFeatureSwitchData?.brandAndCategoryEditFromExternalEnabled) {
        this.$emit('brand-updated')
      }
    },
    onArrowUp () {
      if (this.currentItem > 0) {
        this.currentItem--
        this.fixScrolling(0, this.currentItem)
      }
    },
    onArrowDown () {
      if (this.currentItem < this.brandSuggestions.length - 1) {
        this.currentItem++
        this.fixScrolling(1, this.currentItem)
      }
    },
    onEnter (event) {
      if (this.brandSuggestions[this.currentItem] && this.brandSuggestions.length > this.currentItem) {
        this.selectBrand(this.brandSuggestions[this.currentItem])
        this.brandSuggestions.length = 0
      } else {
        this.getBrandSuggestions(event)
      }
    },
    fixScrolling (direction, item) {
      const listItemHeight = this.$refs.containerOptions[this.currentItem].$refs.listItem.clientHeight
      if (direction === 1) {
        this.currentHeight = item !== 0 ? this.currentHeight + listItemHeight : 0
      } else {
        this.currentHeight = item !== 0 ? this.currentHeight - listItemHeight : 0
      }
      this.$refs.scrollContainer.$refs.blulist.scrollTop = this.currentHeight
    },
    clearSelection () {
      this.currentItem = -1
    },
    closeBrandList () {
      this.visibleModal = false
      this.$emit('closeBrandList')
    },
    requestBrandSuccess () {
      this.hideAddBrandPopUp()
    },
    closeRequestBrandMobile () {
      this.$router.go(-1)
    },
    reDirectToBrandAuthDetail() {
      const routeData = this.$router.resolve({ name: 'BrandAuthDetail' })
      window.open(routeData.href, '_blank')
    }
  },
  components: {
    BliTooltip,
    BliField,
    BliTextField,
    BliIconSiSearch,
    BliLists,
    BliList,
    BrandPopUp
  },
  directives: {
    ClickOutside,
    BliList
  }
}
