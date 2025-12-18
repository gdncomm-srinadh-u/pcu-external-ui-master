<template>
  <div class="bulk__upload" id="bulk-upload-section">
    <other-market-place-onboarding-popup v-if="openOtherMarketplaceOnboardingPopup" @close-other-marketplace-onboarding-popup="toggleOtherMarketplaceOnboardingPopup"/>
    <seller-penalty-banner v-if="isSellerHavingPenalty" class="bulk__upload_penalty_banner"/>
    <div class="bulk__upload_sections">
      <dialog-box
        v-if="showFileInvalidPopup"
        :dialogBox="dialogData"/>
      <bulk-error-popup v-if="showErrorPopup && invalidErrorRowColumnsMap.length" :invalidErrorRowColumnsMap="invalidErrorRowColumnsMap"
        @toggle-error-modal="toggleErrorModal"/>
      <BliBanner v-if="isBulkUploadInProgress" class="bulk__upload_sections_banner" full-width>
        {{$t('add-bulk-product.one-file-in-progress')}}
      </BliBanner>
      <BliBanner class="bulk__upload_sections_banner" full-width>
        {{$t('bulk_product.latest_template')}}
        <a @click="redirectToDownloadTemplateTab">{{$t('bulk_product.download_latest_template')}}</a>
      </BliBanner>
      <div class="uploader">
        <div class="field__name">{{$t('add-bulk-product.upload-excel-file')}}<span class="asterisk">*</span></div>
        <div class="upload__file">
          <BliUploader
            prominence="secondary"
            size="small"
            accept=".xlsx, .xlsm"
            drag-and-drop
            :placeholder="$t('ra_product.upload_text')"
            :file="excelUploader"
            :disabled="isBulkUploadInProgress || isSellerHavingPenalty"
            :uploaderStates="states"
            :help-text-status="invalidExcelFileErrorMessage ? 'error' : ''"
            @change="chooseFile($event)"
            @remove="removeExcelFile"
            @reloadUpload="chooseFile($event)">
            <template #help-text>
              <div v-if="invalidExcelFileErrorMessage">
                {{$t(`bulk_validation.${invalidExcelFileErrorMessage}`)}}
                <span v-if="invalidErrorRowColumnsMap.length" class="view__error_details" @click="toggleErrorModal">
                  {{$t('bulk_validation.view_error_details')}}
                </span>
              </div>
              <div v-else>{{$t('add-bulk-product.format-excel')}}</div>
            </template>
          </BliUploader>
        </div>
      </div>
      <div class="bulk__upload_sections_upload_image uploader">
        <div class="field__name">{{$t('add-bulk-product.upload-image')}}<span class="asterisk">*</span>
          <div class="below_text">{{$t('add-bulk-product.upload-image-text')}}
            <span class="max_photos">({{$t('add-bulk-product.upload-image-max-8')}}).</span>
          </div>
        </div>
        <div class="upload__file">
          <BliUploader
            multiple
            drag-and-drop
            ref="uploader"
            prominence="secondary"
            size="small"
            accept=".zip"
            :placeholder="$t('ra_product.upload_photo')"
            :file="uploader"
            :uploaderStates="imageUploaderStates"
            :help-text-status="showZipFileError ? 'error' : ''"
            :disabled="isBulkUploadInProgress || isSellerHavingPenalty"
            @change="chooseZipFile($event)"
            @remove="deleteZipFile">
            <template #help-text>
              <div v-if="showZipFileError">{{$t('add-bulk-product.max-file-size')}}</div>
              <div v-else>{{$t('add-bulk-product.format-zip')}}</div>
            </template>
          </BliUploader>
        </div>
      </div>
      <div class="bulk__upload_submit">
        <BliButton class="size" @click="uploadBulkUnifiedTemplate()" :disabled="file.name===null">
          {{$t('add-bulk-product.submit')}}
        </BliButton>
      </div>
    </div>
  </div>
</template>

<script type="text/javascript" src="./js/bulk-upload-section.js"></script>

<style lang="scss" scoped>
.bulk__upload {
  &_penalty_banner {
    margin-bottom: 16px;
  }
  .info__ticker {
    margin: 16px 24px 0 24px;
    width: 500px;
  }
  &_sections {
    width: 897px;
    border-radius: 8px;
    border: 1px solid $light-border-grey;
    padding-bottom: 16px;
    &_banner {
      max-width: 864px;
      margin: 16px;
    }
    .uploader {
      display: flex;
      column-gap: 16px;
      margin: 24px 0 0 24px;
    }
    .field__name {
      width: 251px;
      @include font-semibold(0,100);
    }
    .upload__file {
      width: 581px;
      @include font-normal(-2, 100);
    }
    &_upload_image {
      .upload__file {
        .blu-uploader .blu-uploader__area .multiple-input {
          resize: none;
          height: 64px;
          border: 1px dashed $light-border-grey;
          overflow: unset;
          padding: unset;
        }
        .b-drag-drop .blu-uploader__area .multiple-input__file-image {
          height: 35px;
          background-size: 24px;
        }
      }
      .below_text {
        margin-top: 8px;
        @include font-normal(-2,100);
        max-width: 251px;
        color: $black-11;
      }
      .max_photos {
        @include font-bold(-2,100);
        color: $black-11;
      }
    }
    .bulk__upload_submit {
      margin: 40px 24px 0 0;
      text-align: right;
      .size {
        width: 186px;
      }
    }
  }
}
.asterisk {
  color: $red;
}
.view__error_details {
  @include font-semibold(-2,100);
  color: $blue-2;
  cursor: pointer;
}
</style>
