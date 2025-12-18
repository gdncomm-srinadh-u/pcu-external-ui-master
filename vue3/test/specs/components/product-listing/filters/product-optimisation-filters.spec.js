import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import ProductOptimisationFilters from '@vue3/components/product-listing/filters/js/product-optimisation-filters.js'
import { setActivePinia, createPinia } from 'pinia'

setActivePinia(createPinia())

describe('ProductOptimisationFilters', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ProductOptimisationFilters, {})
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('updateCategoryCode', () => {
    component.vm.updateCategoryCode('AB-1234')
    expect(component.vm.optimiseListRequest.categoryCode).toEqual('AB-1234')
  })
  it('updateCategoryCode', () => {
    component.vm.updateCategoryCode('')
    expect(component.vm.optimiseListRequest.categoryCode).toEqual('')
  })
  it('resetFilters', () => {
    component.vm.resetFilters()
    expect(component.vm.optimiseListRequest.categoryCode).toEqual('')
  })
  it('searchByProductSku', () => {
    expect(component.vm.searchByProductSku()).toBeUndefined()
  })
  it('emitCallToUpdateFilter', () => {
    expect(component.vm.emitCallToUpdateFilter()).toBeUndefined()
  })
})
