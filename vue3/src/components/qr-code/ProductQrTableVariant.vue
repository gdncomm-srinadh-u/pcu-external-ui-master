<template>
  <div id="product-qr-variant" class="product__qr_variant">
    <div v-for="(item, index) in variantData" :key="index" class="product__qr_variant_content">
      <div class="product__qr_variant_content_wpr" :class="{'product__qr_variant_content_wpr_col4': selectedPickUp}">
        <BliCheckbox
          class="product__qr_variant_content_wpr_checkbox"
          :model-value="getItemSelectedStatus(item)"
          :disabled="getMaxSelectionStatus && !getItemSelectedStatus(item)"
          @input="selectItemData(item)"
        />
        <div class="product__qr_variant_content_wpr_img">
          <img :src="getImage(item.imageUrl || item.mainImageUrl)" loading="lazy" alt=""/>
        </div>
        <div class="product__qr_variant_content_wpr_text">
          <div class="sku__name">
            {{ item.itemSku }}
          </div>
          <div>
            <span class="product__name">
              {{ item.productName }}
            </span>
            <span class="variant__name">
              {{ item.itemName }}
            </span>
          </div>
        </div>
        <div v-if="selectedPickUp" class="product__qr_variant_content_wpr_text">
          <span class="pickup__point">
            {{ item.ppCodeName }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script type="text/javascript" src="./js/product-qr-table-variant.js"></script>

<style lang="scss" scoped>
.product__qr_variant {
  &_content {
    padding: 8px 12px;
    background-color: $light-silver-background;
    border-bottom: 1px solid $light-grey-border;
    &:last-child {
      border-bottom: unset;
      border-bottom-left-radius: 8px;
      border-bottom-right-radius: 8px;
    }
    &_wpr {
      display: grid;
      grid-template-columns: 4% 8% 35%;
      &_col4 {
        grid-template-columns: 4% 8% 56.5% 22%;
      }
      &_img {
        border: 1px solid $light-grey-border;
        border-radius: 4px;
        width: 48px;
        height: 48px;
        img {
          width: 48px;
          height: 46px;
          border-radius: 4px;
        }
      }
      &_checkbox {
        padding-top: 12px;
      }
      &_text {
        @include font-normal(-2, 100);
        .sku__name {
          color: $black-11;
        }
        .product__name {
          @include font-semibold(-2, 100);
          color: $black-11;
        }
        .variant__name {
          @include font-semibold(-2, 100);
          color: $black-60;
        }
        .pickup__point {
          word-break: break-word;
        }
      }
    }
  }
}
</style>
