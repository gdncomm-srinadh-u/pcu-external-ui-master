<template>
  <div class="tooltip__text">
    <div v-if="showLoader">
      <section-loader></section-loader>
    </div>
    <div v-else>
      <div>
        {{promoDetails.type === 'upcoming' ? $t('product-listing.upcoming-promo-info') : $t('product-listing.active-promo-info')}}</div>
      <div class="tooltip__text_promoname">
        {{$t('product-listing.promo-period')}}  "{{promoDetails.promoSkuDetail.promoAdjustment.promoAdjustmentName}}"
      </div>
      <div class="gridlist grid-direction-row">
        <div class="gridlist__col_md_6">
          <div class="tooltip__text_promodate">{{$t('product-listing.start-date')}}</div>
          <div class="tooltip__text_promodate">{{$t('product-listing.end-date')}}</div>
        </div>
        <div class="gridlist__col_md_6">
          <div class="tooltip__text_promodate">
            {{formatDate(promoDetails.promoSkuDetail.promoAdjustment.startDate)}}
          </div>
          <div class="tooltip__text_promodate">
            {{formatDate(promoDetails.promoSkuDetail.promoAdjustment.endDate)}}
          </div>
        </div>
      </div>
      <div class="tooltip__text_promoname">
        <span v-if="promoDetails.type === 'upcoming'">{{$t('product-listing.upcoming-selling-price')}}</span>
        <span v-else>{{$t('product-listing.current-selling-price')}}</span>
      </div>
      <div class="gridlist grid-direction-row">
        <div class="gridlist__col_md_6">
          <div class="tooltip__text_promodate">{{$t('product-listing.discount')}}</div>
          <div class="tooltip__text_promodate">{{$t('product-listing.price')}}</div>
        </div>
        <div class="gridlist__col_md_6">
          <div class="tooltip__text_promodate">
            {{promoDetails.promoSkuDetail.priceDiscountPercentage}}%</div>
          <div class="tooltip__text_promodate">
            {{promoDetails.promoSkuDetail.discountPrice}}
          </div>
        </div>
      </div>
      <div class="tooltip__text_warning">
        {{(promoDetails.type === 'upcoming') ? $t('product-listing.promo-warning-upcoming') : $t('product-listing.promo-warning-active')}}
      </div>
      <div class="promo__link">
        <a target="_blank" aria-label="promo-detail Url" :href="promoDetails.promoSkuDetail.detailUrl" rel="noopener noreferrer">
          {{$t('product-listing.view-edit-promo')}}
        </a>
      </div>
    </div>
  </div>
</template>

<script src="./js/promo-details.js"></script>

<style lang="scss" scoped>
  @import '@/assets/css/sass/components/_grid.scss';
    .tooltip {
      cursor: pointer;
      position: relative;
    }
     .tooltip__text {
      opacity: 0;
      position: absolute;
      width: 260px;
      transform: translate(0, 10px);
      border-radius: 4px;
      border: 1px transparent;
      padding: 10px 14px;
      z-index: 1000;
      display: block;
      background-color: $white;
      right: -90px;
      @include font-normal(-4, 100);
      color: $black;
      box-shadow: 0 6px 12px rgba(0,0,0,.175);
      &_promoname {
        padding: 14px 0;
        @include font-bold(-4, 100);
      }
      &_promodate {
        padding: 4px 0;
        @include font-normal(-4, 100);
      }
      &_warning {
        padding-top: 15px;
        color: $silver-thirteen;
      }
      .promo__link {
        margin-top: 6px;
        cursor: pointer;
        a {
          color: $cerulean;
        }
      }
    }
    .tooltip__text::after {
      content: "";
      position: absolute;
      border-style: solid;
      top: -20px;
      left: 50%;
      border-width: 10px 10px 10px 10px;
      border-color: transparent transparent $white transparent;
    }
</style>
