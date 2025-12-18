<template>
  <div id="search-product" class="search__product">
    <div class="container">
      <div v-if="getCategoryTotalCount === null">
        <BliEmptyState :image-src="$imgPath.searchIllustration" image-alt="no content">
          <template #empty-state-title>
            {{$t('search-product.title')}}
          </template>
          <template #empty-state-description>
            {{$t('search-product.sub-title')}}
          </template>
        </BliEmptyState>
      </div>
      <div class="search__product_text">
        <div class="search__product_text_section">
          <div class="search__input">
            <BliSearchBar
              :clearable="false"
              prominence="secondary">
              <BliTextField
                id="search-product-key"
                max-length="150"
                v-sanitize
                v-model="searchKeyword"
                :placeholder="$t('search-product.input-placeholder')"
                @keyup.enter="getCategorySuggestionsByKeyword"
                @keyup.delete="showCatDropdown = false"
                />
            </BliSearchBar>
          </div>
          <div v-if="!showCategoryTree && showSearchSuggestions === 'all' && !showCatDropdown" class="search__tree">
            <div class="search__tree_list">
              <div class="no__item">
                {{$t('search-product.product-not-available')}}
              </div>
            </div>
            <div class="search__tree_add_new" @click="goToAddNewPage()">
              {{$t('search-product.create-new')}} "{{searchKeyword}}"
            </div>
          </div>
          <div v-if="showCatDropdown" class="search__tree">
            <div class="search__tree_list">
              <div v-if="!Object.keys(categoryListCopy).length" class="no__item">
                {{$t('search-product.product-not-available')}}
              </div>
              <div class="list__item"
                v-for="(item, category) in categoryListCopy"
                :key="category"
                @click="getProductListByCategory(category, item.categoryCode)">
                <div>
                  <span class="text__bold">{{searchKeyword}}</span>
                </div>
                <div>
                  <span class="text__on">{{$t('search-product.on')}}</span> <span class="text__search">{{getLanguageKey === 'en' && item.nameEnglish ? item.nameEnglish : item.name}}</span>
                </div>
              </div>
            </div>
            <div class="search__tree_add_new" @click="goToAddNewPage()">
              {{$t('search-product.create-new')}} <span v-if="!isUpcCode">"{{searchKeyword}}"</span>
            </div>
          </div>
        </div>
      </div>
      <div class="footer__container">
        <span>{{$t('search-product.select_other_method')}}</span>
        <div class="action__buttons">
          <BliButton width="200" prominence="secondary" @click="goToBulkUpload(); trackUserAction('upload_using_excel')">
            {{$t('search-product.upload_using_excel')}}
          </BliButton>
          <BliButton width="200" prominence="secondary" @click="goToAddNewPage(); trackUserAction('add_product')">
            {{$t('add-new-product.header-title')}}
          </BliButton>
        </div>
      </div>
    </div>
  </div>
</template>

<script src="./js/search-product.js"></script>

<style lang="scss" scoped>
.search__product {
  padding: 32px 0;
  &_text {
    display: flex;
    justify-content: center;
    &_section {
      position: relative;
      .search__input {
        width: 580px;
      }
      .search__tree {
        position: absolute;
        width: 99.7%;
        background: $white;
        box-shadow: 0px 1px 6px 0px $black-1;
        border-radius: 8px;
        margin-top: 8px;
        z-index: 9;
        &_list {
          text-align: left;
          max-height: 200px;
          overflow-y: auto;
          outline: none;
          .no__item {
            padding: 8px 16px;
            @include font-normal(-2, 100);
            color: $brown-grey;
          }
          .list__item {
            margin: 8px;
            padding: 8px;
            border-bottom: 1px solid $gray-4;
            line-height: 1.5;
            @include font-normal(-2, 100);
            cursor: pointer;
            .text__bold {
              @include font-semibold(-2, 100);
              color: $black-modal;
            }
            .text__on {
              @include font-blue3-normal(-4, 100);
              color: $gray-2;
            }
            .text__search {
              @include font-blue3-normal(-4, 100);
              color: $gray-modal;
            }
            &:hover {
              background-color: $background-grey;
              border-radius: 8px;
            }
          }
        }
        &_add_new {
          text-align: center;
          padding: 8px 0 16px;
          cursor: pointer;
          @include font-semibold(-2, 100);
          color: $cerulean-two;
          word-break: break-word;
        }
      }
    }
  }
  &__result {
    justify-content: center;
    @include font-normal(-2, 100);
    color: $brownish-grey;
    &_product {
      position: absolute;
      width: 46%;
      background: $white;
      border: solid 1px $box-border;
      border-top: 0;
      box-shadow: 0 2px 4px 0 rgba(0,0,0,0.16),0 2px 10px 0 rgba(0,0,0,0.12);
      .no-item {
        padding: 10px 20px;
        @include font-normal(-2, 100);
        color: $brown-grey;
        text-align: left;
      }
      .add-new {
        padding: 15px;
        cursor: pointer;
        color: $cerulean;
      }
    }
    &_suggestion {
      padding: 20px 20px 10px;
    }
    &_product-count {
      line-height: 1.5;
      padding: 10px 32px;
    }
  }
  .footer__container {
    text-align: center;
    margin-top: 40px;
    span {
      @include font-blue3-normal(-2, 100);
      color: $gray-modal;
    }
    .action__buttons {
      margin-top: 12px;
      display: flex;
      justify-content: center;
      column-gap: 8px;
    }
  }
}
</style>
