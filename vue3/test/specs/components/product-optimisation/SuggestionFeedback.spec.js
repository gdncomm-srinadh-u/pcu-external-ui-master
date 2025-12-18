import { vitest } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'
import { createTestingPinia } from '@pinia/testing'
import suggestionFeedback from '@vue3/components/product-optimisation/js/suggestion-feedback.js'

describe('suggestionFeedback', () => {
  let component
  beforeEach(() => {
    component = shallowMount(suggestionFeedback, {
      global: {
        plugins: [
          createTestingPinia()
        ]
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('closeSuggestionFeedback', () => {
    expect(component.vm.closeSuggestionFeedback()).toBeUndefined()
  })
})