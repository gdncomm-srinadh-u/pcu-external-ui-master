<template>
  <div class="upload__download_template" id="upload-download-template">
    <TemplateDownloadSection
      @isTemplateBannerEnable="enableBulkTemplateBanner = $event"/>
    <RightPanelSectionTicker
      :isTemplateBanner="enableBulkTemplateBanner"/>
  </div>
</template>

<script type="text/javascript" src="./js/upload-download-template.js"></script>

<style lang="scss" scoped>
.upload__download_template {
  display: flex;
  column-gap: 16px;
}
</style>
