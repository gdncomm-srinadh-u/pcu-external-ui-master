
const inReviewStatus = ['in_review', 'need_revision', 'rejected']
const authorisedBrandsStatus = ['inactive', 'active', 'expired']
const brandAuthorisationTabList = [
  {
    name:'in-review',
    value: 'in_review'
  }, {
    name: 'authorised-brands',
    value: 'authorised_brand',
  }, {
    name: 'upcoming-brands',
    value: 'upcoming_brand',
  }
]
const brandAuthorisationListRequestBody = {
  keyword: '',
  status: '',
  sellerCode: '',
  tabName: '' 
}
const brandAuthorisationListRequestParams = {
  page: 0,
  size: 50
}
const tableTitlesForAuthorisedBrands = [
  'brand_name',
  'status',
  'authorisation_period',
  'action'
]
const tableTitlesForInReviewBrands = [
  'brand_name',
  'status',
  'updated_date',
  'updated_by',
  'action'
]
const breadcrumbsRoutePath = {
  create: [{
    path: 'brand_authorisation.brand_authorisation',
    routeTo: 'BrandAuthorisation'
  },
  {
    path: 'brand_authorisation.request_brand_auth',
    routeTo: 'assemblyRequestForm'
  }],
  view: [{
    path: 'brand_authorisation.brand_authorisation',
    routeTo: 'inReviewTab'
  },
  {
    path: 'brand_authorisation.brand_auth_detail_title',
    routeTo: 'BrandAuthDetail'
  }],
  edit: [{
    path: 'brand_authorisation.brand_authorisation',
    routeTo: 'inReviewTab'
  },
  {
    path: 'brand_authorisation.edit_title',
    routeTo: 'BrandAuthDetail'
  }]
}
const maxNumberOfFiles = 5
const maxFileSize = 5242880
const fileUploadQueryParams = {
  documentFileName: '',
  brandCode: '',
  sellerCode: ''
}
const brandListSize = 100

export {
  inReviewStatus,
  authorisedBrandsStatus,
  brandAuthorisationTabList,
  brandAuthorisationListRequestBody,
  brandAuthorisationListRequestParams,
  tableTitlesForAuthorisedBrands,
  tableTitlesForInReviewBrands,
  breadcrumbsRoutePath,
  maxNumberOfFiles,
  maxFileSize,
  fileUploadQueryParams,
  brandListSize
}
