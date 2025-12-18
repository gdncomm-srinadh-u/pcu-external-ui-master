import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import UploadDownloadTemplate from '@vue3/components/add-bulk-product/js/upload-download-template.js'
describe('UploadDownloadTemplate', () => {
  let component
  beforeEach(() => {
    component = shallowMount(UploadDownloadTemplate, {
      mocks: {
        $router: []
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('enableBulkTemplateBanner', () => {
    component.vm.enableBulkTemplateBanner = false
  })
})
