import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import i18n from '@vue3/i18n'
import ScheduleTimePicker from '@vue3/components/common/js/schedule-time-picker.js'
import validationObject from '@vue3/app-constants/validation-object.js'

describe('ScheduleTimePicker', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ScheduleTimePicker, {
      i18n,
      props: {
        parentContainer: { style: { display: '' } }
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })


  it('closeTimePicker', () => {
    component.vm.active = true
    component.vm.closeTimePicker()
    component.vm.parentContainer = { style: { display: '' } }
    component.vm.floatParentContainer = { style: { display: '' } }
    component.vm.$options.watch.active.handler.call(component.vm, true)
    expect(component.vm.active).toBeFalsy()
  })
  it('closeTimePicker else', () => {
    component.vm.active = true
    component.vm.closeTimePicker()
    component.vm.parentContainer = { style: { display: '' } }
    component.vm.floatParentContainer = undefined
    component.vm.$options.watch.active.handler.call(component.vm, true)
    expect(component.vm.active).toBeFalsy()
  })

  it('updateTimeValue if case of index 0', () => {
    expect(component.emitted('updateTimeValue')).toBeFalsy()
    component.vm._props.index = 0
    component.vm._props.startVariantIndex = 0
    component.vm._props.pickupPointIndex = 0
    component.vm._props.previousPageRemainingPP = 0
    component.vm._props.schedule = 'buyableSchedule'
    component.vm._props.timeType = 'endTime'
    validationObject.productItems = [{
      pickupPoints: [{
        buyableSchedule: {
          endTime: '00.00'
        }
      }]
    }]
    component.vm.validator = [{
      pickupPoints: [{
        buyableSchedule: {
          endTime: '00.00'
        }
      }]
    }]
    component.vm.updateTimeValue()
    expect(component.emitted('updateTimeValue')).toBeTruthy()
  })
  it('updateTimeValue else case of index 1', () => {
    expect(component.emitted('updateTimeValue')).toBeFalsy()
    component.vm._props.index = 1
    component.vm._props.startVariantIndex = 0
    component.vm._props.pickupPointIndex = 0
    component.vm._props.previousPageRemainingPP = 0
    component.vm._props.schedule = 'buyableSchedule'
    component.vm._props.timeType = 'endTime'
    component.vm.validator = [{
      pickupPoints: [{
        buyableSchedule: {
          endTime: '00.00'
        }
      }]
    }, {
      pickupPoints: [{
        buyableSchedule: {
          endTime: '00.00'
        }
      }]
    }]
    component.vm.updateTimeValue()
    expect(component.emitted('updateTimeValue')).toBeTruthy()
  })
})
