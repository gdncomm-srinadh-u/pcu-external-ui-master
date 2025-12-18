import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import i18n from '@vue3/i18n'
import { setActivePinia, createPinia } from 'pinia'

setActivePinia(createPinia())

import ChangeSkuPopup from '@vue3/components/RA-Product/product-bundling/js/change-sku-popup.js'

vi.mock('@vue3/api/product-assembly.service', () => {
  return {
    default: {
    getItemCodeBasicDetail: vi.fn((itemCode, params, success, errorHandler) => {
      success({
        body: {
          "content": [
            {
              "itemCode": "MTA-59360782-00002",
              "itemName": "esca and Paul Zahra Gamis Dress Anak - Salmon 1",
              "tdSeller": true,
              "itemSku": "LEI-28110-00068-00001",
              "suspended": false,
              "archivedAtL3": false,
              "archivedAtL4": false,
              "productSku": "LEI-28110-00068",
              "merchantCode": "LEI-28110"
            },
            {
              "itemCode": "MTA-0332703-00004",
              "itemName": "PLEU Ts-Mum Queen Broken White Atasan Anak Laki Laki 2 tahun",
              "tdSeller": false,
              "itemSku": "MUS-29459-00521-00001",
              "suspended": true,
              "archivedAtL3": true,
              "archivedAtL4": false,
              "productSku": "MUS-29459-00521",
              "merchantCode": "MUS-29459"
            }
          ],
          "pageMetaData": {
            "page": 1,
            "size": 10,
            "totalElements": 2,
            "totalPages": 1
          }
        }
      })
      errorHandler({body: {errorMessage: 'some error'}})
    })
  }}
})
describe('ChangeSkuPopup', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ChangeSkuPopup, {
      propsData: {
        selectedVariantObj: {
          variantItemCode:" MTA-50180864-00001",
          selectedVariantIndex: 0,
          recipeIndex: 0
        }
      },
      mocks: {
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      i18n,
      global: {
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('closeChangeSkuPopup', () => {
    component.vm.selectedItem = { "itemSku": "BLT-13151-69031-00001",
    "itemCode": "MTA-50180864-00001",
    "itemName": "ApiAutomation_Type1_Product_umBpioDCXu Blue",
    "mainImageUrl": "catalog-image/97/MTA-50180864/puma_apiautomation_full0181.jpg",
    "quantity": 4,
    "productStatus": "ACTIVE",
    "productSku": "BLT-13151-69031",
    "pdpUrl": "https://wwwuatb.gdn-app.com//product-detail-BLT.13151.69031.html",
    "isSelected": true }
    component.vm.closeChangeSkuPopup(true)
    expect(component.emitted('closeChangeSkuPopup')).toBeTruthy()
  })
  it('closeChangeSkuPopup', () => {
    component.vm.closeChangeSkuPopup(false)
    expect(component.emitted('closeChangeSkuPopup')).toBeTruthy()
  })
  it('selectRow', () => {
    component.vm.productData = [{
      "itemCode": "MTA-59360782-00002",
      "itemName": "esca and Paul Zahra Gamis Dress Anak - Salmon 1",
      "tdSeller": true,
      "itemSku": "LEI-28110-00068-00001",
      "suspended": false,
      "archivedAtL3": false,
      "archivedAtL4": false,
      "productSku": "LEI-28110-00068",
      "merchantCode": "LEI-28110",
      "state": 'info'
    },
    {
      "itemCode": "MTA-0332703-00004",
      "itemName": "PLEU Ts-Mum Queen Broken White Atasan Anak Laki Laki 2 tahun",
      "tdSeller": false,
      "itemSku": "MUS-29459-00521-00001",
      "suspended": true,
      "archivedAtL3": true,
      "archivedAtL4": false,
      "productSku": "MUS-29459-00521",
      "merchantCode": "MUS-29459"
    }]
    const item = {
      "itemCode": "MTA-0332703-00004",
      "itemName": "PLEU Ts-Mum Queen Broken White Atasan Anak Laki Laki 2 tahun",
      "tdSeller": false,
      "itemSku": "MUS-29459-00521-00001",
      "suspended": true,
      "archivedAtL3": true,
      "archivedAtL4": false,
      "productSku": "MUS-29459-00521",
      "merchantCode": "MUS-29459"
    }
    expect(component.vm.selectRow(item)).toBeUndefined()
  })
  it('changePage', () => {
    expect(component.vm.changePage()).toBeUndefined()
  })
  it('getSearchProductData', () => {
    expect(component.vm.getSearchProductData('')).toBeUndefined()
  })
  it('resetProductData', () => {
    expect(component.vm.resetProductData()).toBeUndefined()
  })
})
