import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import ProductShippingMobileView from '@vue3/components/RA-Product/js/mobile/product-shipping-mobile-view.js'

describe('ProductShippingMobileView', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ProductShippingMobileView, {})
  })
  it('showProductShippingSection', () => {
    component.vm.showProductShippingSection()
    expect(component.emitted('open-product-shipping-section')).toBeTruthy()
  })
  it('updateSelectedLogisitcs', () => {
    component.vm.validator = {
      'nonMandatoryFieldObj': {
        'shipping': {
          'productItemLogistics': [
            {
              'logisticProductCode': 'ALFATREX_REGULAR',
              'logisticOptionCode': 'STANDARD',
              'logisticOptionName': 'Standard',
              'requiredLongLat': false,
              'additionalInformation': '<p>If no logistic selected, orders will be assigned to JNE as default (T&amp;C Detail)</p><ol><li>&nbsp;Test condition1</li></ol>',
              'logisticProductName': 'ALFATREX REGULAR',
              'highlightedInformation': '<p>If no logistic selected, orders will be assigned to JNE as default (T&amp;C Summary)</p>',
              'downloadInformation': 'You have some product not part of this logistic.',
              'selected': true,
              'downloadable': true,
              'historyAvailable': true
            },
            {
              'logisticProductCode': 'GOSEND',
              'logisticOptionCode': 'INSTANT',
              'logisticOptionName': 'Instant',
              'requiredLongLat': false,
              'additionalInformation': '<p>add</p>',
              'logisticProductName': 'GOSEND Instant',
              'highlightedInformation': 'high',
              'downloadInformation': 'You have some product registered to this logistic.',
              'selected': false,
              'downloadable': true,
              'historyAvailable': true
            },
            {
              'logisticProductCode': 'GOSEND_INSTANT_HD',
              'logisticOptionCode': 'HOUR_DEL',
              'logisticOptionName': '2 jam sampai',
              'requiredLongLat': true,
              'additionalInformation': '<p>shippingInstantautomation</p>',
              'logisticProductName': 'GOSEND 2HD',
              'highlightedInformation': 'shippinginstantautomation',
              'downloadInformation': null,
              'selected': false,
              'downloadable': false,
              'historyAvailable': true
            },
            {
              'logisticProductCode': 'GOSEND_MITRA',
              'logisticOptionCode': 'MITRA_SAMEDAY',
              'logisticOptionName': 'MITRA_SAMEDAY',
              'requiredLongLat': true,
              'additionalInformation': null,
              'logisticProductName': 'GOSENDMITRA',
              'highlightedInformation': null,
              'downloadInformation': 'You have some product not part of this logistic.',
              'selected': true,
              'downloadable': true,
              'historyAvailable': true
            },
            {
              'logisticProductCode': 'GOSEND_SAMEDAY',
              'logisticOptionCode': 'SAME_DAY',
              'logisticOptionName': 'SameDay',
              'requiredLongLat': true,
              'additionalInformation': null,
              'logisticProductName': 'GOSEND Sameday',
              'highlightedInformation': null,
              'downloadInformation': 'You have some product not part of this logistic.',
              'selected': true,
              'downloadable': true,
              'historyAvailable': true
            },
            {
              'logisticProductCode': 'GRAB_INSTANT_HD',
              'logisticOptionCode': 'HOUR_DEL',
              'logisticOptionName': '2 jam sampai',
              'requiredLongLat': true,
              'additionalInformation': null,
              'logisticProductName': 'GRAB_INSTANT_HD',
              'highlightedInformation': null,
              'downloadInformation': 'You have some product registered to this logistic.',
              'selected': false,
              'downloadable': true,
              'historyAvailable': false
            },
            {
              'logisticProductCode': 'GRAB_SAMEDAY',
              'logisticOptionCode': 'SAME_DAY',
              'logisticOptionName': 'SameDay',
              'requiredLongLat': true,
              'additionalInformation': '<ul type="disc"><li>Semua produk regular yang memenuhi persyaratan berikut akan tersedia untuk pengiriman melalui GRAB EXPRESS sesuai dengan permintaan customer:</li></ul><p>- Lokasi pickup point di Jakarta, Bogor, Depok, Tangerang, dan Bekasi</p><p>- Berat max 7 kg</p><p>- Dimensi 40 X 40 x 20 (cm)</p><ul type="disc"><li>Pastikan semua produk anda tersedia untuk mengindari autocancel. Order yang tidak difulfill dalam 1 hari kerja akan dibatalkan secara otomatis oleh sistem</li><li>Fulfillment hanya dapat dilakukan pukul 08.00 - 15.30 WIB</li><li>Pastikan nomor telepon &amp; telpon kontak yang tercatat di pickup point<strong>&nbsp;tidak mengandung SPASI dan tidak lebih dari 14 digit&nbsp;</strong>(nomor telepon yang tidak sesuai dengan ketentuan akan menyebabkan gagal booking Gosend)</li></ul>',
              'logisticProductName': 'GRAB Sameday',
              'highlightedInformation': '<p>Batas autocancel<span>&nbsp;</span><strong>1 hari kerja</strong>. Fulfillment hanya dapat dilakukan pukul 08.00 - 15.30.</p>',
              'downloadInformation': 'You have some product registered to this logistic.',
              'selected': false,
              'downloadable': true,
              'historyAvailable': false
            }
          ]
        }
      }
    }
    component.vm.updateSelectedLogisitcs()
    expect(component.vm.selectedLogisitcs).toEqual([{
      'logisticProductCode': 'ALFATREX_REGULAR',
      'logisticOptionCode': 'STANDARD',
      'logisticOptionName': 'Standard',
      'requiredLongLat': false,
      'additionalInformation': '<p>If no logistic selected, orders will be assigned to JNE as default (T&amp;C Detail)</p><ol><li>&nbsp;Test condition1</li></ol>',
      'logisticProductName': 'ALFATREX REGULAR',
      'highlightedInformation': '<p>If no logistic selected, orders will be assigned to JNE as default (T&amp;C Summary)</p>',
      'downloadInformation': 'You have some product not part of this logistic.',
      'selected': true,
      'downloadable': true,
      'historyAvailable': true
    },
    {
      'logisticProductCode': 'GOSEND_MITRA',
      'logisticOptionCode': 'MITRA_SAMEDAY',
      'logisticOptionName': 'MITRA_SAMEDAY',
      'requiredLongLat': true,
      'additionalInformation': null,
      'logisticProductName': 'GOSENDMITRA',
      'highlightedInformation': null,
      'downloadInformation': 'You have some product not part of this logistic.',
      'selected': true,
      'downloadable': true,
      'historyAvailable': true
    },
    {
      'logisticProductCode': 'GOSEND_SAMEDAY',
      'logisticOptionCode': 'SAME_DAY',
      'logisticOptionName': 'SameDay',
      'requiredLongLat': true,
      'additionalInformation': null,
      'logisticProductName': 'GOSEND Sameday',
      'highlightedInformation': null,
      'downloadInformation': 'You have some product not part of this logistic.',
      'selected': true,
      'downloadable': true,
      'historyAvailable': true
    }])
  })
})
