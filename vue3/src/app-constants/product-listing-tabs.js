const productListingTabs = {
  'in-active': [{
    'name': 'archived',
    'StockCode': 'archived',
    'routeName': 'ArchivedProducts'
  }, {
    'name': 'suspended',
    'StockCode': 'suspended',
    'routeName': 'SuspendedProducts'
  }, {
    'name': 'rejected',
    'StockCode': 'rejected',
    'routeName': 'RejectedProducts'
  }],
  'active': [{
    'name': 'active',
    'StockCode': 'all',
    'routeName': 'all'
  }, {
    'name': 'in-stock',
    'StockCode': 'active',
    'routeName': 'inStockProduct'
  }, {
    'name': 'out-of-stock',
    'StockCode': 'outOfStock',
    'routeName': 'OutOfStock'
  }, {
    'name': 'suspicious-product-list',
    'StockCode': 'suspiciousProduct',
    'routeName': 'suspiciousProduct'
  }]
}
const productListingMainTabs = [{
  name: 'all',
  activeTabName: 'active',
  responseKey: 'all',
  disabled: false,
  labelText: 0
}, {
  name: 'WaitingForApproval',
  activeTabName: 'in-process',
  responseKey: 'inReview',
  disabled: false,
  labelText: 0
}, {
  name: 'NeedCorrection',
  activeTabName: 'need-correction',
  responseKey: 'needCorrection',
  disabled: false,
  labelText: 0
}, {
  name: 'ArchivedProducts',
  activeTabName: 'in-active',
  disabled: false,
  labelText: 0
}, {
  name: 'ProductOptimisation',
  activeTabName: 'product-optimisation',
  disabled: false,
  labelText: 0
}]
export default {
  productListingTabs,
  productListingMainTabs
}
