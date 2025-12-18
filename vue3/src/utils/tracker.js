
const refreshDataLayer = function () {
  pushToDataLayer({ params: null })
}

const pushToDataLayer = function (data) {
  if (window && window.dataLayer) {
    window.dataLayer.push({ ...data })
  }
}

/**
 *
 * @param {*} route
 * route parameter you need to pass and take it like this:
 *  import { useRoute } from 'vue-router'
 * add it in your data variable like this:
 *  route: {}
 * add it to your mounted hook like this:
  * mounted() {
      this.route = useRoute()
    },
 * @returns it will return current page based on route name else will return undefined
 */
const getOriginScreen = function (route) {
  if (route?.name === 'CreateNewProduct') {
    return 'add-product'
  } else if (route?.name === 'CreateExistingProduct') {
    return 'add-existing-product'
  } else if (route?.name === 'AddProductSearch') {
    return 'add-product-search'
  } else if (['uploadTemplate', 'uploadDownloadTemplate', 'uploadUploadedFiles', 'uploadFromMarketplace'].includes(route?.name)) {
    return 'add-bulk-product'
  } else if (route?.matched[0]?.name === 'product-listing') {
    return 'product-list'
  }
}

/**
 *
 * @param {*} route
 * route parameter you need to pass and take it like this:
 *  import { useRoute } from 'vue-router'
 * add it in your data variable like this:
 *  route: {}
 * add it to your mounted hook like this:
  * mounted() {
      this.route = useRoute()
    },
 * @returns it will return current page based on route name else will return ''
 */
const getComponentName = function (route) {
  const lastItemIndex = route?.matched?.length - 1 // get last item index
  const activeRouteName = route?.matched[lastItemIndex]?.name
  let componentName = ''
  switch (activeRouteName) {
    // Listing components names
    case 'all':
      componentName = 'active$active'
      break
    case 'inStockProduct':
      componentName = 'active$in_stock'
      break
    case 'OutOfStock':
      componentName = 'active$out_of_stock'
      break
    case 'suspiciousProduct':
      componentName = 'active$suspicious_product'
      break
    case 'WaitingForApproval':
      componentName = 'in_process'
      break
    case 'NeedCorrection':
      componentName = 'need_revision'
      break
    case 'ArchivedProducts':
      componentName = 'in_active$archieved'
      break
    case 'SuspendedProducts':
      componentName = 'in_active$suspend'
      break
    case 'RejectedProducts':
      componentName = 'in_active$rejected'
      break
    case 'ProductOptimisation':
      componentName = 'product-optimisation'
      break

    // Bulk components names
    case 'uploadTemplate':
      componentName = 'upload_product$upload_template'
      break;
    case 'uploadDownloadTemplate':
      componentName = 'upload_product$download_template'
      break;
    case 'uploadUploadedFiles':
      componentName = 'upload_product$uploaded_files'
      break;
    case 'uploadFromMarketplace':
      componentName = 'upload_from_market_place'
      break;
    case 'updateUploadTemplate':
      componentName = 'product_updates$upload_template'
      break;
    case 'updateDownloadTemplate':
      componentName = 'product_updates$download_template'
      break;
    case 'updateUploadedFiles':
      componentName = 'product_updates$uploaded_files'
      break;

    // Add product components names
    case 'CreateNewProduct':
      componentName = 'product_creation_action'
      break;
    case 'CreateExistingProduct':
      componentName = 'product_creation_action_add_existing_product'
      break;
    case 'AddProductSearch':
      componentName = 'add_product_search_page_data'
      break;

    default:
      break
  }
  return componentName
}

export {
  refreshDataLayer,
  pushToDataLayer,
  getOriginScreen,
  getComponentName
}
