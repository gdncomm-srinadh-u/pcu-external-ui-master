import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'

import {useCommonStore} from '@vue3/store/module/common-store'
import RightPanelSectionTicker from '@vue3/components/add-bulk-product/js/right-panel-section-ticker.js'

setActivePinia(createPinia())
describe('RightPanelSectionInfo', () => {
  let component
  beforeEach(() => {
    component = shallowMount(RightPanelSectionTicker, {
      mocks: {
        $router: [],
        i18n,
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      propsData: {
        isTemplateBanner: 'true'
      },
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('bulkTemplateInfo', () => {
    i18n.global.locale.value = 'en'
    const commonStore = useCommonStore()
    const JsonTemplate = "{ \"version\": \"1.1\", \"en\": \"You can now add variant images separately.\", \"id\": \"Sekarang Anda bisa menambah varian foto secara terpisah.\" }"
    commonStore.featureSwitchData = {bulkExcelVersioningDescription: JsonTemplate}
    expect(component.vm.bulkTemplateInfo.description).toBe('You can now add variant images separately.')
    expect(component.vm.bulkTemplateInfo.version).toBe("1.1")
  })
  it('bulkTemplateVersion', () => {
    i18n.global.locale.value = 'id'
    const commonStore = useCommonStore()
    const JsonTemplate = "{ \"version\": \"1.1\", \"en\": \"You can now add variant images separately.\", \"id\": \"Sekarang Anda bisa menambah varian foto secara terpisah.\" }"
    commonStore.featureSwitchData = {bulkExcelVersioningDescription: JsonTemplate}
    expect(component.vm.bulkTemplateInfo.description).toBe('Sekarang Anda bisa menambah varian foto secara terpisah.')
    expect(component.vm.bulkTemplateInfo.version).toBe("1.1")
  })
})
