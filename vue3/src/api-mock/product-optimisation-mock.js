export default [
  {
    method: 'POST',
    url: '/backend/product-external/api/product-optimisation/filter',
    params: {
      page: 0,
      size: 50
    },
    body: {
      'keyword': '',
      'category': ''
    },
    response: {
      status: 200,
      statusText: 'OK',
      "requestId": "raghav.agarwal@gdn-commerce.com-693072726080295865",
      "success": true,
      "content": [{
        "productSku": "TOQ-15779-07778",
        "productName": "product optimise test",
        "image": "url",
        "productScore": 20,
        "sellerCode": "MIE-70185",
        "suggestedDate": 1729836876000,
        "categoryCode": "c1",
        "categoryName": "c1name",
        "suggestions": [
            {
              "impact" : "Visibility",
              "suggestionType": "Specification Update",
              "suggestion_metadata": [
                  "Memory,RAM,Graphics"
              ],
              "feedbackType": false
            },
            {
              "impact" : "Visibility",
              "suggestionType": "Description Update",
              "suggestion_metadata": [
                  
              ],
              "feedbackType": false
            }
        ]
      }],
      "metadata": {
        "page": 0,
        "size": 50,
        "totalItems": 100
      }
    }
  },
  {
    method: 'GET',
    url: '/backend/product-external/api/product-optimisation/product-counts',
    response: {
      "errorMessage": "",
      "errorCode": "",
      "success": true,
      "businessPartnerCode": "MIE-70185",
      value: {
        "productCount": 12
      }
    }
  },
  {
    method: 'POST',
    url: '/backend/product-external/api/product-optimisation/update-status',
    body: {
      "productSku":"TOQ-15779-07778",
      "viewed" : true,
      "fieldsEdited":[]
    },
    response: {
      "errorMessage": "",
      "errorCode": "",
      "success": true,
      "businessPartnerCode": "MIE-70185",
      "productCount": 12
    }
  },
  {
    method: 'GET',
    url: '/backend/product-external/api/product-optimisation/suggestion-details',
    params: {
      "productSku":"TOQ-15779-07778"
    },
    response: {
      "errorMessage": "",
      "errorCode": "",
      "success": true,
      "content": [{
        "impact" : "Visibility",
        "suggestionType": "Complete product information",
        "suggestionMetadata": ["Memory,RAM,Graphics"],
        "feedbackType": true //boolean field
      }]
    }
  },
  {
    method: 'POST',
    url: '/backend/product-external/api/product-optimisation/feedback',
    payload: {
      "productSku": "",                          
      "sellerCode": "",                           
      "suggestionFeedback": [              
        {
            "suggestionName" : "",          
            "feedbackType": true,
            "notes": "" 
        }
      ]
    },
    response: {
      "errorMessage": "",
      "errorCode": "",
      "success": true
    }
  }
] 
