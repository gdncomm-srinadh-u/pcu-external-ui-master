<template>
  <div id="promo-popup-mobile" class="promo__detail_mobile">
    <BliModal max-width :active="true" mobile-fullscreen>
      <BliModalHeader @close="closePromoDetails">
        <template #title>
          <div>{{$t('campaign_promo.promo-details')}}</div>
        </template>
      </BliModalHeader>
      <BliModalBody>
        <div class="promo__detail_mobile_sub_title">{{`${itemData.itemSku}  ${itemData.itemName}`}}</div>
        <div class="promo__detail_mobile_banner">
          <BliBanner>
            <div class="promo__popup_banner">{{$t('ra_product.promo_popup_ticker')}}</div>
          </BliBanner>
        </div>
        <div class="promo__detail_mobile_filter">
          <div>{{$t('product-listing.filter')}}</div>
          <div>
            <BliDropdown v-model="dropDownValue" @blur="onBlurState" :header="{keepAlive: false, title: $t('product-listing.filter')}" @update:modelValue="getFilterPromoData(dropDownValue)">
              <template #trigger>
                <BliDropdownTrigger prominence="secondary" size="small"
                    v-model="dropdownText"
                    :placeholder="$t('ra_product.all_promo_type')">
                </BliDropdownTrigger>
              </template>
              <template #tray>
                <BliLists v-model="dropDownValue">
                  <BliList v-for="(value, index) in values" :key="index" :value="value.promoTypeKey">
                    {{$t(`ra_product.${value.promoTypeName}`)}}
                  </BliList>
                </BliLists>
              </template>
            </BliDropdown>
          </div>
        </div>
        <div v-if="promoData.length">
          <div v-for="(item , promoIndex) in promoData" :key="promoIndex" class="promo__detail_mobile_content">
            <div class="promo__item">
              <a :href="promoDetails[promoIndex].detailUrl" aria-label="Promo details Url" target="_blank" rel="noopener noreferrer"
                class="promo__item_name">
                {{item.promoName.promoName}}
              </a>
              <div class="promo__item_price">
                {{`${item.promoType}.   ${$t('ra_product.promoPriceMobile')}${item.promoPrice.price ? item.promoPrice.price : '-'}`}}
              </div>
              <div class="promo__item_date">
                {{formatDate(item.promoPeriod)}}
              </div>
              <div class="promo__item_badges">
                <BliBadge v-if="item.promoName.promoItemType && item.promoName.promoItemType.length && !(item.promoName.promoItemType.length === 1 &&
                  item.promoName.promoItemType.includes('ALL_STORE_COMPLEMENTARY'))" color="red" prominence="secondary">
                  {{getPromoType(item.promoName.promoItemType,item.promoType.toUpperCase())}}
                </BliBadge>
                <BliBadge v-if="item.promoPrice.needRevision" color="yellow">
                  <template #item-leading>
                    <BliIconSiCircleInfo/>
                  </template>
                  {{$t('ra_product.revise_the_price')}}
                </BliBadge>
              </div>
            </div>
          </div>
        </div>
        <div v-else>
          <BliEmptyState :image-src="$imgPath.brandNotFound" image-alt="no result">
            <template #empty-state-title>
              {{$t('product-listing.search-not-found')}}
            </template>
            <template #empty-state-description>
              {{$t('product-listing.try_again')}}
            </template>
          </BliEmptyState>
        </div>
      </BliModalBody>
    </BliModal>
  </div>
</template>

<script>
import shared from '../js/promo-popup.js'
export default Object.assign({}, shared)
</script>

<style type="text/css" lang="scss" scoped>
.promo__detail_mobile {
  &_sub_title {
    @include font-semibold(0, 100);
  }
  &_banner {
    margin: 12px 0;
  }
  &_filter {
    margin-bottom: 12px;
    background-color: $background-grey;
    border-radius: 8px;
    width: 100%;
    padding: 8px;
    display: flex;
    align-items: center;
    column-gap: 32px;
    @include font-normal(-2, 100);
    color: $breadcrumb-color;
  }
  &_content {
    margin-bottom: 8px;
    color: $black-modal;
    @include font-blue3-normal(-2, 100);
    line-height: 18px;
    .promo__item {
      display: flex;
      flex-direction: column;
      row-gap: 4px;
      &_name {
        @include font-semibold(-2, 100);
        color: $blue-2;
      }
      &_price {
        color: $black-modal;
      }
      &_date {
        color: $gray-2;
      }
      &_badges {
        display: flex;
        column-gap: 4px;
      }
    }
  }
}
</style>
