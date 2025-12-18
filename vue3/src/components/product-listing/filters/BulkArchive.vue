<template>
  <div id="bulk-archive" class="bulk__archive">
    <BliModal :active="true" width="medium">
      <BliModalHeader @close="closeBulkArchive">
        <template #title>
          {{$t('product-listing.bulk-archive')}}
        </template>
      </BliModalHeader>
      <BliModalBody>
        <BliBanner v-if="isPPAccessFeatureAndMultiPickupEnabled()" class="bulk__archive_banner" full-width>
          {{$t('product-listing.bulk-archive-banner')}}
        </BliBanner>
        <div class="bulk__archive_text">
          {{$t('product-listing.bulk-archive-text')}}
          <a class="bulk__archive_text_download"
            :href="downloadExcelPath"
            aria-label="Download excel file link"
            rel="noopener noreferrer"
            target="_self"
            download="BulkArchiveTemplate.xlsx">
            {{$t('promote-store.download')}} {{$t('product-listing.template')}}
          </a>
        </div>
        <BliUploader v-model:file="archiveFile"
          accept=".xlsx"
          :placeholder="$t('product-listing.excel-file')"
          @change="chooseFile($event)">
          <template #help-text>
            {{$t('product-listing.format-file')}}
          </template>
        </BliUploader>
      </BliModalBody>
      <BliModalFooter>
        <BliButton :disabled="!file.name" @click="templateBulkArchive">
          {{$t('product-listing.upload')}}
        </BliButton>
      </BliModalFooter>
    </BliModal>
  </div>
</template>
<script src="./js/bulk-archive.js"></script>
<style lang="scss" scoped>
  .bulk__archive {
    &_banner {
      margin-bottom: 20px;
    }
    &_text {
      @include font-blue3-normal(0, 100);
      margin-bottom: 16px;
      &_download {
        color: $blue-2;
      }
    }
  }
</style>
