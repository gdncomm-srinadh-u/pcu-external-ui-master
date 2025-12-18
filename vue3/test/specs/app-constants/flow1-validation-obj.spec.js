import { vitest } from 'vitest'

import flow1Validation from '@vue3/app-constants/flow1-validation-obj.js'

describe('flow1-validation-obj.js', () => {
  beforeEach(() => {
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('action getStep1Validation', () => {
    flow1Validation.getStep1Validation()
  })

  it('action setStep1Validation', () => {
    let values = ''
    flow1Validation.setStep1Validation(values)
  })
})
