import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import commonMock from '@vue3/api-mock/common-mock.js'
import {useCommonStore} from '@vue3/store/module/common-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'
import RightPanelSectionInfo from '@vue3/components/add-bulk-product/js/right-panel-section-info.js'

setActivePinia(createPinia())

const accessibilities = global.matchApiMockPath('/backend/session/api/session', commonMock).value.accessibilities
let accessibilityMap = new Map()
for (let i = 0; i < accessibilities.length; i++) {
  accessibilityMap.set(accessibilities[i].code, accessibilities[i].privilege)
}
useCommonStore().mutateUserAccessibilities(accessibilityMap)

describe('RightPanelSectionInfo', () => {
  let component
  beforeEach(() => {
    component = shallowMount(RightPanelSectionInfo, {
      mocks: {
        $router: []
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('routeToPage', () => {
    expect(component.vm.routeToPage('AddProductSearch')).toBeUndefined()
  })
  it('routeToPage', () => {
    const accessibilities = {
      'code': 'STORE_PRODUCT_PRODUCT-CREATION_SINGLE-CREATION',
      'privilege': 'READ'
    }
    let accessibilityMap = new Map()
    for (let i = 0; i < accessibilities.length; i++) {
      accessibilityMap.set(accessibilities[i].code, accessibilities[i].privilege)
    }
    useCommonStore().mutateUserAccessibilities(accessibilityMap)
    expect(component.vm.routeToPage('CreateNewProduct')).toBeUndefined()
  })
  it('isMaximumLimitReached', () => {
    const listingStore = productListingStore()
    listingStore.primaryFilterCounts = {}
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {
      'productLimitThreshold': '1000'
    }
    commonStore.businessPartner = {
      'productLimitEnabled': true
    }
    expect(component.vm.isMaximumLimitReached).toEqual(false)
  })
  it('isSellerHavingPenalty', () => {
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {sellerPenaltyEnabledPhase1: true}
    commonStore.businessPartner = {productConsequenceLimitation: true}
    expect(component.vm.isSellerHavingPenalty).toEqual(true)
  })
  it('isSellerHavingPenalty without productConsequenceLimitation', () => {
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {sellerPenaltyEnabledPhase1: true}  
    commonStore.businessPartner = {productConsequenceLimitation: false}
    expect(component.vm.isSellerHavingPenalty).toEqual(false)
  })
  it('isSellerHavingPenalty with productConsequenceLimitation and switch off', () => {
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {sellerPenaltyEnabledPhase1: false}
    commonStore.businessPartner = {productConsequenceLimitation: false}
    expect(component.vm.isSellerHavingPenalty).toEqual(false)
  })
})
