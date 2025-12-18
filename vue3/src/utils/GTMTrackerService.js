// Service for GTM tracking, make sure dataLayer is available on using the service.
// In case custom value is required use theArgs and pass value,
// It wil be filled in eventMap value based on ...theArgs index.
// Example event: 'flow1-submit_success-test': ['##0##', 'product-creation', 'prd-flow1-web', 'submit', 'success', '##1##'],
let eventMap = {
  // trackers for search page
  'search-by-single-enter-hit': ['bwaEvent', 'click', 'product-search', '##0##', '##0##', '##0##'],
  'load-of-search-result-page': ['bwaEvent', 'load', 'product-search', '##0##', '##0##', '##0##'],
  'load-of-master-search': ['bwaEvent', 'load', 'product-search', '##0##', '##0##', '##0##'],
  'search-all-click': ['bwaEvent', 'click', 'product-search', '##0##', '##0##', '##0##'],
  'search-category-recommendations-click': ['bwaEvent', 'click', 'product-search', '##0##', '##0##', '##0##'],
  'search-by-category': ['bwaCustomEvent', 'product-search', 'search-by-category', '##0##', '##0##', '##0##', 'search all'],
  'category-navigation-by-search': ['bwaEvent', 'click', 'product-search', '##0##', '##0##', '##0##'],
  'add-product-from-navigation': ['bwaEvent', 'click', 'product-search', '##0##', '##0##', '##0##'],
  'add-single-product-from-all-products': ['bwaEvent', 'click', 'product-search', '##0##', '##0##', '##0##'],
  'add-product-from-upload-using-master-data': ['bwaEvent', 'click', 'product-search', '##0##', '##0##', '##0##'],
  'add-another-product-from-product-submit-success-popup': ['bwaEvent', 'click', 'product-search', '##0##', '##0##', '##0##'],
  'navigate-on-cancel-from-flow-page': ['bwaEvent', 'click', 'product-search', '##0##', '##0##', '##0##'],
  // trackers for flow 2
  // New Trackers
  'f2-add-product': ['bwaEvent', 'load', 'product-creation', '##0##', '##0##', '##0##'],
  'f2-sell-this-product': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f2-see-product': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f2-view-on-blibli': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f2-shipping-option-change-logistic-service': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f2-shipping-option-change-special-shipping': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f2-shipping-option-change-no-shipping': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f2-set-default-true': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f2-set-default-false': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f2-submit-success': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f2-submit-fail': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f2-cancel': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f2-apply-lowest-price': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f2-toggle-buyable': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],

  // New Trackers flow1
  'f1-s0-create-product-from-search-recommendation': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s0-create-product-from-below-recommendation': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s0-create-product-from-navigation': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s0-create-product-from-copy-product': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s0-create-product-from-copy-product-detail-page': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s0-create-product-from-need-revision': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  // step1
  'f1-s1-search-brand-enter': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s1-search-brand-click': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s1-add-brand-click': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s1-list-active-brand-click': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s1-upload-brand-logo-click': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s1-upload-brand-profile-banner-click': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s1-submit-brand-click': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s1-submit-brand-fail': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s1-submit-brand-success': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s1-close-brand-modal': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s1-category-select-recommended': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s1-category-select-dropdown': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  // step2
  'f1-s2-shipping-option-change-regular-shipping': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s2-shipping-option-change-special-shipping': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s2-shipping-option-change-no-shipping': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s2-warehouse-change': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s2-set-default-true': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s2-set-default-false': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s2-calculate-shipping-weight': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  // step3
  'f1-s3-add-varient': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s3-remove-varient': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s3-min-stock-tooltip': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s3-add-image-all': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s3-add-image-single': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s3-add-image-color': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s3-remove-image-single': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s3-remove-image-color': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s3-remove-image-all': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s3-update-main-image': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s3-save-images-all': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s3-save-images-single': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s3-save-images-color': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s3-cancel-images-modal': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s3-close-images-modal': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-s3-copy-all': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  // preview
  'f1-add-product': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-submit-success': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-submit-fail': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'f1-cancel-click': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],

  // trackers for marcia
  'marcia-product-search-toggle': ['bwaCustomEvent', 'product-creation', 'persona', 'search-prd', 'toggle', '##0##'],
  'marcia-product-search-next-back': ['bwaCustomEvent', 'product-creation', 'persona', '##0##', 'change-page', '##0##'],

  // trackers for bulk upload page
  'bulk-upload': ['bwaEvent', 'load', 'product-creation', '##0##', '##0##', '##0##'],
  'bulk-upload-product': ['bwaEvent', 'click', 'product-upload', '##0##', '##0##', '##0##'],
  'bulk-upload-using-excel': ['bwaEvent', 'click', 'product-upload', '##0##', '##0##', '##0##'],
  'bulk-upload-excel-file': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'bulk-upload-image-here': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'bulk-upload-excel-file-success': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'bulk-upload-excel-file-fail': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'bulk-upload-image-here-success': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'bulk-upload-image-here-fail': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'bulk-excluded-category-click-here': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'bulk-tutorial-click-here': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'bulk-unified-template-success': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'bulk-unified-template-fail': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'bulk-category-template-success': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'bulk-category-template-fail': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'bulk-submit-success': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##'],
  'bulk-submit-fail': ['bwaEvent', 'click', 'product-creation', '##0##', '##0##', '##0##']
}

function triggerGtmEvent (trackerEvent, ...theArgs) {
  let count = 0
  var arrayToSend = eventMap[trackerEvent].map(item => (item.slice(0, 2) === '##') ? theArgs[count++] : item)
  window.dataLayer.push({
    'event': arrayToSend[0],
    'eventTrigger': arrayToSend[1],
    'eventType': arrayToSend[2],
    'eventSection': arrayToSend[3],
    'eventValues': arrayToSend[4],
    'clientMemberId': arrayToSend[5]
  })
}

function imageUploadEvent (imageData) {
  window.dataLayer.push({
    'event': 'bwaCustomEvent',
    'bwaevent': 'product-creation',
    'attrtype': '-',
    'attrname': '-',
    'attrvalue': '-',
    'merchantCode': imageData.merchantCode,
    'skuCode': imageData.skuCode,
    'skuName': imageData.skuName,
    'productCategory': imageData.productCategory,
    'imageName': imageData.imageName,
    'imageResolution': imageData.imageResolution,
    'size': imageData.size
  })
}

const gtmTracking = {
  'eventMap': eventMap,
  'triggerGtmEvent': triggerGtmEvent,
  'imageUploadEvent': imageUploadEvent
}

export default gtmTracking
