<template>
  <div class="timetype__wpr">
    <pre-order-info
      v-if="showPreOrderInfo"
      @closepreOrderInfo="togglePreOrderInfo"/>
    <div class="timetype__wpr_title">{{$t('add-new-product.choose-time-type')}}</div>
    <div class="timetype__wpr_info">
      {{$t('add-new-product.check-difference')}}
      <span class="timetype__wpr_info_link" @click="togglePreOrderInfo()">{{$t('add-new-product.here')}}</span>
    </div>
    <div class="timetype__wpr_options">
      <div class="option__days_weeks left__section">
        <div class="processing_time">
          <BliRadio v-model="selectedPreOrderOption" value="days" :disabled="disableProcesingTime" @update:modelValue="selectTimeOption('DAYS')">{{$t('add-new-product.need-more-time')}}</BliRadio>
        </div>
        <div v-if="selectedPreOrderOption === 'days'" class="option__days_weeks_values">
          <div class="process__field">
            <BliField prominence="secondary"
              class="process__field_input"
              size="medium"
              :clearable="false"
              :error="(!validator.isValid || !validator.isInRange)"
              :help-text-status="(!validator.isValid || !validator.isInRange) ? 'error': ''"
              :disabled="disableProcesingTime">
              <BliTextField type="number"
                v-model="weeksOrDaysCount"
                :placeholder="$t('add-new-product.process-time')"
                @keypress="checkAllowedKeys($event)"
                @keyup="updateValidationObj(weeksOrDaysCount)"/>
                <template #help-text>
                  <span v-if="!validator.isValid">{{$t('error-messages.must-be-filled')}}</span>
                  <span v-else-if="validator.preOrderType === 'DAYS'">{{$t('add-new-product.days-limit-error')}}</span>
                  <span v-else-if="validator.preOrderType === 'WEEK'">{{$t('add-new-product.weeks-limit-error')}}</span>
                </template>
            </BliField>
          </div>
          <div class="day__type_dropdown">
            <BliDropdown v-model="selectedDayTypeValue"
              :disabled="disableProcesingTime"
              @update:modelValue="selectDayType">
              <template #trigger>
                <BliDropdownTrigger prominence="secondary" v-model="selectedDayTypeText"
                  :error="!validator.isSelected"
                  :help-text-status="!validator.isSelected ? 'error' : ''">
                </BliDropdownTrigger>
              </template>
              <template #tray>
                <BliLists mandatory v-model="selectedDayTypeValue">
                  <BliList v-for="(item, index) in typeDropdownValues" :value="item.value" :key="index">
                    {{$t(item.text)}}
                  </BliList>
                </BliLists>
              </template>
            </BliDropdown>
          </div>
        </div>
      </div>
      <div class="option__days_weeks">
        <div class="processing_time">
          <BliRadio v-model="selectedPreOrderOption" value="date" @input="selectTimeOption('DATE')">{{$t('add-new-product.available-by')}}</BliRadio>
        </div>
        <div v-if="selectedPreOrderOption === 'date'">
          <BliDropdown v-model:active="showDatePicker" :auto-position="true" flexible-tray-width>
            <template #trigger>
              <BliDropdownTrigger placeholder="Select date" v-model="selectedDate"
                prominence="secondary" :error="!validator.isValid"
                :help-text-status="!validator.isValid ? 'error' : ''">
                <template #item-trailing>
                  <BliIconSiCalendar />
                </template>
                <template v-if="!validator.isValid" #help-text>
                  {{$t('error-messages.must-be-filled')}}
                </template>
              </BliDropdownTrigger>
            </template>
            <template #tray>
              <BliDatePicker @submit="updateValue"
                @reset="resetDate"
                :calendar-start-date="new Date(new Date().setDate(new Date().getDate()+1))"
                :calendar-end-date="new Date(new Date().setDate(new Date().getDate()+90))"
                :i18n="getLanguageKey === 'en' ? 'EN' : 'ID'">
              </BliDatePicker>
            </template>
          </BliDropdown>
        </div>
      </div>
    </div>
    <div v-if="!validator.isSelected" class="option__error">
      {{$t('add-new-product.select-one-type')}}
    </div>
    <div v-if="disableProcesingTime" class="timetype__wpr_banner">
      <BliBanner status="info" full-width>
          <div class="timetype__wpr_banner_text">
          {{$t('add-new-product.preorder_banner')}} 
          <span class="timetype__wpr_banner_view-details" @click="viewDetailsToScrollToPriceStock()">
            {{$t('product-listing.view_details')}}
          </span>
        </div>
      </BliBanner>
    </div>
  </div>
</template>

<script type="text/javascript" src="./js/pre-order.js"></script>

<style lang="scss" scoped>

.timetype__wpr {
  background-color: $silver-one;
  border-radius: 8px;
  &_title {
    padding: 16px 0px 8px 16px;
    @include font-semibold(2, 100)
  }
  &_info {
    border-bottom: 1px solid $light-border-grey;
    margin: 0 16px;
    padding-bottom: 16px;
    @include font-normal(-2, 100);
    color: $black-11;
    &_link {
      color: $cerulean-two;
      cursor: pointer;
    }
  }
  &_banner {
    padding: 0 16px 16px;
    &_text {
      @include font-normal(-2, 100);
      color: $gray-modal;
    }
    &_view-details {
      color: $blue-2;
      cursor: pointer;
    }
  }
  &_options {
    padding: 16px;
    display: flex;
    column-gap: 24px;
    @include font-normal(0, 100);
    .option__days_weeks {
      &_values {
        display: flex;
        justify-content: flex-start;
        padding-left: 28px;
        column-gap: 8px;
        .process__field {
          &_input {
            width: 270px;
          }
        }
        .day__type_dropdown {
          width: 100px;
        }
      }
    }
    .option__days_weeks.left__section {
      width: 404px;
    }
  }
  .option__error {
    padding: 0 0 20px 20px;
    @include font-blue3-normal(-2, 100);
    color: $red-1;
  }
}
</style>
