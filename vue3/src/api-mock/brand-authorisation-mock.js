export default [
  {
    method: 'POST',
    url: '/backend/product-external/api/brand-authorisation/filter/summary',
    params: {
      page: 0,
      size: 50
    },
    body: {
      'keyword': 'apple',
      'status': 'IN_REVIEW',
      'sortOrder': 'ASC',
    },
    response: {
      status: 200,
      statusText: 'OK',
      requestId: 'raghav.agarwal@gdn-commerce.com-693072726080295865',
      success: true,
      content: [{
        'id': 'ca15df53-37c6-45a2-a2c7-4edd752135e8',
        'brandName': 'Ceria Bolen Bandung',
        'brandCode': 'BR-1234',
        'authStartDate': 1720370288667,
        'authExpiryDate': 1720370288667,
        'reason': 'reject and revision reason',
        'status': 'IN_REVIEW'//IN_REVIEW, NEED_REVISION, ACTIVE, EXPIRED, REJECTED
      }, {
        'id': 'ca15df53-37c6-45a2-a2c7-4edd752135e8',
        'brandName': 'Ceria Bolen Bandung',
        'brandCode': 'BR-1234',
        'authStartDate': 1720370288667,
        'authExpiryDate': 1720370288667,
        'reason': 'reject and revision reason',
        'status': 'IN_REVIEW'//IN_REVIEW, NEED_REVISION, ACTIVE, EXPIRED, REJECTED
      }],
      metadata: {
        page: 0,
        size: 25,
        totalItems: 2790
      }
    }
  }, {
    method: 'GET',
    url: '/backend/product-external/api/brand-authorisation/valid-brand-request',
    params: {
      brandCode: '12355',
    },
    response: {
      status: 200,
      statusText: 'OK',
      requestId: 'raghav.agarwal@gdn-commerce.com-693072726080295865',
      success: false
    }
  },
  {
    method: 'POST',
    url: '/backend/product-internal/api/brandAuthorise/uploadBrandAuthDoc',
    params: {
      documentFileName: 'somepdf.pdf',
      brandCode: 'BRD-25048',
      sellerCode: 'EAL-14309'
    },
    body: {
      multipartFile: {}
    },
    response: {
      status: 200,
      statusText: 'OK',
      requestId: 'raghav.agarwal@gdn-commerce.com-693072726080295865',
      success: true,
      value : 'filepath.pdf'
    }
  },
  {
    method: 'POST',
    url: '/backend/product-external/api/brand-authorisation/sumbit-authorisation-request',
    body: {
      brandName: '',
      brandCode: '',
      authStartDate: 1720370288667,
      authExpiryDate: 1720370288667,
      iprRegistrationNumber: '',
      documentLinks: ''
    },
    response: {
      status: 200,
      statusText: 'OK',
      requestId: 'raghav.agarwal@gdn-commerce.com-693072726080295865',
      success: true
    }
  },
  {
    method: 'GET',
    url: '/backend/product-internal/api/brand-authorisation-wip/BR-1234/TET-12874/details',
    response: {
      "requestId": "1",
      "headers": null,
      "errorMessage": null,
      "errorCode": null,
      "success": true,
      "value": {
        "id": "6cd758bd-df06-4a34-b64e-5d4657189362",
        "storeId": "10001",
        "createdDate": 1726767361655,
        "createdBy": "vishnu.dangi",
        "updatedDate": 1726767361655,
        "updatedBy": "vishnu.dangi",
        "version": 0,
        "status": "IN_REVIEW",
        "brandName": "AutoUHORB",
        "iprRegistrationNumber": "ddsd-ddd-2334",
        "authStartDate": 1726590923752,
        "authExpireDate": 1727454923752,
        "documentList": [
          "sample1111_brand_auth.pdf"
        ]
      }
    }
  },
  {
    method: 'POST',
    url: '/backend/product-external/api/brand-authorisation-wip/update-authorisation-request',
    body: {
      brandName: '',
      brandCode: '',
      authStartDate: 1720370288667,
      authExpiryDate: 1720370288667,
      iprRegistrationNumber: '',
      documentLinks: ''
    },
    response: {
      "requestId": "1",
      "headers": null,
      "errorMessage": null,
      "errorCode": null,
      "success": true
    }
  }
]