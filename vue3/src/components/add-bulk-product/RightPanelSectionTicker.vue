<template>
  <div class="right__panel_section_ticker">
    <BliBanner v-if="isTemplateBanner">
      <div class="right__panel_section_ticker_title">
        {{$t('bulk_product.template_verion_update', {templateVersion: bulkTemplateInfo.version})}}
      </div>
      <div class="right__panel_section_ticker_content">{{bulkTemplateInfo.description}}</div>
    </BliBanner>
    <BliBanner v-else>
      <div class="right__panel_section_ticker_title">{{$t('ra_product.seamless-upload')}}</div>
      <div class="right__panel_section_ticker_content">{{$t('ra_product.seamless-content')}}</div>
    </BliBanner>
  </div>
</template>

<script type="text/javascript" src="./js/right-panel-section-ticker.js"></script>

<style lang="scss" scoped>
.right__panel_section {
  &_ticker {
    width: 288px;
    &_title {
      margin-bottom: 8px;
      @include font-semibold(-2, 100);
      color: $sticky-tab-color;
    }
    &_content {
      @include font-normal(-2, 100);
      color: $breadcrumb-color;
    }
    .blu-banner {
      padding: 8px 12px;
    }
  }
}
</style>
