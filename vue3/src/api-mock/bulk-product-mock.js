export default [{
  method: 'GET',
  url: '/backend/product-external/api/products-v2/ProductCreationUpload/bulk-process-listing',
  response: {
    status: 200,
    statusText: 'OK',
    'success': true,
    'requestId': 'karan.khanna@gdn-commerce.com--2123368982967709264',
    'content': [{
      'businessPartnerCode': 'HUA-60027',
      'bulkProcessCode': '8e7c88d0-7e15-4310-8b36-6d26e2f1e95d',
      'bulkProcessType': 'ProductCreationUpload',
      'uploadDate': '2022-06-23 08:51:08.085',
      'uploadedFileName': 'BulkkProductCreation.xlsx',
      'isProcessCompleted': 'true',
      'totalRowCountRequested': '100',
      'errorRowCount': '0',
      'successRowCount': '10',
      'processCompletionPercentage': '100.00',
      'status': 'SUCCESS', // failed, partial success, pending
      'user': 'karan',
      'errorFileLink': 'url',
      'estimatedCompletionTime': '1690439498592' // To be null until analysis is done
    }],
    'pageMetaData': {
      'pageNumber': 0,
      'pageSize': 50,
      'totalRecords': 1
    }
  }
}]