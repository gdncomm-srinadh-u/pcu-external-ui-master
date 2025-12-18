import {mapState} from 'pinia'
import { defineAsyncComponent } from 'vue';

import {productListingStore} from '@vue3/store/module/product-listing-store'
import {useCommonStore} from '@vue3/store/module/common-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {flow2Store} from '@vue3/store/module/flow2-store'

import BliIconSiMoney from '@blibli/blue-dls-library-icon/dist/Money'
import BliIconSiPlus from '@blibli/blue-dls-library-icon/dist/Plus'
import BliIconSiCalculator from '@blibli/blue-dls-library-icon/dist/Calculator'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliSearchBar from '@blibli/blue.search-bar/dist/search-bar/blue/SearchBar'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliTabs from '@blibli/blue.tabs/dist/tabs/blue/Tabs'
import BliTab from '@blibli/blue.tabs/dist/tabs/blue/Tab'
import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import BliOnboardingTooltip from '@blibli/blue-pattern.onboarding-tooltip/dist/onboarding-tooltip/blue-pattern/OnboardingTooltip'

import formTrackerData from '@vue3/utils/form-trackers-data.js'
import commonActions from '@vue3/utils/common-actions.js'
import commonService from '@vue3/utils/common-service.js'
import variantCreationService from '@vue3/utils/RA-Utils/variant-creation-service'
import commonConstants from '@vue3/app-constants/common-constants.js'
import variantListObj from '@vue3/app-constants/variant-list-obj.js'
import allStepsValidation from '@vue3/utils/all-steps-validations-service'
import i18n from '@vue3/i18n'
import commonServiceAllDevices from '@vue3/utils/RA-Utils/common-service-all-devices.js'
import wholesaleObject from '@vue3/utils/wholesale-validation.js'
import validationObj from '@vue3/app-constants/validation-object'
import distributionObj from '@vue3/app-constants/distribution-object'

const VariantDialogBox  = defineAsyncComponent(() => import('@vue3/components/RA-Product/VariantDialogBox'))
const DlsDialogBox  = defineAsyncComponent(() => import('@vue3/components/common/DLSDialogBox'))
const CopyWholesaleDialog  = defineAsyncComponent(() => import('@vue3/components/RA-Product/mobile/CopyWholesaleDialog'))
const PriceStockBasicInfo  = defineAsyncComponent(() => import('@vue3/components/RA-Product/PriceStockBasicInfo'))
const PriceStockBasicInfoView  = defineAsyncComponent(() => import('@vue3/components/RA-Product/PriceStockBasicInfoView'))
const PriceStockDiscountAndWholesale  = defineAsyncComponent(() => import('@vue3/components/RA-Product/PriceStockDiscountAndWholesale'))
const PriceStockDiscountView  = defineAsyncComponent(() => import('@vue3/components/RA-Product/PriceStockDiscountView'))
const PriceStockSchedulerView  = defineAsyncComponent(() => import('@vue3/components/RA-Product/PriceStockSchedulerView'))
const PriceStockB2bInfo  = defineAsyncComponent(() => import('@vue3/components/RA-Product/PriceStockB2bInfo'))
const PriceStockScheduleInfo  = defineAsyncComponent(() => import('@vue3/components/RA-Product/PriceStockScheduleInfo'))
const PriceStockOtherInfo  = defineAsyncComponent(() => import('@vue3/components/RA-Product/PriceStockOtherInfo'))
const PriceStockOtherInfoView  = defineAsyncComponent(() => import('@vue3/components/RA-Product/PriceStockOtherInfoView'))
const Calculator  = defineAsyncComponent(() => import('@vue3/components/common/Calculator'))
const MobileTooltip  = defineAsyncComponent(() => import('@vue3/components/RA-Product/mobile/MobileTooltip'))
const MwebCalculator  = defineAsyncComponent(() => import('@vue3/components/RA-Product/mobile/MwebCalculator'))
const PriceStockBasicInfoMobile  = defineAsyncComponent(() => import('@vue3/components/RA-Product/mobile/PriceStockBasicInfoMobile'))
const PriceStockDiscountAndWholesaleMobile  = defineAsyncComponent(() => import('@vue3/components/RA-Product/mobile/PriceStockDiscountAndWholesaleMobile'))
const PriceStockOtherInfoMobile  = defineAsyncComponent(() => import('@vue3/components/RA-Product/mobile/PriceStockOtherInfoMobile'))
const PriceStockB2bInfoView  = defineAsyncComponent(() => import('@vue3/components/RA-Product/PriceStockB2bInfoView'))
const BundleRecipeView  = defineAsyncComponent(() => import('@vue3/components/RA-Product/product-bundling/BundleRecipeView'))
const BundleRecipe  = defineAsyncComponent(() => import('@vue3/components/RA-Product/product-bundling/BundleRecipe'))

export default {
  name: 'PriceStockComponent',
  props: ['isArchived', 'freeSampleValue', 'pageName', 'searchKeyword', 'defaultShippingConfig', 'ignoreOnInitOfEdit', 'errPageTabData', 'isNeedCorrection',
    'vendorNeedCorrectionMap', 'initialDefaultAddress', 'updateMultiPickupAtVariantSection', 'pickupPointIdsUpdate', 'updateFbbPickupPoint',
    'previousSelectedPickupPoint', 'pickupPointDetailsByPPCodes', 'fbbPickupPointDetailsByPPCodes', 'itemFbbPickupPointDetail',
    'familyColourGroupMapData', 'updateBundleDetailsSectionCount', 'selectedBundleRadio', 'selectedExistingProductData', 'updateMultiPickupPointsAtVariantSection', 'ppAccessOnboardingFlag', 'isB2cActivated',
    'isB2bActivated', 'viewDetailTabChangeForPoKey'],
  computed: {
    ...mapState(useCommonStore, ['getFeatureSwitchData', 'getBusinessPartner', 'getUserAccessibilities', 
      'getCreateProductId', 'getMinimumPrice', 'getLanguageKey', 'getFbbPickupPointList', 'getUserDetails','getShowPreorderQuota']),
    ...mapState(flow1Store, ['getIsDuplicateProduct', 'getSelectedCatCode', 'getProductItemAttributes',
      'getIsExistingProduct', 'getSelectedAttrValues', 'getProductName', 'getCategoryChangeFlag', 'getFamilyColorGroupMap', 'getCategoryData', 'getIsSizeAttributeError']),
    ...mapState(productDetailStore, ['getItemSkuInfo', 'getL5Variants', 'getItemBasicDetailsByProductSkuItemsMap']),
    ...mapState(productListingStore, ['getIsSyncStockAndProductPermission']),
    ...mapState(flow2Store, ['getSizeTypeNotSelectedError']),

    isNewPickupPointsAdded () {
      if (this.pageName === 'edit' && this.variantListData.length && this.variantListData[0].pickupPoints) {
        return this.variantListData[0].pickupPoints.some(pickupPoint => pickupPoint.newlyAdded)
      }
      return false
    },
    isPickupPointRemoved () {
      if (this.pageName === 'edit' && this.variantListData.length && this.variantListData[0].pickupPoints) {
        return this.variantListData[0].pickupPoints.some(pickupPoint => pickupPoint.deleted)
      }
      return false
    },
    isVariantAddedRemoved () {
      return this.variantListData.some(variant => variant.newlyAddedItem)
    },
    checkVariantCreationAttribute () {
      return flow1Store().getProductItemAttributes.some(attribute =>
        attribute.attributeType === 'DEFINING_ATTRIBUTE' || (attribute.attributeType === 'DESCRIPTIVE_ATTRIBUTE' && attribute.variantCreation))
    },
    isPresentInEditVariantMerchantList () {
      let allowedMerchantList = this.getFeatureSwitchData.editVariantMerchantList || ''
      allowedMerchantList = allowedMerchantList.replace(/'/g, '"')
      if (!allowedMerchantList || !JSON.parse(allowedMerchantList).length) {
        return true
      }
      const merchantCode = this.getBusinessPartner.businessPartnerCode
      // we are expecting allowedMerchantList list to be as Array of strings(merchantCode) like this "["DR6-44662", ...]"
      return JSON.parse(allowedMerchantList).includes(merchantCode)
    },
    isOnlyB2bSeller () {
      return commonActions.isOnlyB2bSeller()
    },
    checkBundlingEligible () {
      return commonActions.checkBundlingEligible() 
    },
    isScheduleTabEnabled () {
      return this.getFeatureSwitchData?.enableSchedulesAtL5 && !this.isNeedCorrection && (this.pageName === 'view' || this.pageName === 'edit')
    },
    isScheduleTabDisable () {
      return this.isScheduleTabEnabled && (this.freeSampleValue ||
        (this.defaultShippingConfig.regular.isShown && !this.defaultShippingConfig.regular.value) || commonActions.isPureB2bSeller() || this.isOnlyDistributionPPSelected)
    },
    isOnlyDistributionPPSelected () {
      return this.isRanchMarketEnabled && validationObj.pickupPointIds.every(pp => pp.distribution === true)
    },
    isRanchMarketEnabled () {
      return commonActions.isRanchMarketEnabled()
    },
    isAccessToasterVisible () {
      return this.getUserDetails?.pickupPoints?.length
    },
    showSizeAttributeError () {
      return this.getIsSizeAttributeError && commonService.showSizeAttributeError(this.getSelectedAttrValues)
    },
    showPreOrderColumn () {
      return commonActions.showPreOrderInfo() && this.getShowPreorderQuota
    }
  },
  data () {
    return {
      showVariantDialog: false,
      title: 'Price & Stock',
      selectedTab: 1,
      isCalculatorPopupOpen: false,
      priceMarginData: 0,
      variantList: [],
      updatePriceStockSection: 0,
      bundleDetailsSectionCountKey: 0,
      variantsCount: 0,
      validator: [],
      variantListData: [],
      pageSize: commonConstants.l5PageSize,
      currentPage: 1,
      searchText: '',
      wholesaleUpdate: 0,
      isDLSDialogBoxOpen: false,
      isWholesaleCopyDialogBoxOpen: false,
      isMandatoryAttribute: false,
      startVariantIndex: 0,
      endVariantIndex: 0,
      previousPageRemainingPP: 0,
      dlsDialogData: {},
      selectedPickupPoints: [],
      attributesData: {},
      variantItemMap: {},
      callOnDebounce: '',
      visibleModal: true,
      searchHeader: false,
      showTooltipInfo: false,
      isNotInitalState: false,
      isNewVariantAddedOrDeleted: false,
      tooltipData: {},
      newlyAddedVariantsforWarehouseMerchantInEdit: {},
      familyColorGroupMap: this.familyColourGroupMapData,
      isVariantUpdatedInEdit: false,
      isBundleProduct: false,
      isSizeChartResetForCategoryChange: false,
      tabList: [{
        name: 'ra_product.basic_info'
      }, {
        name: 'ra_product.discount_and_wholesale'
      }, {
        name: 'schedule.scheduler'
      },{
        name: 'b2b.b2b_info'
      }, {
        name: 'ra_product.otherInfo'
      }],
      profitMarginRequest: {},
      tabs: undefined
    }
  },
  watch: {
    familyColourGroupMapData (newVal) {
      this.familyColorGroupMap = newVal
    },
    isB2bActivated (newVal) {
      if (!newVal && this.isOnlyB2bSeller) {
        this.setB2bConfigToPickupPoints(newVal)
      }
    },
    getProductItemAttributes (attributes) {
      // In edit mode, only update mandatory attribute flag, don't process variant changes
      if (this.pageName === 'edit') {
        if (attributes && attributes.length) {
          this.isMandatoryAttribute = attributes.some(this.checkMandatoryVariantCreationAttribute)
        } else {
          this.isMandatoryAttribute = false
        }
        if (this.isRanchMarketEnabled) {
          this.$emit('is-mandatory-attribute', this.isMandatoryAttribute)
        }
        return
      }
      this.getProductItemAttributesForFlow1(attributes, false)
    },
    errPageTabData (newVal, oldVal) {
      if (newVal && (newVal.currentPage !== oldVal?.currentPage || newVal.currentPage !== this.currentPage) && this.pageName !== 'edit' && this.pageName !== 'view') {
        this.gotoPage(newVal.currentPage)
      }
      if (newVal && (newVal.currentTab !== oldVal?.currentTab || newVal.currentTab !== this.selectedTab)) {
        this.tabClick(newVal.currentTab)
      }
    },
    getProductName (newVal, oldVal) {
      if (commonActions.getDeviceType() === 'Web') {
        this.setProductName(newVal, oldVal, validationObj.productItems)
      } else {
        this.setProductName(newVal, oldVal, validationObj.mobileProductItems)
      }
    },
    defaultShippingConfig (newVal, oldVal) {
      const {regular, cnc} = newVal
      const regularToggleValue = regular && regular.value
      const cncToggleValue = cnc && cnc.value
      if (regularToggleValue !== oldVal.regular.value && !this.ignoreOnInitOfEdit) {
        this.setDefaulRegularConfigToPickupPoints(regularToggleValue)
      }
      if ((!regularToggleValue && regularToggleValue !== oldVal.regular.value) || (cncToggleValue && cncToggleValue !== oldVal.cnc.value)) {
        this.setDefaultSchedules()
        this.tabClick(1)
      }
      if (cncToggleValue !== oldVal.cnc.value && !this.ignoreOnInitOfEdit) {
        this.setDefaulCNCConfigToPickupPoints(cncToggleValue)
      } else {
        // added this to avoid code smell
      }
    },
    isB2cActivated (newVal) {
      if (!newVal && !commonActions.checkMultiPickupEnabled()) {
        this.setDefaulRegularConfigToPickupPoints(newVal)
      }
    },
    freeSampleValue (newVal) {
      if (newVal) {
        // second parameter to turn OFF wholesaleActivated Flag value
        this.setDefaulRegularConfigToPickupPoints(false, true)
        this.setDefaultSchedules()
        this.tabClick(1)
      }
    },
    getCategoryChangeFlag: {
      handler (isCategoryChange, oldVal) {
        if (isCategoryChange && this.pageName !== 'edit') {
          this.getProductItemAttributesForFlow1(flow1Store().getProductItemAttributes, true)
          this.familyColorGroupMap = {}
        }
        // Reset the flag when category change flag becomes true (new category change started)
        if (isCategoryChange && !oldVal && this.pageName === 'edit') {
          this.isSizeChartResetForCategoryChange = false
        }
      },
      deep: true,
      immediate: true
    },
    updateMultiPickupAtVariantSection () {
      if (commonActions.getDeviceType() === 'Web') {
        this.variantList = validationObj.productItems
      } else {
        this.variantList = validationObj.mobileProductItems
      }
      this.isNotInitalState = true
      if (this.pageName !== 'edit' && this.pageName !== 'view') {
        this.currentPage = 1
      }
      this.selectedPickupPoints = validationObj.pickupPointIds
      this.selectedPickupPoints = this.removeFbbDefaultPpIfFbbAtL3IsOff(this.selectedPickupPoints)
      this.updateVariantListData()
    },
    updateMultiPickupPointsAtVariantSection () {
      if (this.pageName === 'edit' && this.validator[0].pickupPoints?.length) {
        this.validator = this.validator.map(item => {
          let defaultPickupPoints = this.getDefaultPickupPointList()
          defaultPickupPoints = defaultPickupPoints.filter(pp => !pp.deleted)
          for(let defaultPP of defaultPickupPoints) {
            if (item.isNextPageItem) {
              // This case is for more than 50 L5 case for next page variants, where if any mismatch of pickup point is present then,
              // we are adding remaining pickup points to the variant based on two conditions
              // 1. pickup point is not present in pickupPointCodes and 
              // 2. Pickup point is not already present in item.pickupPoints
              if (!(item.pickupPointCodes.some(pickupPointId => pickupPointId === defaultPP.pickupPointId) ||
                item.fbbPickupPointCodes.some(pickupPointId => pickupPointId === defaultPP.pickupPointId)) && 
                !item.pickupPoints.some(pp=> pp.pickupPointId === defaultPP.pickupPointId)) {
                item.pickupPoints.push({...defaultPP, newlyAdded: true})
              }
            } else if (!item.pickupPoints.some(pp=> pp.pickupPointId === defaultPP.pickupPointId)) {
              item.pickupPoints.push({...defaultPP, newlyAdded: true})
            }
          }
          return item
        })
      }
    },
    pickupPointIdsUpdate () {
      this.selectedPickupPoints = validationObj.pickupPointIds
      this.selectedPickupPoints = this.removeFbbDefaultPpIfFbbAtL3IsOff(this.selectedPickupPoints)
      this.setInitialVariantDataForDistributionPP()
    },
    updateFbbPickupPoint () {
      if (!('isDifferentLocations' in validationObj.fbbPickupPointIds)) {
        if ((this.pageName !== 'edit' && this.pageName !== 'view') || (this.pageName === 'edit' && !this.defaultShippingConfig.fbb.value)) {
          if (this.pageName !== 'edit' && this.defaultShippingConfig.fbb.value) {
            this.isNotInitalState = true
          }
          this.updateVariantListData()
        } else {
          this.updateFbbL5()
        }
      } else {
        if (this.pageName !== 'edit' || (this.pageName === 'edit' && !this.defaultShippingConfig.fbb.value)) {
          this.setInitialVariantData()
          this.updatePriceStockSectionKey()
        } else {
          this.updateFbbL5()
        }
      }
    },
    updateBundleDetailsSectionCount () {
      this.bundleDetailsSectionCountKey++
    },
    viewDetailTabChangeForPoKey() {
      this.tabClick(1)
    }
  },
  mounted () {
    this.tabs = this.$refs.tabsRef?.tabContainer
  },
  created () {
    if (!this.isOnlyB2bSeller) {
      this.tabList = this.tabList.filter(tab => tab.name !== 'b2b.b2b_info')
    }
    if (!this.isScheduleTabEnabled) {
      this.tabList = this.tabList.filter(tab => tab.name !== 'schedule.scheduler')
    }
    this.callOnDebounce = commonActions.debounce(this.getL5Details, 300)
    this.searchText = this.searchKeyword
    this.setInitialVariantData()
    this.selectedPickupPoints = validationObj.pickupPointIds
    this.selectedPickupPoints = this.removeFbbDefaultPpIfFbbAtL3IsOff(this.selectedPickupPoints)
    this.getAttributesData()
    this.updateVariantListData()
    this.getProductItemAttributesForFlow1(this.getProductItemAttributes, false)
    if ((this.pageName === 'edit' || this.pageName === 'view') && this.getL5Variants.metadata) {
      this.currentPage = this.getL5Variants.metadata.page + 1
      this.setProductPickupPointData()
    }
    if (this.pageName === 'edit' || this.pageName === 'view') {
      for (const itemSku in this.getItemBasicDetailsByProductSkuItemsMap) {
        // added if check for console error find
        if (this.getItemBasicDetailsByProductSkuItemsMap[itemSku].itemAttributes.length) {
          const familyColorData = this.getItemBasicDetailsByProductSkuItemsMap[itemSku].itemAttributes.find(attr => attr.attributeCode === 'FA-2000060') ||
          flow1Store().getCategoryData.categoryAttributes?.find(attr => attr.attributeCode === 'FA-2000060')
          const colorData = this.getItemBasicDetailsByProductSkuItemsMap[itemSku].itemAttributes.find(attr => attr.attributeName === 'Warna')
          if (familyColorData && colorData) {
            familyColorData.value = familyColorData.value || 'No family color'
            if (!this.familyColorGroupMap[familyColorData.value]) {
              this.familyColorGroupMap[familyColorData.value] = []
            }
            if (!this.familyColorGroupMap[familyColorData.value].includes(colorData.value)) {
              this.familyColorGroupMap[familyColorData.value].push(colorData.value)
            }
          }
        }
      }
    } else if (this.pageName === 'flow2' || this.pageName === 'copyProduct') {
      this.familyColorGroupMap = this.getFamilyColorGroupMap
    }
    const selectedColorFamily = {}
    for (const familyColor in this.familyColorGroupMap) {
      for (let color of this.familyColorGroupMap[familyColor]) {
        selectedColorFamily[color] = {
          value: familyColor !== 'No family color' ? familyColor : '',
          name: color
        }
      }
    }
    flow1Store().mutateSelectedColorFamily(selectedColorFamily)
    this.emitFamilyColourGroupMap()
    if (this.checkBundlingEligible && this.$route.query.bundleProduct) {
      this.isBundleProduct = true
    }
  },
  methods: {
    loadDistributionSection () {
      this.$emit('reload-distribution-section')
    },
    isDistributionPPSelected () {
      return commonActions.isDistributionPPSelected()
    },
    removeFbbDefaultPpIfFbbAtL3IsOff (pickupPoints) {
      if (this.pageName !== 'edit' && commonActions.checkMultiPickupEnabled() &&
        (this.defaultShippingConfig.fbb.isShown && !this.defaultShippingConfig.fbb.value)
        && pickupPoints.length) {
        return pickupPoints.filter(selectedPp => !selectedPp.fbbActivated)
      }
      return pickupPoints
    },
    configData (variantIndex, pickupPointIndex) {
      return { 
        DEFAULT: { 
          display: this.validator[variantIndex]['pickupPoints'][pickupPointIndex]['display'],
          buyable: this.validator[variantIndex]['pickupPoints'][pickupPointIndex]['buyable']
        },
        CNC: { 
          display: this.validator[variantIndex]['pickupPoints'][pickupPointIndex]['cncDisplay'],
          buyable: this.validator[variantIndex]['pickupPoints'][pickupPointIndex]['cncBuyable']
        }
      }
    },
    isCncAndDeliveryOffline (variantIndex, pickupPointIndex) {
      const { buyable, display, cncBuyable, cncDisplay } = this.validator[variantIndex]['pickupPoints'][pickupPointIndex] 
      return !buyable && !display && !cncBuyable && !cncDisplay
    },
    isProductStatusDropDownVisible (variantIndex, pickupPointIndex) {
      return commonActions.isAmphiUser() || commonActions.isAnyChannelBuyableOrTeaser(this.configData(variantIndex, pickupPointIndex))
    },
    closeOnboardingPpAccess () {
      this.$emit('closeOnboardingPpAccess')
    },
    emitFamilyColourGroupMap () {
      this.$emit('update-family-color-group-map', this.familyColorGroupMap)
    },
    setB2bConfigToPickupPoints (b2bToggleValue) {
      if (this.validator.length && this.validator[0].pickupPoints && this.validator[0].pickupPoints.length) {
        for (let i = 0; i < this.validator.length; i++) {
          for (let j = 0; j < this.validator[i]['pickupPoints'].length; j++) {
            if (!this.isPPAccessFeatureAndMultiPickupEnabled() || commonActions.isL5Accessible(this.validator[i]['pickupPoints'][j].pickupPointId)) {
              this.validator[i]['pickupPoints'][j]['b2bBuyable'] = b2bToggleValue
              this.validator[i]['pickupPoints'][j]['b2bDisplay'] = b2bToggleValue
              this.validator[i].itemUpdated = true
              this.validator[i]['pickupPoints'][j].pickupPointUpdated = true
            }
          }
        }
        this.updatePriceStockSection++
      }
    },
    updateFamilyColorGroup (data) {
      this.familyColorGroupMap = data
      this.emitFamilyColourGroupMap()
    },
    newlyAddedVariantsInEditForWarehouseMerchant (data) {
      this.newlyAddedVariantsforWarehouseMerchantInEdit = data
    },
    setInitialVariantData () {
      if (commonActions.getDeviceType() === 'Web') {
        this.validator = validationObj.productItems
        this.variantList = validationObj.productItems
      } else {
        this.validator = validationObj.mobileProductItems
        this.variantList = validationObj.mobileProductItems
      }
      if (this.pageName !== 'view') {
        this.setInitialVariantDataForDistributionPP()
      }
      this.variantListData = JSON.parse(JSON.stringify(this.variantList))
    },
    setInitialVariantDataForDistributionPP () {
      if (!validationObj.pickupPointIds.some(obj => obj.distribution)) {
        return
      }
      // Handle empty variant list case
      if (!this.variantList.length) {
        distributionObj.distributionData.distributionItemMap = {}
        this.loadDistributionSection()
        return
      }
      const skeletonTemplate = distributionObj.distributionSkeletonObj
      const distributionMap = distributionObj.distributionData.distributionItemMap
      for (let i = 0; i < this.variantList.length; i++) {
        const variant = this.variantList[i]
        const validator = this.validator[i]
        let uniqueId = variant.uniqueId
        if (!uniqueId) {
          uniqueId = variant.skuCode || commonActions.generateRandomUniqueId()
          variant.uniqueId = uniqueId
          validator.uniqueId = uniqueId
        }
        if (!distributionMap[uniqueId]) {
          distributionMap[uniqueId] = {
            ...JSON.parse(JSON.stringify(skeletonTemplate)),
            skuCode: uniqueId,
            itemName: variant.generatedItemName
          }
        } else {
          distributionMap[uniqueId].itemName = variant.generatedItemName
        }
      }
      this.variantListData = JSON.parse(JSON.stringify(this.variantList))
      this.loadDistributionSection()
    },
    setProductPickupPointData () {
      this.variantItemMap = JSON.parse(JSON.stringify(commonServiceAllDevices.getVariantList(this.variantItemMap)))
      this.variantsCount = Object.keys(this.variantItemMap).length
      this.$emit('varint-list-with-L5s', this.variantItemMap)
    },
    setProductName (newVal, oldVal, productItems) {
      if (!flow1Store().getProductItemAttributes.length) {
        productItems[0].generatedItemName = newVal
        productItems[0].itemName = newVal
        // uniqueId will be there only in case of ranch market and if D PP is selected
        if (productItems[0].uniqueId) {
          distributionObj.distributionData.distributionItemMap[productItems[0].uniqueId].itemName = newVal
        }
      } else {
        for (let item of productItems) {
          item.generatedItemName = item.generatedItemName.replace(oldVal, newVal)
          item.itemName = item.generatedItemName
          if (item.uniqueId) {
            distributionObj.distributionData.distributionItemMap[item.uniqueId].itemName = item.generatedItemName
          }
        }
      }
      if (this.isDistributionPPSelected()) {
        this.loadDistributionSection()
      }
      flow1Store().mutateVariantList(productItems)
    },
    getAttributesData () {
      if (this.getItemSkuInfo && this.getItemSkuInfo.attributes) {
        this.fetchAttributesData(this.getItemSkuInfo.attributes)
      }
    },
    updatePriceStockSectionKey () {
      this.updatePriceStockSection++
    },
    fetchAttributesData (attributes) {
      for (let i = 0; i < attributes.length; i++) {
        if (attributes[i].attributeType === 'DEFINING_ATTRIBUTE' ||
            (attributes[i].attributeType === 'DESCRIPTIVE_ATTRIBUTE' && attributes[i].variantCreation)) {
          if (!this.attributesData[attributes[i].attributeCode]) {
            this.attributesData[attributes[i].attributeCode] = JSON.parse(JSON.stringify(attributes[i]))
          } else {
            const values = this.attributesData[attributes[i].attributeCode]['values']
            this.attributesData[attributes[i].attributeCode]['values'] = [...new Set([...values, ...attributes[i].values])]
          }
        }
      }
    },
    setDefaulRegularConfigToPickupPoints (regularToggleValue, isWholesale) {
      if (this.validator.length && this.validator[0].pickupPoints && this.validator[0].pickupPoints.length) {
        for (let i = 0; i < this.validator.length; i++) {
          for (let j = 0; j < this.validator[i]['pickupPoints'].length; j++) {
            if (!this.isPPAccessFeatureAndMultiPickupEnabled() || commonActions.isL5Accessible(this.validator[i]['pickupPoints'][j].pickupPointId)) {
              if(this.validator[i]['pickupPoints'][j].delivery) {
                if (regularToggleValue && this.isProductStatusDropDownVisible(i,j) && !this.isCncAndDeliveryOffline(i,j)) {
                  this.validator[i]['pickupPoints'][j]['buyable'] = this.validator[i]['pickupPoints'][j]['cncBuyable']
                  this.validator[i]['pickupPoints'][j]['display'] = this.validator[i]['pickupPoints'][j]['cncDisplay']
                } else {
                  this.validator[i]['pickupPoints'][j]['buyable'] = regularToggleValue
                  this.validator[i]['pickupPoints'][j]['display'] = regularToggleValue
                }
              }
              if (isWholesale) {
                this.validator[i]['pickupPoints'][j]['wholesalePriceActivated'] = regularToggleValue
              }
              this.validator[i].itemUpdated = true
              this.validator[i]['pickupPoints'][j].pickupPointUpdated = true
            }
          }
        }
        this.updatePriceStockSectionKey()
      }
    },
    setDefaultSchedules () {
      if (this.validator.length && this.validator[0].pickupPoints && this.validator[0].pickupPoints.length) {
        for (let i = 0; i < this.validator.length; i++) {
          for (let j = 0; j < this.validator[i]['pickupPoints'].length; j++) {
            if (!this.isPPAccessFeatureAndMultiPickupEnabled() || commonActions.isL5Accessible(this.validator[i]['pickupPoints'][j].pickupPointId)) {
              this.validator[i]['pickupPoints'][j]['buyableSchedule'] = {startDateTime: '', endDateTime: '', startDate: '', startTime: '', endDate: '', endTime: ''}
              this.validator[i]['pickupPoints'][j]['discoverableSchedule'] = {startDateTime: '', endDateTime: '', startDate: '', startTime: '', endDate: '', endTime: ''}
              this.validator[i]['pickupPoints'][j]['scheduleRemoval'] = true
              this.validator[i].itemUpdated = true
              this.validator[i]['pickupPoints'][j].pickupPointUpdated = true
            }
          }
        }
        this.updatePriceStockSectionKey()
      }
    },
    setDefaulCNCConfigToPickupPoints (cncToggleValue) {
      if (this.validator.length && this.validator[0].pickupPoints && this.validator[0].pickupPoints.length) {
        for (let i = 0; i < this.validator.length; i++) {
          for (let j = 0; j < this.validator[i]['pickupPoints'].length; j++) {
            if (!this.isPPAccessFeatureAndMultiPickupEnabled() || commonActions.isL5Accessible(this.validator[i]['pickupPoints'][j].pickupPointId)) {
              if (this.validator[i]['pickupPoints'][j]['cncActivated']) {
                if (cncToggleValue && this.isProductStatusDropDownVisible(i,j) && !this.isCncAndDeliveryOffline(i,j)) {
                  this.validator[i]['pickupPoints'][j]['cncBuyable'] = this.validator[i]['pickupPoints'][j]['buyable']
                  this.validator[i]['pickupPoints'][j]['cncDisplay'] = this.validator[i]['pickupPoints'][j]['display']
                } else {
                  this.validator[i]['pickupPoints'][j]['cncBuyable'] = cncToggleValue
                  this.validator[i]['pickupPoints'][j]['cncDisplay'] = cncToggleValue
                }
              }
              this.validator[i].itemUpdated = true
              this.validator[i]['pickupPoints'][j].pickupPointUpdated = true
            }
          }
        }
        this.updatePriceStockSectionKey()
      }
    },
    checkMandatoryVariantCreationAttribute (attribute) {
      return (attribute.attributeType === 'DEFINING_ATTRIBUTE' || (attribute.attributeType === 'DESCRIPTIVE_ATTRIBUTE' && attribute.variantCreation)) && attribute.mandatory
    },
    setValidationObjBasedOnDeviceType (value) {
      if (commonActions.getDeviceType() === 'Web') {
        validationObj.productItems = value
      } else {
        validationObj.mobileProductItems = value
      }
    },
    getValidationObjBasedOnDeviceType () {
      if (commonActions.getDeviceType() === 'Web') {
        return validationObj.productItems
      } else {
        return validationObj.mobileProductItems
      }
    },
    setDefaultVariantForFlow2 (isClearRequired) {
      if (this.pageName === 'flow2' || this.pageName === 'copyProduct') {
        flow1Store().mutateVariantList([])
        if (!this.isMandatoryAttribute) {
          variantCreationService.init()
          this.validator = this.getValidationObjBasedOnDeviceType()
          this.$emit('update-common-images')
        } else if (isClearRequired && this.isMandatoryAttribute) {
          this.clearDefaultVariant()
        } else {
          // writing this to avaoid code smell
        }
      }
    },
    getProductItemAttributesForFlow1 (attributes, isClearRequired) {
      if (attributes && attributes.length) {
        this.isMandatoryAttribute = attributes.some(this.checkMandatoryVariantCreationAttribute)
      } else {
        this.isMandatoryAttribute = false
      }
      if (!this.isMandatoryAttribute && this.pageName === 'flow1') {
        this.setValidationObjBasedOnDeviceType([])
        flow1Store().mutateSelectedAttrValues({})
        this.setDefaultVariant()
      } else if (this.isMandatoryAttribute && this.pageName === 'flow1') {
        this.clearDefaultVariant()
      } else {
        // writing this to avaoid code smell
      }
      if (this.isRanchMarketEnabled) {
        this.$emit('is-mandatory-attribute', this.isMandatoryAttribute)
      }
      this.setDefaultVariantForFlow2(isClearRequired)
    },
    closeCalculator () {
      this.isCalculatorPopupOpen = false
    },
    getProfitCalculatorMargin (request) {
      this.profitMarginRequest = request
      this.showCalculator()
    },
    showCalculator () {
      if (!this.getCategoryData.b2bExclusive) {
        let requestbody = {
          basicProductPrice: 0,
          sellingPrice: 0
        }
        if (Object.keys(this.profitMarginRequest).length) {
          requestbody = this.profitMarginRequest
        }
        useCommonStore().mutateTextLoader(true)
        flow1Store().getCalculatorPriceMarginDetails({
          reqBody: {
            ...requestbody,
            categoryCode: this.getSelectedCatCode,
            businessPartnerCode: this.getBusinessPartner.businessPartnerCode
          },
          success: this.getPriceMarginDetailsSuccess,
          vm: this
        })
      }
    },
    pastePriceToAllVariants (sellingPrice) {
      this.isCalculatorPopupOpen = false
      for (let i = 0; i < this.validator.length; i++) {
        for (let j = 0; j < this.validator[i]['pickupPoints'].length; j++) {
          if (!commonActions.isL5Disabled(this.validator[i]['pickupPoints'][j]['pickupPointId'])) {
            this.validator[i]['pickupPoints'][j]['normalPrice'].value = this.getPrice(sellingPrice)
            this.validator[i]['pickupPoints'][j]['discount'] = 0
            this.validator[i]['pickupPoints'][j]['sellingPrice'].value = this.getPrice(sellingPrice)
            this.checkPriceValidation(i, j)
          }
        }
      }
    },
    getNumericPrice (val) {
      let value = val
      if (value === 0) {
        return 0
      }
      if (value.includes('.') || value.includes(',')) {
        value = value.replace(/[,/.]/g, '')
      }
      return parseInt(value, 10)
    },
    getPrice (value) {
      if (i18n.global.locale.value === 'id') {
        return (parseInt(value, 10)).toLocaleString(['ban', 'id'])
      } else {
        return (parseInt(value, 10)).toLocaleString()
      }
    },
    getPriceMarginDetailsSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      this.priceMarginData = response.body.value
      this.isCalculatorPopupOpen = true
    },
    openVariantDialog () {
      this.showVariantDialog = true
    },
    clearSearchText () {
      this.searchText = ''
      this.filterVariants()
    },
    filterVariants () {
      if (this.pageName !== 'edit' && this.pageName !== 'view') {
        this.currentPage = 1
        this.updateVariantListData()
      } else {
        // make API call to get search results
        this.callOnDebounce()
      }
    },
    getL5Details (page = 1) {
      this.$emit('get-l5-details', {page, searchText: this.searchText})
    },
    closeVariantDialog (variantList, isVariantRegenerate, isNewVariantAddedOrDeleted, performedAction) {
      this.isNotInitalState = true
      this.showVariantDialog = false
      this.isNotInitalState = true
      if (variantList) {
        // on click of save in variant dialog box
        this.variantList = variantList
        if (performedAction !== 'cancel') {
          this.currentPage = 1
        }
        if (isNewVariantAddedOrDeleted) {
          this.isNewVariantAddedOrDeleted = isNewVariantAddedOrDeleted
        }
        this.updateVariantListData()
        if (isVariantRegenerate) {
          this.$emit('reset-variant-image-data')
          // Reset size chart only when variants are regenerated in edit mode after category change
          // AND size chart hasn't been reset yet for this category change
          // This ensures size chart is reset only once per category change, even if user adds it again
          if (this.pageName === 'edit' && this.getCategoryChangeFlag && validationObj.sizeChartCode && !this.isSizeChartResetForCategoryChange
            && this.getFeatureSwitchData.brandAndCategoryEditFromExternalEnabled
          ) {
            validationObj.sizeChartCode = null
            validationObj.sizeChartName = null
            validationObj.sizeChartBusinessPartnerCode = null
            validationObj.sizeChartChanged = true
            flow1Store().mutateSelectedSizeChartCode(null)
            // Mark that size chart has been reset for this category change
            this.isSizeChartResetForCategoryChange = true
          }
        }
        this.$emit('update-common-images')
        this.$emit('more-than-50-edit-variant')
        this.isVariantUpdatedInEdit = true
      }
    },
    tabClick (tab) {
      // tab change
      this.selectedTab = tab
    },
    savePickupPointsAndGotoNextPage (dialogResponse) {
      this.isDLSDialogBoxOpen = false
      if (dialogResponse.type === 'confirm') {
        // make API call to get the page data
        this.$emit('save-pickup-point-and-go-next-page', dialogResponse.data)
      }
    },
    closeValidationInfo ({data}) {
      this.isDLSDialogBoxOpen = false
      if (this.pageName === 'edit') {
        this.currentPage = null
        setTimeout(() => {
          this.currentPage = this.getL5Variants.metadata?.page + 1
        }, 100)
      } else {
        const selectedPage = this.currentPage
        this.currentPage = null
        setTimeout(() => {
          this.currentPage = selectedPage
        }, 100)
      }
      this.tabClick(data)
    },
    gotoPage (page) {
      if (page !== this.currentPage && this.pageName !== 'view') {
        if (this.pageName !== 'edit') {
          this.variantListData = JSON.parse(JSON.stringify(this.variantList))
          this.setPageIndex()
        }
        const pageNameConditions = ['flow1', 'flow2', 'copyProduct'].includes(this.pageName)
        const validationResult =
          allStepsValidation.priceStockSectionValidations(this.startVariantIndex, pageNameConditions ? this.endVariantIndex : validationObj.productItems.length, 'section', undefined, this.pageName, undefined, this)
        if (!validationResult || (pageNameConditions && validationResult.currentPage !== this.currentPage)) {
          if (pageNameConditions) {
            this.currentPage = page
            this.updateVariantListData()
          } else {
            this.openSavePopup(page)
          }
        } else {
          this.dlsDialogData = {
            type: 'alert',
            title: this.$t('ra_product.price_stock_max_variant_error_title'),
            text: this.$t('ra_product.price_stock_max_variant_error_text'),
            confirmButtonText: this.$t('ra_product.price_stock_max_variant_error_confirm_btn'),
            data: validationResult.currentTab,
            confirmAction: this.closeValidationInfo
          }
          this.isDLSDialogBoxOpen = true
        }
      } else if (this.pageName === 'view') {
        this.getL5Details(page)
      } else {
        // nothing to do here, just fixed code smell
      }
    },
    openSavePopup (page) {
      let showTicker = false
      const registeredCampaignData = this.getL5Variants.content.filter(data => data.itemCampaignMapped)
      if (registeredCampaignData.length) {
        for (let i = 0; i < validationObj.productItems.length; i++) {
          for (let j = 0; j < validationObj.productItems[i].pickupPoints.length; j++) {
            const sellingPrice = wholesaleObject.getNumericValue(validationObj.productItems[i].pickupPoints[j].sellingPrice.value)
            const sellingPriceCheck = validationObj.productItems[i].pickupPoints[j].campaignMaxPrice < sellingPrice ||
              validationObj.productItems[i].pickupPoints[j].campaignMinPrice > sellingPrice
            if (sellingPriceCheck && validationObj.productItems[i].pickupPoints[j].itemCampaignMapped && validationObj.productItems[i].pickupPoints[j].priceUpdateCriteria &&
                validationObj.productItems[i].pickupPoints[j].priceUpdateCriteria.includes('ALLOWED')) {
              showTicker = true
              break
            }
          }
        }
      }
      this.dlsDialogData = {
        type: 'alert',
        title: this.$t('ra_product.price_stock_save_data_title'),
        text: this.$t('ra_product.price_stock_save_data_text'),
        ticker: showTicker ? {
          type: 'info',
          text: this.$t('ra_product.revise_the_price_info_ticker')
        } : {},
        confirmButtonText: this.$t('ra_product.save_btn'),
        cancelButtonText: this.$t('ra_product.back_btn'),
        data: page,
        confirmAction: this.savePickupPointsAndGotoNextPage
      }
      if (this.isVariantAddedRemoved) {
        this.dlsDialogData.title = this.$t('ra_product.price_stock_save_data_title_on_add_delete_variant')
        this.dlsDialogData.text = this.$t('ra_product.price_stock_save_data_text_on_add_delete_variant')
        this.dlsDialogData.confirmButtonText = this.$t('ra_product.continue_btn')
      }
      this.isDLSDialogBoxOpen = true
    },
    openUploadImagePopup (data) {
      this.$emit('open-upload-image-popup', data)
    },
    getDefaultPickupPointList () {
      const pickupPoints = []
      const selectedPickupPoints = this.getSelectedPickupPoints()
      if (selectedPickupPoints.length) {
        for (let selectedPP of selectedPickupPoints) {
          if (!this.isPPAccessFeatureAndMultiPickupEnabled() || commonActions.isL5Accessible(selectedPP.pickupPointId)) {
            const pickupPointObj = JSON.parse(JSON.stringify(variantListObj.pickupPointObj))
            pickupPoints.push({
              ...pickupPointObj,
              pickupPointName: selectedPP.pickupPointName,
              pickupPointId: selectedPP.pickupPointId,
              newlyAdded: selectedPP.newlyAdded,
              deleted: selectedPP.deleted,
              cncActivated: selectedPP.cncActivated,
              delivery: selectedPP.delivery,
              fbbActivated: selectedPP.fbbActivated || false,
              distribution: selectedPP.distribution
            })
          }
        }
      } else {
        const pickupPointObj = JSON.parse(JSON.stringify(variantListObj.pickupPointObj))
        pickupPoints.push(pickupPointObj)
      }
      return pickupPoints
    },
    getNewlyAddedPickupPoints (index) {
      const newlyAdded = []
      if ((this.isCncMerchant() || commonActions.isFbbSeller()) && (this.isNotInitalState)) {
        const selectedPickupPoints = this.getSelectedPickupPoints(index)
        for (let i = 0; i < selectedPickupPoints.length; i++) {
          const isPickupPointPresent = this.validator[index].pickupPoints.some(pp => pp.pickupPointId === selectedPickupPoints[i]['pickupPointId'])
          const isExistingPickupPoint = (this.pageName === 'edit' || this.pageName === 'view') &&
            selectedPickupPoints.every(selectedPP => this.getItemSkuInfo.pickupPointCodes.includes(selectedPP.pickupPointId) || this.getItemSkuInfo.fbbPickupPointCodes.includes(selectedPP.pickupPointId)) &&
            ((selectedPickupPoints[i].deleted && selectedPickupPoints[i].newlyAdded) || !this.isNotInitalState)
          const pageEditNewlyOrDeleted = this.pageName === 'edit' && (selectedPickupPoints[i].newlyAdded || selectedPickupPoints[i].deleted)
          if (!isPickupPointPresent && !isExistingPickupPoint && (pageEditNewlyOrDeleted || this.pageName !== 'edit')) {
            newlyAdded.push({
              pickupPointName: selectedPickupPoints[i].pickupPointName,
              pickupPointId: selectedPickupPoints[i].pickupPointId,
              newlyAdded: (this.pageName === 'edit' || this.pageName === 'view'),
              deleted: selectedPickupPoints[i].deleted,
              cncActivated: selectedPickupPoints[i].cncActivated,
              delivery: selectedPickupPoints[i].delivery,
              fbbActivated: selectedPickupPoints[i].fbbActivated
            })
          }
        }
      }
      return newlyAdded
    },
    getSelectedPickupPoints (index) {
      const selectedPickupPoints = JSON.parse(JSON.stringify(validationObj.pickupPointIds)) || []
      if (Object.keys(validationObj.fbbPickupPointIds).length && !validationObj.fbbPickupPointIds['isDifferentLocations']) {
        selectedPickupPoints.unshift(validationObj.fbbPickupPointIds)
      } else if (validationObj.fbbPickupPointIds['isDifferentLocations'] && index >= 0) {
        if (Object.keys(this.itemFbbPickupPointDetail).length && this.itemFbbPickupPointDetail.content.length &&
          this.itemFbbPickupPointDetail.content[index] &&
          this.itemFbbPickupPointDetail.content[index].pickupPointCode !== 'No FBB') {
          selectedPickupPoints.unshift({
            pickupPointId: this.itemFbbPickupPointDetail.content[index].pickupPointCode,
            pickupPointName: this.itemFbbPickupPointDetail.content[index].pickupPointName,
            fbbActivated: true
          })
        } else if (this.pageName === 'edit' || this.pageName === 'view') {
          const fbbPickupPoint = validationObj.productItems[index].pickupPoints.find(item => item.fbbActivated && !item.deleted)
          if (fbbPickupPoint) {
            selectedPickupPoints.unshift({
              pickupPointId: fbbPickupPoint.pickupPointId,
              pickupPointName: fbbPickupPoint.pickupPointName,
              fbbActivated: fbbPickupPoint.fbbActivated
            })
          } else {
            const defaultFbbPp = this.getFbbPickupPointList.content.find(pickupPoint => pickupPoint.defaultAddress)
            if (validationObj.productItems[index].newlyAddedItem && defaultFbbPp) {
              selectedPickupPoints.unshift({
                pickupPointId: defaultFbbPp.code,
                pickupPointName: defaultFbbPp.name,
                fbbActivated: defaultFbbPp.fbbActivated,
                newlyAdded: true
              })
            }
          }
        } else {
          const defaultFbbPickupPoint = this.getFbbPickupPointList.content.find(pickupPoint => pickupPoint.defaultAddress)
          if (defaultFbbPickupPoint && !this.itemFbbPickupPointDetail.content[index]) {
            selectedPickupPoints.unshift({
              pickupPointId: defaultFbbPickupPoint.code,
              pickupPointName: defaultFbbPickupPoint.name,
              fbbActivated: defaultFbbPickupPoint.fbbActivated,
              newlyAdded: true
            })
          }
        }
      } else {
        // do nothing
      }
      return selectedPickupPoints
    },
    removedPickupPoints (index) {
      const removed = []
      if (this.isCncMerchant() || commonActions.isFbbSeller()) {
        const selectedPickupPoints = this.getSelectedPickupPoints(index)
        for (let i = 0; i < this.validator[index].pickupPoints.length; i++) {
          if (this.validator[index].pickupPoints[i].pickupPointId) {
            const isPickupPointPresent = selectedPickupPoints.some(pp => pp.pickupPointId === this.validator[index].pickupPoints[i].pickupPointId)
            const newlyAddedDeleted = this.validator[index].pickupPoints[i].newlyAdded && this.validator[index].pickupPoints[i].deleted
            const isDeletedOrNewlyFbb = this.validator[index].pickupPoints[i].deleted || this.validator[index].pickupPoints[i].newlyAdded
            const isFbbPickupPreset = !this.validator[index].pickupPoints[i].deleted && !this.validator[index].pickupPoints[i].newlyAdded
            const pageNames = ['edit', 'view']
            // const isExisitngFbb = this.validator[index].pickupPoints[i].fbbActivated && (pageNames.includes(this.pageName) && (isDeletedOrNewlyFbb || isFbbPickupPreset))
            if ((!isPickupPointPresent || newlyAddedDeleted)) {
              removed.push(this.validator[index].pickupPoints[i].pickupPointId)
            }
          }
        }
      }
      return removed
    },
    updateValidatorObject () {
      this.validator = this.validator.map((item, index) => {
        const newlyAdded = this.getNewlyAddedPickupPoints(index)
        const removed = this.removedPickupPoints(index)
        for (let i = 0; i < removed.length; i++) {
          const itemIndexToBeRemoved = item.pickupPoints.findIndex(pp => pp.pickupPointId === removed[i])
          item.pickupPoints.splice(itemIndexToBeRemoved, 1)
        }
        for (let i = 0; i < newlyAdded.length; i++) {
          const pickupPointObj = JSON.parse(JSON.stringify(variantListObj.pickupPointObj))
          if (newlyAdded[i].fbbActivated) {
            item.pickupPoints.unshift({
              ...pickupPointObj,
              pickupPointName: newlyAdded[i].pickupPointName,
              pickupPointId: newlyAdded[i].pickupPointId,
              newlyAdded: newlyAdded[i].newlyAdded,
              deleted: newlyAdded[i].deleted,
              cncActivated: newlyAdded[i].cncActivated,
              delivery: newlyAdded[i].delivery,
              fbbActivated: newlyAdded[i].fbbActivated,
            })
          } else {
            item.pickupPoints.push({
              ...pickupPointObj,
              pickupPointName: newlyAdded[i].pickupPointName,
              pickupPointId: newlyAdded[i].pickupPointId,
              newlyAdded: newlyAdded[i].newlyAdded,
              deleted: newlyAdded[i].deleted,
              cncActivated: newlyAdded[i].cncActivated,
              delivery: newlyAdded[i].delivery,
              fbbActivated: newlyAdded[i].fbbActivated,
            })
          }
        }
        // validationObj.pickupPointIds  deleted is false, but items pickup points are not updated
        if (!newlyAdded.length && !removed.length) {
          for (let i = 0; i < validationObj.pickupPointIds.length; i++) {
            item.pickupPoints = item.pickupPoints.map(pickupPoint => {
              if (pickupPoint.pickupPointId === validationObj.pickupPointIds[i].pickupPointId && !validationObj.pickupPointIds[i].deleted) {
                pickupPoint.deleted = undefined
              }
              return pickupPoint
            })
          }
        }
        if (this.pageName === 'edit' && item.newlyAddedItem) {
          item.pickupPoints = item.pickupPoints.filter(item => !item.deleted)
        }
        return item
      })

      for (let i = 0; i < this.validator.length; i++) {
        if (!this.variantListData[i]) {
          this.variantListData[i] = {}
        }
        if (!this.validator[i].pickupPoints.length) {
          //SHEN-22065 Adding default pickup point obj if no pickup point is present in variant
          this.validator[i].pickupPoints.push(JSON.parse(JSON.stringify(variantListObj.pickupPointObj)))
        }
        this.variantListData[i].pickupPoints = JSON.parse(JSON.stringify(this.validator[i].pickupPoints))
      }
    },
    setPageDataForMultiPP () {
      let selectedPickupPoints = validationObj.pickupPointIds || []
      selectedPickupPoints = this.removeFbbDefaultPpIfFbbAtL3IsOff(selectedPickupPoints)
      if (selectedPickupPoints.length) {
        const previousPageRemainingPP = (this.pageSize * (this.currentPage - 1)) % selectedPickupPoints.length
        this.startVariantIndex = Math.floor((this.pageSize * (this.currentPage - 1)) / selectedPickupPoints.length)
        const remainingPP = (this.pageSize * this.currentPage) % selectedPickupPoints.length
        this.endVariantIndex = Math.floor((this.pageSize * this.currentPage) / selectedPickupPoints.length) + (remainingPP ? 1 : 0)
        if (previousPageRemainingPP && this.variantListData[this.startVariantIndex]) {
          this.variantListData[this.startVariantIndex].pickupPoints = this.variantListData[this.startVariantIndex].pickupPoints.slice(previousPageRemainingPP)
        }
  
        if (remainingPP && (this.variantListData.length * selectedPickupPoints.length) > this.pageSize && this.variantListData[this.endVariantIndex - 1]) {
          this.variantListData[this.endVariantIndex - 1].pickupPoints = this.variantListData[this.endVariantIndex - 1].pickupPoints.slice(0, remainingPP)
        }
  
        if (selectedPickupPoints.length === 1 && this.endVariantIndex > this.variantListData.length) {
          this.endVariantIndex = this.variantListData.length
        }
        this.variantListData = this.variantListData.slice(this.startVariantIndex, this.endVariantIndex)
        this.startVariantIndex = isFinite(this.startVariantIndex) ? this.startVariantIndex : 0
        this.previousPageRemainingPP = isFinite(previousPageRemainingPP) ? previousPageRemainingPP : 0
      }
    },
    setPageIndex () {
      if (this.pageName !== 'edit' && this.pageName !== 'view') {
        this.variantListData = this.variantListData.filter(commonService.filterVariantsByText, this)
        this.setPageDataForMultiPP()
      }
    },
    isCncMerchant () {
      return (this.getFeatureSwitchData.multiPickupPointEnabled && (this.getBusinessPartner.company.cncActivated ||
        (this.getBusinessPartner.multiDefaultAddressFlag && (this.getBusinessPartner.company.merchantType === 'CM' || this.getBusinessPartner.company.merchantType === 'CC')))) ||
        commonActions.isMppForWHEnabled()
    },
    updatePickupPointData (pickupPoint) {
      const defaultPickupPoints = this.getDefaultPickupPointList()
      if (pickupPoint.pickupPointId) {
        const defaultPP = defaultPickupPoints.find(defaultPickupPoint => defaultPickupPoint.pickupPointId === pickupPoint.pickupPointId) || {}
        pickupPoint.newlyAdded = pickupPoint.newlyAdded ? pickupPoint.newlyAdded : defaultPP.newlyAdded
        pickupPoint.deleted = pickupPoint.deleted ? pickupPoint.deleted : defaultPP.deleted
        pickupPoint.cncActivated = pickupPoint.cncActivated || defaultPP.cncActivated
        pickupPoint.delivery = pickupPoint.delivery || defaultPP.delivery
        pickupPoint.fbbActivated = pickupPoint.fbbActivated || defaultPP.fbbActivated
      } else if (defaultPickupPoints[0]['pickupPointId']) {
        pickupPoint.pickupPointId = defaultPickupPoints[0]['pickupPointId']
        pickupPoint.pickupPointName = defaultPickupPoints[0]['pickupPointName']
        if (this.isArchived) {
          pickupPoint.newlyAdded = defaultPickupPoints[0]['newlyAdded']
          pickupPoint.deleted = defaultPickupPoints[0]['deleted']
        }
        pickupPoint.cncActivated = pickupPoint.cncActivated || defaultPickupPoints[0]['cncActivated']
        pickupPoint.delivery = pickupPoint.delivery || defaultPickupPoints[0]['delivery']
      } else if (this.initialDefaultAddress.length) {
        pickupPoint.pickupPointId = this.initialDefaultAddress[0]['pickupPointId']
        pickupPoint.pickupPointName = this.initialDefaultAddress[0]['pickupPointName']
        pickupPoint.cncActivated = pickupPoint.cncActivated || this.initialDefaultAddress[0]['cncActivated']
        pickupPoint.delivery = pickupPoint.delivery || this.initialDefaultAddress[0]['delivery']
        pickupPoint.fbbActivated = pickupPoint.fbbActivated || this.initialDefaultAddress[0]['fbbActivated']
      } else {
        // added this to resolve code smell
      }
      return pickupPoint
    },
    isMoreThan50PdpL5 () {
      const totalL4Count = this.getItemSkuInfo.itemCount
      const allSelectedPickupPoints = new Set([...productDetailStore().getItemSkuInfo.pickupPointCodes, ...productDetailStore().getItemSkuInfo.fbbPickupPointCodes])
      const totalPickupPoints = allSelectedPickupPoints.size
      return (totalPickupPoints * totalL4Count) > this.pageSize
    },
    updateVariantListData () {
      this.variantListData = JSON.parse(JSON.stringify(this.variantList))
      this.validator = this.getValidationObjBasedOnDeviceType()
      if (this.validator && this.validator.length &&
        ((this.isCncMerchant() && !(this.pageName === 'edit' && this.isMoreThan50PdpL5())) || (this.pageName !== 'edit' && this.pageName !== 'view'))) {
        this.updatePickupPoints()
        this.setPageIndex()
      }
      this.updatePriceStockSectionKey()
    },
    updatePickupPoints () {
      if (this.validator[0].pickupPoints && this.validator[0].pickupPoints.length) {
        if (!this.defaultShippingConfig.fbb.value && !validationObj.pickupPointIds.length) {
          this.updateValidatorObject()
        }
        let defaultPickupPoints = this.getDefaultPickupPointList()
        // if variants got added then adding default pickup points
        this.validator = this.validator.map(item => {
          if (!item.pickupPoints || !item.pickupPoints.length || !item.pickupPoints[0]['pickupPointId']) {
            if ((flow1Store().getIsDuplicateProduct || flow1Store().getIsExistingProduct) &&
              (this.defaultShippingConfig.fbb.isShown &&!this.defaultShippingConfig.fbb.value)
              && defaultPickupPoints.length) {
                defaultPickupPoints = defaultPickupPoints.filter(pp => !pp.fbbActivated)
            }
            item.pickupPoints = JSON.parse(JSON.stringify(defaultPickupPoints))
          } else {
            item.pickupPoints = item.pickupPoints.map(this.updatePickupPointData)
          }
          if (this.pageName === 'edit' && item.newlyAddedItem) {
            item.pickupPoints = item.pickupPoints.filter(item => !item.deleted)
          }
          return item
        })
        this.updateValidatorObject()
      } else {
        // on init needs to add default pickup points to all the variants
        this.setDefaultPickupPointsInValidation()
      }
    },
    setDefaultPickupPointsInValidation () {
      const pickupPoints = this.getDefaultPickupPointList()
      this.validator = this.validator.map(item => {
        item.pickupPoints = JSON.parse(JSON.stringify(pickupPoints))
        return item
      })
      this.variantListData = this.variantListData.map(item => {
        item.pickupPoints = JSON.parse(JSON.stringify(pickupPoints))
        return item
      })
    },
    maxStockValueValidation (index, pickupPointIndex , type = 'stock') {
      this.validator[index]['pickupPoints'][pickupPointIndex][type].isValid = !(this.getFeatureSwitchData &&
        (this.validator[index]['pickupPoints'][pickupPointIndex][type][commonConstants.stockTypeKeyMap[type]] > this.getFeatureSwitchData.maxStockLimit))
    },
    checkB2bPriceValidation (index, pickupPointIndex) {
      if(commonActions.isL5Disabled(this.validator[index]['pickupPoints'][pickupPointIndex].pickupPointId)
        || (this.ignoreCopyToDistributionL5ForPureExternalSeller(index, pickupPointIndex))) {
        return
      }
      const b2bPrice = commonService.getNumericPrice(this.validator[index]['pickupPoints'][pickupPointIndex]['b2bPrice'].value)
      if (this.isOnlyB2bSeller && (b2bPrice < this.getMinimumPrice)) {
        this.validator[index]['pickupPoints'][pickupPointIndex]['b2bPrice'].error = 'wholesale-section.min-price-error'
      }
    },
    checkPriceValidation (index, pickupPointIndex) {
      if(commonActions.isL5Disabled(this.validator[index]['pickupPoints'][pickupPointIndex].pickupPointId)
        || (this.ignoreCopyToDistributionL5ForPureExternalSeller(index, pickupPointIndex))) {
        return
      }
      this.validator[index]['pickupPoints'][pickupPointIndex]['normalPrice'].error = ''
      this.validator[index]['pickupPoints'][pickupPointIndex]['sellingPrice'].error = ''
      const normalPrice = commonService.getNumericPrice(this.validator[index]['pickupPoints'][pickupPointIndex]['normalPrice'].value)
      const sellingPrice = commonService.getNumericPrice(this.validator[index]['pickupPoints'][pickupPointIndex]['sellingPrice'].value)
      if (normalPrice < sellingPrice) {
        this.validator[index]['pickupPoints'][pickupPointIndex]['normalPrice'].error = 'add-new-product.normal-price-error'
        this.validator[index]['pickupPoints'][pickupPointIndex]['sellingPrice'].error = 'add-new-product.selling-price-error'
      } else {
        if (normalPrice < this.getMinimumPrice) {
          this.validator[index]['pickupPoints'][pickupPointIndex]['normalPrice'].error = 'wholesale-section.min-price-error'
        }
        if (sellingPrice < this.getMinimumPrice) {
          this.validator[index]['pickupPoints'][pickupPointIndex]['sellingPrice'].error = 'wholesale-section.min-price-error'
        }
      }
    },
    checkWholesaleAccess () {
      return this.getUserAccessibilities.get('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA')
    },
    copyPrice ({type, isWholesale, variantIndex, pickupPointIndex}, activeTabName) {
      if (this.pageName !== 'edit') {
        formTrackerData.flow1('f1-s3-copy-all', 'step3', 'copy-all', null, [{id: '', 'cd_4': this.getCreateProductId}])
      }
      let checkboxText = null
      if (isWholesale && this.validator[variantIndex]['pickupPoints'][pickupPointIndex].wholesaleObj.length && this.checkWholesaleAccess()) {
        checkboxText = this.$t('wholesale-section.include-wholesale')
      }
      let title = this.$t('wholesale-section.copy-to-all-variants')
      let text = this.$t('wholesale-section.copy-variants-text')
      let confirmButtonText = this.$t('wholesale-section.copy-to-all')
      if (this.pageName === 'edit') {
        text = this.$t('wholesale-section.copy-variants-text-in-edit')
      }
      if (type === 'pickupPoint') {
        title = this.$t('wholesale-section.copy-to-all-pickup-points')
        text = this.$t('wholesale-section.copy-pickup-points-text')
        confirmButtonText = this.$t('wholesale-section.copy-to-all-pickup-points')
        if (this.pageName === 'edit') {
          text = this.$t('wholesale-section.copy-pickup-points-text-in-edit')
        }
      }
      this.dlsDialogData = {
        checkboxText,
        title,
        text,
        confirmButtonText,
        type: 'info',
        cancelButtonText: this.$t('wholesale-section.fill-empty-field'),
        data: {type, variantIndex, pickupPointIndex, activeTabName},
        isModal: true,
        blurAction: true,
        confirmAction: this.confirmAction
      }
      this.isDLSDialogBoxOpen = true
    },
    copyToAll ({type, isWholesale, variantIndex, pickupPointIndex}) {
      // Possible value of type can be: all-variants OR empty-fields
      if (isWholesale && this.validator[variantIndex]['pickupPoints'][pickupPointIndex].wholesaleObj.length && this.checkWholesaleAccess()) {
        this.isWholesaleCopyDialogBoxOpen = true
        this.dlsDialogData = {
          type: 'info',
          title: this.$t('wholesale-section.include-wholesale'),
          text: this.$t('wholesale-section.once-include-wholesale-text'),
          confirmButtonText: this.$t('wholesale-section.include'),
          cancelButtonText: this.$t('wholesale-section.exclude'),
          isModal: true,
          data: {type, variantIndex, pickupPointIndex},
          confirmAction: this.wholesaleCopyConfirmAction
        }
      } else {
        this.copyData(false, type === 'all-variants', 'variant', variantIndex, pickupPointIndex)
      }
    },
    wholesaleCopyConfirmAction (confirmAction) {
      this.isWholesaleCopyDialogBoxOpen = false
      this.dlsDialogData = {}
      if (confirmAction.type === 'confirm') {
        this.copyData(true, confirmAction.data.type === 'all-variants', 'variant', confirmAction.data.variantIndex, confirmAction.data.pickupPointIndex, confirmAction.data.activeTabName)
      } else if (confirmAction.type === 'cancel') {
        this.copyData(false, confirmAction.data.type === 'all-variants', 'variant', confirmAction.data.variantIndex, confirmAction.data.pickupPointIndex, confirmAction.data.activeTabName)
      } else {
        // if they directly close, without selecting any option
      }
    },
    confirmAction (data) {
      if (data.type === 'cancel') {
        this.copyData(data.checkboxSelected, false, data.data.type, data.data.variantIndex, data.data.pickupPointIndex, data.data.activeTabName)
      } else if (data.type === 'confirm') {
        this.copyData(data.checkboxSelected, true, data.data.type, data.data.variantIndex, data.data.pickupPointIndex, data.data.activeTabName)
      } else {
        // if they directly close, without selecting any option
        this.isDLSDialogBoxOpen = false
      }
    },
    copyData (isWholesaleCopy, isDataOverwrite, type, variantIndex, pickupPointIndex, activeTabName) {
      if (type === 'variant') {
        for (let i = 0; i < this.validator.length; i++) {
          this.updateVariantData(i, this.validator[variantIndex], isWholesaleCopy, isDataOverwrite, pickupPointIndex, activeTabName)
        }
      } else {
        // this case is for pickup points
        this.updateVariantData(variantIndex, this.validator[variantIndex], isWholesaleCopy, isDataOverwrite, pickupPointIndex, activeTabName)
      }
      if (isWholesaleCopy) {
        this.wholesaleUpdate++
      }
      this.updatePriceStockSectionKey()
      this.isDLSDialogBoxOpen = false
    },
    updateWholesaleData (index, sourceData, isWholesaleCopy, pickupPointIndex) {
      if(commonActions.isL5Disabled(this.validator[index]['pickupPoints'][pickupPointIndex].pickupPointId)
        || (this.ignoreCopyToDistributionL5ForPureExternalSeller(index, pickupPointIndex))) {
        return
      }
      if (isWholesaleCopy) {
        const wholesaleObj = JSON.parse(JSON.stringify(sourceData['wholesaleObj']))
        this.validator[index]['pickupPoints'][pickupPointIndex]['wholesaleObj'] = wholesaleObj
        this.validator[index]['pickupPoints'][pickupPointIndex].wholesalePriceActivated = sourceData.wholesalePriceActivated
      }
      this.validator[index].itemUpdated = true
    },
    updatePriceData (index, sourceData, isDataOverwrite, pickupPointIndex) {
      if(commonActions.isL5Disabled(this.validator[index]['pickupPoints'][pickupPointIndex].pickupPointId)
        || (this.ignoreCopyToDistributionL5ForPureExternalSeller(index, pickupPointIndex))) {
        return
      }
      if ((!isDataOverwrite && !parseInt(this.validator[index]['pickupPoints'][pickupPointIndex].normalPrice.value, 10)) || isDataOverwrite) {
        this.validator[index]['pickupPoints'][pickupPointIndex]['normalPrice'] = JSON.parse(JSON.stringify(sourceData['normalPrice']))
      }
      if ((((!isDataOverwrite && !parseInt(this.validator[index]['pickupPoints'][pickupPointIndex].normalPrice.value, 10)) || isDataOverwrite) ||
        ((!isDataOverwrite && !parseInt(this.validator[index]['pickupPoints'][pickupPointIndex].sellingPrice.value, 10)) || isDataOverwrite)) &&
        ((!isDataOverwrite && !parseInt(this.validator[index]['pickupPoints'][pickupPointIndex].discount, 10)) || isDataOverwrite)) {
        this.validator[index]['pickupPoints'][pickupPointIndex].discount = sourceData.discount
      }
      if ((!isDataOverwrite && !parseInt(this.validator[index]['pickupPoints'][pickupPointIndex].sellingPrice.value, 10)) || isDataOverwrite) {
        this.validator[index]['pickupPoints'][pickupPointIndex]['sellingPrice'] = JSON.parse(JSON.stringify(sourceData['sellingPrice']))
      }
      this.validator[index]['pickupPoints'][pickupPointIndex].pickupPointUpdated = true
    },
    updateB2bData (index, sourceData, isDataOverwrite, pickupPointIndex) {
      if(commonActions.isL5Disabled(this.validator[index]['pickupPoints'][pickupPointIndex].pickupPointId)
        || (this.ignoreCopyToDistributionL5ForPureExternalSeller(index, pickupPointIndex))) {
        return
      }
      if ((!isDataOverwrite && !parseInt(this.validator[index]['pickupPoints'][pickupPointIndex].b2bPrice.value, 10)) || isDataOverwrite) {
        this.validator[index]['pickupPoints'][pickupPointIndex]['b2bPrice'] = JSON.parse(JSON.stringify(sourceData['b2bPrice']))
      }
      this.validator[index]['pickupPoints'][pickupPointIndex].b2bDisplay = sourceData.b2bDisplay
      this.validator[index]['pickupPoints'][pickupPointIndex].b2bBuyable = sourceData.b2bBuyable
      this.validator[index]['pickupPoints'][pickupPointIndex].b2bManaged = sourceData.b2bManaged
      this.validator[index]['pickupPoints'][pickupPointIndex].pickupPointUpdated = true
    },
    isFbbPickupPointPresent (sourceData) {
      if (sourceData.pickupPoints[0].fbbActivated) {
        return sourceData.pickupPoints.length > 1
      }
      return false
    },
    updateVariantData (variantIndex, sourceData, isWholesaleCopy, isDataOverwrite, sourceDataPickupPointIndex, activeTabName) {
      // Removed as part of SHEN-24635
      // if ((!isDataOverwrite && !this.validator[variantIndex].merchantSku) || isDataOverwrite) {
      //   this.validator[variantIndex].merchantSku = sourceData.merchantSku
      // }
      switch (activeTabName) {
        case 'basic-info': {
          this.updateStockAndStatus(variantIndex, sourceData['pickupPoints'][sourceDataPickupPointIndex], isDataOverwrite)
          if (this.checkFieldsAccessibility('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA')) {
            this.validator[variantIndex].itemUpdated = true
            for (let i = 0; i < this.validator[variantIndex]['pickupPoints'].length; i++) {
              this.updatePriceData(variantIndex, sourceData['pickupPoints'][sourceDataPickupPointIndex], isDataOverwrite, i)
              this.checkPriceValidation(variantIndex, i)
            }
          }
          break
        }
        case 'discount-wholesale': {
          for (let i = 0; i < this.validator[variantIndex]['pickupPoints'].length; i++) {
            if (this.checkFieldsAccessibility('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA')) {
              this.updatePriceData(variantIndex, sourceData['pickupPoints'][sourceDataPickupPointIndex], isDataOverwrite, i)
              this.checkPriceValidation(variantIndex, i)
              this.validator[variantIndex].itemUpdated = true
            }
            if (this.checkWholesaleAccess()) {
              this.updateWholesaleData(variantIndex, sourceData['pickupPoints'][sourceDataPickupPointIndex], isWholesaleCopy, i)
            }
          }
          break
        }
        case 'b2b-info': {
          if (this.isOnlyB2bSeller) {
            this.validator[variantIndex].itemUpdated = true
            for (let i = 0; i < this.validator[variantIndex]['pickupPoints'].length; i++) {
              this.updateB2bData(variantIndex, sourceData['pickupPoints'][sourceDataPickupPointIndex], isDataOverwrite, i)
              this.checkB2bPriceValidation(variantIndex, i)
            }
          }
          break
        }
        case 'schedule-info': {
          this.copyScheduleData(variantIndex, sourceData['pickupPoints'][sourceDataPickupPointIndex], isDataOverwrite)
          break
        }
        case 'other-info': {
          if (this.checkFieldsAccessibility('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_CHANGE-DATA')) {
            this.validator[variantIndex].itemUpdated = true
            for (let i = 0; i < this.validator[variantIndex]['pickupPoints'].length; i++) {
              this.copyOtherInfoData(variantIndex, sourceData['pickupPoints'][sourceDataPickupPointIndex], isDataOverwrite, i)
            }
          }
          break
        }
      }
    },
    copyOtherInfoData (variantIndex, sourceData, isDataOverwrite, pickupPointIndex) {
      if(commonActions.isL5Disabled(this.validator[variantIndex]['pickupPoints'][pickupPointIndex].pickupPointId)
        || (this.ignoreCopyToDistributionL5ForPureExternalSeller(variantIndex, pickupPointIndex))) {
        return
      }
      if ((!isDataOverwrite && !parseInt(this.validator[variantIndex]['pickupPoints'][pickupPointIndex].minimumStock, 10)) || isDataOverwrite) {
        this.validator[variantIndex]['pickupPoints'][pickupPointIndex].minimumStock = sourceData.minimumStock
        this.validator[variantIndex]['pickupPoints'][pickupPointIndex].pickupPointUpdated = true
      }
    },
    ignoreCopyToDistributionL5ForPureExternalSeller (variantIndex, pickupPointIndex){
      return commonActions.isDistributionL5('edit', this.validator[variantIndex]['pickupPoints'][pickupPointIndex]?.distribution)
    },
    checkFieldsAccessibility (access) {
      return commonActions.checkAccessiblityBasedOnPageName(this.pageName, access)
    },
    updateStockAndStatus (variantIndex, sourceData, isDataOverwrite) {
      for (let i = 0; i < this.validator[variantIndex]['pickupPoints'].length; i++) {
        if(commonActions.isL5Disabled(this.validator[variantIndex]['pickupPoints'][i].pickupPointId)
          || (this.ignoreCopyToDistributionL5ForPureExternalSeller(variantIndex, i))) {
          continue
        }
        if (this.checkFieldsAccessibility('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_CHANGE-DATA') && ((this.pageName === 'edit' && !commonActions.isSellerHavingPenaltyPhase2()) || ['flow1', 'flow2', 'copyProduct'].includes(this.pageName))) {
          if ((!commonActions.showPreOrderInfo() || !this.getShowPreorderQuota) && ((!isDataOverwrite && !parseInt(this.validator[variantIndex]['pickupPoints'][i].stock.value, 10)) || isDataOverwrite)) {
            this.setStockToVariant(variantIndex, sourceData, i)
            this.maxStockValueValidation(variantIndex, i)
            this.validator[variantIndex]['pickupPoints'][i].pickupPointUpdated = true
          }
          if (commonActions.showPreOrderInfo() && (this.getShowPreorderQuota || this.getItemSkuInfo?.preOrder?.isPreOrder) && ((!isDataOverwrite && !parseInt(this.validator[variantIndex]['pickupPoints'][i].preOrderQuota.pending, 10)) || isDataOverwrite)) {
            this.setPreOrderStockToVariant(variantIndex, sourceData, i)
            this.maxStockValueValidation(variantIndex, i, 'preOrderQuota')
            this.validator[variantIndex]['pickupPoints'][i].pickupPointUpdated = true
          }
          this.validator[variantIndex].itemUpdated = true
        }
        if (this.checkFieldsAccessibility('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE_CHANGE-DATA')) {
          if(this.validator[variantIndex]['pickupPoints'][i].cncActivated) {
            this.validator[variantIndex]['pickupPoints'][i].cncDisplay = sourceData.cncDisplay
            this.validator[variantIndex]['pickupPoints'][i].cncBuyable = sourceData.cncBuyable
            this.validator[variantIndex]['pickupPoints'][i].pickupPointUpdated = true
          }
          if(this.validator[variantIndex]['pickupPoints'][i].delivery) {
            this.validator[variantIndex]['pickupPoints'][i].display = sourceData.display
            this.validator[variantIndex]['pickupPoints'][i].buyable = sourceData.buyable
            this.validator[variantIndex]['pickupPoints'][i].pickupPointUpdated = true
          }
          this.validator[variantIndex].itemUpdated = true
        }
      }
    },
    copyScheduleData (variantIndex, sourceData, isDataOverwrite) {
      for (let i = 0; i < this.validator[variantIndex]['pickupPoints'].length; i++) {
        if (commonActions.isL5Disabled(this.validator[variantIndex]['pickupPoints'][i].pickupPointId)
          || (this.ignoreCopyToDistributionL5ForPureExternalSeller(variantIndex, i))) {
          continue
        }
        this.validator[variantIndex].itemUpdated = true
        if (this.pageName === 'edit' && this.getFeatureSwitchData.enableSchedulesAtL5 && !this.isNeedCorrection &&
          ((this.validator[variantIndex]['pickupPoints'][i]?.buyableSchedule && Object.values(this.validator[variantIndex]['pickupPoints'][i].buyableSchedule).every(v => v) && !Object.values(sourceData.buyableSchedule).every(v => v)) ||
          (this.validator[variantIndex]['pickupPoints'][i]?.discoverableSchedule && Object.values(this.validator[variantIndex]['pickupPoints'][i].discoverableSchedule).every(v => v) && !Object.values(sourceData.discoverableSchedule).every(v => v)))) {
          this.validator[variantIndex]['pickupPoints'][i]['scheduleRemoval'] = true
        }
        const isStatusOffline = (!this.validator[variantIndex]['pickupPoints'][i].display && !this.validator[variantIndex]['pickupPoints'][i].buyable)
        if (this.pageName === 'edit' && this.getFeatureSwitchData.enableSchedulesAtL5 && this.validator[variantIndex]['pickupPoints'][i]?.buyableSchedule && (!isDataOverwrite && !Object.values(this.validator[variantIndex]['pickupPoints'][i].buyableSchedule).every(v => v) || isDataOverwrite)
          && isStatusOffline) {
          this.validator[variantIndex]['pickupPoints'][i].buyableSchedule = JSON.parse(JSON.stringify(sourceData.buyableSchedule))
          this.validator[variantIndex]['pickupPoints'][i]['scheduleErrors'] = JSON.parse(JSON.stringify(sourceData.scheduleErrors || {}))
        }
        if (this.pageName === 'edit' && this.getFeatureSwitchData.enableSchedulesAtL5 && this.validator[variantIndex]['pickupPoints'][i]?.discoverableSchedule && (!isDataOverwrite && !Object.values(this.validator[variantIndex]['pickupPoints'][i].discoverableSchedule).every(v => v) || isDataOverwrite)
          && isStatusOffline) {
          this.validator[variantIndex]['pickupPoints'][i].discoverableSchedule = JSON.parse(JSON.stringify(sourceData.discoverableSchedule))
          this.validator[variantIndex]['pickupPoints'][i]['scheduleErrors'] = JSON.parse(JSON.stringify(sourceData.scheduleErrors || {}))
        }
        if (this.pageName === 'edit' && this.getFeatureSwitchData.enableSchedulesAtL5 && !this.isNeedCorrection && 
          this.validator[variantIndex]['pickupPoints'][i]?.buyableSchedule && Object.values(this.validator[variantIndex]['pickupPoints'][i].buyableSchedule).every(v => v) &&
          this.validator[variantIndex]['pickupPoints'][i]?.discoverableSchedule && Object.values(this.validator[variantIndex]['pickupPoints'][i].discoverableSchedule).every(v => v)) {
            this.validator[variantIndex]['pickupPoints'][i]['scheduleRemoval'] = false
        }
        if (this.pageName === 'edit' && this.getFeatureSwitchData.enableSchedulesAtL5 && !isDataOverwrite && !this.isNeedCorrection) {
          // Case of copy to empty - if schedule tab is present - we need to see if status is other than offline, we need to remove schedule data
          if ((sourceData.display || sourceData.buyable) &&
            (Object.values(this.validator[variantIndex]['pickupPoints'][i]?.buyableSchedule)?.some(v => v) ||
              Object.values(this.validator[variantIndex]['pickupPoints'][i]?.discoverableSchedule)?.some(v => v))) {
              this.validator[variantIndex]['pickupPoints'][i].buyableSchedule = JSON.parse(JSON.stringify({startDateTime: '', endDateTime: '', startDate: '', startTime: '', endDate: '', endTime: ''}))
              this.validator[variantIndex]['pickupPoints'][i].discoverableSchedule = JSON.parse(JSON.stringify({startDateTime: '', endDateTime: '', startDate: '', startTime: '', endDate: '', endTime: ''}))
              this.validator[variantIndex]['pickupPoints'][i]['scheduleErrors'] = JSON.parse(JSON.stringify({}))
              this.validator[variantIndex]['pickupPoints'][i]['scheduleRemoval'] = true
          }
        }
        this.validator[variantIndex]['pickupPoints'][i].pickupPointUpdated = true
      }
    },
    setStockToVariant (index, sourceData, i) {
      this.validator[index]['pickupPoints'][i]['stock'].value = sourceData.stock.value
    },
    setPreOrderStockToVariant (index, sourceData, i) {
      this.validator[index]['pickupPoints'][i]['preOrderQuota'].pending = sourceData.preOrderQuota.pending
    },
    setDefaultVariant () {
      if (!this.getValidationObjBasedOnDeviceType().length) {
        const dummyVaraintList = JSON.parse(JSON.stringify(variantListObj.data))
        dummyVaraintList['generatedItemName'] = validationObj.productInfo.productName.value
        dummyVaraintList['productType'] = validationObj.shipping.productType.value
        dummyVaraintList['pickupPoints'] = this.getDefaultPickupPointList()
        if (this.isDistributionPPSelected()) {
          const distributionSkeletonObj = JSON.parse(JSON.stringify(distributionObj.distributionSkeletonObj))
          const uniqueId = commonActions.generateRandomUniqueId()
          dummyVaraintList['uniqueId'] = uniqueId
          distributionObj.distributionData.distributionItemMap = {}
          distributionSkeletonObj.skuCode = uniqueId
          distributionSkeletonObj.itemName = validationObj.productInfo.productName.value
          distributionObj.distributionData.distributionItemMap[uniqueId] = distributionSkeletonObj
        }
        this.variantList = [JSON.parse(JSON.stringify(dummyVaraintList))]
        this.setValidationObjBasedOnDeviceType([JSON.parse(JSON.stringify(dummyVaraintList))])

        const seletedAttrValues = JSON.parse(JSON.stringify(this.getSelectedAttrValues))
        if (Object.keys(seletedAttrValues).length === 0 && seletedAttrValues.constructor === Object) {
          for (let itemAttr of this.getProductItemAttributes) {
            if (itemAttr.name !== 'Family Colour') {
              seletedAttrValues[itemAttr.attributeCode] = {}
              seletedAttrValues[itemAttr.attributeCode].values = []
              seletedAttrValues[itemAttr.attributeCode].attrCode = itemAttr.attributeCode
              seletedAttrValues[itemAttr.attributeCode].name = itemAttr.name
            }
          }
        }
        flow1Store().mutateSelectedAttrValues(seletedAttrValues)
        this.setValidationObjForMobile([dummyVaraintList])
        this.updateVariantListData()
      }
    },
    clearDefaultVariant () {
      this.variantList = []
      if (this.isDistributionPPSelected()) {
        distributionObj.distributionData.distributionItemMap = {}
      }
      this.setValidationObjBasedOnDeviceType([])
      this.setValidationObjForMobile([])
      flow1Store().mutateSelectedAttrValues({})
      this.updateVariantListData()
    },
    setValidationObjForMobile (productItems) {
      if (commonActions.getDeviceType() !== 'Web') {
        // this is used when user discard changes and needs to set default productItems
        validationObj.productItems = JSON.parse(JSON.stringify(productItems))
      }
    },
    setVariantListDataForMobile (productItems) {
      this.variantListData = JSON.parse(JSON.stringify(productItems))
      this.$emit('close-price-modal')
      this.updatePriceStockSectionKey()
    },
    goToPreviousPage () {
      this.dlsDialogData = {
        type: 'alert',
        title: this.$t('ra_product.back_to_previous_page'),
        text: this.$t('ra_product.back_to_previous_page_text'),
        cancelButtonText: this.$t('ra_product.stay_on_this_page'),
        confirmButtonText: this.$t('ra_product.back_to_previous_page'),
        confirmAction: this.closeDialogBox
      }
      this.isDLSDialogBoxOpen = true
    },
    closeDialogBox (data) {
      this.isDLSDialogBoxOpen = false
      if (data.type === 'confirm') {
        validationObj.mobileProductItems = JSON.parse(JSON.stringify(validationObj.productItems))
        this.setVariantListDataForMobile(validationObj.productItems)
      }
    },
    saveMobilePriceStockData () {
      validationObj.productItems = JSON.parse(JSON.stringify(validationObj.mobileProductItems))
      this.setVariantListDataForMobile(validationObj.mobileProductItems)
      this.searchHeader = false
      this.searchText = ''
    },
    showTooltip (data) {
      this.showTooltipInfo = true
      switch (data) {
        case 'statusTooltip':
          this.tooltipData = {
            content: `${this.$t('product-listing.tooltip-content')}`
          }
          break
        case 'variantInfo':
          this.tooltipData = {
            title: this.$t('ra_product.about_price_stock'),
            content: `${this.$t('ra_product.about_price_stock_text1')} ${this.$t('ra_product.about_price_stock_text2')}`
          }
          break
        default: break
      }
    },
    validPickupPoints (isValidPickupPoints) {
      if (isValidPickupPoints) {
        validationObj.pickupPointsValidationState.isValid = isValidPickupPoints
      }
      this.$emit('valid-pickup-points', isValidPickupPoints)
    },
    updateFbbL5 () {
      if (!this.defaultShippingConfig.fbb.value) {
        for (let productItem of validationObj.productItems) {
          const indexOfNewlyAddedPP = productItem.pickupPoints.findIndex(item => item.fbbActivated && item.newlyAdded)
          if (indexOfNewlyAddedPP !== -1) {
            productItem.pickupPoints.splice(indexOfNewlyAddedPP, 1)
          }
          const indexOfExistingFbbPP = productItem.pickupPoints.findIndex(item => item.fbbActivated && !item.newlyAdded)
          if (indexOfExistingFbbPP !== -1) {
            productItem.pickupPoints[indexOfExistingFbbPP]['deleted'] = true
          }
        }
      }
      this.variantListData = JSON.parse(JSON.stringify(this.variantList))
      this.validator = this.getValidationObjBasedOnDeviceType()
      this.updatePriceStockSectionKey()
    },
    isPPAccessFeatureAndMultiPickupEnabled () {
      return commonActions.isPPAccessFeatureAndMultiPickupEnabled()
    }
  },
  components: {
    VariantDialogBox,
    DlsDialogBox,
    CopyWholesaleDialog,
    BundleRecipe,
    PriceStockBasicInfo,
    PriceStockDiscountAndWholesale,
    PriceStockSchedulerView,
    PriceStockB2bInfo,
    PriceStockScheduleInfo,
    PriceStockOtherInfo,
    Calculator,
    MobileTooltip,
    MwebCalculator,
    PriceStockBasicInfoMobile,
    PriceStockDiscountAndWholesaleMobile,
    PriceStockOtherInfoMobile,
    PriceStockBasicInfoView,
    PriceStockDiscountView,
    PriceStockOtherInfoView,
    PriceStockB2bInfoView,
    BundleRecipeView,
    BliIconSiMoney,
    BliIconSiPlus,
    BliIconSiCalculator,
    BliBanner,
    BliButton,
    BliSearchBar,
    BliTextField,
    BliTabs,
    BliTab,
    BliPagination,
    BliTooltip,
    BliOnboardingTooltip
  }
}
