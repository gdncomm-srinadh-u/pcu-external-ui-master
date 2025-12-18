import { vitest } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'
import { createTestingPinia } from '@pinia/testing'
import optimisationFeedback from '@vue3/components/product-optimisation/js/optimisation-feedback.js'

describe('optimisationFeedback', () => {
  let component
  beforeEach(() => {
    component = shallowMount(optimisationFeedback, {
      propsData: {
        suggestionFeedbackContent: {
          suggestionName: 'abc',
          name: 'abc',
          liked: false,
          unLiked: false,
          feedback: ''
        }
      },
      global: {
        plugins: [
          createTestingPinia()
        ]
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('closePreviewPopup', () => {
    const event = new KeyboardEvent('keydown', { keyCode: 27 });
    document.dispatchEvent(event);
    expect(component.vm.closeFeedbackPopup()).toBeUndefined()
  })
  it('closePreviewPopup', () => {
    const event = new KeyboardEvent('keydown', { keyCode: 10 });
    document.dispatchEvent(event);
    expect(component.vm.closeFeedbackPopup()).toBeUndefined()
  })
  it('enableSave', () => {
    component.vm.suggestion = [{
      liked: true,
      unLiked: true
    }, {
      liked: false,
      unLiked: true
    }, {
      liked: false,
      unLiked: true
    }]
    expect(component.vm.enableSave).toEqual(true)
  })
  it('toggleSuggestion true', () => {
    component.vm.suggestion = [{
      suggestionName: 'abc',
      liked: true,
      unLiked: true,
    }, {
      suggestionName: 'abc',
      liked: false,
      unLiked: true,
    }, {
      suggestionName: 'abc',
      liked: false,
      unLiked: true,
      feedback: 'abc',
    }]
    const value = true
    const key = 0
    component.vm.toggleSuggestion(key, value)
    expect(component.vm.suggestion[key].liked).toEqual(false)
  })
  it('toggleSuggestion false', () => {
    component.vm.suggestion = [{
      suggestionName: 'abc',
      liked: true,
      unLiked: true,
    }, {
      suggestionName: 'abc',
      liked: false,
      unLiked: true,
    }, {
      suggestionName: 'abc',
      liked: false,
      unLiked: true,
      feedback: 'abc',
    }]
    const value = false
    const key = 0
    component.vm.toggleSuggestion(key, value)
    expect(component.vm.suggestion[key].liked).toEqual(false)
  })
  it('closeFeedbackPopup', () => {
    component.vm.$eventManager = {
      emit: vi.fn()
    }
    expect(component.vm.closeFeedbackPopup()).toBeUndefined
  })
  it('submitFeedback', () => {
    component.vm.suggestion = [{
      suggestionName: 'abc',
      liked: true,
      unLiked: true
    }, {
      suggestionName: 'abc',
      liked: false,
      unLiked: true
    }, {
      suggestionName: 'abc',
      liked: false,
      unLiked: true,
      feedback: 'abc'
    }]
    component.vm.$eventManager = {
      emit: vi.fn()
    }
    expect(component.vm.submitFeedback()).toBeUndefined
  })
})