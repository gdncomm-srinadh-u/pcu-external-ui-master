import {mapState} from 'pinia'

import {sizeChartStore} from '@vue3/store/module/size-chart-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {useCommonStore} from '@vue3/store/module/common-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {sizeChartListingParams, sizeChartListingPayload} from '@vue3/app-constants/size-chart-constants.js'
import validationObj from '@vue3/app-constants/validation-object'
import SizeChart from '@blibli/catalog.size-chart-ui-lib/dist/components/size-chart/SizeChart'

import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliDropdown from '@blibli/blue.dropdown/dist/dropdown/blue/Dropdown'
import BliDropdownTrigger from '@blibli/blue.dropdown/dist/dropdown/blue/DropdownTrigger'
import BliLists from '@blibli/blue.lists/dist/lists/blue/Lists'
import BliList from '@blibli/blue.lists/dist/lists/blue/List'

export default {
  name: 'SizeChartSection',
  props: ['attributeCode', 'pageName'],
  data () {
    return {
      selectedSizeChart: [],
      sizeChartListingParam: JSON.parse(JSON.stringify(sizeChartListingParams)),
      sizeChartListingPayload: JSON.parse(JSON.stringify(sizeChartListingPayload)),
      sizeChartInfo: {},
      sizeChartContent: undefined,
      openPreviewPopup: false,
      openSizeChartPopup: false,
      popupName: ''
    }
  },
  created () {
     if (validationObj.sizeChartName) {
      this.selectedSizeChart = [validationObj.sizeChartName]
      const { sizeChartName, sizeChartCode, sizeChartBusinessPartnerCode } = validationObj
      this.getSelectedSizeChart({ sizeChartName, sizeChartCode, sizeChartBusinessPartnerCode })
    }
    this.getSizeChartListing()
  },
  computed: {
    ...mapState(productDetailStore, ['getItemSkuInfo']),
    ...mapState(useCommonStore, ['getBusinessPartner', 'getFeatureSwitchData']),
    ...mapState(flow1Store,['getSizeChartCatImg', 'getSelectedSizeChartCode']),
    ...mapState(sizeChartStore, ['getSizeChartDetails'])
  },
  watch: {
    getSelectedSizeChartCode (newVal, oldVal) {
      // Reset component state when size chart is cleared (after category change and variant regeneration)
      // Check both store value and validationObj to ensure proper reset
      if (!newVal && oldVal && !validationObj.sizeChartCode) {
        this.selectedSizeChart = []
        this.sizeChartContent = undefined
      }
      // If size chart was set and validationObj has values, update component state
      if (newVal && validationObj.sizeChartName && !this.sizeChartContent) {
        this.selectedSizeChart = [validationObj.sizeChartName]
        const { sizeChartName, sizeChartCode, sizeChartBusinessPartnerCode } = validationObj
        this.getSelectedSizeChart({ sizeChartName, sizeChartCode, sizeChartBusinessPartnerCode })
      }
    }
  },
  methods: {
    getSizeChartListing (selectNewlyCreatedSizeChart) {
      const requestData = { ...this.sizeChartListingPayload,
        businessPartnerCodes : [useCommonStore().getBusinessPartner.businessPartnerCode, 'INTERNAL'],
        sizeAttributeCode: this.attributeCode
      }
      useCommonStore().mutateTextLoader(true)
      sizeChartStore().getSizeChartListing({
        requestBody: requestData,
        params: this.sizeChartListingParam,
        successCB: this.getSizeChartListingSuccess,
        vm: this,
        selectNewlyCreatedSizeChart
      })
    },
    getSizeChartListingSuccess (response, selectNewlyCreatedSizeChart) {
      useCommonStore().mutateTextLoader(false)
      if (this.sizeChartListingParam.page === 0) {
        this.sizeChartInfo.content = []
      }
      const res = JSON.parse(JSON.stringify(response))
      const sizeChartContent = this.sizeChartInfo?.content || []
      res.content = [...sizeChartContent, ...res.content]
      this.sizeChartInfo = res
      if (this.getFeatureSwitchData.isSortByNewlyCreatedSizeChart && selectNewlyCreatedSizeChart) {
        this.getSelectedSizeChart(this.sizeChartInfo.content[0], true)
        this.selectedSizeChart = [this.sizeChartInfo.content[0]?.sizeChartName]
      }
    },
    getSizeAttributeOnScroll () {
      if (this.sizeChartInfo.pageMetaData.totalRecords > (this.sizeChartInfo.pageMetaData.pageNumber + 1) * this.sizeChartInfo.pageMetaData.pageSize) {
        this.sizeChartListingParam.page = this.sizeChartInfo.pageMetaData.pageNumber + 1
        this.getSizeChartListing()
      }
    },
    getSelectedSizeChart (item, isChanged) {
      this.sizeChartContent = item
      validationObj.sizeChartCode = this.sizeChartContent.sizeChartCode
      validationObj.sizeChartName = this.sizeChartContent.sizeChartName
      validationObj.sizeChartBusinessPartnerCode = this.sizeChartContent.sizeChartBusinessPartnerCode
      validationObj.sizeChartChanged = isChanged
      flow1Store().mutateSelectedSizeChartCode(validationObj.sizeChartCode)
      flow1Store().mutateIsSizeChartError(false)
    },
    toggleSizeChartPreviewPopup () {
      this.popupName = 'preview-popup'
      this.openPreviewPopup = !this.openPreviewPopup
    },
    openEditPopup () {
      const url = `${window.location.origin}/external/size-chart-listing/${this.sizeChartContent.sizeChartCode}?sizeAttributeCode=${this.attributeCode}`
      window.open(url, '_blank')
    },
    toggleSizeChartPopup (isSaveSuccess) {
      this.popupName = 'create-edit-popup'
      this.openSizeChartPopup = !this.openSizeChartPopup
      if (isSaveSuccess) {
        this.sizeChartListingParam.page = 0
        this.getSizeChartListing(true)
      }
    },
    removeSizeChart () {
      this.sizeChartContent = undefined
      this.selectedSizeChart = []
      validationObj.sizeChartCode = null
      validationObj.sizeChartName = null
      validationObj.sizeChartBusinessPartnerCode = null
      validationObj.sizeChartChanged = true
      flow1Store().mutateSelectedSizeChartCode(validationObj.sizeChartCode)
    }
  },
  components: {
    BliBadge,
    BliButton,
    BliDropdown,
    BliDropdownTrigger,
    BliLists,
    BliList,
    SizeChart
  }
}
