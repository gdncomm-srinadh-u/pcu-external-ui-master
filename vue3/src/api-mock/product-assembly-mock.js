export default [
  {
    method: 'POST',
    url: '/backend/product-external/api/product-assembly/listing',
    params: {
      page: 0,
      size: 50
    },
    body: {
      'merchantCode': 'TOQ-70043',
      'type': 'ASSEMBLY_REQUEST',
      'status': null,
      'startDate': null,
      'endDate': null,
      'keyword': null
    },
    response: {
      status: 200,
      statusText: 'OK',
      'success': true,
      'content': [
        {
          'requestFormNumber': 'BL-FBB/2108/00375',
          'itemSku': 'BLT-23808-01092',
          'itemName': 'BUNDLE 5in1 The Originote Skincare Glow Kit',
          'categoryName': 'Health & Beauty',
          'warehouseCode': 'Warehouse location',
          'createdDate': 1642233600000,
          'confirmedDate': 1642233600000, 
          'status': 'OPEN',
          'transferFromItemSku':'ALT-23808-01092',
          'transferFromItemName':'BUNDLE 5in1 The Originote Skincare Glow Kit' 
        },
        {
          'requestFormNumber': 'BL-FBB/2108/00375',
          'itemSku': 'BLT-23808-01092',
          'itemName': 'BUNDLE 5in1 The Originote Skincare Glow Kit',
          'categoryName': 'Health & Beauty',
          'warehouseCode': 'Warehouse location',
          'createdDate': 1642233600000,
          'confirmedDate': 1642233600000, 
          'status': 'FAILED',
          'transferFromItemSku':'CLT-23808-01092',
          'transferFromItemName':'BUNDLE 5in1 The Originote Skincare Glow Kit' 
        },
        {
          'requestFormNumber': 'BL-FBB/2108/00375',
          'itemSku': 'BLT-23808-01092',
          'itemName': 'BUNDLE 5in1 The Originote Skincare Glow Kit',
          'categoryName': 'Health & Beauty',
          'warehouseCode': 'Warehouse location',
          'createdDate': 1642233600000,
          'confirmedDate': 1642233600000, 
          'status': 'SUCCESS',
          'transferFromItemSku':'BLT-23808-01092',
          'transferFromItemName':'BUNDLE 5in1 The Originote Skincare Glow Kit' 
        },
        {
          'requestFormNumber': 'BL-FBB/2108/00375',
          'itemSku': 'BLT-23808-01092',
          'itemName': 'BUNDLE 5in1 The Originote Skincare Glow Kit',
          'categoryName': 'Health & Beauty',
          'warehouseCode': 'Warehouse location',
          'createdDate': 1642233600000,
          'confirmedDate': 1642233600000, 
          'status': 'IN PROGRESS',
          'transferFromItemSku':'BLT-23808-01092',
          'transferFromItemName':'BUNDLE 5in1 The Originote Skincare Glow Kit' 
        },
        {
          'requestFormNumber': 'BL-FBB/2108/00375',
          'itemSku': 'BLT-23808-01092',
          'itemName': 'BUNDLE 5in1 The Originote Skincare Glow Kit',
          'categoryName': 'Health & Beauty',
          'warehouseCode': 'Warehouse location',
          'createdDate': 1642233600000,
          'confirmedDate': 1642233600000, 
          'status': 'CANCELLED',
          'transferFromItemSku':'BLT-23808-01092',
          'transferFromItemName':'BUNDLE 5in1 The Originote Skincare Glow Kit' 
        }
      ],
      'pageMetaData': {
        'page': 0,
        'size': 50,
        'totalItems': 20
      }
    }
  },
  {
    method: 'POST',
    url: '/backend/product-external/api/products/getBulkItemDetailByItemSkus',
    params: {
      fetchBundleRecipe: true
    },
    body: ['TOQ-70043-00257-00001'],
    response: {
      status: 200,
      statusText: 'OK',
      'success': true,'content': [{
        'itemName': 'string',
        'itemSku': 'string',
        'productName': 'string',
        'productSku': 'string',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'string',
        'categoryCode': 'string',
        'categoryName': 'string',
        'pdpUrl': 'string',
        'bundleRecipeList': [{
          'itemName': 'string',
          'itemSku': 'string',
          'productName': 'string',
          'productSku': 'string',
          'merchantCode': 'string',
          'itemCode': 'string',
          'mainImageUrl': 'string',
          'quantity': 2,
          'productStatus': 'string'
        }]
      },
      {
        'itemName': 'string',
        'itemSku': 'string',
        'productName': 'string',
        'productSku': 'string',
        'merchantCode': 'string',
        'itemCode': 'string',
        'mainImageUrl': 'string',
        'categoryCode': 'string',
        'categoryName': 'string',
        'pdpUrl': 'string',
        'bundleRecipeList': [{
          'itemName': 'string',
          'itemSku': 'string',
          'productName': 'string',
          'productSku': 'string',
          'merchantCode': 'string',
          'itemCode': 'string',
          'mainImageUrl': 'string',
          'quantity': 0,
          'productStatus': 'string'
        }]
      }
    ]
    }
  },
  {
    method: 'GET',
    url: '/backend/product-external/api/product-assembly/getWarehouseCodeAndFulfillmentCenter',
    params: {
      storeId: 10001,
      channelId: 'frontend',
      clientId: 'pcu-external-ui',
      requestId: new Date().getTime()
    },
    response: {
      status: 200,
      statusText: 'OK',
      'success': true,
      'requestId': 'saloni.farkya@gdn-commerce.com--2626235627093477444',
      'content': [
        {
          'id': null,
          'storeId': null,
          'createdDate': null,
          'createdBy': null,
          'updatedDate': null,
          'updatedBy': null,
          'version': null,
          'warehouseCode': 'AMT-0000000001',
          'warehouseName': 'AMU Test',
          'contactPerson': 'QA stockholm',
          'totalArea': 1,
          'areaAvailable': 0
        },
        {
          'id': null,
          'storeId': null,
          'createdDate': null,
          'createdBy': null,
          'updatedDate': null,
          'updatedBy': null,
          'version': null,
          'warehouseCode': 'AMT-0000000003',
          'warehouseName': 'AMU Test',
          'contactPerson': 'QA stockholm',
          'totalArea': 1,
          'areaAvailable': 0
        }
      ]
    }
  },
  {
    method: 'POST',
    url: '/backend/product-external/api/products/getWarehouseStockByItemSkus',
    params: {
      warehouseCode:'MPT-0000000001'
    },
    body: ['TOQ-70043-00231-00002','TOQ-70043-00218-00001','TOQ-70043-00257-00001'],
    response: {
      status: 200,
      statusText: 'OK',
      'success': true,
      'content': [
        {
          'itemSku': 'TEB-24219-001141-0001',
          'availableStock': 2,
          'warehouseCode': 'string'
        },
        {
          'itemSku': 'TEB-24219-001143-0001',
          'availableStock': 4,
          'warehouseCode': 'string'
        }
      ],
      'metadata': {
        'page': 0,
        'size': 0,
        'totalItems': 0
      }
    }
  },
  {
    method: 'POST',
    url: '/backend/pcu-external-api/api/product-assembly/ASSEMBLY_REQUEST/create',
    params: {
      warehouseCode:'MPT-0000000001'
    },
    body: ['TOQ-70043-00231-00002','TOQ-70043-00218-00001','TOQ-70043-00257-00001'],
    response: {
      status: 200,
      statusText: 'OK',
      'success': true,
      'requestId': 'akash.kumar@gdn-commerce.com-e714da1b-3adc-4c11-bf45-e9d2a127b487',
      'value': [
        {
          'productSku': 'TOQ-70043-00257',
          'itemSku': 'TOQ-70043-00257-00001',
          'itemCode': 'MTA-49640623-00001',
          'itemName': 'Het bundle creation bulk category regular seller 4',
          'stockQuota': '12',
          'physicalBundle': false,
          'bundleRecipe': [
            {
              'itemSku': 'TOQ-70043-00231-00002',
              'itemCode': 'MTA-49592214-00001',
              'itemName': 'Test Bundle Red 10',
              'quantity': 2,
              'cogsPercent': 0
            },
            {
              'itemSku': 'TOQ-70043-00218-00001',
              'itemCode': 'MTA-49581327-00001',
              'itemName': 'Testing bundle product Etha',
              'quantity': 1,
              'cogsPercent': 0
            }
          ],
          'warehouseCode': 'MPT-0000000001',
          'merchantCode': 'TOQ-70043',
          'merchantType': 'TD'
        }
      ]
    }
  },
  {
    method: 'GET',
    url: '/backend/product-external/api/product-assembly/get-request-history',
    params: {
      page: 0,
      size: 10,
      requestFormNumber: 'BL-FBB/2108/00375'
    },
    response: {
      status: 200,
      statusText: 'OK',
      'success': true,
      'requestId': 'saloni.farkya@gdn-commerce.com--2626235627093477444',
      'content' : [
        {
          'createdDate':1642233600000,
          'activity' : 'Approved',
          'notes' : 'Request is cancelled',
          'createdBy' : 'swetha@gdn-commerce.com'
        },
        {
          'createdDate':1642233600000,
          'activity' : 'string',
          'notes' : 'Process completed',
          'createdBy' : 'pavan.sai@gdn-commerce.com'
        }
      ],
      'metadata': {
        'page': 0,
        'size': 2,
        'totalItems': 2
      }
    }
  }
]