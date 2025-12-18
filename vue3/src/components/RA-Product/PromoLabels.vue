<template>
  <div class="promo__wpr">
    <div v-if="itemPickupointMap" class="promo__labels" @click="sendPromoData">
      <span class="promo">
        <span v-if="getPromoType()" class="promo__icon">
          <BliIconSiDiscount fill="rgba(0, 109, 234, 1)" width="12" height="12"/>
        </span>
        <span v-if="getPromoType() === 'ongoing_registed_promo'">
          {{$t('campaign_promo.ongoing-upcoming-promo-details')}}
        </span>
        <span v-else-if="getPromoType() === 'ongoing_promo'">
          {{$t('campaign_promo.ongoing-promo-details')}}
        </span>
        <span v-else-if="getPromoType() === 'registered_promo'">
          {{$t('campaign_promo.upcoming-promo-details')}}
        </span>
      </span>
    </div>
  </div>
</template>

<script src="./js/promo-labels.js"></script>

<style lang="scss" scoped>
.promo__wpr {
  .promo__labels {
    @include font-normal(-4, 100);
    color: $blue-2;
    margin: 9px 0;
    .promo {
      display: flex;
      justify-content: flex-start;
      cursor: pointer;
      &__icon {
        margin: 0 2px 0 0;
      }
    }
  }
}
</style>
