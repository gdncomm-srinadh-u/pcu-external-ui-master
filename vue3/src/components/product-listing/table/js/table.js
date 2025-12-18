import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'

import BliCheckbox from '@blibli/blue.checkbox/dist/checkbox/blue/Checkbox'
import BliIconSiSort from '@blibli/blue-dls-library-icon/dist/Sort'
import BliIconSiCircleInfo from '@blibli/blue-dls-library-icon/dist/CircleInfo'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import TableItemComponent from '@vue3/components/product-listing/table/TableItem'
import wholesalePriceChangePopUp from '@vue3/components/product-listing/components/wholesalePriceThresholdPopUp'
import DlsDialogBox from '@vue3/components/common/DLSDialogBox'
import TableDialog from '@vue3/components/common/TableDialog'
import commonActions from '@vue3/utils/common-actions'
import mainTabObserver from '@vue3/utils/main-tab-observer.js'

import BliEmptyState from '@blibli/blue.empty-state/dist/empty-state/blue/EmptyState'

export default {
  name: 'ActiveAll',
  props: {
    columns: {
      type: Array,
      default: () => []
    },
    actions: {
      type: Array,
      default: () => []
    },
    options: {
      type: Array,
      default: () => []
    },
    tableItems: {
      type: Array,
      default: () => []
    },
    tableClass: {
      type: String,
      default: () => ''
    },
    tableEditClass: {
      type: String,
      default: () => ''
    },
    sortingColumns: {
      type: Array,
      default: () => []
    },
    infoColumns: {
      type: Array,
      default: () => []
    },
    mainPageName: {
      type: String,
      default: () => ''
    },
    boxShadowClassName: {
      type: String,
      default: () => ''
    },
    isAmphiUser: {
      type: Boolean,
      default: () => false
    },
    totalSelectedItems: {
      type: Number,
      default: () => 0
    },
    company: {
      type: Object,
      default: () => {
        // empty obj
      }
    },
    isUpdateElementHeight: {
      type: Number
    },
    getIsSyncStockAndProductPermission: {
      type: Boolean,
      default: () => false
    },
    moreActionDropDownValues: {
      type: Array,
      default: () => []
    },
    requestId: {
      type: String,
      default: () => null
    }
  },
  watch: {
    totalSelectedItems (itemLength) {
      if (itemLength <= 0) {
        this.isSelectAll = false
      }
    },
    isUpdateElementHeight: {
      handler: function (newVal) {
        setTimeout(() => {
          this.getHeightOfFilterAndMainTabs()
          this.getHeightForBoxShadow()
        })
      },
      deep: true,
      immediate: true
    }
  },
  data () {
    return {
      isTableEdit: false,
      tableData: {},
      dialogData: {},
      openDialog: false,
      isOpenTableDialog: false,
      isSelectAll: false,
      isCheckboxChecked: false,
      openWholesaleDialog: false,
      discountWarnStatus: false,
      multipleSelected: false,
      tableEleOffSetHeight: 0,
      heightOfTableHeader: null,
      heightOfBoxShadow: null,
      tableItemsCopy: []
    }
  },
  computed: {
    ...mapState(productListingStore, ['getActiveProductList']),
    ...mapState(useCommonStore, ['getFeatureSwitchData', 'getBusinessPartner', 'showTextLoader']),

    isB2bSeller () {
      return commonActions.isOnlyB2bSeller()
    }
  },
  mounted () {
    this.createObserver()
    this.tableEleOffSetHeight = 0
    this.getTableOffSetHeight()
    this.getHeightOfFilterAndMainTabs()
    mainTabObserver.addCallbackToMainTabObserver(() => setTimeout(this.getHeightOfFilterAndMainTabs,300))
    this.getHeightForBoxShadow()
  },
  methods: {
    // Refer this Doc for intersectionObserver https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API
    createObserver () {
      this.tableItemsCopy = this.tableItems.slice(0, 10)
      const options = {
        rootMargin: '100px', // default is 0 px
        threshold: 1 // default is one
      }
      const observer = new IntersectionObserver(this.handleIntersect, options)
      setTimeout(() => {
        const tableLastItemEle = document.querySelector('.listing__table:last-child')
        if (tableLastItemEle) {
          observer.observe(tableLastItemEle)
        }
      }, 1000)
    },
    handleIntersect (entries, observer) {
      const lastItem = entries[0]
      if (!lastItem.isIntersecting) {
        return
      }
      observer.unobserve(lastItem.target)
      this.tableItemsCopy = this.tableItems.slice(0, this.tableItemsCopy.length + 10)
      setTimeout(() => {
        if (this.tableItemsCopy.length !== this.tableItems.length) {
          observer.observe(document.querySelector('.listing__table:last-child'))
        }
      }, 1000)
    },
    getTableOffSetHeight () {
      window.onscroll = () => {
        const productTableEle = this.$refs.productTable
        this.tableEleOffSetHeight = productTableEle ? productTableEle.getBoundingClientRect().top : 0
      }
    },
    getHeightOfFilterAndMainTabs () {
      let filterHeight = 0
      if (document.getElementById('filters')) {
        filterHeight = document.getElementById('filters').clientHeight
      }
      let mainTabHeight = 0
      if (document.getElementById('mainTab')) {
        mainTabHeight = document.getElementById('mainTab').clientHeight
      }
      if(document.getElementById('seller-penalty-banner')) {
        mainTabHeight -= 62
      }
      if (this.$route.name === 'WaitingForApproval' || this.$route.name === 'NeedCorrection') {
        this.heightOfTableHeader = `${filterHeight + mainTabHeight + 1}px`
      } else {
        this.heightOfTableHeader = `${(filterHeight) + mainTabHeight}px`
      }
    },
    getHeightForBoxShadow () {
      this.getHeightOfFilterAndMainTabs()
      let tableHeaderHeight = 0
      if (document.getElementById('table-listing')) {
        tableHeaderHeight = document.getElementById('table-listing').clientHeight
      }
      this.heightOfBoxShadow = `${this.heightOfTableHeader + tableHeaderHeight}px`
    },
    callActions (data, index) {
      data['index'] = index
      if (data.type === 'checkBoxAction') {
        const totalItems = data.data.value ? this.totalSelectedItems + 1 : this.totalSelectedItems - 1
        this.isSelectAll = this.tableItems.length === totalItems
        if (this.isSelectAll) {
          this.isCheckboxChecked =  true
        } else if (!totalItems) {
          this.isCheckboxChecked = false
        }
        this.multipleSelected = totalItems > 0
      }
      this.$emit('callActions', data)
    },
    isShowColumn (columnName) {
      return this.columns.indexOf(columnName) > -1
    },
    isShowSortIcon (columnName) {
      return this.sortingColumns.indexOf(columnName) > -1
    },
    isShowInfoIcon (columnName) {
      return this.infoColumns.indexOf(columnName) > -1
    },
    isShowOption (optionName) {
      return this.options.includes(optionName)
    },
    sortBy (columnName) {
      this.callActions({ type: 'sortBy', data: columnName })
    },
    toggleSelectAll () {
      if (this.tableItemsCopy.length !== this.tableItems.length) {
        this.tableItemsCopy = this.tableItems
      }
      this.isSelectAll = this.multipleSelected
      // to reflect from parent to child just making change event to trigger the child
      this.isSelectAll = !this.isSelectAll
      setTimeout(() => {
        this.isSelectAll = !this.isSelectAll
      })
    },
    updateRowData (data) {
      if (data.itemSku && data.enableEdit) {
        this.tableData[data.itemSku] = data
      }
    },
    updateTableData () {
      this.getPricesForWholesaleValidation(this.tableData)
    },
    afterPriceValidated () {
      this.updateConfirm({
        type: 'updateTableData',
        data: this.tableData,
        successCB: this.closeEditTable
      })
    },
    updateConfirm (data) {
      const discountedProduct = this.getDiscountedProduct(data.data)
      if (discountedProduct.length) {
        this.isOpenTableDialog = true
        let title = ''
        title =
          discountedProduct.length === 1
            ? this.$t('product-listing.dialog_property.bulk_single_save_text')
            : this.$t('product-listing.dialog_property.bulk_save_text', {
              numberOfProducts: discountedProduct.length
            })
        this.dialogData = {
          type: 'alert',
          text: this.$t('product-listing.dialog_property.price_update_text'),
          columns: [
            {
              name: 'productName',
              value: this.$t(
                'product-listing.table_heading_columns.PRODUCT_NAME'
              )
            },
            {
              name: 'price',
              value: this.$t(
                'product-listing.table_heading_columns.NORMAL_PRICE'
              )
            },
            {
              name: 'discountPercent',
              value: this.$t('product-listing.table_heading_columns.DISCOUNT')
            },
            {
              name: 'salePrice',
              value: this.$t(
                'product-listing.table_heading_columns.SELLING_PRICE'
              )
            }
          ],
          values: discountedProduct,
          cancelBtnText: this.$t('product-listing.dialog_property.CANCEL'),
          confirmBtnText: this.$t('product-listing.dialog_property.SAVE'),
          tableClass: 'discounted-price',
          confirmAction: this.productAction,
          title,
          data
        }
      } else {
        this.openDialog = true
        this.dialogData = {
          type: 'alert',
          title: `${this.$t('product-listing.dialog_property.confirmation')}`,
          text: `${this.$t(
            'product-listing.dialog_property.bulk_update_text'
          )}`,
          cancelButtonText: this.$t('product-listing.dialog_property.CANCEL'),
          confirmButtonText: this.$t('product-listing.dialog_property.SAVE'),
          confirmAction: this.productAction,
          data
        }
      }
    },
    productAction (response) {
      this.openDialog = false
      this.isOpenTableDialog = false
      this.openWholesaleDialog = false
      this.discountWarnStatus = false
      const data = response.data
      if (response.type !== 'cancel') {
        this.callActions(data)
      }
    },
    getDiscountedProduct (productsMap) {
      const discountedProduct = []
      Object.keys(productsMap).forEach(key => {
        const product = this.calculateDiscount(productsMap[key])
        if (product.discountPercent >= 70) {
          discountedProduct.push(product)
        }
      })
      return discountedProduct
    },
    calculateDiscount (data) {
      const deltaPrice = data.prices[0].price - data.prices[0].salePrice
      const product = {
        productName: '',
        price: 0,
        discountPercent: 0,
        salePrice: 0
      }
      if (deltaPrice > 0) {
        product.productName = data.itemName
        product.price = data.prices[0].price
        product.salePrice = data.prices[0].salePrice
        product.discountPercent = Number(
          ((deltaPrice / data.prices[0].price) * 100).toFixed(2)
        )
      }
      return product
    },
    closeEditTable (data = { type: 'confirm' }) {
      this.openDialog = false
      if (data.type !== 'cancel') {
        this.isTableEdit = false
        this.tableData = {}
        this.callActions({ type: 'closeUpdateTableData', data: false })
      }
    },
    toggleEditRowData () {
      this.isTableEdit = !this.isTableEdit
    },
    cancelBulkUpdate () {
      this.openDialog = true
      this.dialogData = {
        type: 'alert',
        title: this.$t('product-listing.dialog_property.discard_change_title'),
        text: this.$t('product-listing.dialog_property.discard_change_text'),
        cancelButtonText: this.$t('product-listing.dialog_property.CANCEL'),
        confirmButtonText: this.$t('product-listing.dialog_property.YES'),
        confirmAction: this.closeEditTable
      }
    },
    getPricesForWholesaleValidation (productsData) {
      const wholeSaleAllowedPrices = []
      for (const key in productsData) {
        if (productsData[key].wholesalePriceActivated) {
          const itemRequest = {
            categoryCode: productsData[key].categoryCode,
            itemSku: productsData[key].itemSku,
            salePrice: productsData[key].prices[0].salePrice,
            wholesalePriceActivated: productsData[key].wholesalePriceActivated
          }
          wholeSaleAllowedPrices.push(itemRequest)
        }
      }
      for (let i = 0; i < this.getActiveProductList.content.length; i++) {
        for (let j = 0; j < wholeSaleAllowedPrices.length; j++) {
          if ((this.getActiveProductList.content[i].itemSku === wholeSaleAllowedPrices[j].itemSku) &&
            (this.getActiveProductList.content[i].prices[0].salePrice === wholeSaleAllowedPrices[j].salePrice) &&
            (this.getActiveProductList.content[i].wholesalePriceActivated === wholeSaleAllowedPrices[j].wholesalePriceActivated)) {
            wholeSaleAllowedPrices.splice(j, 1)
          }
        }
      }
      if (wholeSaleAllowedPrices && wholeSaleAllowedPrices.length) {
        this.checkPriceThreshold(wholeSaleAllowedPrices)
      } else {
        this.afterPriceValidated()
      }
    },
    checkPriceThreshold (wholeSaleAllowedPrices) {
      for (let i = 0; i < wholeSaleAllowedPrices.length; i++) {
        delete wholeSaleAllowedPrices[i]['wholesalePriceActivated']
      }
      productListingStore().checkPriceThreshold({
        requestBody: wholeSaleAllowedPrices,
        type: 'saveRowData',
        successCB: this.checkPriceThresholdSuccess
      })
    },
    checkPriceThresholdSuccess (response) {
      const validatedWholeSaleItems = response.content
      const inThresholdTableData = []
      const notInThresholdTableData = []
      let product = {}
      for (let i = 0; i < validatedWholeSaleItems.length; i++) {
        if (this.tableData[validatedWholeSaleItems[i].itemSku]) {
          product = this.getThresholdTableProductData(this.tableData[validatedWholeSaleItems[i].itemSku])
          if (validatedWholeSaleItems[i].updateAllowed) {
            inThresholdTableData.push(product)
          } else {
            notInThresholdTableData.push(product)
          }
        }
      }
      const priceData = {
        table1: {
          title: this.$t('wholesale-section.in-threshold-subtitle'),
          tableData: inThresholdTableData.length ? inThresholdTableData : null
        },
        table2: {
          title: this.$t('wholesale-section.not-in-threshold-subtitle'),
          tableData: notInThresholdTableData.length ? notInThresholdTableData : null
        }
      }
      this.openWholesalePriceChangesPopUp(priceData)
    },
    openWholesalePriceChangesPopUp (priceData) {
      this.openWholesaleDialog = true
      let title = ''
      let text = ''
      if (priceData.table1.tableData && priceData.table1.tableData.length && priceData.table2.tableData && priceData.table2.tableData.length) {
        title = this.$t('wholesale-section.bulk-update-both-threshold-title')
        text = this.discountWarnStatus ? this.$t('wholesale-section.bulk-update-both-threshold-discount-msg') : this.$t('wholesale-section.bulk-update-both-threshold-msg')
      } else if (priceData.table1.tableData && priceData.table1.tableData.length) {
        title = this.$t('wholesale-section.bulk-update-same-threshold-title')
        text = this.discountWarnStatus ? this.$t('wholesale-section.bulk-update-same-threshold-discount-msg') : this.$t('wholesale-section.bulk-update-same-threshold-msg')
      } else if (priceData.table2.tableData && priceData.table2.tableData.length) {
        title = this.$t('wholesale-section.bulk-update-different-threshold-title')
        text = this.discountWarnStatus ? this.$t('wholesale-section.bulk-update-different-threshold-discount-msg')
          : this.$t('wholesale-section.bulk-update-different-threshold-msg')
      } else {
        // no action
      }
      this.dialogData = {
        title,
        text,
        type: 'alert',
        columns: [
          {
            name: 'productName',
            value: this.$t(
              'add-new-product.product-name'
            )
          },
          {
            name: 'price',
            value: this.$t(
              'wholesale-section.normal-price'
            )
          },
          {
            name: 'discountPercent',
            value: this.$t('wholesale-section.discount-percent')
          },
          {
            name: 'salePrice',
            value: this.$t(
              'wholesale-section.selling-price'
            )
          }
        ],
        values: priceData,
        confirmBtnText: this.$t('product-listing.dialog_property.revise'),
        tableClass: 'discounted-price',
        data: {
          type: 'updateTableData',
          data: this.tableData,
          successCB: this.closeEditTable
        },
        confirmAction: this.productAction
      }
    },
    getThresholdTableProductData (itemData) {
      const deltaPrice = itemData.prices[0].price - itemData.prices[0].salePrice
      let product = {
        productName: '',
        price: 0,
        discountPercent: 0,
        salePrice: 0
      }
      if (deltaPrice === 0) {
        product.productName = itemData.itemName
        product.price = itemData.prices[0].price
        product.salePrice = itemData.prices[0].salePrice
        product.discountPercent = Number(0)
      } else {
        product = this.calculateDiscount(itemData)
        if (product.discountPercent >= 70) {
          this.discountWarnStatus = true
        }
      }
      return product
    },
    checkMultiPickupEnabled () {
      return commonActions.checkMultiPickupEnabled()
    }
  },
  components: {
    BliCheckbox,
    BliIconSiSort,
    BliIconSiCircleInfo,
    BliTooltip,
    TableItemComponent,
    TableDialog,
    wholesalePriceChangePopUp,
    DlsDialogBox,
    BliEmptyState
  }
}
