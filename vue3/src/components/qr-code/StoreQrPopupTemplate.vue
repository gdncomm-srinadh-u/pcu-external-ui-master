<template>
  <div id="store-qr-popup-template" class="store__qr_popup_template">
    <div class="store__qr_popup_template_options">
      <div class="store__qr_popup_template_options_label">
        {{$t('promote-store.size')}}
      </div>
      <div class="store__qr_popup_template_options_sizes">
        <BliRadio
          v-for="(size, index) in sizes"
          v-model="qrData.selectedSize"
          :value="size.value"
          :key="index"
          @update:modelValue="selectOption('SIZE')">
          <div class="store__qr_popup_template_options_sizes_text radio_label">
            {{$t(size.label)}}
          </div>
        </BliRadio>
      </div>
      <div v-if="getDisplayModes.length" class="store__qr_popup_template_options_label">
        {{$t('promote-store.display')}}
      </div>
      <div v-if="getDisplayModes.length" class="store__qr_popup_template_options_display" >
        <BliRadio
          v-for="(displayMode, index) in getDisplayModes"
          v-model="qrData.selectedDisplayMode"
          :value="displayMode.value"
          :key="index"
          @update:modelValue="selectOption()">
          <div class="store__qr_popup_template_options_display_text radio_label">
            {{$t(displayMode.label)}}
          </div>
        </BliRadio>
      </div>
      <div v-if="getQrsPerPage.length" class="store__qr_popup_template_options_label">
        {{$t('promote-store.qr-code-per-sheet')}}
      </div>
      <div v-if="getQrsPerPage.length" class="store__qr_popup_template_options_qr" :class="{'store__qr_popup_template_options_qr_three_child': getQrsPerPage.length === 3}">
        <BliRadio
          v-for="(qr, index) in getQrsPerPage"
          v-model="qrData.selectedPerPage"
          :value="qr.value"
          :key="index"
          @update:modelValue="selectOption()">
          <div class="store__qr_popup_template_options_qr_text radio_label">
            {{$t(qr.label)}}
          </div>
        </BliRadio>
      </div>
    </div>
    <div>
      <img class="store__qr_popup_template_img" :src="getImageSrc" alt="QR image">
    </div>
  </div>
</template>

<script type="text/javascript" src="./js/store-qr-popup-template.js"></script>

<style lang="scss" scoped>
.store__qr_popup_template {
  display: flex;
  justify-content: space-between;
  min-height: 260px;
  &_img {
      width: 194px;
      height: auto;
  }
  &_options {
    display: flex;
    flex-direction: column;
    @include font-semibold(0, 100);
    &_sizes {
      display: flex;
      flex-direction: column;
      margin-bottom: 4px;
      &_text {
        @include font-blue3-normal(0, 100);
        color: $black-60;
      }
    }
    &_display {
      display: flex;
      gap: 20px;
      margin-bottom: 4px;
      &_text {
        @include font-blue3-normal(0, 100);
        color: $black-60;
      }
    }
    &_qr {
      display: flex;
      width: 250px;
      gap: 80px;
      margin-bottom: 4px;
      &_text {
        @include font-blue3-normal(0, 100);
        color: $black-60;
      }
    }
    &_qr_three_child {
      gap: 24px;
    }
  }
  .blu-radio {
    margin: 4px 3px;
  }
}
</style>
