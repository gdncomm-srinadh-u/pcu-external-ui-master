import BliTable from '@blibli/blue.table/dist/table/blue/Table'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import BliIconSiCircleInfo from '@blibli/blue-dls-library-icon/dist/CircleInfo'
import BliCheckbox from '@blibli/blue.checkbox/dist/checkbox/blue/Checkbox'
import BliRadio from '@blibli/blue.radio/dist/radio/blue/Radio'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliIconSiPlus from '@blibli/blue-dls-library-icon/dist/Plus'
import BliIconSiEdit from '@blibli/blue-dls-library-icon/dist/Edit'
import BliEmptyState from '@blibli/blue.empty-state/dist/empty-state/blue/EmptyState'

import distributionObj from '@vue3/app-constants/distribution-object'
import UomPopup from '@vue3/components/RA-Product/UomPopup'

export default {
  name: 'DistributionTable',
  props: ['pageName', 'noVariantsEmptyState', 'currentPage'],
  data () {
    return {
      distributionTableHeader: ['variant', 'omnichannel_sku', 'expiry', 'origin', 'uom_and_ean_upc'],
      distributionItemsMap: distributionObj.distributionData.distributionItemMap,
      distributionDetails: [],
      startIndex: 0,
      skuCode: '',
      isUomPopupOpen: false,
      uomData: []
    }
  },
  created () {
    this.updatePaginatedData()
  },
  watch: {
    currentPage () {
      this.updatePaginatedData()
    }
  },
  methods: {
    updatePaginatedData () {
      const distributionItemsArray = Object.values(this.distributionItemsMap)
      const effectivePageIndex = ((this.currentPage || 1) - 1)
      this.startIndex = effectivePageIndex
      if (this.pageName !== 'edit') {
        this.startIndex = effectivePageIndex * distributionObj.distributionListingParams.size
      }
      this.distributionDetails = distributionItemsArray.slice(this.startIndex, this.startIndex + distributionObj.distributionListingParams.size)
    },
    toggleUomPopup (rowData, rowIndex) {
      this.isUomPopupOpen = !this.isUomPopupOpen
      if (rowData) {
        this.uomData = rowData?.dimensionsAndUOMRequest || []
        let globalIndex = rowIndex
        if (this.pageName !== 'edit') {
          globalIndex = ((this.currentPage || 1) - 1) * distributionObj.distributionListingParams.size + rowIndex
        }
        this.skuCode = Object.keys(this.distributionItemsMap)[globalIndex]
      }
    },
    validateUomData (uomData) {
      this.distributionItemsMap[this.skuCode].dimensionsAndUOMRequest = uomData
      this.distributionItemsMap[this.skuCode].isDimensionsAndUOMRequestExist = uomData.length > 0
    },
    getTotalEanUpc (uomData) {
      return (uomData || []).reduce((sum, item) => sum + item.upcEanList.length, 0)
    }
  },
  components: {
    BliTable,
    BliTooltip,
    BliIconSiCircleInfo,
    BliCheckbox,
    BliRadio,
    BliButton,
    BliIconSiPlus,
    BliIconSiEdit,
    BliEmptyState,
    UomPopup
  }
}
