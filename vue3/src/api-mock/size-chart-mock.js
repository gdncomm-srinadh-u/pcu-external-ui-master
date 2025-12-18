export default [
  {
    method: 'POST',
    url: '/backend/master/api/size-chart/filter',
    params: {
      page: 0,
      size: 50
    },
    body: {
      "sizeChartName": "t-shirt",
      "brandCode": "BR-00001",
      "sizeAttributeCode": "ATR-00001",
      "businessPartnerCodes": ["MIE-70185"]
    },
    response: {
      status: 200,
      statusText: 'OK',
      "requestId": "raghav.agarwal@gdn-commerce.com-693072726080295865",
      "success": true,
      "content": [
        {
          "updatedDate": 1718087783682,
          "updatedBy": "s", 
          "markForDelete": false,
          "sizeChartName": "size-chart-test",
          "sizeChartCode": "SIZ-000016",
          "sizeAttributeName": "Ukuran",
          "sizeAttributeCode": "UK-M000304",
          "brandName": "H&M",
          "brandCode": "BR-M036969-07635"
        }
      ],
      "pageMetaData": {
        "pageSize": 20,
        "pageNumber": 0,
        "totalRecords": 1
      }
    }
  }
]