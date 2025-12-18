<template>
  <div id="bulk-update-section" class="bulk__update_section">
    <other-market-place-onboarding-popup v-if="openOtherMarketplaceOnboardingPopup" @close-other-marketplace-onboarding-popup="toggleOtherMarketplaceOnboardingPopup"/>
    <div class="bulk__update_container">
      <BliBanner v-if="isFileInProgress" full-width class="info__ticker">
          {{$t('add-bulk-product.one-file-in-progress')}}
      </BliBanner>
      <div class="bulk__update_options">
        <div class="bulk__update_heading">{{$t('product-listing.bulk_update.radio_heading')}}</div>
        <div class="bulk__update_list">
          <div v-for="(item, index) in getUpdatedOptions(bulkUpdateOptions)" :key="index">
            <BliRadio v-if="!item.isDisabled" v-model="selectedValue" :value="item.value" @update:modelValue="changeBulkOption()">
              {{$t(item.text)}}
              <div v-if="item.text === 'product-listing.regular'" class="show__on_hover">
                <div v-for="(priceItem, index) in priceEditableInfoList" :key="index" class="show__on_hover_item">
                  <label :for="priceItem.name">{{ priceItem.name }}</label>
                  <BliBadge v-if="priceItem.isEditable" color="green" prominence="secondary">{{ $t('product-listing.bulk_update.editable') }}</BliBadge>
                </div>
              </div>
              <div v-if="item.text === 'product-listing.delete'" class="show__on_hover">
                <div v-for="(deleteItem, index) in deleteEditableInfoList" :key="index" class="show__on_hover_item">
                  <label :for="deleteItem.name">{{ deleteItem.name }}</label>
                  <BliBadge v-if="deleteItem.isEditable" color="green" prominence="secondary">{{ $t('product-listing.bulk_update.editable') }}</BliBadge>
                </div>
              </div>
              <div v-if="item.text === 'product-listing.basic-info'" class="show__on_hover">
                <div v-for="(basicInfoItem, index) in basicInfoEditableInfoList" :key="index" class="show__on_hover_item">
                  <label :for="basicInfoItem.name">{{ $t(`bulk_update.${basicInfoItem.name}`) }}</label>
                  <BliBadge v-if="basicInfoItem.isEditable" color="green" prominence="secondary">{{ $t('product-listing.bulk_update.editable') }}</BliBadge>
                </div>
              </div>
            </BliRadio>
          </div>
        </div>
      </div>
      <div class="bulk__uploader">
        <div class="bulk__uploader_heading">{{$t('add-bulk-product.upload-excel-file')}}
          <span class="asterisk">*</span>
        </div>
        <BliUploader
          prominence="secondary"
          size="small"
          drag-and-drop
          :accept="selectedValue === 'basicInfo' ? '.xlsx' : '.xls, .xlsx'"
          ref="uploader"
          class="bulk__uploader_container"
          :disabled="isFileInProgress"
          :placeholder="$t('product-listing.bulk_update.uploader_placeholder')"
          :help-text-status="showExcelFileError ? 'error' : ''"
          :uploaderStates="states"
          @change="uploadFile($event)"
          @remove="deleteFile()">
          <template #help-text>
            <span v-if="showExcelFileError && !isFileSizeValid">
              {{$t('product-listing.bulk_update.file_size_error')}}
            </span>
            <span v-else>
              {{selectedValue === 'basicInfo' ? $t('product-listing.bulk_update.uploader_label_basic_info') : $t('product-listing.bulk_update.uploader_label')}}
            </span>
          </template>
        </BliUploader>
      </div>
      <div class="bulk__update_footer">
        <BliButton :disabled="!file.name || isFileInProgress" @click="checkBulkUpdateStatus(); isSubmitBtnClick = true">
          {{ $t('product-listing.bulk_update.submit') }}</BliButton>
      </div>
    </div>
    <RightPanelSectionTicker />
  </div>
</template>
<script src="./js/bulk-update-section.js"></script>

<style type="text/css" lang="scss" scoped>
.bulk__update_section {
  display: flex;
  column-gap: 16px;
  .bulk__update_container {
    width: 897px;
    border-radius: 8px;
    border: 1px solid $light-border-grey;
    padding: 16px 24px;
    .info__ticker {
      margin-bottom: 8px;
    }
    .bulk__update_options {
      display: flex;
      column-gap: 24px;
      .bulk__update_list {
        display: flex;
        column-gap: 8px;
      }
      .bulk__update_heading {
        @include font-semibold(0, 100);
        width: 235px;
        display: flex;
        align-items: center;
      }
    }
    .bulk__uploader {
      display: flex;
      column-gap: 24px;
      margin-top: 24px;
      @include font-normal(0, 100);
      &_heading {
        @include font-semibold(0, 100);
        width: 235px;
        .asterisk {
          color: $red;
        }
      }
      &_container {
        width: 581px;
      }
    }
  }
  .bulk__update_footer {
    margin-top: 24px;
    display: flex;
    flex-direction: row-reverse;
  }
  .show__on_hover {
    display: none;
    row-gap: 8px;
    @include font-normal(-2, 100);
    &_item {
      display: flex;
      justify-content: space-between;
    }
  }
  .blu-radio:hover .show__on_hover:has(div) {
    display: flex;
    flex-direction: column;
    position: absolute;
    z-index: 5;
    margin-top: 10px;
    box-shadow: 0 0 16px -4px $black-12;
    border-radius: 8px;
    width: 232px;
    background: $white;
    padding: 16px;
  }
}
</style>
