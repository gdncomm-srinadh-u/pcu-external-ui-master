<template>
  <div id="product-data-mobile-full-view" class="product__data_fullscreen_wpr">
    <BliModal mobile-fullscreen :active="visibleModal">
      <BliModalHeader @close="closeProductDetails">
      </BliModalHeader>
      <BliModalBody>
        <div class="popup__data">
          <product-data-mobile :showSeeMore="false"/>
        </div>
      </BliModalBody>
    </BliModal>
  </div>
</template>

<script type="text/javascript" src="../js/mobile/product-data-full-view.js"></script>

<style lang="scss" scoped>
.product__data_fullscreen_wpr {
  .popup__data {
    max-height: calc(100vh - 250px);
    overflow-y: auto;
  }
}
</style>
