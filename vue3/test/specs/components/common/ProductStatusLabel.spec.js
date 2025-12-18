import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import ProductStatusLabel from '@vue3/components/common/js/product-status-label.js'

setActivePinia(createPinia())

describe('ProductStatusLabel', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ProductStatusLabel, {
      propsData: {
        viewConfigs: [
          {
            channelId: 'DEFAULT',
            buyable: true,
            display: true
          }, {
            channelId: 'CNC',
            buyable: false,
            display: true
          }
        ]
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('isAnyChannelWithStatus', () => {
    expect(component.vm.isAnyChannelWithStatus('online')).toBeTruthy()
  })

  it('isChannelActive', () => {
    expect(component.vm.isChannelActive('CNC')).toBeTruthy()
  })

  it('isChannelActive cnc config not present', () => {
    component.vm.viewConfigs = [
      {
        channelId: 'DEFAULT',
        buyable: true,
        display: true
      }
    ]
    expect(component.vm.isChannelActive('CNC')).toBeFalsy()
  })
})
