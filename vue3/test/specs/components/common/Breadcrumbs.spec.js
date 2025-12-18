import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import BreadcrumbsComponent from '@vue3/components/common/js/breadcrumbs-component.js'

describe('breadcrumbs-component.js', () => {
  let component
  beforeEach(() => {
    component = shallowMount(BreadcrumbsComponent, {
      mocks: {
        $router: []
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('action change on click', () => {
    let routeTo = 'category'
    component.vm.routePageTo(routeTo)
    expect(component.vm.$router).toEqual([{ 'name': 'category' }])
  })
})
