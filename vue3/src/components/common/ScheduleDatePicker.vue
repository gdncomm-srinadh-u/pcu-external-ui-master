<template>
  <BliTooltip position="bottom-center">
    <template #label>
      <BliDropdown class="schedule__date_picker"
        :float-parent-container="parentContainer"
        flexible-tray-width
        v-model:active="active"
        :auto-position="true"
        :disabled="isL5Disabled || isDistributionPP">
        <template #trigger>
          <BliDropdownTrigger
            prominence="secondary" size="small" help-text-status="error"
            v-model="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex][schedule][dateType]"
            :placeholder="label"
            :error="!!errorText"
            @blur="closeDatePicker">
            <template #item-trailing>
              <BliIconSiCalendar/>
            </template>
            <template #help-text v-if="!!errorText">
              {{ $t(errorText) }}
            </template>
          </BliDropdownTrigger>
        </template>
        <template #tray>
          <BliDatePicker
            v-if="active"
            :calendar-start-date="new Date()"
            :selected-start-date="selectedDate"
            :i18n="getLanguageKey === 'en' ? 'EN' : 'ID'"
            @submit="updateDateValue">
          </BliDatePicker>
        </template>
      </BliDropdown>
    </template>
    <template #content v-if="isDistributionPP">
      {{$t('ranch_market.schedules_disabled')}}
    </template>
  </BliTooltip>
</template>

<script type="text/javascript" src="./js/schedule-date-picker.js"></script>
