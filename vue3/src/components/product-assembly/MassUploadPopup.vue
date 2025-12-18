<template>
  <div id="mass-upload-popup" class="mass__upload_popup">
    <BliModal :active="true">
      <BliModalHeader @close="$emit('close-popup')">
        <template #title>
          {{$t('product_assembly.mass_upload')}}
        </template>
      </BliModalHeader>
      <BliModalBody>
        <BliBanner status="general" full-width>
          <div class="mass__upload_popup_banner">
            {{$t('product_assembly.download_template_text')}}
            <a @click="downloadTemplate()">{{$t('product_assembly.download_template')}}</a>
          </div>
        </BliBanner>
        <BliUploader
          class="mass__upload_popup_file_uploader"
          ref="uploadedExcel"
          accept=".xlsx"
          :uploaderStates="errorStates"
          :help-text-status="showExcelFileError ? 'error' : ''"
          :placeholder="$t('ra_product.upload_text_bulk')"
          @change="chooseFile($event)"
          @remove="removeExcelFile">
          <template #help-text>
            {{showExcelFileError ? $t('product_assembly.mass_upload_excel_file_error') : $t('product_assembly.file_type_helper')}}
          </template>
        </BliUploader>
      </BliModalBody>
      <BliModalFooter>
        <BliButton :disabled="file.name === null" @click="closeMassUploadPopup()">
          {{$t('product_assembly.mass_upload')}}
        </BliButton>
      </BliModalFooter>
    </BliModal>
  </div>
</template>

<script src="./js/mass-upload-popup.js"></script>

<style type="text/css" lang="scss">
.mass__upload_popup{
  &_banner {
    @include font-blue3-normal(0,100);
    color: $gray-modal;
  }
  &_file_uploader {
    padding-top: 16px;
  }
}
</style>
