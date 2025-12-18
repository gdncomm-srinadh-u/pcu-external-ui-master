import validationObj from '@vue3/app-constants/validation-object'
export default {
  name: 'ProductShippingMobileView',
  data () {
    return {
      selectedLogisitcs: [],
      validator: JSON.parse(JSON.stringify(validationObj)),
      productDimensions: JSON.parse(JSON.stringify(validationObj.productDimension))
    }
  },
  created () {
    this.updateSelectedLogisitcs()
  },
  methods: {
    showProductShippingSection () {
      this.$emit('open-product-shipping-section')
    },
    updateSelectedLogisitcs () {
      this.selectedLogisitcs = this.validator.nonMandatoryFieldObj.shipping.productItemLogistics.filter(item => item.selected)
    }
  }
}
