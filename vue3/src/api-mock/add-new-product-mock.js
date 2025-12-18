export default [
  {
    method: 'GET',
    url: '/backend/product-external/api/brands/suggestions',
    params: {
      page: 0,
      size: 100,
      isSearch: false,
      value: 'nike'
    },
    response: {
      status: 200,
      statusText: 'OK',
      'success': true,
      'requestId': 'saloni.farkya@gdn-commerce.com-6079502892670309522',
      'content': [{
        'id': 'c252000b-8231-4971-8abc-cb393d36847a',
        'predefinedAllowedAttributeCode': 'BR-M036969-02375',
        'value': 'NIKE',
        'sequence': null,
        'brandApprovalStatus': 'APPROVED',
        'protectedBrand': true
      }, {
        'id': '2c9083d063af65d60163ca4c50aa5b5a',
        'predefinedAllowedAttributeCode': 'BRD-14247',
        'value': 'Nike Golf',
        'sequence': null,
        'brandApprovalStatus': 'APPROVED',
        'protectedBrand': false
      }, {
        'id': 'ca55fe46-dc4e-4486-b651-3af888be1f53',
        'predefinedAllowedAttributeCode': 'BRD-45476',
        'value': 'Nike Jordan Kids',
        'sequence': null,
        'brandApprovalStatus': 'APPROVED',
        'protectedBrand': false
      }, {
        'id': '4cf309c8-2a74-4720-9458-31d138a1ee48',
        'predefinedAllowedAttributeCode': 'BRD-45474',
        'value': 'Nike Young Athletes',
        'sequence': null,
        'brandApprovalStatus': 'APPROVED',
        'protectedBrand': false
      }, {
        'id': '2c9083d168a3382f0168a6e8b5240722',
        'predefinedAllowedAttributeCode': 'BRD-21916',
        'value': 'NIKEDA',
        'sequence': null,
        'brandApprovalStatus': 'APPROVED',
        'protectedBrand': false
      }, {
        'id': '9a8c93ff-1428-4ee1-99e5-38054cdd2b25',
        'predefinedAllowedAttributeCode': 'BRD-72322',
        'value': 'Nikei',
        'sequence': null,
        'brandApprovalStatus': 'APPROVED',
        'protectedBrand': false
      }, {
        'id': 'c02bb186-681f-4041-9cb9-320693f62997',
        'predefinedAllowedAttributeCode': 'BR-M036969-05001',
        'value': 'Niken',
        'sequence': null,
        'brandApprovalStatus': 'APPROVED',
        'protectedBrand': false
      }, {
        'id': '42dedb98-c5cf-4014-8880-9d8b33801504',
        'predefinedAllowedAttributeCode': 'BRD-38275',
        'value': 'Niken Yuanita',
        'sequence': null,
        'brandApprovalStatus': 'APPROVED',
        'protectedBrand': false
      }],
      'metadata': {
        'page': 0,
        'size': 100,
        'totalItems': 8
      }
    }
  },
  {
    method: 'GET',
    url: '/backend/product-external/api/brands/valid',
    params: {
      brandCode: 'BR-M036969-02375'
    },
    response: {
      status: 200,
      statusText: 'OK',
      'success': true,
      'requestId': 'saloni.farkya@gdn-commerce.com-1859396061644216470',
      'value': {
        'authorised': true
      }
    }
  },
  {
    method: 'GET',
    url: '/backend/product-external/api/brands/filter/brand-name',
    params: {
      brandName: 'apple'
    },
    response: {
      status: 200,
      statusText: 'OK',
      'success': false,
      'requestId': 'saloni.farkya@gdn-commerce.com-1859396061644216470'
    }
  },
  {
    method: 'GET',
    url: '/backend/master/api/categories/suggestions/product-name',
    params: {
      productName: 'Apple'
    },
    response: {
      status: 200,
      statusText: 'OK',
      'success': true,
      'requestId': 'saloni.farkya@gdn-commerce.com--742443031027109357',
      'content': [{
        'categories': [{
          'categoryLevel': '1',
          'categoryId': 'f5d77baf-0399-47d8-bc2e-ad33c20492b1',
          'categoryCode': 'BL-1000030',
          'categoryName': 'Bliblimart',
          'categoryNameEnglish': 'Bliblimart'
        }, {
          'categoryLevel': '2',
          'categoryId': 'f565538d-2935-4c57-8f6d-5e6947f1822f',
          'categoryCode': '21-1000001',
          'categoryName': '21+',
          'categoryNameEnglish': '21+'
        }, {
          'categoryLevel': '3',
          'categoryId': '76e743e9-a749-44b3-9596-a07b4a832add',
          'categoryCode': 'MI-1000090',
          'categoryName': 'Minuman Alkohol',
          'categoryNameEnglish': 'Liquor'
        }, {
          'categoryLevel': '4',
          'categoryId': '6f3e08fb-0c0e-4bca-be59-aa84dc3109ac',
          'categoryCode': 'BI-1000029',
          'categoryName': 'Bir',
          'categoryNameEnglish': 'Beer'
        }]
      }, {
        'categories': [{
          'categoryLevel': '1',
          'categoryId': 'a6c99f9d-1d5c-1e4e-240c-3cf3543aa657',
          'categoryCode': 'PE-1000360',
          'categoryName': 'Peralatan Elektronik',
          'categoryNameEnglish': 'Electronic Equipment'
        }, {
          'categoryLevel': '2',
          'categoryId': 'e4cdeb4c-39ea-1ed1-5c79-692ec4df2e71',
          'categoryCode': 'AU-1000040',
          'categoryName': 'Audio',
          'categoryNameEnglish': 'Audio'
        }, {
          'categoryLevel': '3',
          'categoryId': 'ad01a2f7-bcb3-2e5b-103f-30c54985a236',
          'categoryCode': 'EA-1000008',
          'categoryName': 'Earphone & Headphone',
          'categoryNameEnglish': 'Earphone & Headphone'
        }, {
          'categoryLevel': '4',
          'categoryId': 'd31c9e0b-b4e3-424e-abec-df39027aa27b',
          'categoryCode': 'EA-1000020',
          'categoryName': 'Earphone',
          'categoryNameEnglish': 'Earphone'
        }, {
          'categoryLevel': '5',
          'categoryId': 'f7890f15-792c-bcee-a977-a60f4c1823a2',
          'categoryCode': 'EA-1000009',
          'categoryName': 'Earbud',
          'categoryNameEnglish': 'Earbud'
        }]
      }, {
        'categories': [{
          'categoryLevel': '1',
          'categoryId': '6d38a4a1-13cd-0ffc-b324-6dda54341159',
          'categoryCode': 'HO-1000023',
          'categoryName': 'Home & Living',
          'categoryNameEnglish': 'Home & Living'
        }, {
          'categoryLevel': '2',
          'categoryId': '314b3549-fbe8-1f9d-431c-446a777cc679',
          'categoryCode': 'PE-1000372',
          'categoryName': 'Peralatan Taman & Luar Ruang',
          'categoryNameEnglish': 'Garden & Outdoor Tools'
        }, {
          'categoryLevel': '3',
          'categoryId': '7a8b2f29-b93b-7cef-ae35-cbde946383d9',
          'categoryCode': 'TA-1000061',
          'categoryName': 'Tanaman',
          'categoryNameEnglish': 'Plant'
        }]
      }, {
        'categories': [{
          'categoryLevel': '1',
          'categoryId': 'ede2f61d-4276-7154-23bb-bf7c3102bd3a',
          'categoryCode': 'HA-1000066',
          'categoryName': 'Handphone, Tablet & Wearable Gadget',
          'categoryNameEnglish': 'Handphone, Tablet & Wearable Gadget'
        }, {
          'categoryLevel': '2',
          'categoryId': '20f96761-f3ef-ad92-bc2f-c2a9e4b637be',
          'categoryCode': 'WE-1000007',
          'categoryName': 'Wearable Gadget',
          'categoryNameEnglish': 'Wearable Gadget'
        }, {
          'categoryLevel': '3',
          'categoryId': 'b083b904-cbd6-505e-d203-87f5ed0aa021',
          'categoryCode': 'SM-1000007',
          'categoryName': 'Smartglasses',
          'categoryNameEnglish': 'Smartglasses'
        }]
      }, {
        'categories': [{
          'categoryLevel': '1',
          'categoryId': 'b1a69c03-dc80-514f-6ea2-cdef576181ea',
          'categoryCode': 'BU-1000048',
          'categoryName': 'Buku & Majalah',
          'categoryNameEnglish': 'Books & Magazines'
        }, {
          'categoryLevel': '2',
          'categoryId': 'ef2a9efe-9128-8718-a558-e55aa3abfbb7',
          'categoryCode': 'BU-1000049',
          'categoryName': 'Buku',
          'categoryNameEnglish': 'Book'
        }, {
          'categoryLevel': '3',
          'categoryId': '46210700-5631-8f1c-0f65-b3b07e5d2928',
          'categoryCode': 'ME-1000089',
          'categoryName': 'Memasak & Makanan',
          'categoryNameEnglish': 'Cooking & Food'
        }, {
          'categoryLevel': '4',
          'categoryId': 'af275450-ae66-cca5-36ce-071e510bbbf0',
          'categoryCode': 'BA-1000217',
          'categoryName': 'Baking',
          'categoryNameEnglish': 'Baking'
        }]
      }],
      'metadata': {
        'page': 0,
        'size': 5,
        'totalItems': 5
      }
    }
  },
  {
    method: 'GET',
    url: '/backend/master/api/categories/b2bb0b29-b43f-4b88-b65b-07254f516ef0',
    response: {
      status: 200,
      statusText: 'OK',
      'errorMessage': '',
      'errorCode': '',
      'success': true,
      'requestId': 'saloni.farkya@gdn-commerce.com-723222411511132015',
      'value': {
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
        'bopisEligible': false,
        'catalog': {
          'id': '41591a5a-daad-11e4-b9d6-1681e6b88ec1',
          'name': 'MASTER CATALOG',
          'catalogCode': '10001',
          'catalogType': 'MASTER_CATALOG'
        },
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
        'originalSalesCategory': {
          'id': '6fc06ded-c0e2-40b6-ba4c-11e0165a1e02',
          'storeId': '10001',
          'oscCode': '03DUD',
          'oscShortText': 'Automation OSC 03DUD',
          'oscLongText': 'Automation OSC 03DUD',
          'activated': true
        },
        'shippingResponses': [{
          'id': 'abfabdb9-c0b6-4174-a10e-0ffea458f893',
          'deliveredByMerchant': false,
          'specialHandling': false,
          'directFlight': false,
          'ageLimit': false,
          'sizeChartRequired': false
        }],
        'masterCategoryReference': null,
        'salesCategoryReference': null,
        'categoryAttributes': [{
          'id': '176cff65-5e57-4458-920d-2d120d471d22',
          'name': 'Brand',
          'attributeCode': 'BR-M036969',
          'attributeType': 'PREDEFINED_ATTRIBUTE',
          'searchAble': true,
          'description': 'QnJhbmQgKFByZWRlZmluZWQp',
          'skuValue': false,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Brand',
          'screeningMandatory': false,
          'variantCreatingUI': false,
          'descriptionEnglish': 'QnJhbmQ=',
          'variantCreation': false,
          'mandatory': false,
          'usp': false,
          'basicView': true,
          'mainDefiningAttribute': true
        }, {
          'id': '4f39c68b-dbb8-42fa-a45a-94d92b9be3d9',
          'name': 'Tipe Garansi',
          'attributeCode': 'TI-2000081',
          'attributeType': 'PREDEFINED_ATTRIBUTE',
          'searchAble': true,
          'description': 'VGlwZSBHYXJhbnNp',
          'skuValue': true,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Warranty Type',
          'screeningMandatory': false,
          'variantCreatingUI': false,
          'descriptionEnglish': 'V2FycmFudHkgVHlwZQ==',
          'variantCreation': false,
          'mandatory': false,
          'usp': false,
          'basicView': true,
          'mainDefiningAttribute': true
        }, {
          'id': '7036fec9-8989-4b36-b214-8fddfcf7de65',
          'name': 'Auto Fokus',
          'attributeCode': 'AU-M000182',
          'attributeType': 'PREDEFINED_ATTRIBUTE',
          'searchAble': false,
          'description': 'QXV0byBGb2t1cyBTTFI=',
          'skuValue': false,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Auto Focus',
          'screeningMandatory': false,
          'variantCreatingUI': false,
          'descriptionEnglish': 'U0xSIEF1dG8gRm9jdXM=',
          'variantCreation': false,
          'mandatory': false,
          'usp': false,
          'basicView': true,
          'mainDefiningAttribute': true
        }, {
          'id': 'af4da958-a76a-4358-b4d4-82eb65c105bd',
          'name': 'Lama Garansi',
          'attributeCode': 'LA-0036801',
          'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
          'searchAble': false,
          'description': 'TGFtYSBHYXJhbnNpIChPbGQgQXR0cmlidXRlIHVudHVrIEthdGVnb3JpIE1hc3RlciAxMSk=',
          'skuValue': true,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Warranty Period',
          'screeningMandatory': false,
          'variantCreatingUI': false,
          'descriptionEnglish': 'V2FycmFudHkgUGVyaW9k',
          'variantCreation': false,
          'mandatory': false,
          'usp': false,
          'basicView': true,
          'mainDefiningAttribute': true
        }, {
          'id': 'd4ef09c4-bdad-494c-a812-f2fe12d9bb8d',
          'name': 'Warna',
          'attributeCode': 'WA-2000060',
          'attributeType': 'DESCRIPTIVE_ATTRIBUTE',
          'searchAble': false,
          'description': 'RnJlZSBUZXh0IENvbG9y',
          'skuValue': false,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Color',
          'screeningMandatory': false,
          'variantCreatingUI': false,
          'descriptionEnglish': 'RnJlZSBUZXh0IENvbG9y',
          'variantCreation': true,
          'mandatory': false,
          'usp': false,
          'basicView': false,
          'mainDefiningAttribute': true
        }, {
          'id': 'f85e90b4-0ee7-42a4-a639-6c0119ec0ae2',
          'name': 'Mandatory attribute check',
          'attributeCode': 'MA-2000388',
          'attributeType': 'DEFINING_ATTRIBUTE',
          'searchAble': false,
          'description': 'TWFuZGF0b3J5IGF0dHJpYnV0ZSBjaGVjaw==',
          'skuValue': false,
          'sequence': 1,
          'mainAttributeFlag': false,
          'nameEnglish': 'Mandatory attribute check',
          'screeningMandatory': false,
          'variantCreatingUI': false,
          'descriptionEnglish': 'TWFuZGF0b3J5IGF0dHJpYnV0ZSBjaGVjaw==',
          'variantCreation': true,
          'mandatory': false,
          'usp': false,
          'basicView': true,
          'mainDefiningAttribute': true,
          'sizeAttribute': true,
          'valueTypes': ['International','US','UK']
        }]
      }
    }
  },
  {
    method: 'GET',
    url: '/backend/product-external/api/products/product-score-rules',
    params: {
      categoryCode: 'CA-1002975'
    },
    response: {
      status: 200,
      statusText: 'OK',
      'success': true,
      'requestId': 'saloni.farkya@gdn-commerce.com--1881014060344736589',
      'value': {
        'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': null,
        'categoryCode': 'CA-1002975',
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
    method: 'POST',
    url: '/backend/product-external/api/brand-wip/create',
    response: {
      status: 200,
      statusText: 'OK',
      'success': true,
      'value': {'id': null,
        'storeId': null,
        'createdDate': null,
        'createdBy': null,
        'updatedDate': null,
        'updatedBy': null,
        'version': null,
        'brandRequestCode': 'BR-20230329-00041'
      }
    }
  },
  {
    method: 'POST',
    url: '/backend/product-internal/api/postlive-config/get-configuration',
    body: [{
      'merchantCode': 'SUK-70057',
      'categoryCode': 'CA-1002975'
    }],
    response: {
      status: 200,
      statusText: 'OK',
      'success': true,
      'requestId': 'saloni.farkya@gdn-commerce.com-8354828868326723525',
      'content': [{
        'merchantCode': 'SUK-70057',
        'categoryCode': 'CA-1002975',
        'reviewConfig': 'Pre-live'
      }]
    }
  },
  {
    method: 'POST',
    url: '/backend/master/api/categories/getCategoryTree',
    body: {
      'categoryCodes': ['CA-1002975']
    },
    response: {
      status: 200,
      statusText: 'OK',
      'success': true,
      'requestId': 'saloni.farkya@gdn-commerce.com-5358796539277741295',
      'content': [{
        'catalogCode': '10001',
        'categories': [{
          'level': 1,
          'categoryId': 'b2bb0b29-b43f-4b88-b65b-07254f516ef0',
          'categoryName': 'Category with mandatory attributes',
          'categoryNameEnglish': 'Category with mandatory attributes',
          'categoryCode': 'CA-1002975'
        }]
      }],
      'metadata': {
        'page': 0,
        'size': 0
      }
    }
  },
  {
    method: 'GET',
    url: '/backend/master/api/attributes/TI-2000081/allValues',
    params: {
      concatenateValueWithValueType: false
    },
    response: {
      status: 200,
      statusText: 'OK',
      'success': true,
      'requestId': 'saloni.farkya@gdn-commerce.com-281526945417751112',
      'content': [{
        'id': '473bb624-cb6f-424c-bc61-0910107cabd4',
        'predefinedAllowedAttributeCode': 'TI-2000081-00007',
        'value': 'Garansi Supplier',
        'sequence': 0,
        'attributeCode': 'TI-2000081'
      }, {
        'id': 'b87481f4-c983-414d-9551-2bfebb07cc57',
        'predefinedAllowedAttributeCode': 'TI-2000081-DEFAULT',
        'value': '-',
        'sequence': 1,
        'attributeCode': 'TI-2000081'
      }, {
        'id': '675c812b-717b-428f-9f91-09c4f80219b3',
        'predefinedAllowedAttributeCode': 'TI-2000081-00004',
        'value': 'Garansi International',
        'sequence': 2,
        'attributeCode': 'TI-2000081'
      }, {
        'id': '178e5956-6b2d-4273-b030-f8467f70e7e8',
        'predefinedAllowedAttributeCode': 'TI-2000081-00005',
        'value': 'Garansi Resmi',
        'sequence': 3,
        'attributeCode': 'TI-2000081'
      }, {
        'id': 'b9625790-4d67-47db-92c0-31fbced3181d',
        'predefinedAllowedAttributeCode': 'TI-2000081-00002',
        'value': 'Garansi Toko',
        'sequence': 4,
        'attributeCode': 'TI-2000081'
      }, {
        'id': '4cd609e5-0689-424c-91f0-d91327fddb6a',
        'predefinedAllowedAttributeCode': 'TI-2000081-00001',
        'value': 'No Warranty',
        'sequence': 5,
        'attributeCode': 'TI-2000081'
      }],
      'metadata': {
        'page': 0,
        'size': 6,
        'totalItems': 6
      }
    }
  },
  {
    method: 'GET',
    url: '/backend/master/api/attributes/AU-M000182/allValues',
    params: {
      concatenateValueWithValueType: false
    },
    response: {
      status: 200,
      statusText: 'OK',
      'success': true,
      'requestId': 'saloni.farkya@gdn-commerce.com-3052654105869771936',
      'content': [{
        'id': '44b493c9-a5d1-42ae-9ace-cae09cdd4668',
        'predefinedAllowedAttributeCode': 'AU-M000182-DEFAULT',
        'value': '-',
        'sequence': 0,
        'attributeCode': 'AU-M000182'
      }, {
        'id': 'e18d28e5-db62-4f43-97f2-5309d481ad1a',
        'predefinedAllowedAttributeCode': 'AU-M000182-00001',
        'value': 'Auto',
        'sequence': 10,
        'attributeCode': 'AU-M000182'
      }, {
        'id': 'bd6271e4-ca5e-4b9f-93d3-454188bdd826',
        'predefinedAllowedAttributeCode': 'AU-M000182-00002',
        'value': 'Manual',
        'sequence': 50,
        'attributeCode': 'AU-M000182'
      }, {
        'id': 'd2164f79-480e-47d4-ad1f-45ff9c621f13',
        'predefinedAllowedAttributeCode': 'AU-M000182-00003',
        'value': 'Auto dan Manual',
        'sequence': 60,
        'attributeCode': 'AU-M000182'
      }],
      'metadata': {
        'page': 0,
        'size': 4,
        'totalItems': 4
      }
    }
  },
  {
    method: 'GET',
    url: '/backend/master/api/attributes/MA-2000388/allValues',
    params: {
      concatenateValueWithValueType: false
    },
    response: {
      status: 200,
      statusText: 'OK',
      'success': true,
      'requestId': 'saloni.farkya@gdn-commerce.com-1353507157695060559',
      'content': [{
        'id': '5a20d569-dc81-4f56-9b1b-5dd441769b82',
        'value': 'Mandatory attribute check 1',
        'sequence': 0,
        'allowedAttributeCode': 'MA-2000388-00001',
        'attributeCode': 'MA-2000388',
        'valueType': 'International'
      },{
        'id': '5a20d569-dc81-4f56-9b1b-5dd441769b83',
        'value': 'Mandatory attribute check 2',
        'sequence': 0,
        'allowedAttributeCode': 'MA-2000388-00002',
        'attributeCode': 'MA-2000389',
        'valueType': 'US'
      },{
        'id': '5a20d569-dc81-4f56-9b1b-5dd441769b84',
        'value': 'Mandatory attribute check 3',
        'sequence': 0,
        'allowedAttributeCode': 'MA-2000388-00003',
        'attributeCode': 'MA-2000390',
        'valueType': 'US'
      },{
        'id': '5a20d569-dc81-4f56-9b1b-5dd441769b85',
        'value': 'Mandatory attribute check 4',
        'sequence': 0,
        'allowedAttributeCode': 'MA-2000388-00004',
        'attributeCode': 'MA-2000391',
        'valueType': 'US'
      },{
        'id': '5a20d569-dc81-4f56-9b1b-5dd441769b86',
        'value': 'Mandatory attribute check 5',
        'sequence': 0,
        'allowedAttributeCode': 'MA-2000388-00005',
        'attributeCode': 'MA-2000392',
        'valueType': 'UK'
      }],
      'metadata': {
        'page': 0,
        'size': 1,
        'totalItems': 1
      }
    }
  },
  {
    method: 'GET',
    url: '/backend/product-external/api/products/getAllExternalTemplateDownloadPaths',
    response: {
      status: 200,
      statusText: 'OK',
      'success': true,
      'requestId': 'saloni.farkya@gdn-commerce.com--6900716128270744090',
      'value': {
        'internalTemplateDownloadFilePathMap': {
          'LOGISTICS': '/xbulk/templates/bulk_update_logistic_sku.xlsx',
          'ARCHIEVE_TEMPLATE': '/xbulk/templates/BulkArchiveTemplate.xlsx',
          'INSTORE': '/xbulk/templates/BulkInstoreUpdateTemplate.xlsx',
          'VAT': '/xbulk/templates/VAT_bulk_upload_template.xlsx',
          'L5_DELETE': '/xbulk/templates/cnc-bulk-delete-template.xlsx'
        }
      }
    }
  },
  {
    method: 'GET',
    url: '/backend/product-internal/api/products/isYouTubeUrlValid',
    params: {
      youTubeUrl: 'https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3D1A1PAvQ3iWE'
    },
    response: {
      status: 200,
      statusText: 'OK',
      'success': true,
      'requestId': 'vijaya.s@gdn-commerce.com--8138597359368490242',
      'value': {
        'validationSwitch': false,
        'valid': true
      }
    }
  },
  {
    method: 'GET',
    url: '/backend/product-external/api/brands/filter/summary?brandName=&markForDelete=false&page=0&size=20',
    params: {
      brandName: '',
      markForDelete: false,
      page: 0,
      size: 20
    },
    response: {
      status: 200,
      statusText: 'OK',
      'success': true,
      'requestId': 'vijaya.s@gdn-commerce.com-2029740429777295232',
      'content': [{
        'id': 'dff64309-ae65-f855-b2b5-a85127d23d75',
        'storeId': '10001',
        'createdDate': 1486743704410,
        'createdBy': 'migration',
        'updatedDate': 1655428250468,
        'updatedBy': 'harikrishnan.b@gdn-commerce.com',
        'version': 2,
        'brandCode': 'BR-M036969-00423',
        'brandName': 'Bilstein',
        'brandDescription': 'Bilstein',
        'brandLogoPath': '/BR-M036969-00423/bilstein.png',
        'validBrand': true,
        'protectedBrand': true
      }, {
        'id': '9eea0ff4-5e28-a92e-b0bd-f8e3ec76cb50',
        'storeId': '10001',
        'createdDate': 1486743693093,
        'createdBy': 'migration',
        'updatedDate': 1632245777871,
        'updatedBy': 'DBK-5703',
        'version': 1,
        'brandCode': 'BR-M036969-10754',
        'brandName': 'Bath and Body Works',
        'brandDescription': 'Bath and Body Works',
        'brandLogoPath': '/BR-M036969-10754/bath-and-body-works-logo.png',
        'validBrand': true,
        'protectedBrand': false
      }, {
        'id': '0b29d61f-9b82-4728-d1c2-b3ed7d48b43b',
        'storeId': '10001',
        'createdDate': 1486743708504,
        'createdBy': 'migration',
        'updatedDate': 1632243630521,
        'updatedBy': 'DBK-5703',
        'version': 1,
        'brandCode': 'BR-M036969-03709',
        'brandName': 'Antiiqa',
        'brandDescription': 'Antiiqa',
        'brandLogoPath': '/BR-M036969-03709/antiiqa-logo.jpg',
        'validBrand': true,
        'protectedBrand': false
      }, {
        'id': '9b282730-a835-55b2-1a68-f8e302f347a9',
        'storeId': '10001',
        'createdDate': 1486743702638,
        'createdBy': 'migration',
        'updatedDate': 1488448098260,
        'updatedBy': 'ulfa.hapsari@gdn-commerce.com',
        'version': 1,
        'brandCode': 'BR-M036969-18951',
        'brandName': 'Batik Indra',
        'brandDescription': 'Batik Indra',
        'brandLogoPath': '/BR-M036969-18951/batik-indra-logo.jpg',
        'validBrand': false,
        'protectedBrand': false
      }, {
        'id': '4f4d43ab-62c2-57a8-0e02-004007c86107',
        'storeId': '10001',
        'createdDate': 1486743706205,
        'createdBy': 'migration',
        'updatedDate': 1488448325572,
        'updatedBy': 'trita.m.j.pangemanan',
        'version': 1,
        'brandCode': 'BR-M036969-01875',
        'brandName': 'Le Chariot',
        'brandDescription': 'Kids Fashion Brand',
        'brandLogoPath': '/BR-M036969-01875/le-chariot-logo.jpg',
        'validBrand': false,
        'protectedBrand': false
      }, {
        'id': '1b963470-618d-3011-7893-c7665cbc1792',
        'storeId': '10001',
        'createdDate': 1486743694793,
        'createdBy': 'migration',
        'updatedDate': 1488780034122,
        'updatedBy': 'ulfa.hapsari@gdn-commerce.com',
        'version': 1,
        'brandCode': 'BR-M036969-12335',
        'brandName': 'Velform SPA',
        'brandDescription': 'Velform SPA',
        'brandLogoPath': '/BR-M036969-12335/velform-spa-logo.jpg',
        'validBrand': false,
        'protectedBrand': false
      }, {
        'id': '5720bb6a-3de2-1860-ef5b-83b04656e8d8',
        'storeId': '10001',
        'createdDate': 1486743697218,
        'createdBy': 'migration',
        'updatedDate': 1632243668402,
        'updatedBy': 'DBK-5703',
        'version': 1,
        'brandCode': 'BR-M036969-13611',
        'brandName': 'Baby Gap',
        'brandDescription': 'Baby Gap',
        'brandLogoPath': '/BR-M036969-13611/baby-gap-logo.jpg',
        'validBrand': true,
        'protectedBrand': false
      }, {
        'id': '0a6f2f93-67e7-e4b4-a575-81ba69efef54',
        'storeId': '10001',
        'createdDate': 1486743714477,
        'createdBy': 'migration',
        'updatedDate': 1645610288558,
        'updatedBy': 'gita.hardiyanti@gdn-commerce.com',
        'version': 2,
        'brandCode': 'BR-M036969-08595',
        'brandName': 'BEAU',
        'brandDescription': 'BEAU',
        'brandLogoPath': '/BR-M036969-08595/beau-logo.jpg',
        'validBrand': false,
        'protectedBrand': false
      }, {
        'id': '5e0dcd48-bc8f-8a3c-61c1-ad6c3273530f',
        'storeId': '10001',
        'createdDate': 1486743694182,
        'createdBy': 'migration',
        'updatedDate': 1678438200683,
        'updatedBy': 'pavan.sai@gdn-commerce.com',
        'version': 3,
        'brandCode': 'BR-M036969-11956',
        'brandName': 'Ayo Wisata',
        'brandDescription': 'Ayo Wisata',
        'brandLogoPath': '/BR-M036969-11956/ayo-wisata-logo.jpeg',
        'validBrand': true,
        'protectedBrand': false
      }, {
        'id': '20856da7-d50c-6958-cfa3-08a22f2ffcaf',
        'storeId': '10001',
        'createdDate': 1486743714464,
        'createdBy': 'migration',
        'updatedDate': 1678438272169,
        'updatedBy': 'pavan.sai@gdn-commerce.com',
        'version': 2,
        'brandCode': 'BR-M036969-08587',
        'brandName': 'Speedlite',
        'brandDescription': 'Speedlite',
        'brandLogoPath': '/BR-M036969-08587/speedlite-logo.png',
        'validBrand': false,
        'protectedBrand': false
      }],
      'metadata': {
        'page': 0,
        'size': 10,
        'totalItems': 112566
      }
    }
  },
  {
    method: 'GET',
    url: '/backend/product-external/api/generators/CA-1002975/shippingWeight',
    response: {
      status: 200,
      statusText: 'OK',
      'success': true,
      'requestId': 'jasicka.i.kusuma@gdn-commerce.com--3317420437754896879',
      'value': 120
    }
  },
  {
    method: 'GET',
    url: '/backend/product-external/api/categories/TOQ-60003/53150/margin',
    response: {
      status: 200,
      statusText: 'OK',
      'success': true,
      'requestId': 'yashwant.varma@gdn-commerce.com--8502971917306527934',
      'value': {
        'categoryCode': '53150',
        'transactionFee': 5000,
        'value': 10,
        'minimumValue': 0,
        'note': '',
        'startDate': 1446742800000,
        'endDate': null,
        'valueType': null
      }
    }
  },
  {
    method: 'GET',
    url: '/backend/master/api/categories/get-wholesale-config/mappings',
    'errorMessage': null,
    'errorCode': null,
    'success': true,
    'requestId': 'requestId',
    'value': {
      'configurationType': 'PRICE_PERCENTAGE',
      'wholesaleConfig': [{
        'quantity': 2,
        'minWholesaleDiscount': [{
          'price': '1000',
          'percentage': '1'
        }, {
          'price': '1000',
          'percentage': '2'
        }]
      }, {
        'quantity': 5,
        'minWholesaleDiscount': [{
          'price': '1000',
          'percentage': '10'
        }, {
          'price': '4000',
          'percentage': '18'
        }]
      }, {
        'quantity': 2,
        'minWholesaleDiscount': [{
          'price': '1000',
          'percentage': '5'
        }, {
          'price': '4000',
          'percentage': '8'
        }]
      }]
    }
  },
  {
    method: 'GET',
    url: '/backend/master/api/categories/suggestions/apple',
    'success': true,
    'requestId': 'raghav.agarwal@gdn-commerce.com-312466040814680648',
    'content': [{
      'categories': [{
        'categoryId': 'category_id',
        'categoryLevel': '1',
        'categoryCode': 'PE-1000360',
        'categoryName': 'Peralatan Elektronik',
        'categoryNameEnglish': 'Peralatan Elektronik'
      },
      {
        'categoryId': 'category_id',
        'categoryLevel': '2',
        'categoryCode': 'AU-1000040',
        'categoryName': 'Audio',
        'categoryNameEnglish': 'Peralatan Elektronik'
      },
      {
        'categoryId': 'category_id',
        'categoryLevel': '3',
        'categoryCode': 'EA-1000008',
        'categoryName': 'Earphone & Headphone',
        'categoryNameEnglish': 'Peralatan Elektronik'
      }]
    }, {
      'categories': [{
        'categoryId': 'category_id',
        'categoryLevel': '1',
        'categoryCode': 'PE-1000360',
        'categoryName': 'Peralatan Elektronik',
        'categoryNameEnglish': 'Peralatan Elektronik'
      }, {
        'categoryId': 'category_id',
        'categoryLevel': '2',
        'categoryCode': 'AU-1000040',
        'categoryName': 'Audio',
        'categoryNameEnglish': 'Peralatan Elektronik'
      }, {
        'categoryId': 'category_id',
        'categoryLevel': '3',
        'categoryCode': 'EA-1000008',
        'categoryName': 'Earphone & Headphone',
        'categoryNameEnglish': 'Peralatan Elektronik'
      }, {
        'categoryId': 'category_id',
        'categoryLevel': '4',
        'categoryCode': 'EA-1000020',
        'categoryName': 'Earphone',
        'categoryNameEnglish': 'Peralatan Elektronik'
      }]
    }, {
      'categories': [{
        'categoryId': 'category_id',
        'categoryLevel': '1',
        'categoryCode': 'PE-1000360',
        'categoryName': 'Peralatan Elektronik',
        'categoryNameEnglish': 'Peralatan Elektronik'
      }, {
        'categoryId': 'category_id',
        'categoryLevel': '2',
        'categoryCode': 'AU-1000040',
        'categoryName': 'Audio',
        'categoryNameEnglish': 'Peralatan Elektronik'
      }, {
        'categoryId': 'category_id',
        'categoryLevel': '3',
        'categoryCode': 'EA-1000008',
        'categoryName': 'Earphone & Headphone',
        'categoryNameEnglish': 'Peralatan Elektronik'
      }, {
        'categoryId': 'category_id',
        'categoryLevel': '4',
        'categoryCode': 'EA-1000020',
        'categoryName': 'Earphone',
        'categoryNameEnglish': 'Peralatan Elektronik'
      }, {
        'categoryId': 'category_id',
        'categoryLevel': '5',
        'categoryCode': 'IN-1000031',
        'categoryName': 'Wired In Ear',
        'categoryNameEnglish': 'Peralatan Elektronik'
      }]
    }, {
      'categories': [{
        'categoryId': 'category_id',
        'categoryLevel': '1',
        'categoryCode': 'PE-1000360',
        'categoryName': 'Peralatan Elektronik',
        'categoryNameEnglish': 'Peralatan Elektronik'
      }, {
        'categoryId': 'category_id',
        'categoryLevel': '2',
        'categoryCode': 'AU-1000040',
        'categoryName': 'Audio',
        'categoryNameEnglish': 'Peralatan Elektronik'
      }]
    }, {
      'categories': [{
        'categoryId': 'category_id',
        'categoryLevel': '1',
        'categoryCode': 'PE-1000360',
        'categoryName': 'Peralatan Elektronik',
        'categoryNameEnglish': 'Peralatan Elektronik'
      }, {
        'categoryId': 'category_id',
        'categoryLevel': '2',
        'categoryCode': 'AU-1000040',
        'categoryName': 'Audio',
        'categoryNameEnglish': 'Peralatan Elektronik'
      }, {
        'categoryId': 'category_id',
        'categoryLevel': '3',
        'categoryCode': 'EA-1000008',
        'categoryName': 'Earphone & Headphone',
        'categoryNameEnglish': 'Peralatan Elektronik'
      }, {
        'categoryId': 'category_id',
        'categoryLevel': '4',
        'categoryCode': 'EA-1000020',
        'categoryName': 'Earphone',
        'categoryNameEnglish': 'Peralatan Elektronik'
      }, {
        'categoryId': 'category_id',
        'categoryLevel': '5',
        'categoryCode': 'EA-1000009',
        'categoryName': 'Earbud',
        'categoryNameEnglish': 'Peralatan Elektronik'
      }]
    }],
    'metadata': {
      'page': 0,
      'size': 5,
      'totalItems': 5
    }
  },
  {
    method: 'GET',
    url: '/backend/product-external/api/products/check-sync-stock-mode-and-product-permission',
    response: {
      'success': true,
      'requestId': 'saloni.farkya@gdn-commerce.com-acb259a5-df73-47b7-9c86-6b7e5c344f98',
      'value': true
    }
  },
  {
    method: 'GET',
    url: '/backend/master/api/categories/suggestions/product-name',
    params: {
      productName: 'qwerty2'
    },
    response: {
      'success': true,
      'requestId': 'saloni.farkya@gdn-commerce.com-6d4e87f3-0123-4de5-a730-2f39e8b01e55',
      'content': [
        {
          'categories': [
            {
              'categoryLevel': '1',
              'categoryId': '24fce74d-c0e7-efdb-82ef-ad0b565bf564',
              'categoryCode': 'KE-1000123',
              'categoryName': 'Kesehatan & Kecantikan',
              'categoryNameEnglish': 'Health & Beauty'
            },
            {
              'categoryLevel': '2',
              'categoryId': 'da3562ae-d8f4-b103-4fa2-644d9403dc8b',
              'categoryCode': 'FA-1000028',
              'categoryName': 'Farmasi & Suplemen Kesehatan',
              'categoryNameEnglish': 'Pharmacy & Health Supplement'
            },
            {
              'categoryLevel': '3',
              'categoryId': '44791d55-187b-5a30-2397-3f3961e87129',
              'categoryCode': 'OB-1000008',
              'categoryName': 'Obat Resep Dokter',
              'categoryNameEnglish': 'Prescription Drugs'
            }
          ]
        },
        {
          'categories': [
            {
              'categoryLevel': '1',
              'categoryId': '87ea80a6-b3b8-c127-e42b-fadcf97017e9',
              'categoryCode': 'MA-1000071',
              'categoryName': 'Mainan, Buku & Stationery',
              'categoryNameEnglish': 'Toys, Books & Stationery'
            },
            {
              'categoryLevel': '2',
              'categoryId': 'b1a69c03-dc80-514f-6ea2-cdef576181ea',
              'categoryCode': 'BU-1000048',
              'categoryName': 'Buku & Majalah',
              'categoryNameEnglish': 'Books & Magazines'
            },
            {
              'categoryLevel': '3',
              'categoryId': 'ef2a9efe-9128-8718-a558-e55aa3abfbb7',
              'categoryCode': 'BU-1000049',
              'categoryName': 'Buku',
              'categoryNameEnglish': 'Book'
            },
            {
                'categoryLevel': '4',
                'categoryId': 'a2e663ea-1636-48e8-9270-c76f8ef82605',
                'categoryCode': 'BU-1000063',
                'categoryName': 'Buku Impor',
                'categoryNameEnglish': 'Imported Books'
            },
            {
                'categoryLevel': '5',
                'categoryId': '229c67a9-d730-498f-a419-fa0a8af37f46',
                'categoryCode': 'RE-1000097',
                'categoryName': 'Religi',
                'categoryNameEnglish': 'Religion'
            }
          ]
        },
        {
          'categories': [
            {
              'categoryLevel': '1',
              'categoryId': '87ea80a6-b3b8-c127-e42b-fadcf97017e9',
              'categoryCode': 'MA-1000071',
              'categoryName': 'Mainan, Buku & Stationery',
              'categoryNameEnglish': 'Toys, Books & Stationery'
            },
            {
              'categoryLevel': '2',
              'categoryId': 'b1a69c03-dc80-514f-6ea2-cdef576181ea',
              'categoryCode': 'BU-1000048',
              'categoryName': 'Buku & Majalah',
              'categoryNameEnglish': 'Books & Magazines'
            },
            {
              'categoryLevel': '3',
              'categoryId': 'ef2a9efe-9128-8718-a558-e55aa3abfbb7',
              'categoryCode': 'BU-1000049',
              'categoryName': 'Buku',
              'categoryNameEnglish': 'Book'
            },
            {
              'categoryLevel': '4',
              'categoryId': 'a2e663ea-1636-48e8-9270-c76f8ef82605',
              'categoryCode': 'BU-1000063',
              'categoryName': 'Buku Impor',
              'categoryNameEnglish': 'Imported Books'
            },
            {
              'categoryLevel': '5',
              'categoryId': '623c87e8-0c2d-4561-bc4a-604689856c4c',
              'categoryCode': 'BA-1000241',
              'categoryName': 'Bacaan Fiksi',
              'categoryNameEnglish': 'Bacaan Fiction'
            }
          ]
        },
        {
          'categories': [
            {
              'categoryLevel': '1',
              'categoryId': '87ea80a6-b3b8-c127-e42b-fadcf97017e9',
              'categoryCode': 'MA-1000071',
              'categoryName': 'Mainan, Buku & Stationery',
              'categoryNameEnglish': 'Toys, Books & Stationery'
            },
            {
              'categoryLevel': '2',
              'categoryId': 'b1a69c03-dc80-514f-6ea2-cdef576181ea',
              'categoryCode': 'BU-1000048',
              'categoryName': 'Buku & Majalah',
              'categoryNameEnglish': 'Books & Magazines'
            },
            {
              'categoryLevel': '3',
              'categoryId': 'ef2a9efe-9128-8718-a558-e55aa3abfbb7',
              'categoryCode': 'BU-1000049',
              'categoryName': 'Buku',
              'categoryNameEnglish': 'Book'
            },
            {
              'categoryLevel': '4',
              'categoryId': 'a2e663ea-1636-48e8-9270-c76f8ef82605',
              'categoryCode': 'BU-1000063',
              'categoryName': 'Buku Impor',
              'categoryNameEnglish': 'Imported Books'
            },
            {
              'categoryLevel': '5',
              'categoryId': '9cbe3286-7564-4fb3-8519-8b7bb6f610d4',
              'categoryCode': 'RE-1000096',
              'categoryName': 'Referensi',
              'categoryNameEnglish': 'References'
            }
          ]
        },
        {
          'categories': [
            {
              'categoryLevel': '1',
              'categoryId': '87ea80a6-b3b8-c127-e42b-fadcf97017e9',
              'categoryCode': 'MA-1000071',
              'categoryName': 'Mainan, Buku & Stationery',
              'categoryNameEnglish': 'Toys, Books & Stationery'
            },
            {
              'categoryLevel': '2',
              'categoryId': 'b1a69c03-dc80-514f-6ea2-cdef576181ea',
              'categoryCode': 'BU-1000048',
              'categoryName': 'Buku & Majalah',
              'categoryNameEnglish': 'Books & Magazines'
            },
            {
              'categoryLevel': '3',
              'categoryId': 'ef2a9efe-9128-8718-a558-e55aa3abfbb7',
              'categoryCode': 'BU-1000049',
              'categoryName': 'Buku',
              'categoryNameEnglish': 'Book'
            },
            {
              'categoryLevel': '4',
              'categoryId': 'e38e6cdd-c1d6-a959-097d-e5cd5d5520e2',
              'categoryCode': 'BA-1000181',
              'categoryName': 'Bacaan Fiksi',
              'categoryNameEnglish': 'Fiction Readings'
            },
            {
              'categoryLevel': '5',
              'categoryId': '39536a3c-4d5b-f025-d486-a77937b7327c',
              'categoryCode': 'LI-1000023',
              'categoryName': 'Literatur & Novel',
              'categoryNameEnglish': 'Literature & Novel'
            }
          ]
        }
      ],
      'metadata': {
          'page': 0,
          'size': 5,
          'totalItems': 5
      }
  }
},
{
  method: 'GET',
  url: '/backend/product-external/api/generators/generateProductCode',
  response: {
    'success': true,
    'requestId': 'ratan@mail.com-6709602009731722376',
    'value': 'MTA-0309850'
  }
},
{
  method: 'GET',
  url: '/backend/product-external/api/products/filter/BR-M036969-02375/status/APPROVED',
  params: {
    value: 'NIKE'
  },
  response: {
    'success': true,
    'requestId': 'saloni.farkya@gdn-commerce.com-1f21641c-9930-4d50-9cd8-bb76de883a40',
    'content': [
      {
        'id': 'd3c33389-91f2-4a45-b74f-b54dd21fe421',
        'predefinedAllowedAttributeCode': 'BR-M036969-02375',
        'value': 'NIKE',
        'sequence': 275990,
        'brandApprovalStatus': 'APPROVED',
        'brandRequestCode': null
      }
    ],
    'metadata': {
      'page': 0,
      'size': 1,
      'totalItems': 1
    }
  }
},
{
  method: 'POST',
  url: '/backend/product-external/api/images/upload',
  body: {
    imageFileName: 'MTA-0309850/nike_qwertyu_full01_mzvd13gh.jpeg',
    image: {},
    productCode: 'MTA-0309850',
    active: false
  },
  response: {
    status: 200,
    statusText: 'OK',
    'success': true,
    'requestId': 'saloni.farkya@gdn-commerce.com-8354828868326723525'
  }
}]
  