import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import DistributionSectionView from '@vue3/components/RA-Product/js/distribution-section-view.js'
import { setActivePinia, createPinia } from 'pinia'
import distributionObj from '@vue3/app-constants/distribution-object'
import {productDetailStore} from '@vue3/store/module/product-detail-store'

setActivePinia(createPinia())


describe('DistributionSectionView', () => {
  let component
  beforeEach(() => {
    component = shallowMount(DistributionSectionView, {
      propsData: {
        pageName: 'flow1',
        isNeedCorrection: false
      },
      mocks: {
        $t: vi.fn()
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('toggleDistributionTableView false', () => {
    component.vm.isDistributionTableVisible = false
    component.vm.toggleDistributionTableView()
    expect(component.vm.isDistributionTableVisible).toBe(true)
  })
  it('toggleDistributionTableView true', () => {
    component.vm.isDistributionTableVisible = true
    component.vm.toggleDistributionTableView()
    expect(component.vm.isDistributionTableVisible).toBe(false)
  })
  it('getDistributionDetailsOnSuccess', () => {
    component.vm.getDistributionDetailsOnSuccess({body: {content:[{skuCode: '123'}], metadata: {page: 1}}})
    expect(component.vm.distributionDetailsMetaData).toEqual({page: 1})
  })
  it('toggleUomViewPopup false', () => {
    component.vm.isUomPopupViewOpen = false
    component.vm.toggleUomViewPopup([{
      "uomCode": "ZC1",
      "uomType": "Base",
      "length": 5,
      "width": 5,
      "height": 5,
      "weight": 10,
      "conversion": 1,
      "upcEanList": [
        "388394839411",
        "388394839411",
        "388394839411"
      ]}])
    expect(component.vm.isUomPopupViewOpen).toBeTruthy()
  })
  it('toggleUomViewPopup true', () => {
    component.vm.isUomPopupViewOpen = true
    component.vm.toggleUomViewPopup()
    expect(component.vm.isUomPopupViewOpen).toBe(false)
  })
  it('getTotalEanUpc', () => {
    expect(component.vm.getTotalEanUpc([{upcEanList:['1234']}, {upcEanList:['1234', '123']}])).toBe(3)
    expect(component.vm.getTotalEanUpc([])).toBe(0)
    expect(component.vm.getTotalEanUpc(null)).toBe(0)
    expect(component.vm.getTotalEanUpc(undefined)).toBe(0)
  })
  it('getPaginatedDistributionDetails', () => {
    component.vm.distributionListingParams.page = 0
    component.vm.getPaginatedDistributionDetails(1)
    expect(component.vm.distributionListingParams.page).toBe(0)
  })
  it('getPaginatedDistributionDetails else', () => {
    component.vm.distributionListingParams.page = 0
    component.vm.distributionDetailsMetaData.page = 0
    component.vm.getPaginatedDistributionDetails(1)
    expect(component.vm.distributionListingParams.page).toBe(0)
  })
})
