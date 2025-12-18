<template>
  <div 
     id="product-status-label"
     class="product__status_label">
    <div 
      v-if="isAnyChannelWithStatus('buyable') || isAnyChannelWithStatus('teaser')"
      class="product__status_label_row">
      <BliBadge color="gray">
        {{ isAnyChannelWithStatus('teaser') ? $t('product-detail.teaser') : $t('product-detail.b2b') }}
      </BliBadge>
      {{ $t("ra_product.for") }}
    </div>
    <BliBadge
      v-if="!(checkChannelStatus('DEFAULT', 'offline') && (isAnyChannelWithStatus('buyable') || isAnyChannelWithStatus('teaser')))"
      :color="isChannelActive('DEFAULT') ? 'green' : 'gray'"
      prominence="secondary">
      <template #item-leading>
        <BliIconSiCircleCheck v-if="isChannelActive('DEFAULT')" />
        <BliIconSiCircleCross v-else />
      </template>
      {{ $t("product-listing.online_delivery") }}
    </BliBadge>
    <BliBadge
      v-if="cncVisible && !(checkChannelStatus('CNC', 'offline') && (isAnyChannelWithStatus('buyable') || isAnyChannelWithStatus('teaser')))"
      :color="isChannelActive('CNC') ? 'green' : 'gray'"
      prominence="secondary"
    >
      <template #item-leading>
        <BliIconSiCircleCheck v-if="isChannelActive('CNC')" />
        <BliIconSiCircleCross v-else/>
      </template>
      {{ $t("ra_product.cnc_heading") }}
    </BliBadge>
  </div>
</template>
  
<script src="./js/product-status-label.js"></script>
    
<style lang="scss" scoped>
@import "@/assets/css/sass/main.scss";
.product__status_label {
  display: flex;
  align-items: baseline;
  flex-direction: column;
  gap: 7px;
  @include font-semibold(-4, 100);
  color: $gray-1;
  &_row {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
}
</style>