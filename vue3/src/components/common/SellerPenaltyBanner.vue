<template>
  <BliBanner id="seller-penalty-banner" status="alert" full-width class="dls__container seller-penalty-banner">
    {{ getLanguageKey === 'en' ? getSellerPenaltyData.tickerDescription?.en : getSellerPenaltyData.tickerDescription?.id }}
    <span class="seller-penalty-banner__link" @click="navigateToPenaltyPage()">
      {{ getLanguageKey === 'en' ? getSellerPenaltyData.tickerAction?.en : getSellerPenaltyData.tickerAction?.id }}
    </span>
  </BliBanner>
</template>

<script src="./js/seller-penalty-banner.js"></script>
<style type="text/css" lang="scss" scoped>
.seller-penalty-banner {
  &__link {
    cursor: pointer;
    color: $blue-2;
  }
}
</style>