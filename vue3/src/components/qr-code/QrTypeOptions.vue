<template>
  <div id="qr-type-options" class="store__qr_pickuppoint_type">
    <div
      v-for="(option, index) in options"
      :key="index"
      class="store__qr_pickuppoint_type_item">
      <BliRadio v-if="showOptionsBasedOnSwitch(option)"
        v-model="currentOption"
        :value="option.value"
        :disabled="option.value === 'ADD_TO_BAG' && !getBusinessPartner.company.cncActivated"
        :class="{'disabled': option.value === 'ADD_TO_BAG' && !getBusinessPartner.company.cncActivated}"
        @update:modelValue="selectOption(option.value)">
        <div class="store__qr_pickuppoint_type_item_option"
          :class="!isProductQr ? 'store__qr_pickuppoint_type_item_store' : 'store__qr_pickuppoint_type_item_product'">
          <div>
            <span v-html="$t(option.label)"></span>
            <BliTooltip v-if="option.tooltipText" position="left-middle" >
              <template #label>
                <BliIconSiCircleInfo fill="rgba(0, 0, 0, 0.38)" width="14" height="14"/>
              </template>
              <template #content v-if="getBusinessPartner.company.cncActivated">
                {{$t(option.tooltipText)}}
              </template>
            </BliTooltip>
          </div>
          <div class="store__qr_pickuppoint_type_item_option_desc">
            {{option.value === 'ADD_TO_BAG' && !getBusinessPartner.company.cncActivated ? $t(option.description_for_non_cnc_seller) : $t(option.description)}}
          </div>
        </div>
      </BliRadio>
      <BliDropdown v-if="isProductQr && !isBulkQr && getBusinessPartner.company.cncActivated && currentOption === option.value && option.value !== 'ADD_TO_BAG'"
        v-model="currentFulfillmentType" @update:modelValue="selectFulfillmentType()">
        <template #trigger>
          <BliDropdownTrigger :model-value="$t(currentFulfillmentType[0].label)" :label="$t('promote-store.fulfillment-type')" prominence="secondary">
          </BliDropdownTrigger>
        </template>
        <template #tray>
          <BliLists v-model="currentFulfillmentType">
            <BliList v-for="(fullfillmentType, i) in fullfillmentTypes"
              :key="i"
              :value="fullfillmentType"
            >
              {{$t(fullfillmentType.label)}}
            </BliList>
          </BliLists>
        </template>
      </BliDropdown>
    </div>
  </div>
</template>

<script type="text/javascript" src="./js/qr-type-options.js"></script>

<style lang="scss" scoped>
.store__qr_pickuppoint_type {
  display: flex;
  justify-content: space-evenly;
  border-radius: 8px;
  padding: 12px 16px;
  background-color: $selected-background-color;
  &_item {
    display: flex;
    flex-direction: column;
    &_option {
      display: flex;
      flex-direction: column;
      @include font-normal(-3, 100);
      &_desc {
        @include font-normal(-4, 100);
        color: $black-11;
      }
    }
    &_product {
      width: 160px;
    }
    &_store {
      width: 145px;
    }
  }
  .disabled {
    opacity: 0.5;
  }
}
</style>
