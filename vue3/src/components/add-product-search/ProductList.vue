<template>
  <div id="search-product-list">
    <div class="container products" v-if="productList.length">
      <div class="products__list">
        <div class="products__list_card" v-for="(item, index) in productList" :key="index" v-infinite-scroll="'loadMore'">
          <div class="products__list_container">
            <div class="products__list_container_item_img">
              <img :src="getImgPath(item.productItemWebResponse.images)" alt="">
            </div>
            <div class="products__list_container_item_details">
              <div class="item__name">{{item.productItemWebResponse.generatedItemName}}</div>
              <div class="item__code">
                <div>SKU: {{item.productItemWebResponse.skuCode}}</div>
                <div class="upc__code">EAN/UPC: {{item.productItemWebResponse.upcCode}}</div>
              </div>
              <div class="item__action">
                <BliButton size="small" @click="routeToAddProduct(item.productId, item.productCode, item.productItemWebResponse.skuCode); trackUserAction('sell_this_product', item)">
                  {{$t('search-product.sell-this-product')}}
                </BliButton>
                <a v-if="false"
                  aria-label="product url" target="_blank"
                  :href="commonConstants.productURL + item.productCode.replace('-','.').concat('.htm')"
                  @click="seeProductTracker(item.productCode, item.productItemWebResponse.skuCode); trackUserAction('view_product', item)" rel="noopener noreferrer">
                  <BliButton size="small" prominence="secondary">
                    {{$t('search-product.see-product')}}
                  </BliButton>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="container products">
      <div class="gridlist grid-direction-row" v-if="isProductListLoading">
        <section-loader></section-loader>
      </div>
    </div>
    <div class="container products" v-if="productList.length">
      <div class="gridlist grid-direction-row">
        <div class="gridlist__col_md_12">
          <div class="products__create">
            <div class="text-label">
              {{$t('search-product.same-product-question')}}
            </div>
            <div>
              <BliButton size="small" @click="goToAddNewPage">
                {{$t('search-product.create-new-btn')}}
              </BliButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script src="./js/product-list.js"></script>

<style lang="scss" scoped>
@import '@/assets/css/sass/components/_grid.scss';
.products {
  &__list {
    display: flex;
    flex-flow: row wrap;
    row-gap: 16px;
    &_card {
      width: 50%;
    }
    &_container {
      display: flex;
      width: 440px;
      height: 156px;
      background: $white;
      border: 1px solid $disabled-background-grey;
      border-radius: 8px;
      &_item_img{
        padding: 12px 16px 12px 12px;
        img {
          width: 120px;
          height: 120px;
        }
      }
      &_item_details{
        padding: 12px 12px 12px 0;
        word-break: break-word;
        display: flex;
        flex-direction: column;
        row-gap: 8px;
        .item__name {
          height: 36px;
          width: 246px;
          @include font-semibold(-2, 100);
          color: $black-87;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .item__code {
          height: 44px;
          @include font-blue3-normal(-2, 100);
          color: $black-modal;
          .upc__code {
            margin-top: 8px;
          }
        }
        .item__action{
          display: flex;
          justify-content: flex-end;
          column-gap: 8px;
        }
      }
    }
  }
  &__create {
    display: flex;
    column-gap: 16px;
    align-items: center;
    padding-top: 10px;
    margin-bottom: 16px;
    .text-label{
      @include font-normal(-2,100);
    }
  }
}
</style>
