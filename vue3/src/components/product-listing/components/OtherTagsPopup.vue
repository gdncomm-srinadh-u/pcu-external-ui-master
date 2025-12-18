<template>
  <div class="othertags__wpr">
    <div class="tags_title">{{$t('product-listing.promo_bundling.other-active-tags')}}</div>
    <div class="tags_table">
      <div class="header">
        <span class="header__value">{{$t('product-listing.promo_bundling.info')}}</span>
      </div>
      <div class="tags" v-for="(label,index) in seeMorePromoLables" :key="index">
        {{$t(label['value'])}}
      </div>
    </div>
  </div>
</template>

<script type="text/javascript" src="./js/other-tags-popup.js"></script>

<style lang="scss" scoped>
.othertags__wpr {
  width: 288px;
  background-color: $white;
  z-index: 1;
  box-shadow: 0 0 16px -4px $black-12;
  border-radius: 8px;
  .tags_title {
    @include font-semibold(2, 100);
    padding: 20px;
  }
  .tags_table {
    border: 1px solid $black-12;
    width: 240px;
    border-radius: 8px;
    margin: 0px 0px 20px 20px;
    .header {
      border-bottom: 1px solid $black-12;
      padding: 10px;
      &__value {
        @include font-normal(-2, 100);
        color: $black-11;
      }
    }
    .tags {
      border-bottom: 1px solid $black-12;
      padding: 10px;
      @include font-normal(-2, 100);
      &:last-child {
        border-bottom: unset;
      }
    }
  }
}
</style>
