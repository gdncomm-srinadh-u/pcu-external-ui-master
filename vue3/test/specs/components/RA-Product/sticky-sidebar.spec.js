import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import StickySidebar from '@vue3/components/RA-Product/js/sticky-sidebar.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import commonActions from '@vue3/utils/common-actions'
import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import { productDetailStore } from '@vue3/store/module/product-detail-store'
import validationObject from '@vue3/app-constants/validation-object'

setActivePinia(createPinia())

let getSelectedCatCode = true
describe('StickySidebar', () => {
  let component
  beforeEach(() => {
    component = shallowMount(StickySidebar, {
      propsData: {tabsOptionList: [
        {key: 'ra_product.product-info', sectionId: 'product-info'},
        {key: 'bundle_product.product_heading', sectionId: 'product-info'},
        {key: 'ra_product.photo-video', sectionId: ''},
        {key: 'ra_product.product-details', sectionId: 'product-details'},
        {key: 'ra_product.pickup-fbb', sectionId: 'pickup-fbb'},
        {key: 'product-detail.price-stock', sectionId: 'price-stock'},
        {key: 'add-new-product.shipping', sectionId: 'shipping'}
      ]},
      mocks: {
        $router: [],
        $route: {
          query: {bundleProduct: 'true'}
        },
        $toast: {
          open: vi.fn()
        }
      },
      attachTo: window.domNode
    })
    vitest.resetModules()
    vitest.clearAllMocks()
    afterEach(() => {
      component.destroy()
    })
  })
  it('scrollToSection', () => {
    vi.useFakeTimers()
    flow1Store().mutateSelectedCatCode(getSelectedCatCode)
    component.vm.scrollToSection('sectionRef', 1)
    expect(component.emitted('scrollReference')).toBeTruthy()
    expect(component.vm.currentTab).toBeUndefined()
    vi.runAllTimers()
  })
  it('scrollToSection', () => {
    getSelectedCatCode = false
    flow1Store().mutateSelectedCatCode(getSelectedCatCode)
    expect(component.vm.scrollToSection('sectionRef', 1)).toBeUndefined()
  })
  it('handleScroll', () => {
    document.getElementById = (attr) => {
      return {
        getBoundingClientRect: () => {
          return {'top': attr === 'product-info' ? 100 : 80}
        }
      }
    }
    expect(component.vm.handleScroll()).toBeUndefined()
  })
  it('getAllElemPos with bundle product', () => {
    const component = shallowMount(StickySidebar, {
      propsData: {tabsOptionList: [
        {key: 'ra_product.product-info', sectionId: 'product-info'},
        {key: 'bundle_product.product_heading', sectionId: 'product-info'},
        {key: 'ra_product.photo-video', sectionId: ''},
        {key: 'ra_product.product-details', sectionId: 'product-details'},
        {key: 'ra_product.pickup-fbb', sectionId: 'pickup-fbb'},
        {key: 'product-detail.price-stock', sectionId: 'price-stock'},
        {key: 'add-new-product.shipping', sectionId: 'shipping'}
      ]},
      mocks: {
        $router: [],
        $route: {
          query: {bundleProduct: 'true'}
        },
        $toast: {
          open: vi.fn()
        }
      }
    })
    const businessPartner = {
      activated: true,
      activationDate: null,
      businessPartnerCode: 'TOQ-15120',
      businessPartnerName: 'Toko QA TD',
      businessPartnerType: '1',
      id: '56931bd2e4b04e69cd0759a7',
      markForDelete: false,
      merchantStatus: 'ACTIVE',
      company: {
        merchantDeliveryType: 'PICKUP',
        merchantType: 'TD',
        salesChannel: ['BLIBLI FOR BUSINESS']
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData.productBundlingEnabled = true
    useCommonStores.businessPartner.company.merchantType = 'TD'
    expect(component.vm.getAllElemPos()).toBeUndefined()
  })
  it('getAllElemPos', () => {
    const component = shallowMount(StickySidebar, {
      propsData: {tabsOptionList: [
        {key: 'ra_product.product-info', sectionId: 'product-info'},
        {key: 'bundle_product.product_heading', sectionId: 'product-info'},
        {key: 'ra_product.photo-video', sectionId: ''},
        {key: 'ra_product.product-details', sectionId: 'product-details'},
        {key: 'ra_product.pickup-fbb', sectionId: 'pickup-fbb'},
        {key: 'product-detail.price-stock', sectionId: 'price-stock'},
        {key: 'add-new-product.shipping', sectionId: 'shipping'}
      ]},
      mocks: {
        $router: [],
        $route: {
          query: {}
        },
        $toast: {
          open: vi.fn()
        }
      }
    })
    expect(component.vm.getAllElemPos()).toBeUndefined()
  })
  it('checkBundlingEligible', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {productBundlingEnabled: true, productBundlingEligibleMerchants: 'TD'}
    useCommonStore().mutateBusinessPartner({company: {'merchantType': 'TD'}})
    // expect(component.vm.checkBundlingEligible).toBeTruthy()
    expect(commonActions.checkBundlingEligible()).toBeTruthy()
  })
  it('isDistributionSectionVisible false', () => {
    let userDetail = {modes: ['STORE', 'INTERNAL'], mode: {type: 'STORE'}}
    useCommonStore().userDetails = userDetail
    const businessPartnerDetail = useCommonStore()
    businessPartnerDetail.featureSwitchData = {ranchMarketEnabled: true, productBundlingEnabled: true, productBundlingEligibleMerchants: 'TD'}
    useCommonStore().mutateBusinessPartner({company: {'merchantType': 'TD'}})
    validationObject.pickupPointIds = [{
      distribution: false
    }]
    const component = shallowMount(StickySidebar, {
      propsData: {tabsOptionList: [
        {key: 'ra_product.product-info', sectionId: 'product-info'},
        {key: 'bundle_product.product_heading', sectionId: 'product-info'},
        {key: 'ra_product.photo-video', sectionId: ''},
        {key: 'ra_product.product-details', sectionId: 'product-details'},
        {key: 'ra_product.pickup-fbb', sectionId: 'pickup-fbb'},
        {key: 'product-detail.price-stock', sectionId: 'price-stock'},
        {key: 'ranch_market.distribution_info', sectionId: 'distribution-section'},
        {key: 'add-new-product.shipping', sectionId: 'shipping'}
      ]},
      mocks: {
        $router: [],
        $route: {
          query: {bundleProduct: 'true'}
        },
        $toast: {
          open: vi.fn()
        }
      }
    })
    useCommonStore().mutateBusinessPartner({company: {'merchantType': 'TD'}, distributionSeller: true})
    expect(component.vm.tabsOption.length).toBe(6)
    expect(component.vm.tabsOption).toStrictEqual([
      {key: 'bundle_product.product_heading', sectionId: 'product-info'},
      {key: 'ra_product.photo-video', sectionId: ''},
      {key: 'ra_product.product-details', sectionId: 'product-details'},
      {key: 'ra_product.pickup-fbb', sectionId: 'pickup-fbb'},
      {key: 'product-detail.price-stock', sectionId: 'price-stock'},
      {key: 'add-new-product.shipping', sectionId: 'shipping'}
    ])
    expect(component.vm.tabsOption.some(tab => tab.key === 'ranch_market.distribution_info')).toBe(false)
  })
  it('isDistributionSectionVisible true', () => {
    validationObject.pickupPointIds = [{
      distribution: true
    }]
    const component = shallowMount(StickySidebar, {
      propsData: {tabsOptionList: [
        {key: 'ra_product.product-info', sectionId: 'product-info'},
        {key: 'bundle_product.product_heading', sectionId: 'product-info'},
        {key: 'ra_product.photo-video', sectionId: ''},
        {key: 'ra_product.product-details', sectionId: 'product-details'},
        {key: 'ra_product.pickup-fbb', sectionId: 'pickup-fbb'},
        {key: 'product-detail.price-stock', sectionId: 'price-stock'},
        {key: 'ranch_market.distribution_info', sectionId: 'distribution-section'},
        {key: 'add-new-product.shipping', sectionId: 'shipping'}
      ]},
      mocks: {
        $router: [],
        $route: {
          query: {bundleProduct: 'true'}
        },
        $toast: {
          open: vi.fn()
        }
      }
    })
    let userDetail = {modes: ['STORE', 'INTERNAL'], mode: {type: 'STORE'}}
    useCommonStore().userDetails = userDetail
    const businessPartnerDetail = useCommonStore()
    businessPartnerDetail.featureSwitchData = {ranchMarketEnabled: true}
    expect(component.vm.tabsOption).toStrictEqual([
      {key: 'bundle_product.product_heading', sectionId: 'product-info'},
      {key: 'ra_product.photo-video', sectionId: ''},
      {key: 'ra_product.product-details', sectionId: 'product-details'},
      {key: 'ra_product.pickup-fbb', sectionId: 'pickup-fbb'},
      {key: 'product-detail.price-stock', sectionId: 'price-stock'},
      {key: 'ranch_market.distribution_info', sectionId: 'distribution-section'},
      {key: 'add-new-product.shipping', sectionId: 'shipping'}
    ])
    expect(component.vm.tabsOption.some(tab => tab.key === 'ranch_market.distribution_info')).toBe(true)
  })
  it('isDistributionPPSelected if condition', () => {
    const businessPartnerDetail = useCommonStore()
    businessPartnerDetail.featureSwitchData = { ranchMarketEnabled: true }
    useCommonStore().mutateBusinessPartner({ distributionSeller: true })
    const productStore = productDetailStore()
    productStore.itemSkuDetail = {
      distributionInfoResponse: {
        productName: 'abc'
      }
    }
    validationObject.pickupPointIds = [{
      pickupPointId: 'PP001',
      distribution: true
    }]
    component.vm.tabsOption = [
      {key: 'ra_product.product-info', sectionId: 'product-info'},
      {key: 'ra_product.photo-video', sectionId: 'photo-video'},
      {key: 'add-new-product.shipping', sectionId: 'shipping'}
    ]
    expect(component.vm.isDistributionPPSelected()).toBe(true)
  })
  it('isDistributionSectionVisible if condition', () => {
    const businessPartnerDetail = useCommonStore()
    businessPartnerDetail.featureSwitchData = { ranchMarketEnabled: true }
    useCommonStore().mutateBusinessPartner({ distributionSeller: true })
    const productStore = productDetailStore()
    productStore.itemSkuDetail = {
      distributionInfoResponse: {
        productName: 'abc'
      }
    }
    validationObject.pickupPointIds = [{
      pickupPointId: 'PP001',
      distribution: false
    }]
    const component = shallowMount(StickySidebar, {
      propsData: {tabsOptionList: [
        {key: 'ra_product.product-info', sectionId: 'product-info'},
        {key: 'bundle_product.product_heading', sectionId: 'product-info'},
        {key: 'ra_product.photo-video', sectionId: ''},
        {key: 'ra_product.product-details', sectionId: 'product-details'},
        {key: 'ra_product.pickup-fbb', sectionId: 'pickup-fbb'},
        {key: 'product-detail.price-stock', sectionId: 'price-stock'},
        {key: 'ranch_market.distribution_info', sectionId: 'distribution-section'},
        {key: 'add-new-product.shipping', sectionId: 'shipping'}
      ]},
      mocks: {
        $router: [],
        $route: {
          query: {bundleProduct: 'true'}
        },
        $toast: {
          open: vi.fn()
        }
      }
    })
    component.vm.tabsOption = [
      {key: 'ra_product.product-info', sectionId: 'product-info'},
      {key: 'ra_product.photo-video', sectionId: 'photo-video'},
      {key: 'add-new-product.shipping', sectionId: 'shipping'}
    ]
    expect(component.vm.isDistributionSectionVisible()).toBeUndefined()
  })
  
  it('should restore activeTab prop if it exists in tabsOption', () => {
    const component = shallowMount(StickySidebar, {
      propsData: {
        tabsOptionList: [
          {key: 'ra_product.product-info', sectionId: 'product-info'},
          {key: 'ra_product.photo-video', sectionId: 'photo-video'},
          {key: 'ra_product.product-details', sectionId: 'product-details'},
          {key: 'add-new-product.shipping', sectionId: 'shipping'}
        ],
        activeTab: 'product-details'
      },
      mocks: {
        $router: [],
        $route: { query: {} },
        $toast: { open: vi.fn() }
      }
    })
    
    // Should restore the activeTab prop as activeEle
    expect(component.vm.activeEle).toBe('product-details')
  })
  
  it('should not restore activeTab prop if it does not exist in tabsOption', () => {
    const component = shallowMount(StickySidebar, {
      propsData: {
        tabsOptionList: [
          {key: 'ra_product.product-info', sectionId: 'product-info'},
          {key: 'ra_product.photo-video', sectionId: 'photo-video'},
          {key: 'add-new-product.shipping', sectionId: 'shipping'}
        ],
        activeTab: 'non-existent-section'
      },
      mocks: {
        $router: [],
        $route: { query: {} },
        $toast: { open: vi.fn() }
      }
    })
    
    // Should keep the invalid activeTab since the if condition fails
    // (data() sets it initially, created() doesn't override it because condition fails)
    expect(component.vm.activeEle).toBe('non-existent-section')
  })
  it('isDistributionPPSelected for PDP view', () => {
    const businessPartnerDetail = useCommonStore()
    businessPartnerDetail.featureSwitchData = { ranchMarketEnabled: true }
    useCommonStore().mutateBusinessPartner({ distributionSeller: false })
    const productStore = productDetailStore()
    productStore.itemSkuDetail = {
      distributionInfoResponse: {
        productName: 'abc'
      }
    }
    validationObject.pickupPointIds = [{
      pickupPointId: 'PP001',
      distribution: false
    }]
    expect(component.vm.isDistributionPPSelected()).toBe(false)
  })
})
