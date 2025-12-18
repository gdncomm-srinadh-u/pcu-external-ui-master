<template>
  <div id="product-qr-popup-step1" class="product__qr_type">
    <div class="product__qr_type_select"> {{$t('promote-store.select-method')}} </div>
    <div class="product__qr_type_option">
      <BliRadio
        v-for="(option, index) in options"
        v-model="bulkQr"
        :value="option.value"
        :key="index"
        @input="selectOption(option.value)">
        <div class="product__qr_type_label">
          {{$t(option.label)}}
          <div class="product__qr_type_desc">
            {{$t(option.description)}}
          </div>
        </div>
      </BliRadio>
    </div>
  </div>
</template>

<script src="./js/product-qr-popup-step1.js"> </script>

<style lang="scss" scoped>
.product__qr_type {
  &_select {
    @include font-semibold(-2, 100);
    color: $black-87;
  }
  &_option {
    display: flex;
  }
  &_label {
    @include font-normal(-2, 100);
    color: $black-87;
  }
  &_desc {
    @include font-normal(-4, 100);
    color: $black-11;
  }
}
</style>
