export default [{
  method: 'POST',
  url: '/backend/product-external/api/products-v2/filterProductSkus',
  params: {
    page: 0,
    size: 50,
    onlyDefaultViewConfig: false
  },
  body: {
    "merchantCode": "STT-15149",
    "keyword": "",
    "categoryCodes": [],
    "pickupPointCodes": [],
    "inStock": null,
    "archived": false,
    "suspended": null,
    "b2cActivated": null,
    "b2bActivated": null,
    "productSkus": [],
    "promoTypes": [],
    "sortField": "",
    "sortOrder": "DESC"
  },
  response: {
    'requestId': 'mta',
    'errorMessage': null,
    'errorCode': null,
    'success': true,
    'content': [
      {
        'productSku': 'TOQ-15779-07778',
        'productCode': 'MTA-0587670',
        'l5Count': 0,
        'merchantCode': 'merchantCode',
        'productName': 'testP22',
        'categoryName': 'categoryName CN',
        'categoryCode': 'categoryCode CN',
        'archived': false,
        'off2OnActiveFlag': true,
        'promoLabels': [
          'PROMO',
          'PREORDER',
          'WHOLESALE',
          'INSTORE'
        ],
        'productDetailPageLink': 'https://wwwuata.gdn-app.com//product-detail-TOQ.15779.07778.html',
        'variantCount': 2,
        'minSellingPrice': 100,
        'maxSellingPrice': 1000,
        'minNormalPrice': 100,
        'maxNormalPrice': 1000,
        'productMainImage': 'locationPath',
        'activeImage': true,
        'productScore': {
          'DESCRIPTION_RULE': 0,
          'EAN_UPC_RULE': 0,
          'IMAGE_RULE': 18,
          'MANDATORY_INFO_RULE': 15,
          'PRODUCT_TITLE_RULE': 0,
          'RECOMMENDED_ATTRIBUTE_RULE': 20,
          'REMAINING_ATTRIBUTE_RULE': 0,
          'TOTAL_SCORE': 65,
          'USP_RULE': 5,
          'VARIANT_CREATING_RULE': 5,
          'VIDEO_URL_RULE': 2
        },
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 10,
        'reservedStockLevel2': 0,
        'itemPickupPointSummary': {
          'itemSku': 'TOQ-15779-07778-00001',
          'offlineItemId': 'TOQ-15779-07778-00001-PP-00001',
          'itemCode': 'MTA-0587670-00001',
          'merchantSku': null,
          'itemName': 'testP22',
          'availableStockLevel1': 0,
          'reservedStockLevel1': 0,
          'availableStockLevel2': 10,
          'reservedStockLevel2': 0,
          'synchronizeStock': false,
          'lateFulfillment': true,
          'pickupPointCode': 'PP-000001',
          'pickupPointName': 'pickupPoint Name',
          'prices': [{
            'id': null,
            'channelId': 'DEFAULT',
            'price': 10000.0,
            'salePrice': 9000.0,
            'discountAmount': null,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 10.0
          }],
          'viewConfigs': [{
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          }, {
            'id': 'string',
            'channelId': 'B2B',
            'display': true,
            'buyable': true
          }],
          'b2bFields': {
            'managed': true,
            'basePrice': 200.0
          },
          'images': [{
            'id': null,
            'mainImage': true,
            'sequence': 0,
            'locationPath': '/100/MTA-0489519/nike_testp_full01_es9lhpmy.jpg'
          }],
          'promoBundling': false,
          'merchantPromoDiscount': false,
          'merchantPromoDiscountActivated': false,
          'priceEditDisabled': false,
          'itemCampaignMapped': true,
          'itemCampaignActivated': false,
          'forceReview': false,
          'promoLabels': [
            'PREORDER',
            'WHOLESALE_PRICE',
            'INSTORE'
          ],
          'promoTypes': ['PROMO_BUNDLING', 'CAMPAIGN', 'PROMO_DISCOUNT'],
          'activePromoBundlings': ['COMBO', 'WHOLESALE'],
          'wholesalePriceActivated': null,
          'version': 1,
          'minAllowedPrice': 100,
          'maxAllowedPrice': 1000,
          'campaignPrice': 900,
          'suspensionReason': 'reason'
        }
      }, {
        'productSku': 'TOQ-15779-07778',
        'productCode': 'MTA-0587670',
        'merchantCode': 'merchantCode',
        'productName': 'testP22',
        'l5Count': 1,
        'categoryName': 'categoryName CN',
        'categoryCode': 'categoryCode CN',
        'archived': false,
        'off2OnActiveFlag': true,
        'promoLabels': [
          'PROMO',
          'PREORDER',
          'WHOLESALE',
          'INSTORE'
        ],
        'productDetailPageLink': 'https://wwwuata.gdn-app.com//product-detail-TOQ.15779.07778.html',
        'variantCount': 1,
        'minSellingPrice': 100,
        'maxSellingPrice': 1000,
        'minNormalPrice': 100,
        'maxNormalPrice': 1000,
        'productMainImage': 'locationPath',
        'activeImage': true,
        'productScore': {
          'DESCRIPTION_RULE': 0,
          'EAN_UPC_RULE': 0,
          'IMAGE_RULE': 18,
          'MANDATORY_INFO_RULE': 15,
          'PRODUCT_TITLE_RULE': 0,
          'RECOMMENDED_ATTRIBUTE_RULE': 20,
          'REMAINING_ATTRIBUTE_RULE': 0,
          'TOTAL_SCORE': 65,
          'USP_RULE': 5,
          'VARIANT_CREATING_RULE': 5,
          'VIDEO_URL_RULE': 2
        },
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 10,
        'reservedStockLevel2': 0,
        'itemPickupPointSummary': {
          'itemSku': 'TOQ-15779-07778-00001',
          'offlineItemId': 'TOQ-15779-07778-00001-PP-00001',
          'itemCode': 'MTA-0587670-00001',
          'merchantSku': null,
          'itemName': 'testP22',
          'availableStockLevel1': 0,
          'reservedStockLevel1': 0,
          'availableStockLevel2': 10,
          'reservedStockLevel2': 0,
          'synchronizeStock': false,
          'lateFulfillment': true,
          'pickupPointCode': 'PP-000001',
          'pickupPointName': 'pickupPoint Name 2',
          'priceUpdateCriteria': ['IN_RANGE', 'ZERO_PERCENTAGE_DISCOUNT'],
          'priceNeedRevision': true,
          'prices': [{
            'id': null,
            'channelId': 'DEFAULT',
            'price': 10000.0,
            'salePrice': 9000.0,
            'discountAmount': null,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 10.0
          }],
          'viewConfigs': [{
            'id': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          }, {
            'id': 'string',
            'channelId': 'B2B',
            'display': true,
            'buyable': true
          }],
          'b2bFields': {
            'managed': true,
            'basePrice': 200.0
          },
          'images': [{
            'id': null,
            'mainImage': true,
            'sequence': 0,
            'locationPath': '/100/MTA-0489519/nike_testp_full01_es9lhpmy.jpg'
          }],
          'promoBundling': false,
          'merchantPromoDiscount': false,
          'merchantPromoDiscountActivated': false,
          'priceEditDisabled': false,
          'itemCampaignMapped': true,
          'itemCampaignActivated': false,
          'forceReview': false,
          'promoLabels': [
            'PREORDER',
            'WHOLESALE_PRICE',
            'INSTORE'
          ],
          'promoTypes': ['PROMO_BUNDLING', 'CAMPAIGN', 'PROMO_DISCOUNT'],
          'activePromoBundlings': ['COMBO', 'WHOLESALE'],
          'wholesalePriceActivated': null,
          'version': 1,
          'minAllowedPrice': 100,
          'maxAllowedPrice': 1000,
          'campaignPrice': 900,
          'suspensionReason': 'reason'
        }
      }],
    'metadata': {
      'page': 0,
      'size': 50,
      'totalItems': 1
    }
  }
},
{
  method: 'POST',
  url: '/backend/product-external/api/products/getInprocessProducts',
  params: {
    page: 0,
    size: 50
  },
  body: {
    'criteria': 'IN_PROGRESS',
    'categoryCodes': [],
    'searchKey': '',
    'sortBy': 'DESC',
    'orderBy': 'submittedDate'
  },
  response: {
    'success': true,
    'requestId': 'mohammad.parvej@gdn-commerce.com--4435443707207494177',
    'content': [{
      'id': 'bdf61cfb-9a2f-41a1-9e9e-a66e74d071d0',
      'storeId': '10001',
      'createdDate': 1470928567165,
      'createdBy': 'harikrishnan.b@gdn-commerce.com',
      'updatedDate': 1470928567165,
      'updatedBy': 'harikrishnan.b@gdn-commerce.com',
      'version': 0,
      'businessPartnerCode': 'TOQ-15779',
      'productLevel1Id': '0a358e6b-b3a2-4a5e-9be3-70ebc0fe4ab8',
      'productSku': null,
      'itemName': 'Kamera2989',
      'categoryName': 'Kamera DSLR',
      'brand': '180 System ',
      'active': false,
      'state': null,
      'reason': null,
      'submittedDate': null,
      'expectedActivationDate': null,
      'mainImage': true,
      'locationPath': '/image/0089/image1.jpg',
      'forceReview': true,
      'forceReviewImageViolations': [{enName: 'Illegal drugs', inName: 'Obat terlarang'}, {enName: 'Pornography', inName: 'Pornografi'}]
    },
    {
      'id': '166f5f72-acd6-4848-8977-3905f0f380be',
      'storeId': '10001',
      'createdDate': 1654169647379,
      'createdBy': 'vijaya.shukla@gdn-commerce.com',
      'updatedDate': 1656569151879,
      'updatedBy': 'SYSTEM',
      'version': 2,
      'businessPartnerCode': 'TOQ-15779',
      'productLevel1Id': '7000986f-a194-4d0b-8f7a-eb310180918f',
      'productSku': 'TOQ-15779-24988',
      'itemName': 'testing_pre',
      'categoryName': 'AllWarna',
      'brand': 'AS',
      'active': false,
      'state': 'NEED_CORRECTION',
      'reason': 'others-testing testing pre',
      'submittedDate': 1654169646227,
      'expectedActivationDate': 1654599600000,
      'productMainImage': '/85/MTA-0900054/as_testing-pre_full01_kchprkj9.jpg',
      'forceReview': false,
      'productCode': 'MTA-0900054',
      'forceReviewImageViolations': [],
      'activeImage': true
    },
    {
      'id': '55e85a1e-cb61-45c2-94e1-9b39b34419f3',
      'storeId': '10001',
      'createdDate': 1470913029263,
      'createdBy': 'saranya.manoj@gdn-commerce.com',
      'updatedDate': 1470913029263,
      'updatedBy': 'saranya.manoj@gdn-commerce.com',
      'version': 0,
      'businessPartnerCode': 'TOQ-15779',
      'productLevel1Id': '09ebf93d-3d66-4bc9-9763-d99b02d7054d',
      'productSku': null,
      'itemName': 'Kamera0116',
      'categoryName': 'Kamera DSLR',
      'brand': '21 Cineplex',
      'active': false,
      'state': null,
      'reason': null,
      'submittedDate': null,
      'expectedActivationDate': null,
      'mainImage': true,
      'locationPath': '/image/0089/image1.jpg',
      'forceReview': false
    },
    {
      'id': 'c7d0999b-8186-45dd-8d9d-26c1b3f37008',
      'storeId': '10001',
      'createdDate': 1470913039129,
      'createdBy': 'saranya.manoj@gdn-commerce.com',
      'updatedDate': 1470913039129,
      'updatedBy': 'saranya.manoj@gdn-commerce.com',
      'version': 0,
      'businessPartnerCode': 'TOQ-15779',
      'productLevel1Id': '0852fd7b-f8c4-4207-b806-85bcf96af863',
      'productSku': null,
      'itemName': 'Kamera0104',
      'categoryName': 'Kamera DSLR',
      'brand': '360do Japan',
      'active': false,
      'state': null,
      'reason': null,
      'submittedDate': null,
      'expectedActivationDate': null,
      'mainImage': true,
      'locationPath': '/image/0089/image1.jpg',
      'forceReview': true,
      'forceReviewImageViolations': [{enName: 'Pornography', inName: 'Pornografi'}]
    },
    {
      'id': '7d3771ab-0f39-4dbd-95f0-e896f608644f',
      'storeId': '10001',
      'createdDate': 1470914545268,
      'createdBy': 'saranya.manoj@gdn-commerce.com',
      'updatedDate': 1470914545268,
      'updatedBy': 'saranya.manoj@gdn-commerce.com',
      'version': 0,
      'businessPartnerCode': 'TOQ-15779',
      'productLevel1Id': '0a40797f-247d-4152-984c-2693142ef81f',
      'productSku': null,
      'itemName': 'Kamera0420',
      'categoryName': 'Kamera DSLR',
      'brand': '212',
      'active': false,
      'state': null,
      'reason': null,
      'submittedDate': null,
      'expectedActivationDate': null,
      'mainImage': true,
      'locationPath': '/image/0089/image1.jpg',
      'forceReview': true,
      'forceReviewImageViolations': [{enName: 'Illegal drugs', inName: 'Obat terlarang'}]
    }
    ],
    'metadata': {
      'page': 0,
      'size': 50,
      'totalItems': 2589
    }
  }
},
{
  method:'POST',
  url: '/backend/product-external/api/products/getInactiveProducts',
  response: {
    'requestId': 'dinesh.jain@gdn-commerce.com:56a19ba1e4b023642fd49bea:1579592001223',
    'errorMessage': null,
    'errorCode': null,
    'success': true,
    'content': [
      {
        'id': null,
        'storeId': null,
        'createdDate': 1552631130206,
        'createdBy': null,
        'updatedDate': 1568023059281,
        'updatedBy': null,
        'version': null,
        'productCode': 'MTA-0409572',
        'itemSku': 'TOQ-15126-00436-00001',
        'skuCode': 'MTA-0409572-00001',
        'productSku': 'TOQ-15126-00436',
        'merchantSku': 'fa615cf8-1d48-40bd-9c3b-35c5bd4615ba',
        'merchantCode': null,
        'itemName': 'Product name fa615cf8-1d48-40bd-9c3b-35c5bd4615ba',
        'categoryCode': 'CA-1000745',
        'categoryName': '',
        'categoryHierarchy': '',
        'productType': 1,
        'pickupPointCode': 'PP-3001157',
        'pickupPointName': 'Toko Jakarta',
        'lateFulfillment': false,
        'availableStockLevel1': 0,
        'reservedStockLevel1': 0,
        'availableStockLevel2': 1,
        'reservedStockLevel2': 0,
        'synchronizeStock': false,
        'prices': [
          {
            'id': null,
            'storeId': null,
            'createdDate': null,
            'createdBy': null,
            'updatedDate': null,
            'updatedBy': null,
            'version': null,
            'channelId': 'DEFAULT',
            'price': 19058.0,
            'salePrice': 19058.0,
            'discountAmount': null,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null
          }
        ],
        'viewConfigs': [
          {
            'id': null,
            'storeId': null,
            'createdDate': null,
            'createdBy': null,
            'updatedDate': null,
            'updatedBy': null,
            'version': null,
            'channelId': 'DEFAULT',
            'display': false,
            'buyable': false
          }
        ],
        'images': [
          {
            'id': null,
            'storeId': null,
            'createdDate': null,
            'createdBy': null,
            'updatedDate': null,
            'updatedBy': null,
            'version': null,
            'mainImage': true,
            'sequence': 0,
            'locationPath': '/92/MTA-0409572/oem_bracket-tv-32-inch_full01.jpg'

          }

        ],
        'off2OnActiveFlag': false,
        'promoBundling': false,
        'brand': null,
        'merchantPromoDiscount': false,
        'merchantPromoDiscountActivated': false,
        'productSyncStatus': null,
        'productDetailPageLink': 'http://blibli.com/product-detail-TOQ.15126.00436.html',
        'archived': true,
        'reason': 'Product detail is not authentic. Hence Suspended'
      }
    ],
    'metadata': {
      'page': 0,
      'size': 20,
      'totalItems': 200
    }
  }
},
{
  method: 'GET',
  url: '/backend/product-external/api/products/getL3ProductCounts',
  response: {
    'errorMessage': null,
    'errorCode': null,
    'success': true,
    'requestId': 'srividhya@gdn-commerce.com',
    'value': {
      'businessPartnerCode': 'AUU-60001',
      'outOfStock': 20,
      'active': 40,
      'minimumStock': 60,
      'archived': 10,
      'suspended': 30,
      'rejected': 20,
      'needCorrection': 60,
      'needAction': 20,
      'inReview': 30,
      'totalCounts': 120
    }
  }
},
{
  method: 'GET',
  url: '/backend/product-external/api/products-v2/get-primary-filter-counts',
  params: {
    storeId: 10001,
    channelId: 'frontend',
    clientId: 'external-ui',
    requestId: new Date().getTime()
  },
  response: {
    'success': true,
    'requestId': 'sachin.sekhar@gdn-commerce.com--7682898958314947255',
    'value': {
      'all': 22,
      'inReview': 1,
      'needCorrection': 0,
      'businessPartnerCode': 'CHA-60001'
    }
  }
},
{
  method: 'POST',
  url: '/backend/product-external/api/products/wip/delete',
  response: {
    "errorMessage": null,
    "errorCode": null,
    "success": true,
    "requestId": "pavan.sai@gdn-commerce.com-a6bcc34f-c0e8-46ee-af8c-6d9ede86a125",
    "value": {
      "id": null,
      "storeId": null,
      "createdDate": null,
      "createdBy": null,
      "updatedDate": null,
      "updatedBy": null,
      "version": null,
      "postLiveProductCount": 2,
      "needRevisionDeletionStatus": {
        "MTA-1234": {
          partOfCampaign: false,
          activeOrderHistory: true
        }
      }
    }
  }
},
{
  method: 'GET',
  url: '/backend/product-external/api/products-v2/get-secondary-filter-counts',
  params: {
    storeId: 10001,
    channelId: 'frontend',
    clientId: 'pcu-external-ui',
    requestId: new Date().getTime()
  },
  response: {
    'success': true,
    'requestId': 'sachin.sekhar@gdn-commerce.com--7682898958314947255',
    'value': {
      'all': 22,
      // null if type = inactive
      'active': 1,
      // null if type = inactive
      'outOfStock': 0,
      // null if type = inactive
      'archived': 22,
      // null if type = active
      'suspend': 1,
      // null if type = active
      'reject': 0,
      // null if type = active
      'businessPartnerCode': 'CHA-60001'
    }
  }
},
{
  method: 'GET',
  url: '/backend/product-external/api/products/getActiveNameSuggestions',
  params: {
    searchKey: 'yudi',
    isProductName: true
  },
  response: {
    'requestId': 'srividhya@gdn-commerce.com:5dc263d9ecd295000ca6fad9:1579773130468',
    'headers': null,
    'errorMessage': null,
    'errorCode': null,
    'success': true,
    'content': [
      {
        'itemName': 'AutomationPCU',
        'itemSku': 'PP-3018376'

      },
      {
        'itemName': 'AutomationPCU 2',
        'itemSku': 'PP-3019960'
      }
    ],
    'metadata': {
      'size': 50,
      'page': 0,
      'totalItems': 2
    }
  }
},
{
  method: 'POST',
  url: '/backend/promo-api/api/v2/promo-visibility/summary',
  body: {
    'itemPickupPointId': null,
    'promoTypes': [
      'PROMO_BUNDLING',
      'CAMPAIGN'
    ],
    'itemSku': 'DR6-44662-52261-00001',
    'pickUpPointCode': 'PP-3492199'
  },
  response: {
    'success': true,
    'requestId': 'sachin.chippalkatti@gdn-commerce.com-1942336469286383192',
    'content': [
      {
        // on going
        'createdDate': 1615967020202,
        'promoId': 'CAMP-09581',
        'promoName': 'OnGoing BliBli',
        'promoType': 'CAMPAIGN',
        'startDate': 1622529733000,
        'endDate': 1626247872000,
        'detailUrl': 'https://seller-qa1-gcp.gdn-app.com/MTA/promo',
        'needRevision': true
      }, {
        // on going
        'createdDate': 1615967020202,
        'promoId': 'CAMP-09581',
        'promoName': 'OnGoing BliBli 2',
        'promoType': 'CAMPAIGN',
        'startDate': 1623655872000,
        'endDate': 1626247872000,
        'detailUrl': 'https://seller-qa1-gcp.gdn-app.com/MTA/promo',
        'needRevision': true
      }, {
        // on going seller promo
        'createdDate': 1615967020202,
        'promoId': 'CAMP-09581',
        'promoName': 'OnGoing Seller Promo',
        'promoType': 'PROMO_DISCOUNT',
        'startDate': 1623655872000,
        'endDate': 1626247872000,
        'detailUrl': 'https://seller-qa1-gcp.gdn-app.com/MTA/promo',
        'needRevision': true
      }, {
        // on going promo bundle
        'createdDate': 1615967020202,
        'promoId': 'CAMP-09581',
        'promoName': 'OnGoing Seller Promo 2',
        'promoType': 'FREE_SAMPLE',
        'startDate': 1623655872000,
        'endDate': 1626247872000,
        'promoItemType': [
          'ALL_STORE_COMPLEMENTARY', 'MAIN_PRODUCT'
        ],
        'detailUrl': 'https://seller-qa1-gcp.gdn-app.com/MTA/promo',
        'needRevision': true
      }, {
        // registered blibli promo
        'createdDate': 1615967020202,
        'promoId': 'CAMP-09581',
        'promoName': 'Registered BliBli promo',
        'promoType': 'CAMPAIGN',
        'startDate': 1624174272000,
        'endDate': 1626247872000,
        'detailUrl': 'https://seller-qa1-gcp.gdn-app.com/MTA/promo',
        'needRevision': true
      }, {
        // registered seller promo
        'createdDate': 1615967020202,
        'promoId': 'CAMP-09581',
        'promoName': 'Registered Seller Promo',
        'promoType': 'PROMO_DISCOUNT',
        'startDate': 1624174272000,
        'endDate': 1626247872000,
        'detailUrl': 'https://seller-qa1-gcp.gdn-app.com/MTA/promo',
        'needRevision': true
      }, {
        // registered  promo bundle
        'createdDate': 1615967020202,
        'promoId': 'CAMP-09581',
        'promoName': 'Registered Seller Promo 2',
        'promoType': 'FLASH_SALE',
        'startDate': 1624174272000,
        'endDate': 1626247872000,
        'detailUrl': 'https://seller-qa1-gcp.gdn-app.com/MTA/promo',
        'needRevision': true
      },
      {
        'createdDate': 1615967020202,
        'promoId': 'CAMP-42780',
        'promoName': 'DO NOT TOUCH TEASER',
        'promoType': 'CAMPAIGN',
        'startDate': 1655817600000,
        'endDate': 1660388400000,
        'detailUrl': 'https://seller-qa1-gcp.gdn-app.com/merchant-promo/promo',
        'campaignFinalPrice': 2222,
        'needRevision': true
      },
      {
        'createdDate': 1615967020202,
        'promoId': '1001040453',
        'promoName': 'promo combo redirection',
        'promoType': 'COMBO',
        'startDate': 1658325600000,
        'endDate': 1659283200000,
        'needRevision': true
      },
      {
        'createdDate': 1615967020202,
        'promoId': '1001040514',
        'promoName': 'WS promo',
        'promoType': 'WHOLESALE',
        'startDate': 1658428200000,
        'endDate': 1659277800000,
        'needRevision': true
      },
      {
        'createdDate': 1615967020202,
        'promoId': '1001040513',
        'promoName': 'free gift',
        'promoType': 'FREE_GIFT',
        'startDate': 1809018000000,
        'endDate': 1809104399000,
        'promoItemType': [
          'ALL_STORE_COMPLEMENTARY', 'MAIN_PRODUCT', 'COMPLEMENTARY'
        ],
        'needRevision': true
      },
      {
        'createdDate': 1615967020202,
        'promoId': 'PROMO-130775',
        'promoName': 'discount',
        'promoType': 'PROMO_DISCOUNT',
        'startDate': 1662575400000,
        'endDate': 1662746340000,
        'needRevision': true
      }
    ],
    'metadata': {
      'page': 0,
      'size': 2147483647,
      'totalItems': 1
    }
  }
},
{
  method: 'PUT',
  url: '/backend/product-external/api/products-v2/TOS-16005-02595/listing-update',
  body: {
    'quickEditRequests': [
      {
        'itemSku': 'DR6-44662-52294-00001',
        'prices': [
          {
            'id': null,
            'channelId': 'DEFAULT',
            'price': 3423,
            'salePrice': 3423,
            'discountAmount': null,
            'discountStartDate': null,
            'discountEndDate': null,
            'promotionName': null,
            'discountPercentage': 0
          }
        ],
        'deltaStock': 1,
        'status': 'TEASER',
        'wholesalePriceActivated': null,
        'off2OnActiveFlag': true,
        'synchronizeStock': false,
        'version': 7,
        'pickupPointCode': 'PP-3063106',
        'cncActivated': false,
        'fbbActivated': false
      }
    ]
  },
  response: {
    'success': true,
    'requestId': 'raghav.agarwal@gdn-commerce.com-693072726080295865',
    'errorCode': null,
    'errorMessage': null
  }
},
{
  method: 'GET',
  url: '/backend/product-external/api/ipr/suspension-in-progress',
  params: {
    businessPartnerCode: 'HUA-60027',
    page: 0,
    size: 10
  },
  response: {
    "success": true,
    "requestId": "56ed41d7-bd00-4c6a-b17c-42b8849ecb9f",
    "content": [{
      "id": "53792c57-3cb7-4ffe-a956-310c07bc20a1",
      "storeId": "10001",
      "createdDate": 1723535235551,
      "createdBy": "system",
      "updatedDate": 1723537662970,
      "updatedBy": "kishore.shiyam@gdn-commerce.com",
      "version": 9,
      "productCode": "MTA-50366202",
      "productSku": "MIE-70185-00022",
      "productName": "Max Variant Product",
      "brand": "Max",
      "brandCode": "BR-M036969-02081",
      "categoryCode": "AK-1000153",
      "categoryName": "Aksesoris Action Cam",
      "evidenceRequestedDate": 1722882600000,
      "evidenceRequestedBy": "navya",
      "state": "EVIDENCE_REQUESTED",
      "evidenceUrl": null,
      "evidenceFilePath": 'some path',
      "evidenceSubmittedNotes": null,
      "evidenceRequestedNotes": "note",
      "evidenceRequestedReasons": "reason",
      "pdpRedirectionUrl": "https://www.blibli.com/p/product-detail/ps--MIE-70185-00022",
      "productMainImage": "catalog-image/89/MTA-50366202/max_max_variant_product_full01_pfhhiskw.jpg"
    }],
    "metadata": {
        "page": 0,
        "size": 10,
        "totalItems": 200
    }
  }
}]