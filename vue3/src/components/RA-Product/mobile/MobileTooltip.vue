<template>
  <div id="mweb-tooltip" class="mweb__tooltip">
    <BliModal max-width :active="visibleModal" position="bottom">
      <BliModalHeader @close="closeTooltip">
        <template v-if="title" #title>
          {{ title }}
        </template>
      </BliModalHeader>
      <BliModalBody>
        <div class="mobile__tooltip_wpr_content" :class="{'content__without_title': !title}">{{ content }}</div>
      </BliModalBody>
    </BliModal>
  </div>
</template>

<script stype="text/javascript" src="../js/mobile/mobile-tooltip.js"/>

<style type="text/css" lang="scss" scoped>
  .mweb__tooltip {
    position: relative;
    z-index: 101;
    .mobile__tooltip_wpr {
      margin: 24px 16px;
      &_heading {
        @include font-semibold(2, 100);
        color: $black-87;
        margin-bottom: 8px;
      }
      &_content {
        @include font-normal(-2, 100);
        color: $breadcrumb-color;
      }
      .content__without_title {
        color: $black-87;
      }
    }
  }
</style>
