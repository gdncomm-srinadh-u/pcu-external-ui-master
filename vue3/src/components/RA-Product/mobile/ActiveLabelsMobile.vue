<template>
  <div id="active-promo-labels">
    <BliModal max-width :active="visibleModal" position="bottom" class="active__promo_labels">
      <BliModalHeader @close="closeActiveLabelsPopup">
        <template #title>
          {{$t('ra_product.active_tags')}}
        </template>
      </BliModalHeader>
      <BliModalBody>
        <div class="active__promo_labels_header gridlist">
          <div class="names gridlist__col_md_4">{{$t('ra_product.tag_name')}}</div>
          <div class="names gridlist__col_md_8">{{$t('wholesale-section.status')}}</div>
        </div>
        <div v-for="(info, index) in labelsData" :key="index" class="active__promo_labels_values gridlist">
          <div class="text gridlist__col_md_4">{{$t(info.labelText)}}</div>
          <div class="text gridlist__col_md_8">{{$t(info.helperText)}}</div>
        </div>
      </BliModalBody>
    </BliModal>
  </div>
</template>

<script type="text/javascript" src="../js/mobile/active-labels-mobile.js"/>

<style lang="scss" scoped>
@import '@/assets/css/sass/components/_grid.scss';
.active__promo_labels {
  &_header {
    @include font-normal(-2, 100);
    color: $black-11;
    border-bottom: 1px solid $neutral-grey;
    .names {
      margin-bottom: 12px;
    }
  }
  &_values {
    @include font-normal(-2, 100);
    color: $sticky-tab-color;
    border-bottom: 1px solid $neutral-grey;
    &:last-child {
      border-bottom: unset;
    }
    .text {
      margin: 12px 0;
    }
  }
}
</style>
