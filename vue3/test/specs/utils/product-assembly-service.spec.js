import { vitest, expect, vi } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'

import productAssemblyService from '@vue3/utils/product-assembly-service.js'
import { JSDOM } from 'jsdom'
import i18n from '@vue3/i18n'

const dom = new JSDOM()
global.document = dom.window.document
global.window = dom.window
global.window = {
  tinyMCE: {
    execCommand: vi.fn()
  }
}

describe('productAssemblyService', () => {
  let component
  beforeEach(() => {
    component = shallowMount(productAssemblyService, {
      mocks: {
        $router: []
      },
      i18n
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('getBundleRequestStatus', () => {
    expect(productAssemblyService.getBundleRequestStatus('open')).toBe('submitted')
    expect(productAssemblyService.getBundleRequestStatus('failed')).toBe('failed')
    expect(productAssemblyService.getBundleRequestStatus('inventory_reservation_failed')).toBe('failed')
    expect(productAssemblyService.getBundleRequestStatus('success')).toBe('reserved')
    expect(productAssemblyService.getBundleRequestStatus('in progress')).toBe('in_process')
    expect(productAssemblyService.getBundleRequestStatus('complete')).toBe('approved')
    expect(productAssemblyService.getBundleRequestStatus('cancelled')).toBe('canceled')
    expect(productAssemblyService.getBundleRequestStatus('rejected')).toBe('rejected')
    expect(productAssemblyService.getBundleRequestStatus('in_progress')).toBe('in_process')
    expect(productAssemblyService.getBundleRequestStatus('inventory_reservation_success')).toBe('reserved')
    expect(productAssemblyService.getBundleRequestStatus('cancellation_in_progress')).toBe('cancellation_in_progress')
  })
})