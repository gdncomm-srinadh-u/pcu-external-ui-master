<template>
  <div id="size-chart" class="dls__container">
    <size-chart :pageName="'listing'" :sizeChartCode="sizeChartCode" :lang="getLanguageKey" :businessPartnerCode="getBusinessPartner.businessPartnerCode"
      :sizeAttrFilterSize="getFeatureSwitchData.fetchSizeAttributeSize || '100'"/>
  </div>
</template>

<style type="text/css" lang="scss" scoped>
</style>

<script src="./js/size-chart.js"></script>
