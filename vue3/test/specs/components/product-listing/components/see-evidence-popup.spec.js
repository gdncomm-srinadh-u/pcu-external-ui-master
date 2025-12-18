import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import seeEvidencePopup from '@vue3/components/product-listing/components/js/see-evidence-popup.js'

describe('seeEvidencePopup', () => {
  let component
  beforeEach(() => {
    component = shallowMount(seeEvidencePopup, {
      mocks: {
        $router: [],
        $t: vi.fn(),
        click: vi.fn()
      },
      propsData: {
        productDetails: {
          productCode: 'MTA-0517665',
          productSku: 'TOQ-15120-00623',
          evidenceFilePath: ['hello.pdf']
        }
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('closeSeeEvidencePopup', () => {
    expect(component.vm.closeSeeEvidencePopup()).toBeUndefined()
  })
  it('getImagePath', () => {
    expect(component.vm.getImagePath('someimage.png')).toEqual('/wcsstore/Indraprastha/images/catalog/thumbnail/someimage.png')
  })
  it('openPdpPage', () => {
    expect(component.vm.openPdpPage()).toBeUndefined()
  })
  it('getFilePath', () => {
    expect(component.vm.getFilePath('/someulr.pdf')).toBeUndefined()
  })
  it('downloadMultiFile', () => {
    expect(component.vm.downloadMultiFile()).toBeUndefined()
  })
})
