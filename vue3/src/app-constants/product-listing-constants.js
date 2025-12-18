const promoTypesForListing = [
  {'name': 'product-listing.on-promo', 'code': 'PROMO'},
  {'name': 'product-listing.whole-sale-price', 'code': 'WHOLESALE'},
  {'name': 'product-listing.pre-order', 'code': 'PREORDER'},
  {'name': 'product-listing.in-store', 'code': 'INSTORE'}
]
const priceEditableInfoList = [
  {name: 'Blibli Product SKU', isEditable: false},
  {name: 'Parent Product name', isEditable: false},
  {name: 'Blibli SKU', isEditable: false},
  {name: 'Toko/gudang', isEditable: true},
  {name: 'Nama produk', isEditable: false},
  {name: 'SKU Code', isEditable: true},
  {name: 'Seller SKU', isEditable: true},
  {name: 'Harga Normal(Rp)', isEditable: true},
  {name: 'Harga Jual (Rp)', isEditable: true},
  {name: 'Stok', isEditable: true},
  {name: 'Status/shipping', isEditable: true},
  {name: 'Click & collect', isEditable: true}
]
const deleteEditableInfoList = [
  {name: 'Blibli SKU', isEditable: true},
  {name: 'Kode lokasi', isEditable: true}
]
const basicInfoEditableInfoList = [
  {name: 'product_sku', isEditable: false},
  {name: 'product_name', isEditable: true},
  {name: 'instore_status', isEditable: true},
  {name: 'brand', isEditable: false},
  {name: 'category', isEditable: false},
  {name: 'description', isEditable: true},
  {name: 'common_image', isEditable: true},
  {name: 'video', isEditable: true},
  {name: 'size_chart', isEditable: true},
  {name: 'shipping_type', isEditable: true},
  {name: 'package_dimension', isEditable: true},
  {name: 'shipping_weight', isEditable: false}
]
const bulkActions = [{
  name: 'product-listing.download',
  childNodes: [{
    value: 'downloadAll',
    name: 'product-listing.all',
    isDisabled: false
  }, {
    value: 'downloadSelected',
    name: 'product-listing.selected',
    isDisabled: true
  }]
}, {
  name: 'product-listing.archive',
  childNodes: [{
    value: 'deleteSelected',
    name: 'product-listing.selected',
    isDisabled: true
  }, {
    value: 'archiveUsingExcel',
    name: 'product-listing.using_excel',
    isDisabled: true
  }]
}, 
{
  name: 'product-listing.update_using_excel',
  value: 'updateUsingExcel',
  childNodes: null
},
{
  name: 'product-listing.mass_upload',
  value: 'massUpload',
  childNodes: [{
    value: 'usingBlibliTemplate',
    name: 'product-listing.blibli_template',
    isDisabled: true
  }, {
    value: 'usingOtherMarketplaceTemplate',
    name: 'product-listing.update_using_other_marketplace',
    isDisabled: true
  }]
},
{
  name: 'product-listing.create_qr',
  value: 'createQr',
  childNodes: null
}]

const categoryConfig = [{
  'isHidden': false,
  'isDisable': false,
  'isValid': true
}, {
  'isHidden': false,
  'isDisable': true,
  'isValid': true
}, {
  'isHidden': false,
  'isDisable': true,
  'isValid': true
}]

const moreActionDropDownList = [{
  name: 'product-listing.TABLE_ACTIONS.PREVIEW',
  value: 'previewProduct'
}, {
  name: 'product-listing.TABLE_ACTIONS.VIEW_EDIT',
  value: 'seeProduct'
}, {
  name: 'product-detail.copy',
  value: 'copy'
}, {
  name: 'product-listing.TABLE_ACTIONS.HISTORY',
  value: 'history'
}, {
  name: 'product-listing.TABLE_ACTIONS.ARCHIVE',
  value: 'archive'
}]

const variantSectionMode = {itemIndex: null, openVariantSection: {}}

const validator = {
  salePrice: {
    isValid: true,
    errorMessage: ''
  },
  price: {
    isValid: true,
    errorMessage: ''
  },
  b2bBasePrice: {
    isValid: true,
    errorMessage: ''
  }
}
const consignmentFormParams = {
  page: 0,
  size: 5
}
const submitEvidenceMaxFileLength = 5
const maxEvidenceFileSize = 5242880
const evidenceSubmitFileTypes = /(\.pdf|\.zip)$/i

export default {
  promoTypesForListing,
  priceEditableInfoList,
  deleteEditableInfoList,
  basicInfoEditableInfoList,
  bulkActions,
  categoryConfig,
  moreActionDropDownList,
  variantSectionMode,
  validator,
  consignmentFormParams,
  submitEvidenceMaxFileLength,
  maxEvidenceFileSize,
  evidenceSubmitFileTypes
}
