<template>
  <div id="sales-option" class="sales__option">
    <DlsDialogBox v-if="isDlsDialogBoxOpen" :dialogData="dialogData" @closeDialogBox="closeDialogBox"/>
    <div class="sales__heading"><BliIconSiStoreFavorite fill="rgba(0, 0, 0, 0.38)" height="24" width="24"/>{{$t('b2b.sales_option')}}</div>
    <div class="sales__option_toggle">
      <!-- Instore -->
      <div v-if="isInstoreSeller" class="sales__option_wrapper">
        <BliSwitch v-model="validator.instore" @update:modelValue="emitInstoreFlag"/>
        <span>{{$t('ra_product.instore_label')}}</span>
        <BliTooltip position="bottom-center">
          <template #label>
            <BliIconSiCircleInfo fill="rgba(0, 0, 0, 0.38)" height="21" width="21"/>
          </template>
          <template #content>
            {{$t('ra_product.instore_tooltip_sales_option')}}
          </template>
        </BliTooltip>
      </div>
      <!-- Instore -->
      <div class="sales__option_wrapper">
        <BliSwitch v-model="validator.b2cActivated" @update:modelValue="toggleBlibli" :disabled="disableB2c"/>
        <span>{{$t('b2b.blibli')}}</span>
        <BliTooltip position="bottom-center">
          <template #label>
            <BliIconSiCircleInfo fill="rgba(0, 0, 0, 0.38)" height="21" width="21"/>
          </template>
          <template #content>
            {{!isInstoreSeller ? $t('b2b.blibli_toggle') : $t('b2b.blibli_toggle_instore_case')}}
          </template>
        </BliTooltip>
      </div>
      <div v-if="isBfbSeller" class="sales__option_wrapper">
        <BliSwitch v-model="validator.b2bActivated" @update:modelValue="toggleB2b"/>
        <span>{{$t('b2b.blibli_for_business_toggle')}}</span>
        <BliTooltip position="bottom-center">
          <template #label>
            <BliIconSiCircleInfo fill="rgba(0, 0, 0, 0.38)" height="21" width="21"/>
          </template>
          <template #content>
            {{$t('b2b.blibli_for_business')}}
          </template>
        </BliTooltip>
      </div>
    </div>
  </div>
</template>

<script type="text/javascript" src="./js/sales-option.js"></script>

<style type="text/css" lang="scss" scoped>
.sales__option {
  background-color: $white;
  border: 1px solid $light-border-grey;
  border-radius: 16px;
  width: $pdp-new-width;
  padding: 24px;
  align-items: center;
  margin-bottom: 18px;
  .sales__heading {
    margin-bottom: 16px;
    @include font-semibold(2,100);
    display: flex;
    column-gap: 8px;
  }
  &_toggle {
    display: flex;
    column-gap: 80px;
    color: $breadcrumb-color;
    padding: 16px;
    background-color: $selected-background-color;
    border-radius: 8px;
  }
  &_wrapper {
    display: flex;
    @include font-semibold(-2, 100);
    color: $gray-modal;
    align-items: center;
    column-gap: 3px;
  }
}
</style>
