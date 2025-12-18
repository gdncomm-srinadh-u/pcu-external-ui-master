
const bulkProductMainTabs = [{
  tabId: 'upload_product',
  routeName: 'uploadTemplate'
}, {
  tabId: 'upload_from_marketplace',
  routeName: 'uploadFromMarketplace'
}, {
  tabId: 'update_product',
  routeName: 'updateUploadTemplate'
}]
const getBulkProductSubTabs = function (mainTabId) {
  return [{
    subTabId: 'upload_template',
    routeName: mainTabId === 'upload_product' ? 'uploadTemplate' : 'updateUploadTemplate'
  }, {
    subTabId: 'download_template',
    routeName: mainTabId === 'upload_product' ? 'uploadDownloadTemplate' : 'updateDownloadTemplate'
  }, {
    subTabId: 'uploaded_files',
    routeName: mainTabId === 'upload_product' ? 'uploadUploadedFiles' : 'updateUploadedFiles'
  }]
}
const tableTitles = ['upload_date', 'file_name', 'number_of_row', 'status', 'user', 'action']
const tableDefaultParams = {page: 0, size: 20}
const bulkEstimationIntervalThreshold = 75000

export {bulkProductMainTabs, getBulkProductSubTabs, tableTitles, tableDefaultParams, bulkEstimationIntervalThreshold}
