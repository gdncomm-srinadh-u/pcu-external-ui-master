import {mapState, mapActions} from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'

import raProductConstants from '@vue3/app-constants/ra-product-constants'
import distributionObj from '@vue3/app-constants/distribution-object'
import commonConstants from '@vue3/app-constants/common-constants'
import validationObject from '@vue3/app-constants/validation-object'

import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliTable from '@blibli/blue.table/dist/table/blue/Table'
import BliDropdown from '@blibli/blue.dropdown/dist/dropdown/blue/Dropdown'
import BliDropdownTrigger from '@blibli/blue.dropdown/dist/dropdown/blue/DropdownTrigger'
import BliLists from '@blibli/blue.lists/dist/lists/blue/Lists'
import BliList from '@blibli/blue.lists/dist/lists/blue/List'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'
import BliField from '@blibli/blue.field/dist/field/blue/Field'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliIconSiPlus from '@blibli/blue-dls-library-icon/dist/Plus'
import BliChips from '@blibli/blue.chips/dist/chips/blue/Chips'
import BliChip from '@blibli/blue.chips/dist/chips/blue/Chip'
import BliIconSiDelete from '@blibli/blue-dls-library-icon/dist/Delete'
import BliIconSiCircleInfo from '@blibli/blue-dls-library-icon/dist/CircleInfo'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import BliIconSiAlert from '@blibli/blue-dls-library-icon/dist/Alert'

export default {
  name: 'UomPopup',
  props: {
    isUomPopupOpen: {
      type: Boolean,
      required: true
    },
    generatedItemName: {
      type: String,
      required: true
    },
    uomData: {
      type: Array,
      required: true
    },
    pageName: {
      type: String,
      required: false
    },
    skuCode: {
      type: String,
      required: false
    }
  },
  components: {
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliButton,
    BliTable,
    BliDropdown,
    BliDropdownTrigger,
    BliLists,
    BliList,
    BliBadge,
    BliField,
    BliTextField,
    BliIconSiPlus,
    BliChips,
    BliChip,
    BliIconSiDelete,
    BliIconSiCircleInfo,
    BliTooltip,
    BliIconSiAlert
  },
  data () {
    return {
      uomDetails: [],
      uomTableHeader: ['uom_name', 'type', 'dimension', 'weight', 'conversion'],
      dimensionFields: ['length', 'width', 'height'],
      eanUpc: [
        {
          value: '',
          isValid: true
        }
      ],
      defaultUom: {
        uomCode: [],
        uomType: 'Alternate',
        length: '',
        width: '',
        height: '',
        weight: '',
        conversion: '',
        upcEanList: [],
        isValid: true,
        uomName: []
      },
      uomList: [],
      allExistingEanUpcCodes: [],
      dimensionUpperLimit: commonConstants.dimensionUpperLimit,
      modal: undefined,
      active: false,
      isEanUpcLoading: false
    }
  },
  created () {
    this.formUomList()
    this.active = this.isUomPopupOpen
    if (this.uomData?.length) {
      this.uomDetails = JSON.parse(JSON.stringify(this.uomData))
      this.uomDetails.forEach((uom, index) => {
        uom.isValid = true
        this.eanUpc[index] = {
          value: '',
          isValid: true
        }
        uom.uomCode = [this.uomList[uom.uomCode]?.uomCode]
        uom.uomName = this.getLanguageKey === 'en' ? this.uomList[uom.uomCode]?.displayNameEn : this.uomList[uom.uomCode]?.displayName
      })
    } else {
      this.uomDetails = [JSON.parse(JSON.stringify(this.defaultUom))]
    }
    this.initUomData()
  },
  computed: {
    ...mapState(useCommonStore, ['getFeatureSwitchData', 'getLanguageKey', 'getBusinessPartner']),
    ...mapState(productDetailStore, ['getL5Variants', 'getItemDistributionSkuCodeMap']),
    isEanUpcValidForAllUoms () {
      return this.eanUpc.every(eanUpc => eanUpc.isValid)
    }
  },
  watch: {
    active(t) {
      this.$nextTick(() => t ? this.modal = this.$refs.modalRef : this.modal = undefined)
    }
  },
  methods: {
    ...mapActions(productDetailStore, ['getUpcStatus']),
    isPageEditAndWareHouseStockPresent (rowIndex) {
      if (this.pageName === 'edit') {
        // Find the product item by skuCode
        const productItem = validationObject.productItems.find(l5 => l5.skuCode === this.skuCode)
        // Check if any pickup point in this product item has distribution: true
        const getDistributionL5 = productItem?.pickupPoints?.find(pp => pp.distribution)
        return getDistributionL5?.webSyncStock && getDistributionL5.warehouseStock > 0 &&
          this.getItemDistributionSkuCodeMap[this.skuCode].dimensionsAndUOMRequest.length - 1 >= rowIndex
      }
      return false
    },
    setUomName (rowIndex, uomName) {
      this.uomDetails[rowIndex].uomName = [uomName]
    },
    closeUomPopup () {
      this.$emit('close-uom-popup')
    },
    formUomList () {
      // Handle JSON parsing with error handling
      try {
        this.uomList = this.getFeatureSwitchData?.uomType ? JSON.parse(this.getFeatureSwitchData?.uomType) : []
      } catch (error) {
        // If JSON parsing fails, fallback to empty array
        this.uomList = []
      }
    },
    initUomData () {
      this.uomDetails[0].uomType = 'Base'
      const itemMap = distributionObj?.distributionData?.distributionItemMap || {}
      this.allExistingEanUpcCodes = Object.values(itemMap).reduce((eanUpcCodes, item) => {
        const uoms = Array.isArray(item?.dimensionsAndUOMRequest) ? item.dimensionsAndUOMRequest : []
        uoms.forEach(uom => {
          // check upcEanList is array
          if (Array.isArray(uom?.upcEanList)) {
            eanUpcCodes.push(...uom.upcEanList)
          }
        })
        return eanUpcCodes
      }, [])
      this.formEanUpcList()
    },
    formEanUpcList () {
      this.uomDetails.forEach(uom => {
        //forming object from array of ean upc codes
        uom.upcEanList = (uom.upcEanList || []).map(value => ({ value, isExistsWithinSeller: false }))
      })
    },
    addEanUpc (index) {
      if (this.isEanUpcLoading) {
        return
      }
      if (this.checkIsEanUpcExistInSameProduct(this.eanUpc[index].value)) {
        this.eanUpc[index].isValid = false
      } else {
        this.uomDetails[index].upcEanList.push({value: this.eanUpc[index].value, isExistsWithinSeller: false})
        this.eanUpc[index].isValid = true
        this.eanUpc[index].value = null
      }
    },
    checkIsEanUpcExistInSameProduct (eanUpc) {
      // Check within current uomDetails being edited
      const existsInCurrentUom = this.uomDetails.some(uom => uom.upcEanList.some(upc => upc.value === eanUpc))
      // Check within all distribution product items using the computed property
      const existsInDistributionItems = this.allExistingEanUpcCodes.includes(eanUpc)
      return existsInCurrentUom || existsInDistributionItems
    },
    removeEanUpc (rowIndex, eanUpcIndex) {
      const removed = this.uomDetails[rowIndex]?.upcEanList?.splice(eanUpcIndex, 1)
      if (removed && removed.length) {
        const removedValue = removed[0]?.value ?? removed[0]
        this.allExistingEanUpcCodes = this.allExistingEanUpcCodes.filter(code => code !== removedValue)
      }
    },
    addUomRow () {
      this.uomDetails.push(JSON.parse(JSON.stringify(this.defaultUom)))
      this.eanUpc.push({
        value: '',
        isValid: true
      })
      // Add validation state for new row
    },
    deleteUom (index) {
      this.uomDetails.splice(index, 1)
      this.eanUpc.splice(index, 1)
    },
    validateUomData () {
      // Check if all required values are present and set isValid for each UOM
      this.checkIsUomDataValid()
      if (this.uomDetails.every(uom => uom.isValid)) {
        // Convert dimensions to numbers and remove isValid key
        const processedUomDetails = this.uomDetails.map(uom => {
          const { isValid, uomName, ...uomWithoutTransientFields } = uom
          return {
            ...uomWithoutTransientFields,
            uomCode: uom.uomCode[0],
            length: Number(uom.length),
            width: Number(uom.width),
            height: Number(uom.height),
            weight: Number(uom.weight),
            conversion: Number(uom.conversion),
            upcEanList: uom.upcEanList?.map(item => item.value) || [],
          }
        })
        this.$emit('validate-uom-data', processedUomDetails)
        this.closeUomPopup()
      }
    },
    isAlreadySelectedUom (uomCode) {
      return this.uomDetails.some(uom => uom.uomCode.includes(uomCode))
    },
    isDimensionAboveUpperLimit (rowIndex) {
      return (this.uomDetails[rowIndex].length > this.dimensionUpperLimit) || (this.uomDetails[rowIndex].width > this.dimensionUpperLimit) || (this.uomDetails[rowIndex].height > this.dimensionUpperLimit)
    },
    checkIsUomDataValid () {
      // Set isValid for each UOM item
      this.uomDetails.forEach(uom => {
        // Check UOM Code
        const hasUomCode = uom.uomCode && uom.uomCode.length > 0     
        // Check dimensions for non-base UOM types
        const hasDimensions = uom.length > 0 && uom.width > 0 && uom.height > 0 && uom.weight > 0
        const hasDimensionUnderUpperLimit = uom.length <= this.dimensionUpperLimit && uom.width <= this.dimensionUpperLimit && uom.height <= this.dimensionUpperLimit && uom.weight <= this.dimensionUpperLimit
        // Check conversion factor for non-base UOM
        let hasConversion = true
        if (uom.uomType !== 'Base') {
          hasConversion = uom.conversion > 0
        }
        uom.isValid = hasUomCode && hasDimensions && hasConversion && hasDimensionUnderUpperLimit
      })
    },
    disableEanUpcAddBtn (eanUpc, rowIndex) {
      return !eanUpc[rowIndex].value || !eanUpc[rowIndex].isValid || this.isEanUpcLoading
    }
  }
}