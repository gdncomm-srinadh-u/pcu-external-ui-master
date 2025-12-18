<template>
  <div id="store-qr-popup-step1">
    <qr-type-options
      :isProductQr="false"
      :options="pickupPointOptions"
      :selectedOption="selectedPickupPointType"
      @selectOption="selectPickupPointType"/>
    <qr-pickup-point
      v-if="selectedPickupPointType === 'SPECIFIC'"
      :selectedPickupPointsObj="selectedPickupPointsObj"
      :selectedFilters="selectedFilters"
      :pickupPointApiSuccess="pickupPointApiSuccess"
      @fetchStoreQrList="getPickupPointDetails"
      @selectedPickupPoints="selectedPickupPoints" />
  </div>
</template>

<script type="text/javascript" src="./js/store-qr-popup-step1.js"></script>

<style lang="scss" scoped>
</style>
