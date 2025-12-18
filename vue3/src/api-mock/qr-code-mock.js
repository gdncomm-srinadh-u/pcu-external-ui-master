const mock = {
  'POST /backend/product-external/api/products/getProductsByMerchantAndCategoryCode': {
    'requestId': 'mohammad.parvej@gdn-commerce.com:56931bd2e4b04e69cd0759a7:1566812109192',
    'headers': null,
    'errorMessage': null,
    'errorCode': null,
    'success': true,
    'content': [{
      'productCode': 'MTA-0419343',
      'productSku': 'TOQ-15120-00865',
      'productName': 'samsung',
      'merchantCode': null,
      'categoryCode': '10510',
      'imageUrl': '/89/MTA-0419344/NIKE_jeans1_full01',
      'variantCount': 2,
      'itemDetailWebResponse': [{
        'itemSku': 'TOQ-15120-00865-00001'
      }]
    }, {
      'productCode': 'MTA-0419344',
      'productSku': 'TOQ-15120-00866',
      'productName': 'apple',
      'merchantCode': null,
      'categoryCode': '10510',
      'imageUrl': '/89/MTA-0419344/NIKE_jeans1_full01',
      'variantCount': 1,
      'itemDetailWebResponse': [{
        'itemSku': 'TOQ-15120-00865-00001'
      }]
    }, {
      'productCode': 'MTA-0419345',
      'productSku': 'TOQ-15120-00867',
      'productName': 'apple',
      'merchantCode': null,
      'categoryCode': '10510',
      'imageUrl': '/89/MTA-0419344/NIKE_jeans1_full01',
      'variantCount': 3,
      'itemDetailWebResponse': [{
        'itemSku': 'TOQ-15120-00865-00001'
      }]
    }, {
      'productCode': 'MTA-0419346',
      'productSku': 'TOQ-15120-00868',
      'productName': 'apple',
      'merchantCode': null,
      'categoryCode': '10510',
      'imageUrl': '/89/MTA-0419344/NIKE_jeans1_full01',
      'variantCount': 2,
      'itemDetailWebResponse': [{
        'itemSku': 'TOQ-15120-00865-00001'
      }]
    }, {
      'productCode': 'MTA-0419347',
      'productSku': 'TOQ-15120-00869',
      'productName': 'frock',
      'merchantCode': null,
      'categoryCode': '10510',
      'imageUrl': '/89/MTA-0419344/NIKE_jeans1_full01',
      'variantCount': 1,
      'itemDetailWebResponse': [{
        'itemSku': 'TOQ-15120-00865-00002'
      }]
    }, {
      'productCode': 'MTA-0419348',
      'productSku': 'TOQ-15120-00870',
      'productName': 'long dress',
      'merchantCode': null,
      'categoryCode': '10510',
      'imageUrl': '/89/MTA-0419344/NIKE_jeans1_full01',
      'variantCount': 1,
      'itemDetailWebResponse': [{
        'itemSku': 'TOQ-15120-00865-00003'
      }]
    }, {
      'productCode': 'MTA-0419349',
      'productSku': 'TOQ-15120-00871',
      'productName': 'samsung',
      'merchantCode': null,
      'categoryCode': '10510',
      'imageUrl': '/89/MTA-0419344/NIKE_jeans1_full01',
      'variantCount': 4,
      'itemDetailWebResponse': []
    }, {
      'productCode': 'MTA-0419350',
      'productSku': 'TOQ-15120-00872',
      'productName': 'apple',
      'merchantCode': null,
      'categoryCode': '10510',
      'imageUrl': '/89/MTA-0419344/NIKE_jeans1_full01',
      'variantCount': 2,
      'itemDetailWebResponse': []
    }],
    'metadata': {
      'pageSize': 50,
      'pageNumber': 0,
      'totalItems': 500
    }
  },
  'PUT /backend/product-external/api/qrCode/download': {
    'errorMessage': null,
    'errorCode': null,
    'success': true,
    'requestId': 'null'
  },
  'PUT /backend/product-external/api/qrCode/generate': {
    'errorMessage': null,
    'errorCode': null,
    'success': true,
    'requestId': 'null',
    'value': 'path to get the particular file'
  },
  'PUT /backend/product-external/api/qrCode/merchantTemplateDownload': {
    'errorMessage': null,
    'errorCode': null,
    'success': true,
    'requestId': 'null',
    'value': 'path to get the particular file'
  },
  'POST /backend/product-external/api/qrGenerate/download/qr-code': {
    'requestId': '123',
    'headers': null,
    'errorMessage': null,
    'errorCode': null,
    'success': true
  },
  'POST /backend/product-external/api/products/v2/getProductsByMerchantAndCategoryCode': {
    'errorCode': null,
    'errorMessage': null,
    'success': true,
    'requestId': null,
    'content': [
      {
        'productSku': 'TEB-24219-001141',
        'productName': 'TestQA Mar16 HK 1One',
        'imageUrl': '/454/htc_testqa-mar16-hk-1_full01.jpg',
        'variantCount': 1,
        'l5Count': 1,
        'categoryName': 'category-1',
        'categoryCode': 'CAT-01',
        'item': {
          'itemSku': 'TEB-24219-001141-0001',
          'pickupPointCode': 'CAT_01',
          'itemName': 'TestQA Mar16 HK 1One',
          'itemCode': 'MTA-1234'
        }
      },
      {
        'productSku': 'TEB-24219-001142',
        'productName': 'TestQA Mar16 HK 1Two',
        'imageUrl': '/454/htc_testqa-mar16-hk-1_full01.jpg',
        'l5Count': 4,
        'variantCount': 2,
        'categoryName': 'category-1',
        'categoryCode': 'CAT-01'
      },
      {
        'productSku': 'TEB-24219-001143',
        'productName': 'TestQA Mar16 HK 1Three',
        'imageUrl': '/454/htc_testqa-mar16-hk-1_full01.jpg',
        'l5Count': 1,
        'variantCount': 1,
        'categoryName': 'category-1',
        'categoryCode': 'CAT-01',
        'item': {
          'itemSku': 'TEB-24219-001143-0001',
          'pickupPointCode': 'CAT_01',
          'itemName': 'TestQA Mar16 HK 1Three',
          'itemCode': 'MTA-12345'
        }
      },
      {
        'productSku': 'TEB-24219-001144',
        'productName': 'TestQA Mar16 HK 1Four',
        'imageUrl': '/454/htc_testqa-mar16-hk-1_full01.jpg',
        'variantCount': 2,
        'l5Count': 3,
        'categoryName': 'category-1',
        'categoryCode': 'CAT-01'
      },
      {
        'productSku': 'TEB-24219-00114',
        'productName': 'TestQA Mar16 HK 1Five',
        'imageUrl': '/454/htc_testqa-mar16-hk-1_full01.jpg',
        'variantCount': 3,
        'l5Count': 2,
        'categoryName': 'category-1',
        'categoryCode': 'CAT-01'
      }
    ],
    'metaData': {
      'page': 1,
      'size': 10,
      'totalItems': 100
    }
  },
  'GET /backend/product-external/api/products/get-item-basic-details-by-product-sku': {
    'errorMessage': 'string',
    'errorCode': 'string',
    'success': true,
    'requestId': 'string',
    'content': [
      {
        'itemName': 'ABC',
        'itemSku': 'ABC',
        'productName': 'ABC',
        'productSku': 'ABC',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'abc',
        'itemAttributes': [
          {
            'attributeCode': 'UL-M000064',
            'value': '10',
            'attributeType': 'string',
            'attributeName': 'string',
            'attributeNameEnglish': 'string',
            'variantCreation': true
          }
        ],
        'bundleRecipe': [
          {
            "itemSku": "DR6-44662-51573-00005",
            "itemCode": "MTA-49305807-00005",
            "itemName": "check product kmqskwsw Green red ",
            "mainImageUrl": "/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg",
            "quantity": 9,
            "sharedProduct": false,
            "productStatus" : "INACTIVE"
          }
        ]
      },
      {
        'itemName': 'TestQA Mar16 HK 1',
        'itemSku': 'TEB-24219-00114',
        'productName': 'TestQA Mar16 HK 1',
        'productSku': 'TestQA Mar16 HK 1',
        'merchantCode': 'string',
        'itemCode': 'string',
        'itemAttributes': [
          {
            'attributeCode': 'UL-M000064',
            'value': '12',
            'attributeType': 'string',
            'attributeName': 'string',
            'attributeNameEnglish': 'string',
            'variantCreation': true
          }
        ],
        'bundleRecipe': [
          {
            "itemSku": "DR6-44662-51573-00006",
            "itemCode": "MTA-49305807-00006",
            "itemName": "check product kmqskwsw 12",
            "mainImageUrl": "/catalog-image/101/MTA-49305807/xiaomi_check_product_kmqskwsw_full01_f1fak5nl.jpg",
            "quantity": 9,
            "sharedProduct": true,
            "productStatus" : "ACTIVE"
          }
        ]
      }
    ],
    'metadata': {
      'page': 0,
      'size': 0,
      'totalItems': 0
    }
  },
  'GET /backend/product-external/api/products/get-item-L5-details-by-product-sku': {
    'errorCode': null,
    'errorMessage': '',
    'success': true,
    'requestId': null,
    'content': [
      {
        'productSku': 'TEB-24219-001142',
        'itemSku': 'TEB-24219-001142-0003',
        'itemName': 'TestQA Mar16 HK 1pp1',
        'imageUrl': '/454/htc_testqa-mar16-hk-1_full01.jpg',
        'ppCodeName': 'kota jakarta',
        'ppCode': 'CAT-01'
      },
      {
        'productSku': 'TEB-24219-001142',
        'itemSku': 'TEB-24219-001142-0003',
        'itemName': 'TestQA Mar16 HK 1pp1',
        'imageUrl': '/454/htc_testqa-mar16-hk-1_full01.jpg',
        'ppCodeName': 'kota jakarta 2',
        'ppCode': 'CAT-02'
      },
      {
        'productSku': 'TEB-24219-001142',
        'itemSku': 'TEB-24219-001142-0001',
        'itemName': 'TestQA Mar16 HK 1pp2',
        'imageUrl': '/454/htc_testqa-mar16-hk-1_full01.jpg',
        'ppCodeName': 'kota jakarta',
        'ppCode': 'CAT-01'
      },
      {
        'productSku': 'TEB-24219-001142',
        'itemSku': 'TEB-24219-001142-0002',
        'itemName': 'TestQA Mar16 HK 1pp3',
        'imageUrl': '/454/htc_testqa-mar16-hk-1_full01.jpg',
        'ppCodeName': 'kota jakarta',
        'ppCode': 'CAT-01'
      }
    ],
    'metaData': {
      'page': 0,
      'size': 10,
      'totalItems': 100
    }
  },
  'GET /backend/product-external/api/qrGenerate/accessible': {
    'success': true,
    'value': true
  },
  'POST /backend/pcu-external-api/api/qrGenerate/upload/generate-qr': {
    'errorMessage': 'string',
    'errorCode': 'string',
    'success': true,
    'requestId': 'string'
  }
}

export default mock
