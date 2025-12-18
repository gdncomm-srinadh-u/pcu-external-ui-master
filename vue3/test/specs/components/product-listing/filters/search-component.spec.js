import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import SearchComponent from '@vue3/components/product-listing/filters/js/search-component.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
setActivePinia(createPinia())

describe('SearchComponent', () => {
  let component
  beforeEach(() => {
    component = shallowMount(SearchComponent, {
      propsData: {
        'searchData': {'showSuggestions': false},
        resetSearchKey: false
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('searchSuggestions', () => {
    component.vm.searchKeyWord = 'apple'
    let event = {
      keyCode: 13
    }
    component.vm.searchSuggestions(event)
  })

  it('searchSuggestions with  name length < 3 and showSuggestions false', () => {
    component = shallowMount(SearchComponent, {
      propsData: {
        'searchData': {'showSuggestions': false}},
        resetSearchKey: false
    })
    let event = {
      keyCode: 12
    }
    component.vm._props.resetSearchKey = false
    component.vm.searchKeyWord = 'ap'
    component.vm.searchSuggestions(event)
  })

  it('searchSuggestions with  name length > 3 and showSuggestions false', () => {
    component = shallowMount(SearchComponent, {
      propsData: {
        'searchData': {'showSuggestions': true}},
        resetSearchKey: true
    })
    let event = {
      keyCode: 12
    }
    component.vm.searchKeyWord = 'apple'
    component.vm.searchSuggestions(event)
  })

  it('searchSuggestions with  name length > 3 and showSuggestions false', () => {
    component = shallowMount(SearchComponent, {
      propsData: {
        'searchData': {'showSuggestions': false}},
        resetSearchKey: false
    })
    let event = {
      keyCode: 13
    }
    component.vm.searchKeyWord = 'apple'
    component.vm.searchSuggestions(event)
  })

  it('searchSuggestions with  name length > 3 and showSuggestions false', () => {
    component = shallowMount(SearchComponent, {
      propsData: {
        'searchData': {'showSuggestions': false}},
        resetSearchKey: false
    })
    let event = {
      keyCode: 12
    }
    component.vm._props.resetSearchKey = true
    component.vm.searchKeyWord = 'apple'
    component.vm.searchSuggestions(event)
  })

  it('itemSelected', () => {
    component.vm.itemSelected({'itemName': 'apple'}, 1)
  })

  it('hideSuggestion', () => {
    component.vm.hideSuggestion()
  })

  it('callAction', () => {
    component.vm.callAction('searchAction', 'apple')
  })

  it('searchProductsByName with name length > 3', () => {
    component.vm.searchKeyWord = 'apple'
    let event = {
      'keycode': 13
    }
    component.vm.searchProductsByName(event)
  })

  it('searchProductsByName with name length < 3', () => {
    component.vm.searchKeyWord = 'ap'
    let event = {
      'keycode': 13
    }
    component.vm.searchProductsByName(event)
  })

  it('setSearchKey', () => {
    component.vm.searchData = {
      searchKey: 'abc'
    }
    component.vm.setSearchKey
    expect(component.vm.searchKeyWord).toEqual('abc')
  })

  it('eraseSearchKey', () => {
    component.vm.eraseSearchKey()
    expect(component.vm.searchKeyWord).toEqual('')
  })

  it('isB2bSeller', () => {
    expect(component.vm.isB2bSeller).toBeFalsy()
  })
})
