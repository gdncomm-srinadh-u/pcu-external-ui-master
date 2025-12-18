import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import sizeChartInfo from '@vue3/components/RA-Product/js/size-chart-info.js'
import i18n from '@vue3/i18n'

describe('sizeChartInfo', () => {
  let component
  beforeEach(() => {
    component = shallowMount(sizeChartInfo, {
      i18n
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('closeSizeChart', () => {
    expect(component.vm.closeSizeChart()).toBeUndefined()
  })
})
