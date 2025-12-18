<template>
  <div v-if="getUserDetails" id="add-product-search" class="search__wpr">
    <failed-upload-product-popup
      v-if="showFailedUploadProductPopUp() && !showSellerPenaltyErrorPopup"
      :isOnListingPage="false"/>
    <seller-penalty-error-popup v-if="showSellerPenaltyErrorPopup"
      :cancel-btn-text="'seller_penalty.check_product_list'"
      @close-seller-penalty-popup="redirectToActivePage"/>
    <search-product></search-product>
    <div v-if="selectedFilters.categoryId && showCategoryTree" class="search__result">
      <div class="dls__container">
        <div class="gridlist grid-direction-row">
          <div class="gridlist__col_md_12">
            <div class="products__total">
              {{searchedProductList.pageMetaData.totalItems}}
              {{$t('search-product.product-found')}}
              <div class="products__total_description">
                {{$t('search-product.product-found-description')}}
                <span class="create__new_prduct" @click="goToAddNewPage(); trackUserAction('button_click')">
                  {{$t('search-product.create-new-btn')}}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div class="category__and_products">
          <div class="category__width">
            <category-tree/>
          </div>
          <div class="product__list_width">
            <product-list/>
          </div>
        </div>
      </div>
    </div>
    <assistant :pageNames="pagesName"></assistant>
  </div>
</template>

<script src="./js/add-product-search.js"></script>

<style lang="scss" scoped>
  @import '@/assets/css/sass/components/_grid.scss';
  .search__wpr {
    .search__result {
      margin-top: 40px;
      border-top: 1px solid $light-border-grey;
    }
    .dls__container {
      padding-top: 16px;
      .products__total {
        margin-bottom: 16px;
        @include font-semibold(4, 100);
        color: $black-87;
        &_description {
          margin-top: 8px;
          @include font-normal(-2, 100);
          color: $breadcrumb-color;
        }
      }
      .create__new_prduct {
        cursor: pointer;
        margin-left: 8px;
        @include font-normal(-2, 100);
        color: $blue-2;
      }
    }
    .category__and_products {
      display: flex;
      column-gap: 24px;
      .category__width {
        width: 24%;
      }
      .product__list_width {
        width: 76%;
      }
    }
  }
</style>
