const fbbApiMock = {
  'POST /backend/product-external/api/productBusinessPartners/copy': {
    'errorCode': 'string',
    'errorMessage': 'string',
    'requestId': 'string',
    'success': true
  },
  'POST /backend/product-external/api/productBusinessPartners/copy/all': {
    'errorCode': 'string',
    'errorMessage': 'string',
    'requestId': 'string',
    'success': true
  },
  'POST /backend/product-external/api/productBusinessPartners/filter/products/copy': {
    'content': [
      {
        'archived': true,
        'availableStockLevel1': 0,
        'availableStockLevel2': 0,
        'brand': 'string',
        'categoryCode': 'string',
        'categoryHierarchy': 'string',
        'categoryName': 'string',
        'createdBy': 'string',
        'createdDate': '2019-10-14T04:19:15.302Z',
        'id': 'string',
        'images': [
          {
            'createdBy': 'string',
            'createdDate': '2019-10-14T04:19:15.302Z',
            'id': 'string',
            'locationPath': 'string',
            'mainImage': true,
            'sequence': 0,
            'storeId': 'string',
            'updatedBy': 'string',
            'updatedDate': '2019-10-14T04:19:15.302Z',
            'version': 0
          }
        ],
        'itemName': 'string',
        'itemSku': 'string',
        'lateFulfillment': true,
        'merchantCode': 'string',
        'merchantPromoDiscount': true,
        'merchantPromoDiscountActivated': true,
        'merchantSku': 'string',
        'off2OnActiveFlag': true,
        'pickupPointCode': 'string',
        'pickupPointName': 'string',
        'prices': [
          {
            'channelId': 'string',
            'createdBy': 'string',
            'createdDate': '2019-10-14T04:19:15.302Z',
            'discountAmount': 0,
            'discountEndDate': '2019-10-14T04:19:15.302Z',
            'discountStartDate': '2019-10-14T04:19:15.302Z',
            'id': 'string',
            'price': 0,
            'promotionName': 'string',
            'salePrice': 0,
            'storeId': 'string',
            'updatedBy': 'string',
            'updatedDate': '2019-10-14T04:19:15.302Z',
            'version': 0
          }
        ],
        'productCode': 'string',
        'productSku': 'string',
        'productSyncStatus': 'SUCCESS',
        'productType': 0,
        'promoBundling': true,
        'reservedStockLevel1': 0,
        'reservedStockLevel2': 0,
        'skuCode': 'string',
        'storeId': 'string',
        'synchronizeStock': true,
        'updatedBy': 'string',
        'updatedDate': '2019-10-14T04:19:15.302Z',
        'version': 0,
        'viewConfigs': [
          {
            'buyable': true,
            'channelId': 'string',
            'createdBy': 'string',
            'createdDate': '2019-10-14T04:19:15.302Z',
            'display': true,
            'id': 'string',
            'storeId': 'string',
            'updatedBy': 'string',
            'updatedDate': '2019-10-14T04:19:15.302Z',
            'version': 0
          }
        ]
      }
    ],
    'errorCode': 'string',
    'errorMessage': 'string',
    'headers': [
      {
        'headerElements': [
          {
            'name': 'string',
            'value': 'string'
          }
        ],
        'name': 'string',
        'value': 'string'
      }
    ],
    'pageMetaData': {
      'pageNumber': 0,
      'pageSize': 0,
      'totalRecords': 0
    },
    'requestId': 'string',
    'success': true
  },
  'GET /fbb/api/v1/category/active': {
    'code': 0,
    'data': [
      {
        'children': [
          {}
        ],
        'code': 'string',
        'name': 'string',
        'parent': 'string'
      }
    ],
    'errors': {},
    'paging': {
      'item_per_page': 0,
      'page': 0,
      'sort_by': [
        {
          'direction': 'string',
          'propertyName': 'string'
        }
      ],
      'total_item': 0,
      'total_page': 0
    },
    'status': 'string'
  }
}

export default fbbApiMock
