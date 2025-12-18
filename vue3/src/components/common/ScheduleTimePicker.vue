<template>
  <BliTooltip position="bottom-center">
    <template #label>
      <BliTimePicker class="schedule__time">
        <BliDropdown class="schedule__time_picker"
          :float-parent-container="parentContainer"
          has-no-padding
          flexible-tray-width
          v-model:active="active"
          :auto-position="true"
          v-model="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex][schedule][timeType]"
          @input="updateTimeValue">
          <template #trigger>
            <BliTimePickerTrigger
              size="small" prominence="secondary" help-text-status="error"
              v-model="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex][schedule][timeType]"
              :placeholder="label"
              :disabled="isL5Disabled || isDistributionPP"
              :error="!!errorText"
              @blur="closeTimePicker"
              @keydown.enter="closeTimePicker">
              <template #help-text v-if="!!errorText">
                {{ $t(errorText) }}
              </template>
            </BliTimePickerTrigger>
          </template>
          <template #tray>
            <BliTimePickerTray
              v-if="active"
              v-model="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex][schedule][timeType]"
              @click="updateTimeValue"/>
          </template>
        </BliDropdown>
      </BliTimePicker>
    </template>
    <template #content v-if="isDistributionPP">
      {{$t('ranch_market.schedules_disabled')}}
    </template>
  </BliTooltip>
</template>

<script type="text/javascript" src="./js/schedule-time-picker.js"></script>

<style lang="scss" scoped>
.schedule__time {
  display: flex;
}
</style>
