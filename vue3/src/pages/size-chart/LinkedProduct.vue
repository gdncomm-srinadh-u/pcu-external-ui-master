<template>
  <div id="linked-product">
    <linked-product :sizeChartId="sizeChartId" :businessPartnerCode="getBusinessPartner.businessPartnerCode"/>
  </div>
</template>

<style type="text/css" lang="scss" scoped>
</style>

<script>
import {mapState} from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'
import LinkedProduct from '@blibli/catalog.size-chart-ui-lib/dist/components/size-chart/LinkedProduct'

export default {
  props: ['sizeChartId'],
  computed: {
    ...mapState(useCommonStore, ['getBusinessPartner'])
  },
  components: {
    LinkedProduct
  }
}
</script>
