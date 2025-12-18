import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {searchStore} from '@vue3/store/module/search-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import gtm from '@vue3/utils/GTMTrackerService'

const masterSearch = function (key, name, type, cd2, eventValues) {
  gtm.triggerGtmEvent(key, {
    name,
    type,
    id: useCommonStore().getMerchantCode,
    cd_1: searchStore().selectedFilters.keyword,
    cd_2: cd2
  }, eventValues, useCommonStore().getClientMemberId)
}

const flow2 = function (key, cd2, eventValues) {
  gtm.triggerGtmEvent(key, {
    id: useCommonStore().getUserDetails['mode']['code'],
    name: 'flow2',
    type: 'step1',
    cd_1: searchStore().selectedFilters.keyword,
    cd_2: cd2
  }, eventValues, useCommonStore().getClientMemberId)
}

const flow1 = function (key, type, cd2, cd3, eventValues) {
  const flowType = flow1Store().getIsDuplicateProduct ? 'copy-product' : 'flow1'
  const keyword = flow1Store().getIsDuplicateProduct ? productDetailStore().getItemSkuInfo.productSku : searchStore().selectedFilters.keyword
  gtm.triggerGtmEvent(key, {
    type,
    id: useCommonStore().getUserDetails?.mode?.code,
    name: flow1Store().getIsExistingProduct ? 'flow2' : flowType,
    cd_1: keyword,
    cd_2: cd2,
    cd_3: cd3
  }, eventValues, useCommonStore().getClientMemberId)
}

// Invokes when comes to create product flow except from master search page
const createProduct = function (key, name, cd1, cd2, eventValues) {
  gtm.triggerGtmEvent(key, {
    name,
    'id': useCommonStore().getUserDetails['mode']['code'],
    'type': 'step0',
    cd_1: cd1,
    cd_2: cd2
  }, eventValues, useCommonStore().getClientMemberId)
}

const addBulkProduct = function (key, name, type, cd2, eventValues) {
  gtm.triggerGtmEvent(key, {
    name,
    type,
    id: useCommonStore().getMerchantCode,
    cd_1: '',
    cd_2: cd2
  }, eventValues, useCommonStore().getClientMemberId)
}

export default {
  masterSearch,
  flow2,
  flow1,
  createProduct,
  addBulkProduct
}
