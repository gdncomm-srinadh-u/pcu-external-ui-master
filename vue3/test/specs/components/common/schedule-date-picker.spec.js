import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import i18n from '@vue3/i18n'
import ScheduleDatePicker from '@vue3/components/common/js/schedule-date-picker.js'

describe('ScheduleDatePicker', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ScheduleDatePicker, {
      i18n,
      props: {
        parentContainer: { style: { display: '' } }
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })


  it('closeDatePicker', () => {
    component.vm.active = true
    component.vm.closeDatePicker()
    component.vm.parentContainer = { style: { display: '' } }
    component.vm.floatParentContainer = { style: { display: '' } }
    component.vm.$options.watch.active.handler.call(component.vm, true)
    expect(component.vm.active).toBeFalsy()
  })
  it('closeDatePicker else', () => {
    component.vm.active = true
    component.vm.closeDatePicker()
    component.vm.parentContainer = { style: { display: '' } }
    component.vm.floatParentContainer = undefined
    component.vm.$options.watch.active.handler.call(component.vm, true)
    expect(component.vm.active).toBeFalsy()
  })

  it('updateDateValue', () => {
    expect(component.emitted('updateDateValue')).toBeFalsy()
    component.vm.updateDateValue()
    expect(component.emitted('updateDateValue')).toBeTruthy()
  })
})
