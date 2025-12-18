export default [
  {
    method: 'GET',
    url: '/backend/product-external/api/products/getMinimumPrice',
    response: {
      status: 200,
      statusText: 'OK',
      'requestId': 'saloni.farkya@gdn-commerce.com--6988255293136871723',
      'success': true,
      'value': 1
    }
  },
  {
    method: 'GET',
    url: '/backend/product-external/api/products/get-system-parameter-switches',
    response: {
      status: 200,
      statusText: 'OK',
      'success': true,
      'requestId': 'saloni.farkya@gdn-commerce.com-0d8a39a7-d6f4-40ef-8d0a-844610bed3d4',
      'value': {
        'productSystemParameterSwitchValues': {
            'appealProductEnable': true,
            'productBundlingEnabled': true,
            'freeSampleWorkflowSwitch': true,
            'enableVideoUpload': true,
            'editVariantSwitch': true,
            'qrSelectionThreshold': '100',
            'mppForWhEnabled': true,
            'maxStockLimit': 10000000,
            'skuExclusionFeatureSwitch': true,
            'fbbLogo': 'https://storage.googleapis.com/merchant-qa2-static/xbulk-assets/logos/fbb_new_logo.png',
            'maxAutoAssignmentProductCount': 2000,
            'logisticBulkUpdateSwitch': false,
            'hideCalculator': false,
            'noBrandAttributeCode': 'BRD-44261',
            'maxAssigneeLimit': 65,
            'autoAssignmentFeatureSwitch': true,
            'unifiedBulkUploadSwitch': true,
            'multiPickupPointEnabled': true,
            'qrCodeForAllProducts': true,
            'bulkListingIntervalLimit': 5000,
            'enableWholesaleAndPromoFilters': true,
            'disableBulkVendorAssignByExcel': false,
            'restrictedKeyword': 'CACAT,BEKAS,TOKOPEDIA,PALSU,ZALORA,JD.ID,FAKE PRODUCT,TRAVELOKA,PORNOGRAPHY,PEMALSUAN,PORN,JUDI,GAMBLING,BUKALAPAK,CACAT PRODUKSI,GAMBLE,PORNO,LAZADA,BARANG KW,BARANG PALSU,TIDAK ORI,GANJA,PRODUK KW,BARANG IMITASI,SIANIDA,KOKAIN,PRODUK BEKAS,KW SUPER,SENJATA TAJAM,SENJATA API,restrictedkeyword1',
            'productBundlingEligibleMerchants': 'TD',
            'userPicFeatureSwitch': true,
            'enableSchedulesAtL5': true,
            'disableBulkVendorProductDownload': false,
            'halalConfigEnabled': false,
            'maxStockQuotaForWorkorder': '1000000',
            'showTotalStockAtL3OnListing': true,
            'newFlow2CreationSwitch': true,
            'bulkEstimationIntervalLimit': 60000,
            'editVariantMerchantList': '[]',
            'qrCodeForAddToBagSwitch': true,
            'internalRestrictedKeywordFlowSwitch': true,
            'maxVariants': 200,
            'cncLogo': 'https://storage.googleapis.com/merchant-qa2-static/xbulk-assets/logos/cnc_new_logo.png',
            'userPicPickupPointCodeThreshold': false,
            'b2bWorkflowEnabled': false,
            'bulkExcelVersioningDescription': '{ \'version\': \'1.1\', \'en\': \'You can now add variant images separately.\', \'id\': \'Sekarang Anda bisa menambah varian foto secara terpisah.\' }',
            'maximumCharactersWithoutFormattingDescription': '7000',
            'bopisUnsupportedMerchantTypes': 'CC',
            'preOrderSwitch': true
        }
      }
    }
  },
  {
    method: 'GET',
    url: '/backend/product-internal/api/system-parameter/fetch-system-parameters',
    response: {
      status: 200,
      statusText: 'OK',
      'success': true,
      'requestId': 'saloni.farkya@gdn-commerce.com-0d8a39a7-d6f4-40ef-8d0a-844610bed3d4',
      'value': {
        'productSystemParameterSwitchValues': {
        }
      }
    }
  },
  {
    method: 'GET',
    url: '/backend/product-external/api/productBusinessPartners/getBusinessPartnerProfileById',
    response: {
      status: 200,
      statusText: 'OK',
      'success': true,
      'requestId': 'saloni.farkya@gdn-commerce.com--7634838235909892490',
      'value': {
        'businessPartnerCode': 'TET-12874',
        'businessPartnerType': '2',
        'pickupPoints': [{
          'id': 'e9087421-682d-464a-8c29-c316a5028b64',
          'name': 'New pp',
          'businessPartnerCode': 'TET-12874',
          'code': 'PP-3378786',
          'address1': 'Sukabumi Regency, West Java 43153, Indonesia',
          'address2': null,
          'cityName': 'Kab. Sukabumi',
          'provinceName': 'Jawa Barat',
          'districtName': 'Kadudampit',
          'subDistrictName': 'Cikahuripan',
          'zipCode': '43153',
          'telephone': '9999999',
          'fax': null,
          'additionalInfo': null,
          'contactPersonName': 'Responsible Name',
          'contactTelephone': '620000000000',
          'contactTelephoneExt': null,
          'coverageAreaSetting': 'all',
          'warehouseId': null,
          'locationId': '10651',
          'activated': true,
          'originId': 'Origin-Sukabumi',
          'provinceCode': 'ID-9',
          'cityCode': 'ID-9-22',
          'districtCode': 'ID-9-22-25',
          'subDistrictCode': 'ID-9-22-25-1',
          'countryCode': 'ID',
          'cncActivated': true,
          'externalPickupPointCode': 'cnc',
          'defaultAddress': true,
          'geolocation': {
            'placeId': 'ChIJxfjerew1aC4RINGOVuvFABw',
            'latitude': -6.8187124,
            'longitude': 106.947666,
            'streetAddress': 'Sukabumi Regency, West Java 43153, Indonesia'
          }
        }, {
          'id': '11c1da1e-fb81-45de-8a2f-4c7618b049a1',
          'name': 'New pp cnc 1',
          'businessPartnerCode': 'TET-12874',
          'code': 'PP-3379197',
          'address1': 'abc, def, RT fg/RW fg, Jalan, Cibadak, Sukamakmur, Kabupaten Bogor, Jawa Barat 16830, Indonesia',
          'address2': null,
          'cityName': 'Kab. Bogor',
          'provinceName': 'Jawa Barat',
          'districtName': 'Sukamakmur',
          'subDistrictName': 'Cibadak',
          'zipCode': '16830',
          'telephone': '9999999',
          'fax': null,
          'additionalInfo': null,
          'contactPersonName': 'Responsible Name',
          'contactTelephone': '620000000000',
          'contactTelephoneExt': null,
          'coverageAreaSetting': 'all',
          'warehouseId': null,
          'locationId': '10067',
          'activated': true,
          'originId': 'Origin-Bogor',
          'provinceCode': 'ID-9',
          'cityCode': 'ID-9-7',
          'districtCode': 'ID-9-7-34',
          'subDistrictCode': 'ID-9-7-34-1',
          'countryCode': 'ID',
          'cncActivated': true,
          'externalPickupPointCode': 'cnc',
          'defaultAddress': false,
          'geolocation': {
            'placeId': 'ChIJX5J9XOa4aS4RQuM1h3l2-Mc',
            'latitude': -6.564904500000001,
            'longitude': 106.9500757,
            'streetAddress': 'abc, def, RT fg/RW fg, Jalan, Cibadak, Sukamakmur, Kabupaten Bogor, Jawa Barat 16830, Indonesia'
          }
        }, {
          'id': 'b342f2c7-dca4-427d-8994-6f8a5dec1f23',
          'name': 'PP-3001587',
          'businessPartnerCode': 'TET-12874',
          'code': 'PP-3001587',
          'address1': 'address',
          'address2': 'address',
          'cityName': 'Kota Jakarta Pusat',
          'provinceName': 'DKI Jakarta',
          'districtName': 'Gambir',
          'subDistrictName': 'Gambir',
          'zipCode': '10110',
          'telephone': '00000000000',
          'fax': null,
          'additionalInfo': null,
          'contactPersonName': 'Contact Name',
          'contactTelephone': '00000000000',
          'contactTelephoneExt': null,
          'coverageAreaSetting': 'selected',
          'warehouseId': null,
          'locationId': '10051',
          'activated': true,
          'originId': 'Origin-Jakarta',
          'provinceCode': 'ID-6',
          'cityCode': 'ID-6-7',
          'districtCode': 'ID-6-7-8',
          'subDistrictCode': 'ID-6-7-8-6',
          'countryCode': 'ID',
          'cncActivated': false,
          'externalPickupPointCode': 'test',
          'defaultAddress': false,
          'geolocation': {
            'placeId': 'ChIJ-azLIKD2aS4RPR_Z88BjfvU',
            'latitude': -6.197404,
            'longitude': 106.815708,
            'streetAddress': 'Jalan KH. Mas Mansyur, Kebon Melati, Tanah Abang, RT.2/RW.8, Kb. Melati, Tanah Abang, Kota Jakarta Pusat, DKI Jakarta 10230, Indonesia'
          }
        }, {
          'id': 'ccd83889-6b12-4d1f-90f5-69eb78b63cdf',
          'name': 'PP-3003325',
          'businessPartnerCode': 'TET-12874',
          'code': 'PP-3003325',
          'address1': 'address',
          'address2': 'address',
          'cityName': 'Jakarta',
          'provinceName': 'DKI Jakarta',
          'districtName': 'Gambir',
          'subDistrictName': 'Gambir',
          'zipCode': '10110',
          'telephone': '00000000000',
          'fax': null,
          'additionalInfo': null,
          'contactPersonName': 'Contact Name',
          'contactTelephone': '00000000000',
          'contactTelephoneExt': null,
          'coverageAreaSetting': 'all',
          'warehouseId': null,
          'locationId': '10063',
          'activated': true,
          'originId': 'Origin-Medan',
          'provinceCode': null,
          'cityCode': null,
          'districtCode': null,
          'subDistrictCode': null,
          'countryCode': 'ID',
          'cncActivated': false,
          'externalPickupPointCode': null,
          'defaultAddress': false,
          'geolocation': {
            'placeId': 'ChIJOXU5JqD2aS4RotDiiDXFVVc',
            'latitude': -6.197404,
            'longitude': 106.815708,
            'streetAddress': 'Jl. Kb. Melati 5 No.1, Kb. Melati, Tanah Abang, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10230, Indonesia'
          }
        }, {
          'id': 'bafe6ac3-9dbe-414d-89c6-42ad1f92ae32',
          'name': 'Test PP 3',
          'businessPartnerCode': 'TET-12874',
          'code': 'PP-3376513',
          'address1': 'Jl. Sultan Agung, RT.2/RW.10, Ps. Manggis, Kecamatan Setiabudi, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12970, Indonesia',
          'address2': null,
          'cityName': 'Kota Jakarta Selatan',
          'provinceName': 'DKI Jakarta',
          'districtName': 'Setia Budi',
          'subDistrictName': 'Pasar Manggis',
          'zipCode': '12970',
          'telephone': '9999999',
          'fax': null,
          'additionalInfo': null,
          'contactPersonName': 'Responsible Name',
          'contactTelephone': '620000000000',
          'contactTelephoneExt': null,
          'coverageAreaSetting': 'all',
          'warehouseId': null,
          'locationId': '10051',
          'activated': true,
          'originId': 'Origin-Jakarta',
          'provinceCode': 'ID-6',
          'cityCode': 'ID-6-8',
          'districtCode': 'ID-6-8-9',
          'subDistrictCode': 'ID-6-8-9-7',
          'countryCode': 'ID',
          'cncActivated': false,
          'externalPickupPointCode': null,
          'defaultAddress': true,
          'geolocation': {
            'placeId': 'ChIJWU9_S3L0aS4RUMdAX1NK_Ao',
            'latitude': -6.2087699,
            'longitude': 106.84562,
            'streetAddress': 'Jl. Sultan Agung, RT.2/RW.10, Ps. Manggis, Kecamatan Setiabudi, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12970, Indonesia'
          }
        }],
        'activated': true,
        'viewable': false,
        'markForDelete': false,
        'merchantStatus': 'ACTIVE',
        'activationDate': null,
        'businessPartnerName': 'Toko QA CC',
        'id': '563cec0fa9f22994a5751954',
        'cncActivated': true,
        'company': {
          'businessPartnerName': 'Toko QA CC',
          'name': 'Toko QA CC',
          'description': null,
          'address1': 'Jalan Budi Kemuliaan Jakarta',
          'address2': null,
          'countryName': 'Indonesia',
          'provinceName': 'DKI Jakarta',
          'cityName': 'Kota Jakarta Pusat',
          'districtName': 'Gambir',
          'subDistrictName': 'Gambir',
          'zipCode': '10110',
          'countryCode': 'ID',
          'provinceCode': 'ID-6',
          'cityCode': 'ID-6-7',
          'districtCode': 'ID-6-7-2',
          'subDistrictCode': 'ID-6-7-2-1',
          'email': 'company.mail@mail.com',
          'phone': '620000000000',
          'fax': '00000000000',
          'typeOfBusiness': 'Bliblimart',
          'longStanding': '',
          'website': 'www.website.com',
          'supplierFlag': true,
          'customerFlag': true,
          'merchantFlag': true,
          'internationalFlag': false,
          'imageLogo': 'images/catalog/mlogo/TET-12874-617e33d8-92a3-43cb-8683-8719c42bd7d1.png',
          'contractSet': true,
          'purchaseTerm': 'CM',
          'inventoryFulfillment': 'BL',
          'merchantType': 'CC',
          'salesLevel': 0,
          'anchor': false,
          'termOfPayment': 'null',
          'merchantDeliveryType': 'PICKUP',
          'offlineToOnlineFlag': false,
          'cncActivated': true,
          'referralCode': null,
          'businessPartnerAlias': 'Toko QA CC Alias',
          'depositAmount': 0.0,
          'penaltyFlag': false,
          'resignDate': null
        },
        'productSettings': {
          'regular': true,
          'fbb': false,
          'offlineToOnline': false,
          'cnc': true
        },
        'multiDefaultAddressFlag': null,
        'bigProductFlag': true,
        'bopisFlag': false,
      }
    }
  },
  {
    method: 'GET',
    url: '/backend/master/api/catalogs/MASTER_CATALOG',
    response: {
      status: 200,
      statusText: 'OK',
      'success': true,
      'requestId': 'saloni.farkya@gdn-commerce.com-1667752561494324525',
      'content': [{
        'id': '41591a5a-daad-11e4-b9d6-1681e6b88ec1',
        'name': 'MASTER CATALOG',
        'catalogCode': '10001',
        'catalogType': 'MASTER_CATALOG'
      }],
      'metadata': {
        'page': 0,
        'size': 0
      }
    }
  },
  {
    method: 'GET',
    url: '/backend/product-external/api/products/product-score-rules',
    params: {
      categoryCode: null
    },
    response: {
      status: 200,
      statusText: 'OK',
      'success': true,
      'requestId': 'saloni.farkya@gdn-commerce.com--2626235627093477444',
      'value': {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': null,
        'categoryCode': '',
        'productScoreRules': {
          'REMAINING_ATTRIBUTE_RULE': {
            'maxScore': 9
          },
          'MULTI_VARIANT_IMAGE_RULE': {
            'maxScore': 8,
            'ruleConfig': [{
              'operator': '==',
              'value': 0,
              'score': 0.0
            }, {
              'operator': '==',
              'value': 1,
              'score': 4.0
            }, {
              'operator': '>',
              'value': 1,
              'score': 8.0
            }]
          },
          'VARIANT_CREATING_RULE': {
            'maxScore': 5
          },
          'MANDATORY_INFO_RULE': {
            'maxScore': 15
          },
          'EAN_UPC_RULE': {
            'maxScore': 1
          },
          'VIDEO_URL_RULE': {
            'maxScore': 2
          },
          'DESCRIPTION_RULE': {
            'maxScore': 15,
            'ruleConfig': [{
              'operator': '>=',
              'value': 15,
              'score': 7.5
            }, {
              'operator': '>=',
              'value': 30,
              'score': 15.0
            }]
          },
          'USP_RULE': {
            'maxScore': 5,
            'ruleConfig': [{
              'operator': '>=',
              'value': 10,
              'score': 2.5
            }, {
              'operator': '>',
              'value': 20,
              'score': 5.0
            }]
          },
          'PRODUCT_TITLE_RULE': {
            'maxScore': 10
          },
          'COMMON_IMAGE_RULE': {
            'maxScore': 10,
            'ruleConfig': [{
              'operator': '>',
              'value': 3,
              'score': 10.0
            }, {
              'operator': '<=',
              'value': 3,
              'score': 5.0
            }]
          },
          'IMAGE_RULE': {
            'maxScore': 18,
            'ruleConfig': [{
              'operator': '==',
              'value': 1,
              'score': 0.0
            }, {
              'operator': '==',
              'value': 2,
              'score': 9.0
            }, {
              'operator': '>=',
              'value': 3,
              'score': 18.0
            }]
          },
          'RECOMMENDED_ATTRIBUTE_RULE': {
            'maxScore': 20
          },
          'SINGLE_VARIANT_IMAGE_RULE': {
            'maxScore': 8,
            'ruleConfig': [{
              'operator': '==',
              'value': 0,
              'score': 0.0
            }, {
              'operator': '==',
              'value': 1,
              'score': 4.0
            }, {
              'operator': '==',
              'value': 2,
              'score': 4.0
            }, {
              'operator': '==',
              'value': 3,
              'score': 4.0
            }, {
              'operator': '>',
              'value': 3,
              'score': 8.0
            }]
          }
        },
        'ignoreSymbols': [' '],
        'ignoreAttributes': [{
          'attributeName': 'Tipe Garansi',
          'value': 'No Warranty',
          'ignoreAttributeNames': ['Lama Garansi', 'Detail Garansi']
        }]
      }
    }
  },
  {
    method: 'GET',
    url: '/backend/product-external/api/sellerLogistics/getSellerLogistics',
    params: {
      merchantDeliveryType: 'PICKUP'
    },
    response: {
      status: 200,
      statusText: 'OK',
      'success': true,
      'requestId': 'saloni.farkya@gdn-commerce.com-1135690214008188508',
      'content': [{
        'logisticProductCode': 'GOSEND_INSTANT_HD',
        'logisticOptionCode': 'HOUR_DEL',
        'logisticOptionName': '2 jam sampai',
        'requiredLongLat': true,
        'additionalInformation': null,
        'logisticProductName': '2 Jam Sampai GS',
        'highlightedInformation': null,
        'downloadInformation': null,
        'selected': false,
        'downloadable': false,
        'historyAvailable': false
      }, {
        'logisticProductCode': 'GOSEND_SAMEDAY',
        'logisticOptionCode': 'SAME_DAY',
        'logisticOptionName': 'SameDay',
        'requiredLongLat': true,
        'additionalInformation': '<p><br></p><ul><li>Semua produk regular yang memenuhi persyaratan berikut akan tersedia untuk pengiriman melalui GO-SEND sesuai dengan permintaan customer:</li></ul><p style="margin-left: 60px;">- Lokasi pickup point di Jabodetabek dan Bandung</p><p style="margin-left: 60px;">- Berat max 5 kg</p><p style="margin-left: 60px;">- Dimensi 40 X 40 x 17 (cm)</p><ul><li>Pastikan semua produk anda tersedia untuk mengindari autocancel. Order yang tidak difulfill dalam 1 hari kerja akan dibatalkan secara otomatis oleh sistem</li><li>Pastikan nomor telepon &amp; telpon kontak yang tercatat di pickup point<strong>&nbsp;tidak mengandung SPASI dan tidak lebih dari 14 digit&nbsp;</strong>(nomor telepon yang tidak sesuai dengan ketentuan akan menyebabkan gagal booking Gosend)</li></ul>',
        'logisticProductName': 'GOSEND Sameday',
        'highlightedInformation': '<p>Batas autocancel<span>&nbsp;</span><strong>1 hari kerja</strong></p>',
        'downloadInformation': 'You have some product not part of this logistic.',
        'selected': true,
        'downloadable': true,
        'historyAvailable': true
      }, {
        'logisticProductCode': 'GRAB_INSTANT_HD',
        'logisticOptionCode': 'HOUR_DEL',
        'logisticOptionName': '2 jam sampai',
        'requiredLongLat': true,
        'additionalInformation': null,
        'logisticProductName': '2 Jam Sampai GR',
        'highlightedInformation': null,
        'downloadInformation': null,
        'selected': false,
        'downloadable': false,
        'historyAvailable': false
      }, {
        'logisticProductCode': 'JNE_COD',
        'logisticOptionCode': 'STANDARD',
        'logisticOptionName': 'Standard',
        'requiredLongLat': false,
        'additionalInformation': '<ul><li>Untuk mengaktifkan dan menonaktifkan pilihan COD, kami memerlukan waktu maksimal <strong><u>3 hari kerja</u>&nbsp;</strong>setelah merchant mengubah pengaturan pilihan COD di MTA.</li><li>Semua produk (dengan harga normal Rp10.000 &ndash; Rp3.000.000) yang memenuhi syarat COD akan diikutsertakan dan tersedia untuk pembayaran COD sesuai dengan permintaan customer.</li><li>Pilihan COD hanya berlaku untuk <strong>merchant dengan</strong>\n<strong>jenis pengiriman pick-up</strong> di wilayah <strong>Jakarta, Tangerang, Depok, Bandung, Surabaya, Sidoarjo, Denpasar, Kuta, dan Medan</strong>.</li><li>Jika produk gagal dikirim, maka produk akan dikembalikan ke merchant dalam jangka waktu <strong>2x jumlah hari estimasi pengiriman + 10 hari kerja</strong>. Contoh: jika produk gagal dikirimkan dari Jakarta ke Surabaya (estimasi 3 hari), maka produk akan dikembalikan ke Jakarta dalam waktu 2x3 hari + 10 hari kerja.</li><li>Jika produk gagal dikirim, merchant harus <strong>segera memeriksa kondisi produk saat sampai di alamat merchant</strong>. Pastikan Anda menyiapkan bukti pemeriksaan kondisi produk seperti foto/video/etc.</li><li>Jika merchant tidak melaporkan kerusakan/kekurangan langsung ke pihak logistik, maka merchant dianggap sudah menerima dan <strong>tidak dapat lagi mengajukan penolakan produk tersebut</strong>.</li><li>Kerusakan isi paket produk pecah belah/mudah pecah (fragile) tidak ditanggung oleh Blibli.com dan pihak logistik.</li><li>Pengiriman produk COD harus menggunakan <strong>Label Pengiriman dari Blibli.com</strong> yang disertakan informasi COD, harga produk, dan alamat pengembalian (untuk penanganan produk yang gagal terkirim). Kesalahan penanganan karena kekurangan informasi pada label pengiriman tidak ditanggung oleh Blibli.com dan pihak logistik.</li></ul>',
        'logisticProductName': 'JNE COD',
        'highlightedInformation': null,
        'downloadInformation': null,
        'selected': false,
        'downloadable': false,
        'historyAvailable': false
      }, {
        'logisticProductCode': 'JNE_YES',
        'logisticOptionCode': 'EXPRESS',
        'logisticOptionName': 'Express',
        'requiredLongLat': false,
        'additionalInformation': '<ul><li>Semua produk anda akan tersedia untuk pengiriman melalui Ekspres sesuai dengan permintaan customer</li><li>Pastikan semua produk anda tersedia untuk menghindari autocancel</li></ul>',
        'logisticProductName': 'JNE YES',
        'highlightedInformation': '<p>Batas autocancel 1 hari kerja</p><p><br></p>',
        'downloadInformation': null,
        'selected': false,
        'downloadable': false,
        'historyAvailable': false
      }, {
        'logisticProductCode': 'PAXEL_MP',
        'logisticOptionCode': 'EXPRESS',
        'logisticOptionName': 'Express',
        'requiredLongLat': true,
        'additionalInformation': '<ul><li>Aktivasi berlaku 3 hari kerja sejak pengajuan</li><li>Pengiriman tersedia untuk <strong>Area Kota</strong><span>:</span><br>Bandung, Banyuwangi, Bekasi, Bogor, Cirebon, Denpasar, Depok, Jakarta, Jember, Kediri, Madiun, Magelang, Makasar, Malang, Medan, Purwokerto, Semarang, Solo, Surabaya, Tangerang, Tasikmalaya, Yogyakarta</li><li>Pastikan berat paket yang tertulis di MTA sama dengan berat paket yang akan diserahkan ke Paxel, dengan maksimum berat paket sebesar 5 KG per koli</li><li>Petunjuk pengemasan:<ul><li>Makanan beku: Pastikan makanan/minuman dibungkus dengan plastik vacuum dan dilapisi kembali dengan box/styrofoam</li><li>Makanan segar: Pastikan makanan/minuman dibungkus dengan box</li></ul></li></ul>',
        'logisticProductName': 'PAXEL MP',
        'highlightedInformation': '<p>Pilihan pengiriman kategori makanan &amp; minuman yang dilengkapi fasilitas pendingin</p>',
        'downloadInformation': null,
        'selected': false,
        'downloadable': false,
        'historyAvailable': false
      }]
    }
  },
  {
    method: 'POST',
    url: '/backend/product-external/api/productBusinessPartners/fetch-pickup-points-details',
    params: {
      page: 0,
      size: 20
    },
    body: {
      'businessPartnerCode': 'TET-12874',
      'sortDirection': 'DESC',
      'sortedBy': 'defaultAddress',
      'keyword': '',
      'isEdit': false,
      'defaultAddress': null,
      'cncActivated': null,
      'productSku': null
    },
    response: {
      status: 200,
      statusText: 'OK',
      'success': true,
      'requestId': 'saloni.farkya@gdn-commerce.com--4381834084242567624',
      'content': [{
        'id': 'e9087421-682d-464a-8c29-c316a5028b64',
        'storeId': '10001',
        'createdDate': 1674112671582,
        'createdBy': 'saloni.farkya@gdn-commerce.com',
        'updatedDate': 1675429285889,
        'updatedBy': 'keshav.patidar@gdn-commerce.com',
        'version': null,
        'code': 'PP-3378786',
        'name': 'New pp',
        'businessPartnerCode': 'TET-12874',
        'address': null,
        'countryCode': 'ID',
        'cityName': 'Kab. Sukabumi',
        'provinceCode': 'ID-9',
        'provinceName': 'Jawa Barat',
        'cityCode': 'ID-9-22',
        'districtCode': 'ID-9-22-25',
        'districtName': 'Kadudampit',
        'subDistrictCode': 'ID-9-22-25-1',
        'subDistrictName': 'Cikahuripan',
        'zipCode': '43153',
        'telephone': '9999999',
        'fax': null,
        'additionalInfo': null,
        'contactPersonName': 'Responsible Name',
        'contactEmail': 'harikrishnan.b@gdn-commerce.com',
        'contactTelephone': '620000000000',
        'contactTelephoneExt': null,
        'coverageAreaSetting': 'all',
        'warehouseId': null,
        'locationId': '10651',
        'activated': true,
        'originId': 'Origin-Sukabumi',
        'geolocation': {
          'placeId': 'ChIJxfjerew1aC4RINGOVuvFABw',
          'latitude': -6.8187124,
          'longitude': 106.947666,
          'streetAddress': 'Sukabumi Regency, West Java 43153, Indonesia'
        },
        'externalPickupPointCode': 'cnc',
        'cncActivated': true,
        'archived': false,
        'defaultAddress': true,
        'hasBusinessHours': true,
        'businessHourOption': 'default'
      }, {
        'id': 'bafe6ac3-9dbe-414d-89c6-42ad1f92ae32',
        'storeId': '10001',
        'createdDate': 1672996727498,
        'createdBy': 'keshav.patidar@gdn-commerce.com',
        'updatedDate': 1675429285885,
        'updatedBy': 'keshav.patidar@gdn-commerce.com',
        'version': null,
        'code': 'PP-3376513',
        'name': 'Test PP 3',
        'businessPartnerCode': 'TET-12874',
        'address': null,
        'countryCode': 'ID',
        'cityName': 'Kota Jakarta Selatan',
        'provinceCode': 'ID-6',
        'provinceName': 'DKI Jakarta',
        'cityCode': 'ID-6-8',
        'districtCode': 'ID-6-8-9',
        'districtName': 'Setia Budi',
        'subDistrictCode': 'ID-6-8-9-7',
        'subDistrictName': 'Pasar Manggis',
        'zipCode': '12970',
        'telephone': '9999999',
        'fax': null,
        'additionalInfo': null,
        'contactPersonName': 'Responsible Name',
        'contactEmail': 'harikrishnan.b@gdn-commerce.com',
        'contactTelephone': '620000000000',
        'contactTelephoneExt': null,
        'coverageAreaSetting': 'all',
        'warehouseId': null,
        'locationId': '10051',
        'activated': true,
        'originId': 'Origin-Jakarta',
        'geolocation': {
          'placeId': 'ChIJWU9_S3L0aS4RUMdAX1NK_Ao',
          'latitude': -6.2087699,
          'longitude': 106.84562,
          'streetAddress': 'Jl. Sultan Agung, RT.2/RW.10, Ps. Manggis, Kecamatan Setiabudi, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12970, Indonesia'
        },
        'externalPickupPointCode': null,
        'cncActivated': false,
        'archived': false,
        'defaultAddress': true,
        'hasBusinessHours': true,
        'businessHourOption': 'default'
      }, {
        'id': 'ccd83889-6b12-4d1f-90f5-69eb78b63cdf',
        'storeId': '10001',
        'createdDate': 1458631708719,
        'createdBy': null,
        'updatedDate': 1675429285773,
        'updatedBy': 'keshav.patidar@gdn-commerce.com',
        'version': null,
        'code': 'PP-3003325',
        'name': 'PP-3003325',
        'businessPartnerCode': 'TET-12874',
        'address': null,
        'countryCode': 'ID',
        'cityName': 'Jakarta',
        'provinceCode': null,
        'provinceName': 'DKI Jakarta',
        'cityCode': null,
        'districtCode': null,
        'districtName': 'Gambir',
        'subDistrictCode': null,
        'subDistrictName': 'Gambir',
        'zipCode': '10110',
        'telephone': '00000000000',
        'fax': null,
        'additionalInfo': null,
        'contactPersonName': 'Contact Name',
        'contactEmail': 'contact.name@mail.com',
        'contactTelephone': '00000000000',
        'contactTelephoneExt': null,
        'coverageAreaSetting': 'all',
        'warehouseId': null,
        'locationId': '10063',
        'activated': true,
        'originId': 'Origin-Medan',
        'geolocation': {
          'placeId': 'ChIJOXU5JqD2aS4RotDiiDXFVVc',
          'latitude': -6.197404,
          'longitude': 106.815708,
          'streetAddress': 'Jl. Kb. Melati 5 No.1, Kb. Melati, Tanah Abang, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10230, Indonesia'
        },
        'externalPickupPointCode': null,
        'cncActivated': false,
        'archived': false,
        'defaultAddress': false,
        'hasBusinessHours': false,
        'businessHourOption': null
      }, {
        'id': 'b342f2c7-dca4-427d-8994-6f8a5dec1f23',
        'storeId': '10001',
        'createdDate': 1453876664555,
        'createdBy': null,
        'updatedDate': 1675429285781,
        'updatedBy': 'keshav.patidar@gdn-commerce.com',
        'version': null,
        'code': 'PP-3001587',
        'name': 'PP-3001587',
        'businessPartnerCode': 'TET-12874',
        'address': null,
        'countryCode': 'ID',
        'cityName': 'Kota Jakarta Pusat',
        'provinceCode': 'ID-6',
        'provinceName': 'DKI Jakarta',
        'cityCode': 'ID-6-7',
        'districtCode': 'ID-6-7-8',
        'districtName': 'Gambir',
        'subDistrictCode': 'ID-6-7-8-6',
        'subDistrictName': 'Gambir',
        'zipCode': '10110',
        'telephone': '00000000000',
        'fax': null,
        'additionalInfo': null,
        'contactPersonName': 'Contact Name',
        'contactEmail': 'contact.name@mail.com',
        'contactTelephone': '00000000000',
        'contactTelephoneExt': null,
        'coverageAreaSetting': 'selected',
        'warehouseId': null,
        'locationId': '10051',
        'activated': true,
        'originId': 'Origin-Jakarta',
        'geolocation': {
          'placeId': 'ChIJ-azLIKD2aS4RPR_Z88BjfvU',
          'latitude': -6.197404,
          'longitude': 106.815708,
          'streetAddress': 'Jalan KH. Mas Mansyur, Kebon Melati, Tanah Abang, RT.2/RW.8, Kb. Melati, Tanah Abang, Kota Jakarta Pusat, DKI Jakarta 10230, Indonesia'
        },
        'externalPickupPointCode': 'test',
        'cncActivated': false,
        'archived': false,
        'defaultAddress': false,
        'hasBusinessHours': false,
        'businessHourOption': null
      }, {
        'id': '11c1da1e-fb81-45de-8a2f-4c7618b049a1',
        'storeId': '10001',
        'createdDate': 1674472719386,
        'createdBy': 'saloni.farkya@gdn-commerce.com',
        'updatedDate': 1675429221091,
        'updatedBy': 'keshav.patidar@gdn-commerce.com',
        'version': null,
        'code': 'PP-3379197',
        'name': 'New pp cnc 1',
        'businessPartnerCode': 'TET-12874',
        'address': null,
        'countryCode': 'ID',
        'cityName': 'Kab. Bogor',
        'provinceCode': 'ID-9',
        'provinceName': 'Jawa Barat',
        'cityCode': 'ID-9-7',
        'districtCode': 'ID-9-7-34',
        'districtName': 'Sukamakmur',
        'subDistrictCode': 'ID-9-7-34-1',
        'subDistrictName': 'Cibadak',
        'zipCode': '16830',
        'telephone': '9999999',
        'fax': null,
        'additionalInfo': null,
        'contactPersonName': 'Responsible Name',
        'contactEmail': 'harikrishnan.b@gdn-commerce.com',
        'contactTelephone': '620000000000',
        'contactTelephoneExt': null,
        'coverageAreaSetting': 'all',
        'warehouseId': null,
        'locationId': '10067',
        'activated': true,
        'originId': 'Origin-Bogor',
        'geolocation': {
          'placeId': 'ChIJX5J9XOa4aS4RQuM1h3l2-Mc',
          'latitude': -6.564904500000001,
          'longitude': 106.9500757,
          'streetAddress': 'abc, def, RT fg/RW fg, Jalan, Cibadak, Sukamakmur, Kabupaten Bogor, Jawa Barat 16830, Indonesia'
        },
        'externalPickupPointCode': 'cnc',
        'cncActivated': true,
        'archived': false,
        'defaultAddress': false,
        'hasBusinessHours': true,
        'businessHourOption': 'default'
      }],
      'metadata': {
        'page': 0,
        'size': 50,
        'totalItems': 5
      }
    }
  },
  {
    method: 'GET',
    url: '/backend/master/api/catalogs/MASTER_CATALOG/41591a5a-daad-11e4-b9d6-1681e6b88ec1/categories/%20/subCategories',
    params: {
      filterType: 'ACTIVE'
    },
    response: {
      status: 200,
      statusText: 'OK',
      'success': true,
      'requestId': 'saloni.farkya@gdn-commerce.com-3569693871698240247',
      'content': [{
        'id': '7eca5808-529c-4543-98d0-bc90413f4013',
        'name': '3463654',
        'categoryCode': '34-1000001',
        'sequence': 0,
        'shortDescription': null,
        'description': null,
        'defaultDescription': 'LQ==',
        'state': null,
        'display': false,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Het Category 2',
        'descriptionEnglish': 'bnVsbA==',
        'childCount': 0,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': false,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': '383f4de1-8a72-4a9d-882c-70a847c416b6',
        'name': '662002',
        'categoryCode': '66-1000001',
        'sequence': 0,
        'shortDescription': null,
        'description': null,
        'defaultDescription': 'RWRpdGVkIENhdGVnb3J5IFRlc3RpbmcgQzM=',
        'state': null,
        'display': false,
        'logisticAdjustment': 70,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Edited Category Testing C3',
        'descriptionEnglish': 'RWRpdGVkIENhdGVnb3J5IFRlc3RpbmcgQzM=',
        'childCount': 0,
        'umkm': false,
        'dangerousGoodsLevel': 2,
        'wholesalePriceConfigEnabled': false,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': '0e17880c-2e57-4690-8159-472744911306',
        'name': '6:36 pm',
        'categoryCode': '6:-1000001',
        'sequence': 0,
        'shortDescription': null,
        'description': null,
        'defaultDescription': 'LQ==',
        'state': null,
        'display': false,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': '6:36 pm',
        'descriptionEnglish': 'bnVsbA==',
        'childCount': 0,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': false,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': 'bd8d186a-040a-4da6-ac4f-a8e91e489e46',
        'name': 'ABC',
        'categoryCode': 'AB-1000004',
        'sequence': 0,
        'shortDescription': null,
        'description': null,
        'defaultDescription': 'Zm9yIGNoZWNraW5nIGRlc2NyaXB0aXZl',
        'state': null,
        'display': false,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'ABC',
        'descriptionEnglish': null,
        'childCount': 0,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': false,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': 'ebb57de9-cb67-dfb6-ce5f-b28c998189e8',
        'name': 'Alat Musik',
        'categoryCode': 'AL-1000041',
        'sequence': 0,
        'shortDescription': 'Alat Musik',
        'description': null,
        'defaultDescription': 'Vld4a1UyTkhVa2hXYlhSS1VsVTFiMXBGWkZkaWJVbDZVMnBXU2xKc1NuTlplazVUWTBkS2RGa3laRkpsYXpBNQ==',
        'state': null,
        'display': true,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Edited Category Testing C3',
        'descriptionEnglish': 'RWRpdGVkIENhdGVnb3J5IFRlc3RpbmcgQzM=',
        'childCount': 12,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': false,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': 'e6c66350-8f58-42b9-9066-20c710d6dc29',
        'name': 'APIAutomationCategory',
        'categoryCode': 'AP-1000017',
        'sequence': 0,
        'shortDescription': null,
        'description': null,
        'defaultDescription': 'PHA+cXdxd3F3cXc8L3A+',
        'state': null,
        'display': false,
        'logisticAdjustment': 10,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'APIAutomationCategory',
        'descriptionEnglish': 'bnVsbA==',
        'childCount': 1,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': false,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': '80dfbe94-8e77-42ff-926f-18f157c76f38',
        'name': 'Attribute check category12',
        'categoryCode': 'AT-1000077',
        'sequence': 0,
        'shortDescription': null,
        'description': null,
        'defaultDescription': 'UVhSMGNtbGlkWFJsSUdOb1pXTnJJR05oZEdWbmIzSjVJR1JsYzJNeE1nPT0=',
        'state': null,
        'display': false,
        'logisticAdjustment': 101,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Attribute check category12',
        'descriptionEnglish': 'IEF0dHJpYnV0ZSBjaGVjayBjYXRlZ29yeSBkZXNjMTI=',
        'childCount': 0,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': true,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': '2066b177-61f0-434d-82d2-7c364f293223',
        'name': 'Automation category C1',
        'categoryCode': 'AU-1002829',
        'sequence': 0,
        'shortDescription': null,
        'description': null,
        'defaultDescription': 'QXV0b21hdGlvbiBjYXRlZ29yeSBDMQ==',
        'state': null,
        'display': false,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Automation category C1',
        'descriptionEnglish': 'QXV0b21hdGlvbiBjYXRlZ29yeSBDMQ==',
        'childCount': 1,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': false,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': 'f5d77baf-0399-47d8-bc2e-ad33c20492b1',
        'name': 'Bliblimart',
        'categoryCode': 'BL-1000030',
        'sequence': 0,
        'shortDescription': 'BlibliMart',
        'description': null,
        'defaultDescription': 'UW14cFlteHBUV0Z5ZEE9PQ==',
        'state': null,
        'display': false,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Bliblimart',
        'descriptionEnglish': 'QmxpYmxpTWFydA==',
        'childCount': 8,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': true,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': 'b1a69c03-dc80-514f-6ea2-cdef576181ea',
        'name': 'Buku & Majalah',
        'categoryCode': 'BU-1000048',
        'sequence': 11,
        'shortDescription': 'Buku & Majalah',
        'description': 'LQ==',
        'defaultDescription': 'VVc1V2NtUlRRVzFKUlRGb1lXMUdjMWxYWnowPQ==',
        'state': null,
        'display': true,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': true,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Books & Magazines',
        'descriptionEnglish': 'Qm9va3MgJiBNYWdhemluZXM=',
        'childCount': 2,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': true,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': '9856a162-7c04-4913-a2c0-7fa4068a7f82',
        'name': 'CatalogPostliveAutomationCategoryC1',
        'categoryCode': 'CA-1002711',
        'sequence': 0,
        'shortDescription': null,
        'description': null,
        'defaultDescription': 'Q2F0YWxvZ1Bvc3RsaXZlQXV0b21hdGlvbkNhdGVnb3J5QzE=',
        'state': null,
        'display': false,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'CatalogPostliveAutomationCategoryC1',
        'descriptionEnglish': 'Q2F0YWxvZ1Bvc3RsaXZlQXV0b21hdGlvbkNhdGVnb3J5QzE=',
        'childCount': 1,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': false,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': 'd912c516-62c2-4bce-9a3a-a83e748bc497',
        'name': 'CatalogPreliveAutomationCategoryC1',
        'categoryCode': 'CA-1000287',
        'sequence': 0,
        'shortDescription': null,
        'description': null,
        'defaultDescription': 'Q2F0YWxvZ1ByZWxpdmVBdXRvbWF0aW9uQ2F0ZWdvcnlDMQ==',
        'state': null,
        'display': false,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 12,
        'nameEnglish': 'CatalogPreliveAutomationCategoryC1',
        'descriptionEnglish': 'Q2F0YWxvZ1ByZWxpdmVBdXRvbWF0aW9uQ2F0ZWdvcnlDMQ==',
        'childCount': 1,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': false,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': 'b2bb0b29-b43f-4b88-b65b-07254f516ef0',
        'name': 'Category with mandatory attributes',
        'categoryCode': 'CA-1002975',
        'sequence': 0,
        'shortDescription': null,
        'description': null,
        'defaultDescription': 'Q2F0ZWdvcnkgd2l0aCBtYW5kYXRvcnkgYXR0cmlidXRlcw==',
        'state': null,
        'display': false,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Category with mandatory attributes',
        'descriptionEnglish': 'Q2F0ZWdvcnkgd2l0aCBtYW5kYXRvcnkgYXR0cmlidXRlcw==',
        'childCount': 0,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': false,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': '70a490a1-6c1a-4eb2-9d42-d21b787a92b5',
        'name': 'Fashion Muslim',
        'categoryCode': 'FA-1000080',
        'sequence': 0,
        'shortDescription': null,
        'description': null,
        'defaultDescription': 'RmFzaGlvbiBNdXNsaW0=',
        'state': null,
        'display': false,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Muslim Fashion',
        'descriptionEnglish': 'TXVzbGltIEZhc2hpb24=',
        'childCount': 14,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': false,
        'genericTemplateEligible': true,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': '1e3c94e5-1fce-5322-816c-34325ff5b6de',
        'name': 'Fashion Pria',
        'categoryCode': 'FA-1000025',
        'sequence': 0,
        'shortDescription': 'Fashion Pria',
        'description': 'LQ==',
        'defaultDescription': 'Um1GemFHbHZiaUJRY21saA==',
        'state': null,
        'display': true,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': true,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': "Men's Fashion",
        'descriptionEnglish': 'TWVuJ3MgRmFzaGlvbg==',
        'childCount': 7,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': true,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': '45f116cf-1974-46a7-84e6-9e269afc11b1',
        'name': 'Fashion Remaja',
        'categoryCode': 'FA-1000082',
        'sequence': 0,
        'shortDescription': null,
        'description': null,
        'defaultDescription': 'RmFzaGlvbiBSZW1hamE=',
        'state': null,
        'display': false,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Teen Fashion',
        'descriptionEnglish': 'VGVlbiBGYXNoaW9u',
        'childCount': 11,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': false,
        'genericTemplateEligible': true,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': '47d05141-cbb4-a4bd-a410-5736cdea5520',
        'name': 'Fashion Wanita',
        'categoryCode': 'FA-1000026',
        'sequence': 0,
        'shortDescription': 'Fashion Wanita',
        'description': 'LQ==',
        'defaultDescription': 'Um1GemFHbHZiaUJYWVc1cGRHRT0=',
        'state': null,
        'display': true,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': true,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': "Women's Fashion",
        'descriptionEnglish': 'V29tZW4ncyBGYXNoaW9u',
        'childCount': 7,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': true,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': 'ede2f61d-4276-7154-23bb-bf7c3102bd3a',
        'name': 'Handphone, Tablet & Wearable Gadget',
        'categoryCode': 'HA-1000066',
        'sequence': 5,
        'shortDescription': 'Handphone, Tablet & Wearable Gadget',
        'description': 'LQ==',
        'defaultDescription': 'U0dGdVpIQm9iMjVsTENCVVlXSnNaWFFnSmlCWFpXRnlZV0pzWlNCSFlXUm5aWFE9',
        'state': null,
        'display': true,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': true,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Handphone, Tablet & Wearable Gadget',
        'descriptionEnglish': 'SGFuZHBob25lLCBUYWJsZXQgJiBXZWFyYWJsZSBHYWRnZXQ=',
        'childCount': 4,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': true,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': '4785c648-a262-4992-aca6-9e3301929dc9',
        'name': 'Het 1st March',
        'categoryCode': 'HE-1000048',
        'sequence': 0,
        'shortDescription': null,
        'description': null,
        'defaultDescription': 'LQ==',
        'state': null,
        'display': false,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Het 1st March',
        'descriptionEnglish': 'bnVsbA==',
        'childCount': 0,
        'umkm': false,
        'dangerousGoodsLevel': 1,
        'wholesalePriceConfigEnabled': false,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': '66568620-2e30-4f43-bf01-ed75a9dc40f5',
        'name': 'Het Category Edited',
        'categoryCode': 'HE-1000047',
        'sequence': 0,
        'shortDescription': null,
        'description': null,
        'defaultDescription': 'SGV0IENhdGVnb3J5',
        'state': null,
        'display': false,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Het Category',
        'descriptionEnglish': 'SGV0IENhdGVnb3J5',
        'childCount': 0,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': false,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': '6d38a4a1-13cd-0ffc-b324-6dda54341159',
        'name': 'Home & Living',
        'categoryCode': 'HO-1000023',
        'sequence': 12,
        'shortDescription': 'Home & Living',
        'description': 'LQ==',
        'defaultDescription': 'VlRCak5XUkdjRlJSVnpGS1VsaG9kMXBITVhOa1ZuQXpVRlF3UFE9PQ==',
        'state': null,
        'display': true,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': true,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Home & Living',
        'descriptionEnglish': 'SG9tZSAmIExpdmluZw==',
        'childCount': 18,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': true,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': '7eb94f69-ec0d-ba39-484f-8ac60ddb1bcb',
        'name': 'Ibu & Anak',
        'categoryCode': 'IB-1000004',
        'sequence': 0,
        'shortDescription': 'Ibu & Anak',
        'description': 'PGJpbmFyeSBkYXRhPg==',
        'defaultDescription': 'U1dKMUlDWWdRVzVoYXc9PQ==',
        'state': null,
        'display': true,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': true,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Mom & Kids',
        'descriptionEnglish': 'TW9tICYgS2lkcw==',
        'childCount': 10,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': true,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': 'cc3a2ab5-0745-6365-4f3a-6542835d58dd',
        'name': 'Jam Tangan',
        'categoryCode': 'JA-1000065',
        'sequence': 3,
        'shortDescription': 'Jam',
        'description': 'PGJpbmFyeSBkYXRhPg==',
        'defaultDescription': 'SmFtIFRhbmdhbg==',
        'state': null,
        'display': true,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': true,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Clock & Watches',
        'descriptionEnglish': 'Q2xvY2sgJiBXYXRjaGVz',
        'childCount': 3,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': true,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': '45a5ece0-fa45-3d1d-1090-6ce4e075ee25',
        'name': 'Kamera',
        'categoryCode': 'KA-1000113',
        'sequence': 6,
        'shortDescription': 'Kamera',
        'description': 'LQ==',
        'defaultDescription': 'UzJGdFpYSmg=',
        'state': null,
        'display': true,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': true,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Camera',
        'descriptionEnglish': 'Q2FtZXJh',
        'childCount': 7,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': true,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': '24fce74d-c0e7-efdb-82ef-ad0b565bf564',
        'name': 'Kesehatan & Kecantikan',
        'categoryCode': 'KE-1000123',
        'sequence': 17,
        'shortDescription': 'Kesehatan & Kecantikan',
        'description': 'LQ==',
        'defaultDescription': 'VlhwS1YyVnNjRmhoUjJoclVqQmFNVk5WVGxwYU1VMTVWbTF3V2xaNlZYZFpWbVF3WVVkS2JsQlVNRDA9',
        'state': null,
        'display': true,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': true,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Health & Beauty',
        'descriptionEnglish': 'SGVhbHRoICYgQmVhdXR5',
        'childCount': 17,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': true,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': '126fc9aa-6814-40ac-d8ce-0f8cf9da0b91',
        'name': 'Komputer & Laptop',
        'categoryCode': 'KO-1000057',
        'sequence': 7,
        'shortDescription': 'Komputer & Laptop',
        'description': 'LQ==',
        'defaultDescription': 'UzI5dGNIVjBaWElnSmlCTVlYQjBiM0E9',
        'state': null,
        'display': true,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': true,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Computer & Laptop',
        'descriptionEnglish': 'Q29tcHV0ZXIgJiBMYXB0b3A=',
        'childCount': 9,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': true,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': 'bc46ed5a-709e-41b3-8960-64b1a84cf9a3',
        'name': 'Logam Mulia & Perhiasan',
        'categoryCode': 'IN-1000042',
        'sequence': 20,
        'shortDescription': 'Investasi',
        'description': null,
        'defaultDescription': 'TG9nYW0gTXVsaWEgJiBQZXJoaWFzYW4=',
        'state': null,
        'display': false,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Precious Metals & Jewelry',
        'descriptionEnglish': 'UHJlY2lvdXMgTWV0YWxzICYgSmV3ZWxyeQ==',
        'childCount': 3,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': true,
        'genericTemplateEligible': true,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': '87ea80a6-b3b8-c127-e42b-fadcf97017e9',
        'name': 'Mainan & Video Games',
        'categoryCode': 'MA-1000071',
        'sequence': 4,
        'shortDescription': 'Mainan & Video Games',
        'description': 'PGJpbmFyeSBkYXRhPg==',
        'defaultDescription': 'VFdGcGJtRnVJQ1lnVm1sa1pXOGdSMkZ0WlhNPQ==',
        'state': null,
        'display': true,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': true,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Toys and Video Games',
        'descriptionEnglish': 'VG95cyBhbmQgVmlkZW8gR2FtZXM=',
        'childCount': 12,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': true,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': '8a128e54-0161-4f39-b271-3ab8b0730d81',
        'name': 'Manila Prelive Category',
        'categoryCode': 'MA-1000384',
        'sequence': 0,
        'shortDescription': null,
        'description': null,
        'defaultDescription': 'LQ==',
        'state': null,
        'display': false,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 0,
        'nameEnglish': 'Manila Prelive Category',
        'descriptionEnglish': 'bnVsbA==',
        'childCount': 0,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': false,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': '8a7c8762-fdbf-4be2-b88d-cbb558678761',
        'name': 'March 7 Category',
        'categoryCode': 'MA-1000390',
        'sequence': 0,
        'shortDescription': null,
        'description': null,
        'defaultDescription': 'LQ==',
        'state': null,
        'display': false,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'March 7 Category',
        'descriptionEnglish': 'bnVsbA==',
        'childCount': 0,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': false,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': '27d99399-1f36-41fe-945e-fcd4788933fe',
        'name': 'New Het Category',
        'categoryCode': 'NE-1000532',
        'sequence': 0,
        'shortDescription': null,
        'description': null,
        'defaultDescription': 'LQ==',
        'state': null,
        'display': false,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'New Het Category',
        'descriptionEnglish': 'bnVsbA==',
        'childCount': 0,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': false,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': '9a473bc9-b529-73a1-6b25-836d24bab05e',
        'name': 'Olahraga & Aktivitas Luar Ruang',
        'categoryCode': 'OL-1000042',
        'sequence': 18,
        'shortDescription': 'Olahraga & Aktivitas Luar Ruang',
        'description': 'LQ==',
        'defaultDescription': 'VDJ4aGFISmhaMkVnSmlCQmEzUnBkbWwwWVhNZ1RIVmhjaUJTZFdGdVp3PT0=',
        'state': null,
        'display': true,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': true,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Sports & Outdoor Activities',
        'descriptionEnglish': 'U3BvcnRzICYgT3V0ZG9vciBBY3Rpdml0aWVz',
        'childCount': 13,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': true,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': 'd0440ded-32b1-8888-86ce-7e42d9cb66f8',
        'name': 'Otomotif',
        'categoryCode': 'OT-1000009',
        'sequence': 1,
        'shortDescription': 'Otomotif',
        'description': 'PGJpbmFyeSBkYXRhPg==',
        'defaultDescription': 'VkROU2RtSlhPVEJoVjFrOQ==',
        'state': null,
        'display': true,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': true,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Automotive',
        'descriptionEnglish': 'QXV0b21vdGl2ZQ==',
        'childCount': 13,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': false,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': '4cbab5d4-9b93-4a83-8d5e-74ca31fca2af',
        'name': 'Pavan  Master Category',
        'categoryCode': 'PA-1000364',
        'sequence': 0,
        'shortDescription': null,
        'description': null,
        'defaultDescription': 'LQ==',
        'state': null,
        'display': true,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': true,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Pavan  Master Category',
        'descriptionEnglish': null,
        'childCount': 1,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': false,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': '457ef16c-b74d-4fa2-aa5c-b82f94f53a4c',
        'name': 'Pavan Category March 01',
        'categoryCode': 'PA-1000366',
        'sequence': 0,
        'shortDescription': null,
        'description': null,
        'defaultDescription': 'UGF2YW4gQ2F0ZWdvcnkgTWFyY2ggMDE=',
        'state': null,
        'display': true,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': true,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Pavan Category March 01',
        'descriptionEnglish': 'UGF2YW4gQ2F0ZWdvcnkgTWFyY2ggMDE=',
        'childCount': 0,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': false,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': 'a6c99f9d-1d5c-1e4e-240c-3cf3543aa657',
        'name': 'Peralatan Elektronik',
        'categoryCode': 'PE-1000360',
        'sequence': 8,
        'shortDescription': 'Peralatan Elektronik',
        'description': 'LQ==',
        'defaultDescription': 'VUdWeVlXeGhkR0Z1SUVWc1pXdDBjbTl1YVdzPQ==',
        'state': null,
        'display': true,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': true,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Electronic Equipment',
        'descriptionEnglish': 'RWxlY3Ryb25pYyBFcXVpcG1lbnQ=',
        'childCount': 9,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': true,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': '8991e214-cef1-ee00-071b-39fcc5a5af94',
        'name': 'Perkakas & Elektrikal',
        'categoryCode': 'PE-1000361',
        'sequence': 9,
        'shortDescription': 'Perkakas & Elektrikal',
        'description': 'LQ==',
        'defaultDescription': 'VlVkV2VXRXlSbkpaV0UxblNtbENSbUpIVm5Ka1NFcHdZVEpHY3c9PQ==',
        'state': null,
        'display': true,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': true,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Tools & Electrical',
        'descriptionEnglish': 'VG9vbHMgJiBFbGVjdHJpY2Fs',
        'childCount': 2,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': true,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': 'ec009652-daad-47d0-a9c9-edfd1824c2c8',
        'name': 'Prisitne Mapping Check C1',
        'categoryCode': 'PR-1000173',
        'sequence': 0,
        'shortDescription': null,
        'description': null,
        'defaultDescription': 'UHJpc2l0bmUgTWFwcGluZyBDaGVjayBDMQ==',
        'state': null,
        'display': false,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Prisitne Mapping Check C1',
        'descriptionEnglish': 'UHJpc2l0bmUgTWFwcGluZyBDaGVjayBDMQ==',
        'childCount': 1,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': false,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': 'f0a5f65a-8b4b-4bb5-b9f7-bf4d05e42d41',
        'name': 'Regression check category',
        'categoryCode': 'RE-1000152',
        'sequence': 0,
        'shortDescription': null,
        'description': null,
        'defaultDescription': 'UmVncmVzc2lvbiBjaGVjayBjYXRlZ29yeQ==',
        'state': null,
        'display': false,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 70,
        'nameEnglish': 'Regression check category',
        'descriptionEnglish': 'UmVncmVzc2lvbiBjaGVjayBjYXRlZ29yeQ==',
        'childCount': 1,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': false,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': 'e6e65570-4346-1b28-ea46-bf48708ae3d9',
        'name': 'Stationery',
        'categoryCode': 'ST-1000056',
        'sequence': 14,
        'shortDescription': 'Stationery',
        'description': 'LQ==',
        'defaultDescription': 'VlROU2FHUkhiSFppYlZaNVpWRTlQUT09',
        'state': null,
        'display': true,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': true,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Stationery',
        'descriptionEnglish': 'U3RhdGlvbmVyeQ==',
        'childCount': 13,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': true,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': '2d793e33-a431-45d9-b557-996b8455126b',
        'name': 'Test category regression',
        'categoryCode': 'TE-1000182',
        'sequence': 0,
        'shortDescription': null,
        'description': null,
        'defaultDescription': 'VkdWemRDQmpZWFJsWjI5eWVTQnlaV2R5WlhOemFXOXU=',
        'state': null,
        'display': false,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Test category regression',
        'descriptionEnglish': 'VGVzdCBjYXRlZ29yeSByZWdyZXNzaW9u',
        'childCount': 0,
        'umkm': false,
        'dangerousGoodsLevel': 2,
        'wholesalePriceConfigEnabled': true,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': '09914ee0-68ee-4566-8547-e7c8211cad9b',
        'name': 'Testcat3QA2',
        'categoryCode': 'TE-1000202',
        'sequence': 0,
        'shortDescription': null,
        'description': null,
        'defaultDescription': 'VGVzdGNhdDNRQTI=',
        'state': null,
        'display': false,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 80,
        'nameEnglish': 'Testcat3QA2',
        'descriptionEnglish': 'VGVzdGNhdDNRQTI=',
        'childCount': 0,
        'umkm': false,
        'dangerousGoodsLevel': 2,
        'wholesalePriceConfigEnabled': false,
        'genericTemplateEligible': false,
        'documentType': 'Resep Dokter',
        'originalSalesCategory': null
      }, {
        'id': '8c11552d-cb18-4179-aa82-fc411b9d8e1d',
        'name': 'the_end',
        'categoryCode': 'TH-1000018',
        'sequence': 0,
        'shortDescription': null,
        'description': null,
        'defaultDescription': 'LQ==',
        'state': null,
        'display': false,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'the_end',
        'descriptionEnglish': null,
        'childCount': 0,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': false,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': 'e636c51c-fc29-8039-dbaf-e280084294d2',
        'name': 'Tiket & Voucher',
        'categoryCode': 'TI-1000060',
        'sequence': 0,
        'shortDescription': 'Tiket & Voucher',
        'description': 'PGJpbmFyeSBkYXRhPg==',
        'defaultDescription': 'VkdsclpYUWdKaUJXYjNWamFHVnk=',
        'state': null,
        'display': true,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': true,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Tickets & Vouchers',
        'descriptionEnglish': 'VGlja2V0cyAmIFZvdWNoZXJz',
        'childCount': 10,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': true,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': 'e5957118-1d84-446b-96be-e786fa2d6d17',
        'name': 'Tour & Travel',
        'categoryCode': 'TO-1000053',
        'sequence': 0,
        'shortDescription': null,
        'description': null,
        'defaultDescription': 'Vkc5MWNuTWdKaUJVY21GMlpXdz0=',
        'state': null,
        'display': false,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 72,
        'nameEnglish': 'Tour & Travel',
        'descriptionEnglish': 'VG91cnMgJiBUcmF2ZWw=',
        'childCount': 9,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': false,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': '49aa3973-4dd7-48c5-87aa-11148dcacd98',
        'name': 'UI Automation Category',
        'categoryCode': 'UI-1000001',
        'sequence': 0,
        'shortDescription': null,
        'description': null,
        'defaultDescription': 'PHA+cXdxd3F3cXc8L3A+',
        'state': null,
        'display': false,
        'logisticAdjustment': 10,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'UI Automation Category',
        'descriptionEnglish': 'bnVsbA==',
        'childCount': 545,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': false,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': 'e2ad32b3-075e-4f8e-802e-bd5bcee09575',
        'name': 'UI Automation Category C1',
        'categoryCode': 'UI-1000003',
        'sequence': 0,
        'shortDescription': null,
        'description': null,
        'defaultDescription': 'VUkgQXV0b21hdGlvbiBDYXRlZ29yeSBDMQ==',
        'state': null,
        'display': false,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'UI Automation Category C1',
        'descriptionEnglish': 'VUkgQXV0b21hdGlvbiBDYXRlZ29yeSBDMQ==',
        'childCount': 1,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': false,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': '66154c8e-0c67-476b-9a48-f7afca5e841a',
        'name': 'unibic_category',
        'categoryCode': 'UN-1000013',
        'sequence': 0,
        'shortDescription': null,
        'description': null,
        'defaultDescription': 'LQ==',
        'state': null,
        'display': false,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'unibic_category',
        'descriptionEnglish': '',
        'childCount': 0,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': false,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': 'df14666d-1246-4b9a-a5b2-931ded349a9c',
        'name': 'Unused Category update',
        'categoryCode': 'TE-1000050',
        'sequence': 1,
        'shortDescription': 'Unused Category',
        'description': null,
        'defaultDescription': 'PHA+PHNwYW4gc3R5bGU9ImNvbG9yOiAjMjUyNDI0OyBmb250LWZhbWlseTogJ1NlZ29lIFVJJywgJ0hlbHZldGljYSBOZXVlJywgSGVsdmV0aWNhLCBBcmlhbCwgc2Fucy1zZXJpZjsgZm9udC1zaXplOiAxNHB4OyI+VW51c2VkIENhdGVnb3J5PC9zcGFuPjwvcD4=',
        'state': null,
        'display': false,
        'logisticAdjustment': 0,
        'warranty': false,
        'needIdentity': true,
        'activated': true,
        'viewable': false,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 120,
        'nameEnglish': 'Unused Category ',
        'descriptionEnglish': 'bnVsbA==',
        'childCount': 1,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': false,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }, {
        'id': 'de8872fd-385c-4e7d-ba7c-0e99c82f1775',
        'name': 'UpdatedName2022-01-08 01:59:40',
        'categoryCode': 'UP-1000007',
        'sequence': 0,
        'shortDescription': null,
        'description': null,
        'defaultDescription': 'VXBkYXRlZE5hbWUyMDIyLTAxLTA4IDAxOjU5OjQw',
        'state': null,
        'display': false,
        'logisticAdjustment': 100,
        'warranty': false,
        'needIdentity': false,
        'activated': true,
        'viewable': false,
        'catalog': null,
        'parentCategoryId': null,
        'internalActivationInterval': 12,
        'nameEnglish': 'UpdatedName2022-01-08 01:59:40',
        'descriptionEnglish': 'VXBkYXRlZE5hbWUyMDIyLTAxLTA4IDAxOjU5OjQw',
        'childCount': 0,
        'umkm': false,
        'dangerousGoodsLevel': 0,
        'wholesalePriceConfigEnabled': false,
        'genericTemplateEligible': false,
        'documentType': null,
        'originalSalesCategory': null
      }],
      'metadata': {
        'page': 0,
        'size': 2147483647,
        'totalItems': 50
      }
    }
  },
  {
    method: 'GET',
    url: '/backend/session/api/session',
    params: {
      storeId: 10001,
      channelId: 'frontend',
      clientId: 'pcu-external-ui',
      requestId: new Date().getTime()
    },
    response: {
      status: 200,
      statusText: 'OK',
      'errorMessage': null,
      'errorCode': null,
      'success': true,
      'requestId': '1678790186096',
      'value': {
        'username': 'saloni.farkya@gdn-commerce.com',
        'userId': 'eff2d935-e819-4877-b99d-66418194748a',
        'name': 'saloni.farkya',
        'salesLevel': null,
        'mode': {
          'code': 'TET-12874',
          'type': 'STORE',
          'name': 'Toko QA CC',
          'state': 'ACTIVE'
        },
        'switchableMode': true,
        'modes': ['STORE'],
        'modules': ['/business-partner', '/product-external', '/fbb', '/bliklan', '/product', '/api-integration', '/analytics', '/official', '/return', '/merchant-promo', '/external', '/user', '/wallet', '/order'],
        'categories': ['BL-1000030', 'HO-1000023', 'TI-1000060', 'OT-1000009', 'MA-1000071', 'IN-1000042', 'JA-1000065', 'IB-1000004', 'OL-1000042', 'KE-1000123', 'FA-1000026', 'FA-1000025', 'ST-1000056', 'BU-1000048', 'AL-1000041', 'PE-1000361', 'PE-1000360', 'KO-1000057', 'KA-1000113', 'HA-1000066', 'TO-1000053', 'FA-1000080', 'FA-1000082'],
        'stores': [],
        'pickupPoints': [],
        'vendors': [],
        'options': [{
          'code': 'STORE-INFORMATION',
          'name': 'Store Information',
          'url': '/store/info'
        }, {
          'code': 'DOWNLOAD-SELLER-DOCUMENTATION',
          'name': 'Download Seller Documentation',
          'url': '/backend/bp/store/user-guide'
        }, {
          'code': 'MANAGE-SELLER-API',
          'name': 'Manage Seller API',
          'url': '/api-integration/client-manager'
        }, {
          'code': 'AGREEMENT-AND-MARGIN',
          'name': 'Agreement And Margin',
          'url': '/contract'
        }, {
          'code': 'SETTING',
          'name': 'Setting',
          'url': '/settings/shipping'
        }],
        'menus': [{
          'code': 'DASHBOARD',
          'name': 'Dashboard',
          'url': '/dashboard',
          'subs': []
        }, {
          'code': 'PRODUCT',
          'name': 'Product',
          'url': null,
          'subs': [{
            'code': 'MANAGE-PRODUCT',
            'name': 'Manage Product',
            'url': '/external/product/active/all',
            'subs': []
          }, {
            'code': 'PRODUCT-CREATION',
            'name': 'Product Creation',
            'url': '/external/CreateNewProduct',
            'subs': []
          }, {
            'code': 'PRODUCT-CREATION-EXCEL',
            'name': 'Upload using Excel',
            'url': '/external/AddBulkProduct',
            'subs': []
          }, {
            'code': 'PRODUCT-DISCUSSION',
            'name': 'Product Discussion',
            'url': '/product/discussion',
            'subs': []
          }, {
            'code': 'PRODUCT-FBB',
            'name': 'Product FBB',
            'url': '/external/manage-product',
            'subs': []
          }, {
            'code': 'PRODUCT-PERFORMANCE',
            'name': 'Product Performance',
            'url': '/analytics/product/performance',
            'subs': []
          }, {
            'code': 'PRODUCT-OPPORTUNITIES',
            'name': 'Product Opportunities',
            'url': '/analytics/product/opportunities',
            'subs': []
          }]
        }, {
          'code': 'ORDER',
          'name': 'Order',
          'url': null,
          'subs': [{
            'code': 'MANAGE-ORDER',
            'name': 'Manage Order',
            'url': '/order-list',
            'subs': []
          }, {
            'code': 'PRODUCT-REVIEW',
            'name': 'Store Order Product Review',
            'url': '/product-review',
            'subs': []
          }, {
            'code': 'ORDER-PACKAGING',
            'name': 'Order Packaging',
            'url': 'https://www.blibli.com/anchor/kemasan-partner',
            'subs': []
          }]
        }, {
          'code': 'RETURN',
          'name': 'Return',
          'url': '/return',
          'subs': []
        }, {
          'code': 'REPORT',
          'name': 'Report',
          'url': null,
          'subs': [{
            'code': 'SETTLEMENT',
            'name': 'Settlement Report',
            'url': '/settlements',
            'subs': []
          }, {
            'code': 'SETTLEMENT-DOCUMENT',
            'name': 'Settlement Document',
            'url': '/settlements/document',
            'subs': []
          }, {
            'code': 'STORE-WALLET',
            'name': 'Seller Wallet',
            'url': '/wallet',
            'subs': []
          }]
        }, {
          'code': 'PROMO',
          'name': 'Promo',
          'url': null,
          'subs': [{
            'code': 'ALL-PROMO',
            'name': 'All promo',
            'url': '/merchant-promo/all-promo',
            'subs': []
          }, {
            'code': 'BROADCAST-CHAT',
            'name': 'Broadcast Chat',
            'url': '/broadcast',
            'subs': []
          }, {
            'code': 'BLIKLAN',
            'name': 'Bliklan',
            'url': '/bliklan',
            'subs': []
          }]
        }, {
          'code': 'ANALYTICS',
          'name': 'Analytics',
          'url': null,
          'subs': [{
            'code': 'ANALYTICS-OVERVIEW',
            'name': 'Overviews',
            'url': '/analytics/overview',
            'subs': []
          }, {
            'code': 'ANALYTICS-SALES',
            'name': 'Sales',
            'url': '/analytics/sales',
            'subs': []
          }, {
            'code': 'ANALYTICS-TRAFFICS',
            'name': 'Traffics',
            'url': '/analytics/traffic',
            'subs': []
          }, {
            'code': 'ANALYTICS-PRODUCTS',
            'name': 'Products',
            'url': '/analytics/product',
            'subs': []
          }, {
            'code': 'ANALYTICS-DEMOGRAPHICS',
            'name': 'Demographics',
            'url': '/analytics/demographic',
            'subs': []
          }]
        }, {
          'code': 'FBB-CENTER',
          'name': 'FBB Center',
          'url': null,
          'subs': [{
            'code': 'FBB-DASHBOARD',
            'name': 'FBB Dashboard',
            'url': '/fbb/dashboard',
            'subs': []
          }, {
            'code': 'FBB-SUBMISSION',
            'name': 'FBB Submission',
            'url': null,
            'subs': [{
              'code': 'FBB-MANAGE-CONSIGNMENT',
              'name': 'FBB Manage Consignment',
              'url': '/fbb/consignment/form',
              'subs': []
            }, {
              'code': 'FBB-MANAGE-CONSIGNMENT-RETURN',
              'name': 'FBB Manage Consignment Return',
              'url': '/fbb/consignment/return',
              'subs': []
            }]
          }, {
            'code': 'FBB-MANAGE-STOCK',
            'name': 'FBB Manage Stock',
            'url': null,
            'subs': [{
              'code': 'ALL',
              'name': 'FBB Manage Stock (All)',
              'url': '/fbb/inventory-status?type=all',
              'subs': []
            }, {
              'code': 'LOW-STOCK',
              'name': 'FBB Manage Stock (Low Stock)',
              'url': '/fbb/inventory-status?type=low',
              'subs': []
            }, {
              'code': 'UNSOLD',
              'name': 'FBB Manage Stock (Unsold)',
              'url': '/fbb/inventory-status?type=aging',
              'subs': []
            }, {
              'code': 'HIGH-STOCK',
              'name': 'FBB Manage Stock (High Stock)',
              'url': '/fbb/inventory-status?type=high',
              'subs': []
            }]
          }, {
            'code': 'FBB-STOCK-MOVEMENT',
            'name': 'FBB Stock Movement',
            'url': '/fbb/stock-movement',
            'subs': []
          }]
        }, {
          'code': 'MANAGE-STORE',
          'name': 'Store',
          'url': null,
          'subs': [{
            'code': 'PROMOTE-STORE',
            'name': 'Promote Store',
            'url': '/external/promote-store',
            'subs': []
          }, {
            'code': 'CLOSE-TEMPORARILY',
            'name': 'Close Temporarily',
            'url': '/store/close-store',
            'subs': []
          }, {
            'code': 'USER',
            'name': 'User',
            'url': '/user',
            'subs': []
          }, {
            'code': 'PICKUP-POINT',
            'name': 'Pickup Point',
            'url': '/store/address',
            'subs': []
          }, {
            'code': 'LAYOUT',
            'name': 'Store Layout',
            'url': '/store-layout',
            'subs': []
          }, {
            'code': 'SELLER-RATING',
            'name': 'Seller Rating',
            'url': '/report/performance',
            'subs': []
          }, {
            'code': 'BR-COMMUNICATION-DETAIL',
            'name': 'BR Communication Detail',
            'url': '/store-summary',
            'subs': []
          }, {
            'code': 'SERVICE-MARKETPLACE',
            'name': 'Service Marketplace',
            'url': '/layanan-pendukung',
            'subs': []
          }, {
            'code': 'STORE-DEVELOPMENT',
            'name': 'Store Development',
            'url': '/pengembangan-usaha',
            'subs': []
          }]
        }, {
          'code': 'LEARNING-CENTER',
          'name': 'Learning Center',
          'url': '/learning',
          'subs': []
        }],
        'accessibilities': [{
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_PRODUCT-INACTIVE',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_PRODUCT-OPPORTUNITIES',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_USER_CHANGE-DATA',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_FBB-CENTER_FBB-SUBMISSION_FBB-MANAGE-CONSIGNMENT',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_FBB-CENTER_FBB-MANAGE-STOCK_LOW-STOCK',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PROMO_BLIBLI-PROMO',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK-SYNCHRONIZATION_CHANGE-DATA',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PICKUP-POINT_UPDATE-PICKUP-POINT',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_FBB-CENTER_FBB-DASHBOARD',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_PRODUCT-FBB',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_PRODUCT-IN-SCREENING_NEED-REVISION',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PROMO_BROADCAST-CHAT',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_MANAGE-STORE_SERVICE-MARKETPLACE',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_SETTING',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_PRODUCT-ACTIVE_OUT-OF-STOCK',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PICKUP-POINT_MANAGE-PICKUP-POINT',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_SELLER-API-CENTER',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRODUCT-SYNCHRONIZATION',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PICKUP-POINT_VIEW-ONLY',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_RETURN',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_PRODUCT-ACTIVE_AVAILABLE-STOCK',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_STORE-WALLET_MANAGE',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_REQUEST-CHANGE-DATA',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_RETURN_MANAGE-RETURN',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK-SYNCHRONIZATION_VIEW-ONLY',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_PRODUCT-CREATION_BULK-CREATION',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_MANAGE-STORE_PROMOTE-STORE',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_DOWNLOAD-SELLER-DOCUMENTATION',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_STORE-WALLET_VIEW',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_REPORT_PRODUCT-ANALYTICS_PRODUCT-PERFORMANCE_PRODUCT-PERFORMANCE',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_REPORT_PRODUCT-ANALYTICS_PRODUCT-PERFORMANCE',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_FBB-CENTER_FBB-MANAGE-STOCK_ALL',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_RETURN_DOWNLOAD',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_ORDER_FULFILL-ORDER',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_FBB-CENTER_FBB-MANAGE-STOCK_HIGH-STOCK',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_PRODUCT-ACTIVE_MINIMUM-STOCK',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_ORDER_ORDER-PACKAGING',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-SELLER-SKU_CHANGE-DATA',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_ORDER_PRODUCT-REVIEW_VIEW',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_FBB-CENTER_FBB-SUBMISSION_FBB-MANAGE-CONSIGNMENT-RETURN',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE_CHANGE-DATA',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_CLOSE-TEMPORARILY_CANCEL',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_ORDER_ORDER-ONLINE',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_FBB-CENTER_FBB-MANAGE-STOCK_UNSOLD',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_PRODUCT-IN-SCREENING_WAITING-FOR-APPROVAL',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PROMO_SELLER-FREE-SAMPLE',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_AGREEMENT-AND-MARGIN',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_CHANGE-DATA',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_PRODUCT-IN-SCREENING',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_REPORT_PRODUCT-ANALYTICS_PRODUCT-OPPORTUNITIES_SEARCH-ZERO-FOUND',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_ANALYTICS_ANALYTICS-SALES',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_QUEST',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_PRODUCT-CREATION-EXCEL',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_ANALYTICS_ANALYTICS-DEMOGRAPHICS',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PROMO_SELLER-FREE-GIFT',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_PRODUCT-INACTIVE_REJECTED',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-SELLER-SKU_VIEW-ONLY',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_REPORT_SETTLEMENT',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_PRODUCT-ACTIVE_ALL',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_CONVERSATION',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_LEARNING-CENTER',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_PRODUCT-DISCUSSION_ANSWER',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_ORDER_PRODUCT-REVIEW-TEMPLATE_EDIT',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_ANALYTICS',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_REPORT_PRODUCT-ANALYTICS_PRODUCT-PERFORMANCE_LOW-STOCK',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_PRODUCT-IN-SCREENING_NEED-ACTION',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_DASHBOARD',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PROMO_BLIKLAN',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_PRODUCT-DISCUSSION_QUESTION_QUESTION-CREATION',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_PRODUCT-DISCUSSION',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_REPORT_PRODUCT-ANALYTICS_PRODUCT-OPPORTUNITIES_SEARCH-LOW-FOUND',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_LISTING-ALLOW-UPDATE',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_PRODUCT-CREATION_SINGLE-CREATION',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_MANAGE-STORE_STORE-DEVELOPMENT',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PICKUP-POINT',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_PRODUCT-INACTIVE_ARCHIVED',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRODUCT-SYNCHRONIZATION_VIEW-ONLY',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_BULK-ARCHIVE',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_PRODUCT-CREATION',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PROMO_SELLER-COMBO',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_REQUEST-CHANGE-DATA_CHANGE-BANK-ACCOUNT',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_REPORT_PRODUCT-ANALYTICS_PRODUCT-OPPORTUNITIES_POPULAR-FEW-OFFERS',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_ORDER_PRODUCT-REVIEW_EDIT',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_FBB-CENTER',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_ANALYTICS_ANALYTICS-TRAFFICS',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PROMO_SELLER-VOUCHER',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_ORDER_MANAGE-ORDER',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_MANAGE-STORE_BR-COMMUNICATION-DETAIL',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_UPLOAD-IMAGE',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_LAYOUT',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_ORDER_ORDER-OFFLINE-TO-ONLINE',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_PRODUCT-DISCUSSION_ANSWER_ANSWER-CREATION',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK-SYNCHRONIZATION',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_FBB-CENTER_FBB-MANAGE-STOCK',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_ANALYTICS_ANALYTICS-OVERVIEW',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_MANAGE-STORE_STORE-INFORMATION',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_PRODUCT-INACTIVE_SUSPENDED',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_MANAGE-STORE',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PROMO_SELLER-WHOLESALE',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_SELLER-API-CENTER_MANAGE-SELLER-API',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PROMO_SELLER-DISCOUNT',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PICKUP-POINT_PICKUP-POINT-DELETION',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_REQUEST-CHANGE-DATA_CHANGE-STORE-NAME',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_ANALYTICS_ANALYTICS-PRODUCTS',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRODUCT-SYNCHRONIZATION_CHANGE-DATA',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_ORDER_UPDATE-ORDER-ITEM-STATUS-AS-DF',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_ORDER_PRODUCT-REVIEW_REPLY',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_ORDER_SETTLE-ORDER',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_PRODUCT-PERFORMANCE',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_ORDER_PRODUCT-REVIEW-TEMPLATE',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_QUEST_VIEW',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_FBB-CENTER_FBB-SUBMISSION',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_CLOSE-TEMPORARILY_FORCE-OPEN',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PICKUP-POINT_PICKUP-POINT-CREATION',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_VIEW-ONLY',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_PRODUCT-DISCUSSION_QUESTION',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_USER_VIEW-ONLY',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_REPORT_PRODUCT-ANALYTICS_PRODUCT-OPPORTUNITIES_MOST-TRENDING',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE_VIEW-ONLY',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PICKUP-POINT',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-SELLER-SKU',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_REPORT_SELLER-RATING',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_ORDER_PRODUCT-REVIEW-TEMPLATE_VIEW',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE_VIEW-ONLY',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_ORDER_PRODUCT-REVIEW',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_REPORT_SETTLEMENT-DOCUMENT',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE_CHANGE-DATA',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_PRODUCT-ACTIVE',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_CLOSE-TEMPORARILY',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_USER',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_REPORT_PRODUCT-ANALYTICS_PRODUCT-OPPORTUNITIES',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_CLOSE-TEMPORARILY_MANAGE-CLOSE-TEMPORARILY',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_VIEW-ONLY',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_FBB-CENTER_FBB-STOCK-MOVEMENT',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_ARCHIVE',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_BULK-UPDATE',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_ORDER_PRODUCT-REVIEW_REPORT',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PROMO_PAYMENT-FEE-PROMO',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PICKUP-POINT_CHANGE-DATA',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_CLOSE-TEMPORARILY_CLOSE-TEMPORARILY-CREATION',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_REPORT_PRODUCT-ANALYTICS_PRODUCT-PERFORMANCE_PRICE-COMPETITIVE',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_STORE-WALLET',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_VIEW-ONLY',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_REPORT',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PROMO',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT_MANAGE-PRODUCT',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PROMO_ALL-PROMO',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_PRODUCT',
          'privilege': 'WRITE'
        }, {
          'code': 'STORE_ORDER',
          'privilege': 'WRITE'
        }],
        'customFields': {
          'canaryFlag': false,
          'passwordExpirationDate': 1678967678742,
          'bliklanInhouseFlag': false,
          'storeNameAlias': 'Toko QA CC Alias',
          'linkedStoreCode': null,
          'originalCommissionType': 'CC',
          'purchaseTerm': 'CM',
          'fbbActivated': true,
          'email': 'saloni.farkya@gdn-commerce.com',
          'channelId': 'Web',
          'inventoryFulfillment': 'BL',
          'owner': 'harikrishnan.b@gdn-commerce.com',
          'businessPartnerId': '563cec0fa9f22994a5751954',
          'businessPartnerRelationTypes': ['STORE', 'CUSTOMER', 'SUPPLIER'],
          'deliveryType': 'PICKUP',
          'businessTypes': ['OFFICIAL', 'CLICK-AND-COLLECT'],
          'commissionType': 'CC',
          'needVerification': false,
          'createdFromInternal': false,
          'badge': 'None',
          'phoneNumber': '123',
          'postliveStatus': null,
          'storeLogo': 'https://static-uatb.gdn-app.com/wcsstore/Indraprastha/images/catalog/mlogo/TET-12874-617e33d8-92a3-43cb-8683-8719c42bd7d1.png',
          'fraudStatus': null,
          'isBlibliOMG': true
        },
        'wallet': {
          'storeCode': 'TET-12874',
          'cashOutCounter': null,
          'active': true,
          'suspended': false,
          'withdrawableBalance': 0,
          'cashOutBalance': 0,
          'scheduleType': null,
          'scheduleTypeValue': null
        }
      }
    }
  },
  {
    method: 'GET',
    url: '/backend/master/api/restricted-keywords/ui-validation-list',
    response: {
      status: 200,
      statusText: 'OK',
      'requestId': 'saloni.farkya@gdn-commerce.com--6988255293136871723',
      'success': true,
      'content': [
        {
          'keywordId': '3dbccb03-e013-45cb-8223-12fb8a150d40',
          'keyword': 'barang kw'
        },
        {
          'keywordId': '0c6fe0d6-bdf7-45ec-8184-eb96adfab9ea',
          'keyword': 'add new0vOsG'
        }
      ],
      'metadata': {
        'page': 0,
        'size': 56,
        'totalItems': 56
      }
    }
  },
  {
    method: 'GET',
    url: '/backend/product-external/api/products/getCategorySuggestions',
    response: {
      status: 200,
      statusText: 'OK',
      'success': true,
      'requestId': 'ratan@mail.com--502778844382417798',
      'content': [{
        'id': 'a8e27190-daac-11e4-b9d6-1681e6b88ec1',
        'categoryCode': '10111',
        'name': 'Peralatan Elektronik',
        'display': true,
        'activated': true,
        'viewable': false,
        'parentCategoryId': null,
        'productCount': 6,
        'childCategories': [{
          'id': 'aa387edd-12b0-4f9e-9aaf-06c2d319a228',
          'categoryCode': '10132',
          'name': 'TV',
          'display': true,
          'activated': true,
          'viewable': true,
          'parentCategoryId': 'a8e27190-daac-11e4-b9d6-1681e6b88ec1',
          'productCount': 5,
          'childCategories': [{
            'id': 'd4156c6a-41a3-4956-b879-48428bc0d10a',
            'categoryCode': '10133',
            'name': 'TV LCD',
            'display': true,
            'activated': true,
            'viewable': true,
            'parentCategoryId': 'aa387edd-12b0-4f9e-9aaf-06c2d319a228',
            'productCount': 5,
            'childCategories': []
          }]
        },
        {
          'id': 'cf43be33-d7f5-4b29-b43c-cae7d8815735',
          'categoryCode': '10203',
          'name': 'Audio Video',
          'display': true,
          'activated': true,
          'viewable': true,
          'parentCategoryId': 'a8e27190-daac-11e4-b9d6-1681e6b88ec1',
          'productCount': 1,
          'childCategories': [{
            'id': 'd62918f9-f8c4-4a35-85ca-88252f63e0e3',
            'categoryCode': '54565',
            'name': 'Headset',
            'display': true,
            'activated': true,
            'viewable': true,
            'parentCategoryId': 'cf43be33-d7f5-4b29-b43c-cae7d8815735',
            'productCount': 1,
            'childCategories': []
          }]
        }]
      },
      {
        'id': 'a8e26c4a-daac-11e4-b9d6-1681e6b88ec1',
        'categoryCode': '53137',
        'name': 'Komputer & Laptop',
        'display': true,
        'activated': true,
        'viewable': true,
        'parentCategoryId': null,
        'productCount': 2,
        'childCategories': [{
          'id': '7a40a346-5b4e-4163-b523-079e10a9ed4d',
          'categoryCode': '53138',
          'name': 'Komputer',
          'display': true,
          'activated': true,
          'viewable': true,
          'parentCategoryId': 'a8e26c4a-daac-11e4-b9d6-1681e6b88ec1',
          'productCount': 1,
          'childCategories': [{
            'id': 'cb008617-f0e0-4939-8ab4-0f1fc5300ac2',
            'categoryCode': '53143',
            'name': 'Laptop',
            'display': true,
            'activated': true,
            'viewable': true,
            'parentCategoryId': '7a40a346-5b4e-4163-b523-079e10a9ed4d',
            'productCount': 1,
            'childCategories': [{
              'id': '628c60fb-8bc8-479a-8a37-077d27f8b0ba',
              'categoryCode': '53145',
              'name': 'General',
              'display': true,
              'activated': true,
              'viewable': true,
              'parentCategoryId': 'cb008617-f0e0-4939-8ab4-0f1fc5300ac2',
              'productCount': 1,
              'childCategories': []
            }]
          }]
        },
        {
          'id': '38319e6c-df25-40af-9a51-0bd9b5048409',
          'categoryCode': '53169',
          'name': 'Aksesoris Komputer',
          'display': true,
          'activated': true,
          'viewable': true,
          'parentCategoryId': 'a8e26c4a-daac-11e4-b9d6-1681e6b88ec1',
          'productCount': 1,
          'childCategories': [{
            'id': 'e6303775-ddc1-4e76-b7ed-13c12454013c',
            'categoryCode': '53175',
            'name': 'Aksesoris Komputer Lainnya',
            'display': true,
            'activated': true,
            'viewable': true,
            'parentCategoryId': '38319e6c-df25-40af-9a51-0bd9b5048409',
            'productCount': 1,
            'childCategories': []
          }]
        }]
      },
      {
        'id': 'a8e26ef2-daac-11e4-b9d6-1681e6b88ec1',
        'categoryCode': '53051',
        'name': 'Kamera',
        'display': true,
        'activated': true,
        'viewable': true,
        'parentCategoryId': null,
        'productCount': 1,
        'childCategories': [{
          'id': 'f5b1edd3-7b64-4182-984b-1c4a847cdc77',
          'categoryCode': '53052',
          'name': 'Kamera',
          'display': true,
          'activated': true,
          'viewable': true,
          'parentCategoryId': 'a8e26ef2-daac-11e4-b9d6-1681e6b88ec1',
          'productCount': 1,
          'childCategories': [{
            'id': '814070a2-8fa7-4673-becd-0c33082f3a39',
            'categoryCode': '53054',
            'name': 'Kamera DSLR',
            'display': true,
            'activated': true,
            'viewable': true,
            'parentCategoryId': 'f5b1edd3-7b64-4182-984b-1c4a847cdc77',
            'productCount': 1,
            'childCategories': []
          }]
        }]
      },
      ],
      'metadata': {
        'page': 0,
        'size': 6,
        'totalItems': 6
      }
    }
  },
  {
    method: 'POST',
    url: '/backend/product-external/api/products/filterByNameAndCategoryCodes',
    body: ['AK-1000144', 'CA-1000040'],
    response: {
      status: 200,
      statusText: 'OK',
      'requestId': 'ratan@mail.com--4138169909183244500',
      'content': [{
        'productItemWebResponse': {
          'id': '84711c2a-b7c4-4bb2-a4b6-4253b9d14c4b',
          'generatedItemName': 'Sony 50cm Flat',
          'itemLength': null,
          'itemWidth': null,
          'itemHeight': null,
          'itemWeight': null,
          'itemDeliveryWeight': null,
          'upcCode': '01160729131423967',
          'skuCode': 'MTA-0300717-00001',
          'activated': true,
          'viewable': true,
          'hash': 'kfx3sHIur+RABovoGovI+EmI59e8rGg5V93zoGbWNdE=',
          'images': [{
            'id': '5686e387-0446-423f-9bc8-56277a40d615',
            'locationPath': '1price_sony-50cm-flat_full03.jpg',
            'sequence': 0,
            'markForDelete': false,
            'hashCode': null,
            'active': false,
            'mainImages': true
          }],
          'productItemAttributeValueResponses': null,
          'dangerousGoodsLevel': 0
        },
        'productId': '2c0bb6d7-6195-41bd-9c12-9b2e308d9c53',
        'productCode': 'MTA-0300717'
      }, {
        'productItemWebResponse': {
          'id': '5ddd0c01-fbd0-4360-9440-ca23332a9650',
          'generatedItemName': 'Sony 61cm Flat',
          'itemLength': null,
          'itemWidth': null,
          'itemHeight': null,
          'itemWeight': null,
          'itemDeliveryWeight': null,
          'upcCode': '01160729131429556',
          'skuCode': 'MTA-0300719-00001',
          'activated': true,
          'viewable': true,
          'hash': 'nbZ5ve3zM+tnsNPvUwKMLac8D/3fFVl7ERNyWlujaj0=',
          'images': [{
            'id': 'fc174b30-ab49-444b-803d-79a7240bc923',
            'locationPath': '1price_sony-60cm-flat_full03.jpg',
            'sequence': 0,
            'markForDelete': false,
            'hashCode': null,
            'active': false,
            'mainImages': true
          }],
          'productItemAttributeValueResponses': null,
          'dangerousGoodsLevel': 0
        },
        'productId': '5c713fe0-eebb-4fc4-b906-78a07b6c90ab',
        'productCode': 'MTA-0300719'
      }, {
        'productItemWebResponse': {
          'id': '10b54e4b-6c16-4f87-b8ef-7d99e269ba69',
          'generatedItemName': 'Sony 42cm UHD',
          'itemLength': null,
          'itemWidth': null,
          'itemHeight': null,
          'itemWeight': null,
          'itemDeliveryWeight': null,
          'upcCode': '01160729131439821',
          'skuCode': 'MTA-0300723-00001',
          'activated': true,
          'viewable': true,
          'hash': 'utgRD25vxmfH7tLWXX7LDzosqfe2e4jamGB3AVK8ioU=',
          'images': [{
            'id': '82090924-84b8-44b3-b134-584ef822328b',
            'locationPath': '1price_sony-42cm-uhd_full03.jpg',
            'sequence': 0,
            'markForDelete': false,
            'hashCode': null,
            'active': false,
            'mainImages': true
          }],
          'productItemAttributeValueResponses': null,
          'dangerousGoodsLevel': 0
        },
        'productId': 'c200e2ee-903e-4fcd-9039-a3b691e80315',
        'productCode': 'MTA-0300723'
      }, {
        'productItemWebResponse': {
          'id': 'cdd22dc2-9b83-4d9c-85dd-9ee72bd052d8',
          'generatedItemName': 'Sony 60cm LCD',
          'itemLength': null,
          'itemWidth': null,
          'itemHeight': null,
          'itemWeight': null,
          'itemDeliveryWeight': null,
          'upcCode': '011607291315476710',
          'skuCode': 'MTA-0300752-00001',
          'activated': true,
          'viewable': true,
          'hash': 'BjDaV7y8aGyOZpbXZ9HAEi3ZGX2MkT1BwPuwCx4Cw+o=',
          'images': [{
            'id': '7f403932-71f5-4754-926e-5966fd8090a3',
            'locationPath': '1price_sony-60cm-lcd_full03.jpg',
            'sequence': 0,
            'markForDelete': false,
            'hashCode': null,
            'active': false,
            'mainImages': true
          }],
          'productItemAttributeValueResponses': null,
          'dangerousGoodsLevel': 0
        },
        'productId': '2dc8dc77-d33e-4e07-ba14-1a9af76d0726',
        'productCode': 'MTA-0300752'
      }],
      'metadata': {
        'page': 0,
        'size': 10,
        'totalItems': 6
      }
    }
  }
]
