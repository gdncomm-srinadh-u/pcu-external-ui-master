export default {
  globalProductScoringObj: {
    'MANDATORY_INFO_RULE': {
      fields: {'productName': '', 'brand': '', 'description': '', 'category': ''},
      functionName: 'calculateMandatoryAttrScoring',
      scoreValue: 0
    },
    'PRODUCT_TITLE_RULE': {
      fields: {'productName': '', brand: ''},
      functionName: 'calculateProductTitleScoring',
      scoreValue: 0
    },
    'DESCRIPTION_RULE': {
      fields: {'description': ''},
      functionName: 'calculateDescriptionScoring',
      scoreValue: 0
    },
    'RECOMMENDED_ATTRIBUTE_RULE': {
      fields: {'recommendedAttr': {}},
      functionName: 'calculateRecommendedAttrScoring',
      scoreValue: 0,
      attrCount: 0,
      allAttr: [],
      ignoreAttributeIds: []
    },
    'REMAINING_ATTRIBUTE_RULE': {
      fields: {'otherAttr': {}},
      functionName: 'calculateOtherAttrScoring',
      scoreValue: 0,
      attrCount: 0,
      allAttr: []
    },
    'USP_RULE': {
      fields: {'usp': ''},
      functionName: 'calculateUspScoring',
      scoreValue: 0
    },
    'VIDEO_URL_RULE': {
      fields: {'url': ''},
      functionName: 'calculateUrlScoring',
      scoreValue: 0
    },
    'IMAGE_RULE': {
      fields: {'images': {}},
      functionName: 'calculateImageScoring',
      scoreValue: 0
    },
    'VARIANT_CREATING_RULE': {
      fields: {'variantAttr': false},
      functionName: 'calculateVariantAttrScoring',
      scoreValue: 0,
      allAttr: []
    },
    'EAN_UPC_RULE': {
      fields: {'eanupc': {'validUpcCounter': 0, 'totalVariants': 0}},
      functionName: 'calculateEanupcScoring',
      scoreValue: 0
    },
    'COMMON_IMAGE_RULE': {
      fields: {'commonImages': {}},
      functionName: 'calculateCommonImageScoring',
      scoreValue: 0
    },
    'SINGLE_VARIANT_IMAGE_RULE': {
      fields: {'singleVariantImages': {}},
      functionName: 'calculateSingleVariantImageScoring',
      scoreValue: 0
    },
    'MULTI_VARIANT_IMAGE_RULE': {
      fields: {'multiVariantImages': {}},
      functionName: 'calculateMutliVariantImageScoring',
      scoreValue: 0
    }
  },
  isVariantAttrPresent: false,
  currentVariantIndex: 0,
  productScoringConsideredRules: {},
  totalProductScore: 0,
  scoringRulesOrder: [
    'MANDATORY_INFO_RULE',
    'RECOMMENDED_ATTRIBUTE_RULE',
    'PRODUCT_TITLE_RULE',
    'DESCRIPTION_RULE',
    'USP_RULE',
    'VARIANT_CREATING_RULE',
    'IMAGE_RULE',
    // includes images and url video
    'REMAINING_ATTRIBUTE_RULE'
    // includes other attributes and ean/upc
  ]
}
