
import commonActions from '@vue3/utils/common-actions'
import {useCommonStore} from '@vue3/store/module/common-store'

const BulkProduct = () => import(/* webpackChunkName: "bulk-page" */ '@vue3/pages/bulk-product/BulkProduct')
const BulkProductUpdate = () => import(/* webpackChunkName: "bulk-page" */ '@vue3/pages/bulk-product/update/BulkProductUpdate')
const BulkProductUpload = () => import(/* webpackChunkName: "bulk-page" */ '@vue3/pages/bulk-product/upload/BulkProductUpload')
const BulkUploadOtherMarketPlace = () => import(/* webpackChunkName: "bulk-page" */ '@vue3/components/add-bulk-product/BulkUploadOtherMarketPlace')
const UploadedFiles = () => import(/* webpackChunkName: "bulk-page" */ '@vue3/components/add-bulk-product/UploadedFiles')
const BulkUpdateSection = () => import(/* webpackChunkName: "bulk-page" */ '@vue3/components/add-bulk-product/BulkUpdateSection')
const BulkUpdateDownload = () => import(/* webpackChunkName: "bulk-page" */ '@vue3/components/add-bulk-product/BulkUpdateDownloadSection')
const UploadTemplate = () => import(/* webpackChunkName: "bulk-page" */ '@vue3/components/add-bulk-product/UploadTemplate')
const UploadDownloadTemplate = () => import(/* webpackChunkName: "bulk-page" */ '@vue3/components/add-bulk-product/UploadDownloadTemplate')

const StorePromote = () => import(/* webpackChunkName: "qr-page" */ '@vue3/pages/qrCode/QrCode')
const PromoteStoreHome = () => import(/* webpackChunkName: "qr-page" */ '@vue3/pages/qrCode/QrCodeHome')

const Unauthorized = () => import(/* webpackChunkName: "unauthorized-page" */ '@vue3/pages/Unauthorized')
const MobileUnauthorized = () => import(/* webpackChunkName: "mobile-unauthorized-page" */ '@vue3/pages/MobileUnauthorized')

const ExternalProduct = () => import(/* webpackChunkName: "add-product-search-page" */ '@vue3/pages/ExternalProduct')
const AddProductSearch = () => import(/* webpackChunkName: "add-product-search-page" */ '@vue3/pages/AddProductSearch')

const Flow1MainPage = () => import(/* webpackChunkName: "create-page" */ '@vue3/pages/RA-Product/ProductCreation')
const MWebCreatePage = () => import(/* webpackChunkName: "mweb-create-page" */ '@vue3/pages/RA-Product/MWebCreation')
const PdpViewPage = () => import(/* webpackChunkName: "mweb-pdp-view" */ '@vue3/pages/RA-Product/PdpViewPage')
const MwebPdpRoute = () => import(/* webpackChunkName: "pdp-route" */ '@vue3/pages/MwebPdpRoute')

const ProductListing = () => import(/* webpackChunkName: "listing-page" */ '@vue3/pages/product-listing/ProductListing')

const ActiveProducts = () => import(/* webpackChunkName: "active-page" */ '@vue3/pages/product-listing/active-product-listing/ActiveProducts')
const ActiveProduct = () => import(/* webpackChunkName: "active-page" */ '@vue3/pages/product-listing/active-product-listing/AllActiveProduct')
const SuspiciousProducts = () => import(/* webpackChunkName: "active-page" */ '@vue3/pages/product-listing/active-product-listing/SuspiciousProducts')

const InprocessProducts = () => import(/* webpackChunkName: "in-process-page" */ '@vue3/pages/product-listing/inprocess-product-listing/InprocessProducts')
const WaitingForApproval = () => import(/* webpackChunkName: "in-process-page" */ '@vue3/pages/product-listing/inprocess-product-listing/WaitingForApproval')
const NeedCorrection = () => import(/* webpackChunkName: "in-process-page" */ '@vue3/pages/product-listing/inprocess-product-listing/NeedCorrection')

const InactiveProducts = () => import(/* webpackChunkName: "in-active-page" */ '@vue3/pages/product-listing/inactive-product-listing/InactiveProducts')
const ArchivedProducts = () => import(/* webpackChunkName: "in-active-page" */ '@vue3/pages/product-listing/inactive-product-listing/ArchivedProducts')
const SuspendedProducts = () => import(/* webpackChunkName: "in-active-page" */ '@vue3/pages/product-listing/inactive-product-listing/SuspendedProducts')
const RejectedProducts = () => import(/* webpackChunkName: "in-active-page" */ '@vue3/pages/product-listing/inactive-product-listing/RejectedProducts')

const BundleListing = () => import(/* webpackChunkName: "bundle-listing" */ '@vue3/pages/assembly-product-listing/BundleListing')
const Assembly = () => import(/* webpackChunkName: "assembly" */ '@vue3/pages/assembly-product-listing/ProductAssembly')
const TransferRequest = () => import(/* webpackChunkName: "transfer-request" */ '@vue3/pages/assembly-product-listing/TransferRequest')
const AssemblyRequestForm = () => import(/* webpackChunkName: "assembly-request-form" */ '@vue3/pages/assembly-product-listing/AssemblyRequestForm')
const TransferRequestForm = () => import(/* webpackChunkName: "transfer-request-form" */ '@vue3/pages/assembly-product-listing/TransferRequestForm')

const SizeChart = () => import(/* webpackChunkName: "size-chart" */ '@vue3/pages/size-chart/SizeChart')
const LinkedProduct = () => import(/* webpackChunkName: "linked-product" */ '@vue3/pages/size-chart/LinkedProduct')
const ProductOptimisationListing = () => import(/* webpackChunkName: "product-optimisation" */ '@vue3/pages/product-listing/product-optimisation/ProductOptimisationListing')


const BrandAuthorisationList = () => import(/* webpackChunkName: "brand-authorisation" */ '@vue3/pages/brand-authorisation/BrandAuthorisationList')
const BrandAuthDetail = () => import(/* webpackChunkName: "brand-auth-detail" */ '@vue3/pages/brand-authorisation/BrandAuthDetail')

const BASE_PATH = '/external'

const ExternalPath = [{
  path: BASE_PATH,
  name: 'ExternalProduct',
  component: ExternalProduct,
  children: [{
    path: 'AddProductSearch',
    name: 'AddProductSearch',
    component: AddProductSearch,
    beforeEnter: (to, from, next) => {
      checkProductAccessibility(next)
    }
  }, {
    path: 'AddBulkProduct',
    name: 'AddBulkProduct',
    component: BulkProduct,
    children: [{
      path: '',
      name: 'AddBulkProductDefaultPage',
      redirect: { name: 'uploadTemplate' }
    }, {
      path: 'upload',
      name: 'UploadProduct',
      component: BulkProductUpload,
      children: [{
        path: '',
        name: 'UploadProductDefaultPage',
        redirect: { name: 'uploadTemplate' }
      }, {
        path: 'upload-template',
        name: 'uploadTemplate',
        component: UploadTemplate
      }, {
        path: 'download-template',
        name: 'uploadDownloadTemplate',
        component: UploadDownloadTemplate
      }, {
        path: 'uploaded-files',
        name: 'uploadUploadedFiles',
        component: UploadedFiles
      }]
    }, {
      path: 'upload-from-marketplace',
      name: 'uploadFromMarketplace',
      component: BulkUploadOtherMarketPlace,
      beforeEnter: (to, from, next) => {
        checkProductAccessibility(next, 'STORE_PRODUCT_MASS-UPLOAD')
      }
    }, {
      path: 'update',
      name: 'UpdateProduct',
      component: BulkProductUpdate,
      children: [{
        path: '',
        name: 'UpdateProductDefaultPage',
        redirect: { name: 'updateUploadTemplate' }
      }, {
        path: 'upload-template',
        name: 'updateUploadTemplate',
        component: BulkUpdateSection
      }, {
        path: 'download-template',
        name: 'updateDownloadTemplate',
        component: BulkUpdateDownload
      }, {
        path: 'uploaded-files',
        name: 'updateUploadedFiles',
        component: UploadedFiles
      }]
    }],
    beforeEnter: (to, from, next) => {
      checkProductAccessibility(next)
    }
  }, {
    path: 'CreateNewProduct',
    name: 'CreateNewProduct',
    component: setComponent(),
    beforeEnter: (to, from, next) => {
      checkProductAccessibility(next)
      commonActions.resetProductData()
    }
  }, {
    path: 'CreateDuplicateProduct',
    name: 'CreateDuplicateProduct',
    component: setComponent(),
    beforeEnter: (to, from, next) => {
      checkProductAccessibility(next)
      commonActions.resetProductData(true)
    }
  }, {
    path: 'AddExistingProduct',
    name: 'CreateExistingProduct',
    component: setComponent(),
    beforeEnter: (to, from, next) => {
      checkProductAccessibility(next)
    }
  }]
}, {
  path: BASE_PATH,
  name: 'StorePromote',
  component: StorePromote,
  children: [{
    path: 'promote-store',
    name: 'PromoteStoreHome',
    component: PromoteStoreHome
  }]
}, {
  path: BASE_PATH + '/unauthorized',
  name: 'unauthorized',
  component: Unauthorized
}, {
  path: BASE_PATH + '/no-access',
  name: 'mobileUnauthorized',
  component: MobileUnauthorized
}, {
  path: BASE_PATH + '/product',
  name: 'product-listing',
  component: ProductListing,
  children: [{
    path: '',
    name: 'home',
    redirect: { name: 'all' }
  }, {
    path: 'active',
    name: 'activeHome',
    component: ActiveProducts,
    children: [{
      path: '',
      name: 'activeDefaultPage',
      redirect: { name: 'all' }
    }, {
      path: 'all',
      name: 'all',
      component: ActiveProduct,
      props: true
    }, {
      path: 'in-stock',
      name: 'inStockProduct',
      component: ActiveProduct
    }, {
      path: 'out-of-stock',
      name: 'OutOfStock',
      component: ActiveProduct
    }, {
      path: 'suspicious-product-list',
      name: 'suspiciousProduct',
      component: SuspiciousProducts
    }]
  }, {
    path: 'in-process',
    name: 'inprocessHome',
    component: InprocessProducts,
    children: [{
      path: '',
      name: 'inprocessDefaultPage',
      redirect: { name: 'WaitingForApproval' }
    }, {
      path: 'waiting-for-approval',
      name: 'WaitingForApproval',
      component: WaitingForApproval,
      props: true
    }, {
      path: 'need-correction',
      name: 'NeedCorrection',
      component: NeedCorrection
    }]
  }, {
    path: 'in-active',
    name: 'inactiveHome',
    component: InactiveProducts,
    children: [{
      path: '',
      name: 'inactiveDefaultPage',
      redirect: { name: 'ArchivedProducts' }
    }, {
      path: 'archived',
      name: 'ArchivedProducts',
      component: ArchivedProducts
    }, {
      path: 'suspended',
      name: 'SuspendedProducts',
      component: SuspendedProducts
    }, {
      path: 'rejected',
      name: 'RejectedProducts',
      component: RejectedProducts
    }]
  }, {
    path: 'product-optimisation',
    name: 'ProductOptimisation',
    component: ProductOptimisationListing
  }],
  beforeEnter: (to, from, next) => {
    if (commonActions.getDeviceTypeForPdpView() === 'Mobileweb') {
      next(BASE_PATH + '/no-access')
    } else {
      checkProductAccessibility(next)
    }
  }
}, {
  path: BASE_PATH + '/product/detail/',
  name: 'product-detail',
  component: MwebPdpRoute,
  props: true,
  children: [{
    path: 'active/:productSku',
    name: 'activeDetailPage',
    component: setComponent(true)
  }, {
    path: 'active/:productSku',
    name: 'activeDetailPageMobile',
    component: setComponent(true)
  }, {
    path: 'cnc/:productSku',
    name: 'cncDetailPage',
    component: setComponent()
  }, {
    path: 'archived/:productSku',
    name: 'archiveDetailPage',
    component: setComponent(true)
  }, {
    path: 'suspended/:productSku',
    name: 'suspendedDetailPage',
    component: setComponent()
  },
  {
    path: 'out-of-stock/:productSku',
    name: 'outOfStockDetailPage',
    component: setComponent(true)
  },
  {
    path: 'in-stock/:productSku',
    name: 'inStockDetailPage',
    component: setComponent(true)
  },
  {
    path: 'need-correction/:productNeedCorrectionSku',
    name: 'needCorrectionDetailPage',
    component: setComponent(),
    props: true
  },
  {
    path: 'all/:productSku',
    name: 'activeDetailPage',
    redirect: to => {
      return { path: `/external/product/detail/active/${to.params.productSku}`}
    },
    component: setComponent()
  }],
  beforeEnter: (to, from, next) => {
    checkProductAccessibility(next)
    commonActions.resetProductData()
  }
}, {
  path: BASE_PATH + '/bundle-listing/',
  name: 'bundleListing',
  component: BundleListing,
  children: [{
    path: '',
    name: 'assemblyDefaultPage',
    redirect: { name: 'assemblyListing' }
  }, {
    path: 'assembly',
    name: 'assemblyListing',
    component: Assembly
  }, {
    path: 'disassembly',
    name: 'disassemblyListing',
    component: Assembly
  }, {
    path: 'transfer-request',
    name: 'transferRequestListing',
    component: TransferRequest
  }, {
    path: 'assembly-request-form',
    name: 'assemblyRequestForm',
    component: AssemblyRequestForm
  }, {
    path: 'disassembly-request-form',
    name: 'disassemblyRequestForm',
    component: AssemblyRequestForm
  }, {
    path: 'transfer-request-form',
    name: 'transferRequestForm',
    component: TransferRequestForm
  }],
  beforeEnter: (to, from, next) => {
    checkProductAccessibility(next)
  }
}, {
  path: BASE_PATH + '/size-chart-listing',
  name: 'SizeChart',
  component: SizeChart,
  beforeEnter: (to, from, next) => {
    checkProductAccessibility(next)
  }
}, {
  path: BASE_PATH + '/size-chart-listing/:sizeChartCode',
  name: 'EditSizeChart',
  component: SizeChart,
  props: true,
  beforeEnter: (to, from, next) => {
    checkProductAccessibility(next)
  }
}, {
  path: BASE_PATH + '/size-chart-listing/linked-product/:sizeChartId',
  name: 'LinkedProduct',
  props: true,
  component: LinkedProduct
}, {
  path: BASE_PATH + '/brand-authorisation',
  name: 'BrandAuthorisation',
  component: BrandAuthorisationList,
  props: true,
  children: [{
    path: '',
    name: 'inReviewTab',
    redirect: { name: 'in-review' }
  }, {
    path: 'in-review',
    name: 'in-review',
    component: BrandAuthorisationList,
    props: true
  }, {
    path: 'authorised-brands',
    name: 'authorised-brands',
    component: BrandAuthorisationList
  }, {
    path: 'upcoming-brands',
    name: 'upcoming-brands',
    component: BrandAuthorisationList
  }],
  beforeEnter: (to, from, next) => {
    checkProductAccessibility(next, 'STORE_PRODUCT_BRAND-AUTHORIZATION')
  }
}, {
  path: BASE_PATH + '/brand-authorisation-detail',
  name: 'BrandAuthDetail',
  component: BrandAuthDetail,
  props: true,
  beforeEnter: (to, from, next) => {
    checkProductAccessibility(next, 'STORE_PRODUCT_BRAND-AUTHORIZATION')
  }
}]

function setComponent (isActiveDetailPage) {
  if (isActiveDetailPage) {
    if (commonActions.getDeviceTypeForPdpView() !== 'Web') {
      return PdpViewPage
    }
  }
  if (commonActions.getDeviceType() !== 'Web') {
    return MWebCreatePage
  } else {
    return Flow1MainPage
  }
}

function hasAccessibility (accessibilityCode) {
  if (!window.session || !window.session.accessibilities) {
    return false
  }
  const accessibilities = window.session.accessibilities
  for (let i = 0; i < accessibilities.length; i++) {
    if (accessibilities[i].code === accessibilityCode) {
      return true
    }
  }
  return false
}

function checkProductAccessibility (next, accessibilityCode = 'STORE_PRODUCT_MANAGE-PRODUCT') {
  if (process.env.NODE_ENV === 'development' || process.env.NODE_ENV === 'mock') {
    next() // for local environment skipping session check as we don't have MTA session
    return
  }
  if (!window.session || window.session.mode.state !== 'ACTIVE') {
    next(BASE_PATH + '/unauthorized')
    return
  }
  // Check accessibility
  if (!hasAccessibility(accessibilityCode)) {
    next(BASE_PATH + '/unauthorized')
    return
  }
  next()
}

export default ExternalPath
