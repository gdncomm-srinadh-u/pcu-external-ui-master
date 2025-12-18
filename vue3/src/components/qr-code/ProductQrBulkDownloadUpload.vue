<template>
  <div id="product-qr-bulk-download-upload" class="product__qr_bulk">
    <div class="product__qr_bulk_template">
      <div class="product__qr_bulk_template_left">
        {{$t('promote-store.product-qr-bulk-download-template')}}
      </div>
      <div class="product__qr_bulk_template_download_right">
        <a
          :href="downloadFile()"
          download
          rel="noopener noreferrer"
          target="_blank">
          <div class="product__qr_bulk_template_download_right_icon">
            <BliIconSiDownload height="18" fill="#006DEA"/>
            <div>
              {{ $t(productQrDownloadTemplate[`${selectedProductQrType}`].text) }}
            </div>
          </div>
        </a>
      </div>
    </div>
    <div class="product__qr_bulk_template">
      <div class="product__qr_bulk_template_left">
        {{$t('promote-store.product-qr-bulk-upload-file')}}
      </div>
      <div class="product__qr_bulk_template_upload_right">
        <BliUploader
          prominence="secondary"
          :dragAndDrop="true"
          accept=".xls, .xlsx"
          size="small"
          :key="refreshUploader"
          :help-text-status="showExcelFileError || showExcelFileMaxSizeError ? 'error' : ''"
          @change="uploadFile"
          @remove="deleteFile()"
        >
          <template #help-text>
            {{ showExcelFileMaxSizeError ? $t('promote-store.product-qr-bulk-uploader-error-label') : $t('promote-store.product-qr-bulk-uploader-label') }}
          </template>
        </BliUploader>
      </div>
    </div>
  </div>
</template>

<script src="./js/product-qr-bulk-download-upload.js"></script>

<style lang="scss" scoped>
.product__qr_bulk {
  &_template {
    display: flex;
    margin: 16px 0;
    &_left {
      width: 38%;
      @include font-semibold(-2, 100);
      color: $blu-black;
    }
    &_download_right {
      @include font-semibold(-2, 100);
      display: flex;
      column-gap: 8px;
      cursor: pointer;
      &_icon {
        color: $blue-2;
        display: flex;
        align-items: center;
      }
    }
    &_upload_right {
      @include font-normal(-2, 100);
      width: 62%;
    }
  }
}
</style>
