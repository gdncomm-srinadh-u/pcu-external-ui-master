const childSkuListingParams = {
  page: 0,
  size: 25
}
const childSkuListingPayload = {
  searchKey: '',
  categoryCodes: [],
  pickupPointCodes: [],
  cncActivated: null,
  tradingProduct: null,
  bundlingProduct: null
}

const maxAllowedProductAssembly = 20
const maxAllowedChildSku = 10

const listingTabs = [{
  tabId: 'assembly_request',
  routeName: 'assemblyListing'
}, {
  tabId: 'disassembly_request',
  routeName: 'disassemblyListing'
}]
const statusValues = [{
    text: 'bundle_product.complete',
    value: 'COMPLETE'
  }, {
    text: 'bundle_product.canceled',
    value: 'CANCELLED'
  }, {
    text: 'bundle_product.failed',
    value: 'FAILED'
  }, {
    text: 'bundle_product.in_process',
    value: 'IN_PROGRESS'
  }, {
    text: 'bundle_product.rejected',
    value: 'REJECTED'
  }, {
  text: 'bundle_product.submitted',
  value: 'OPEN'
}]
const bundleListingParams = {
  page: 0,
  size: 50
}
const bundleListingPayload = {
  merchantCode : '',
  type : '',
  status : '',
  startDate: '',
  endDate: '',
  keyword : ''
}
const bundleListingAction = [{
  text: 'view_history',
  value: 'HISTORY'
}, {
  text: 'cancel_request',
  value: 'CANCEL'
}, {
  text: 'retry_request',
  value: 'RETRY'
}]
const bundleHistoryPopupParams = {
  page: 0,
  size: 50, 
  requestFormNumber: 0,
  sortOrder: 'DESC'
}
const changeItemSkuParams = {
  searchKey: '',
  page: 0,
  size: 20
}
export {
  childSkuListingParams,
  childSkuListingPayload,
  maxAllowedProductAssembly,
  maxAllowedChildSku,
  listingTabs,
  statusValues,
  bundleListingParams,
  bundleListingPayload,
  bundleListingAction,
  bundleHistoryPopupParams,
  changeItemSkuParams
}
