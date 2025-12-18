<template>
  <div id="price-stock" class="price__stock_mweb">
    <dls-dialog-box v-if="isDLSDialogBoxOpen" :dialogData="dlsDialogData" @closeDialogBox="closeDialogBox"/>
    <copy-wholesale-dialog v-if="isWholesaleCopyDialogBoxOpen" :dialogData="dlsDialogData"/>
    <mobile-tooltip v-if="showTooltipInfo"
      :title="tooltipData.title"
      :content="tooltipData.content"
      @closeTooltip="showTooltipInfo=false"/>
    <mweb-calculator
      v-if="isCalculatorPopupOpen && priceMarginData"
      :getPriceMarginDetail = "priceMarginData"
      @copyToAll="pastePriceToAllVariants"
      @close="closeCalculator()"/>
    <BliModal :bli-active.sync="visibleModal" type="fullpage new"
      placement="mobile-left desktop-left">
      <BliModalContainer>
        <variant-dialog-box v-if="showVariantDialog" :previouslySelectedVariant="variantList" @close="closeVariantDialog"/>
        <BliHeader v-if="!searchHeader" has-back-button :left-menu="['back']" :right-menu="['search', 'calculator']" :title="$t(`ra_product.price-stock`)">
          <div @click="goToPreviousPage" slot="back">
            <BliIconArrowLeft fill="rgba(0, 0, 0, 0.38)"/>
          </div>
          <div slot="search" @click="searchHeader = true">
            <BliIconSearch/>
          </div>
          <div slot="calculator" @click="showCalculator()">
            <BliIconCalculator fill="#006DEA"/>
          </div>
        </BliHeader>
        <BliHeader v-else has-back-button :left-menu="['back']" >
          <div slot="center" class="full-width">
            <BliField custom-icon b-clearable>
              <BliInput type="search" v-model="searchText" @input="filterVariants()" :placeholder="$t('ra_product.search_name_attribute')" />
              <BliIconSearch v-if="!searchText" slot="icon" />
            </BliField>
          </div>
          <div slot="back" @click="searchHeader = false, searchText = '', filterVariants()">
            <BliIconArrowLeft fill="rgba(0, 0, 0, 0.38)"/>
          </div>
        </BliHeader>
        <div v-if="!searchHeader" class="product__variant">
          <div class="product__variant_sub_heading">
            {{$t('ra_product.product_variant')}}
            <div @click="showTooltip('variantInfo')">
              <BliIconInformation fill="#006DEA"/>
            </div>
          </div>
          <div v-if="pageName !== 'edit' && checkVariantCreationAttribute">
            <BliButton ghost has-left-icon color="info" @click="openVariantDialog">
              <BliIconAdd /> {{$t('ra_product.add_variant')}}
            </BliButton>
          </div>
        </div>
        <div class="price__stock_mweb_info">
          <div>
            <div v-if="isMandatoryAttribute && !variantListData.length" class="mandatory__ticker">
              <!-- show this ticker if variant is mandatory to add for selected category -->
              <BliTicker type="danger" has-icon>
                <div class="ticker__content">{{$t('ra_product.variant_errors.no_variant_error')}}</div>
              </BliTicker>
            </div>
            <div v-if="pageName === 'edit'">
              <BliTicker v-if="isNewPickupPointsAdded && !isPickupPointRemoved" type="success" has-icon>
                {{$t('ra_product.new_pickup_point_added')}}
              </BliTicker>
              <BliTicker v-if="isPickupPointRemoved && !isNewPickupPointsAdded" type="warning" has-icon>
                {{$t('ra_product.pickup_point_deleted')}}
              </BliTicker>
              <BliTicker v-if="isNewPickupPointsAdded && isPickupPointRemoved" type="success" has-icon>
                {{$t('ra_product.new_pickup_point_added_and_deleted')}}
              </BliTicker>
            </div>
          </div>
          <div class="price__stock_mweb_info_tab_section">
            <!-- tabs section tabs -->
            <BliTab :selected-tab-index="selectedTab" @tabClick="tabClick" type="secondary">
              <BliTabItem :name="$t('ra_product.basic_info')">
                <price-stock-basic-info-mobile
                  :isArchived="isArchived"
                  :key="updatePriceStockSection"
                  :variantList="variantListData"
                  :searchText="searchText"
                  :freeSampleValue="freeSampleValue"
                  :pageName="pageName"
                  :defaultShippingConfig="defaultShippingConfig"
                  :isNeedCorrection="isNeedCorrection"
                  :vendorNeedCorrectionMap="vendorNeedCorrectionMap"
                  :startVariantIndex="startVariantIndex"
                  :previousPageRemainingPP="previousPageRemainingPP"
                  :variantListItems="variantItemMap"
                  @copy-price="copyPrice($event)"
                  @copy-to-all="copyToAll($event)"
                  @open-upload-image-popup="openUploadImagePopup"
                  @show-tooltip="showTooltip"/>
              </BliTabItem>
              <BliTabItem :name="$t('ra_product.discount_and_wholesale')">
                <price-stock-discount-and-wholesale-mobile
                  :key="updatePriceStockSection"
                  :variantList="variantListData"
                  :searchText="searchText"
                  :freeSampleValue="freeSampleValue"
                  :wholesaleUpdate="wholesaleUpdate"
                  :pageName="pageName"
                  :startVariantIndex="startVariantIndex"
                  :previousPageRemainingPP="previousPageRemainingPP"
                  @copy-price="copyPrice($event)"
                  @copy-to-all="copyToAll($event)"/>
              </BliTabItem>
              <BliTabItem :name="$t('ra_product.otherInfo')">
                <price-stock-other-info-mobile
                  :isArchived="isArchived"
                  :key="updatePriceStockSection"
                  :variantList="variantListData"
                  :searchText="searchText"
                  :pageName="pageName"
                  :startVariantIndex="startVariantIndex"
                  :previousPageRemainingPP="previousPageRemainingPP"
                  @copy-price="copyPrice($event)"
                  @copy-to-all="copyToAll($event)"/>
              </BliTabItem>
            </BliTab>
          </div>
          <div class="price__stock_mweb_info_footer">
            <!-- pagination goes here -->
            <div>
              <BliPagination
                v-if="(pageName==='view' || pageName==='edit') && getL5Variants.metadata.totalItems >= getL5Variants.metadata.size"
                :total="getL5Variants.metadata.totalItems"
                :current="getL5Variants.metadata.page + 1"
                :per-page="getL5Variants.metadata.size"
                @change="gotoPage"/>
              <BliPagination
                v-else-if="!(pageName==='view' || pageName==='edit') && (variantList.length * selectedPickupPoints.length) > pageSize"
                :total="(variantList.length * selectedPickupPoints.length)"
                :current="currentPage"
                :per-page="pageSize"
                @change="gotoPage"/>
            </div>
          </div>
        </div>
        <div class="save__btn">
          <BliButton color="info" @click="saveMobilePriceStockData"> {{$t('add-new-product.save')}} </BliButton>
        </div>
      </BliModalContainer>
    </BliModal>
  </div>
</template>

<script>
import shared from '../js/price-stock'
export default Object.assign({}, shared)
</script>

<style lang="scss">
  .price__stock_mweb {
    .blu-header__center {
      display: block;
    }
    .product__variant {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 9px 16px;
      font-weight: 600;
      &_sub_heading {
        display: flex;
        column-gap: 10px;
      }
    }
    &_info {
      background: $silver-one;
      border: 1px solid $light-border-grey;
      height: calc(100vh - 175px);
      overflow: scroll;
      .mandatory__ticker {
        margin: 16px 0;
        .blu-ticker.has-icon > .blu-ticker__icon {
          padding: 9px;
        }
      }
      .variant__details {
        word-break: break-all;
        @include font-semibold(-4, 100);
        color: $black-11;
        .attribute__name {
          display: flex;
          flex-direction: row;
        }
      }
      .variant__info_section {
        display: flex;
        justify-content: space-between;
        .variant__info {
          &_description_text {
            font-size: 14px;
            color: $black-11;
          }
        }
        .variant__action {
          display: flex;
          justify-content: flex-end;
        }
      }
      &_tab_section {
        .blu-tab__item.tabs__item.b-active {
          padding: 16px;
          background: $silver-one;
        }
        .blu-tab.tabs.secondary {
          position: sticky;
          top: 0;
          z-index: 4;
        }
      }
      &_footer > div > nav {
        padding: 0 16px 16px;
      }
    }
    &_ticker {
      .blu-ticker {
        padding: 16px;
      }
      .blu-ticker.has-icon > .blu-ticker__icon {
        padding: 9px;
        margin: 3px 6px 0 0;
      }
      .blu-ticker__msg {
        .ticker__title {
          @include font-semibold(-2, 100);
        }
        .ticker__content {
          margin-left: 24px;
          list-style: disc;
          li {
            list-style: disc;
          }
        }
      }
    }
    .no__variant {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      :nth-child(2) {
        font-weight: 600;
      }
      :nth-child(3) {
        font-size: 14px;
      }
    }
    article.blu-tooltip__content-wrapper.blu-modal__mask {
      z-index: 4;
    }
    .asterisk {
      color: $red;
    }
    .save__btn {
      position: absolute;
      bottom: 0;
      padding: 16px;
      width: 100%;
      background: $white;
      box-shadow: 0px 1px 6px $black-12;
      button {
        width: 100%;
      }
    }
  }
</style>
