import { vitest, expect, vi } from 'vitest'
import { shallowMount, mount } from '@blibli/migration-vue-test-utils'
import {useCommonStore} from '@vue3/store/module/common-store'
import SizeChart from '@vue3/pages/size-chart/js/size-chart.js'
import { setActivePinia, createPinia } from 'pinia'

setActivePinia(createPinia())
describe('external-product.js', () => {
  let component
  beforeEach(() => {
    component = shallowMount(SizeChart, {
      mocks: {
        $router: []
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('mounted - when sizeChartPhase2 switch is ON', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {sizeChartPhase2: true}
    mount(SizeChart, {
      mocks: {
        $router: []
      }
    });
  })
})
