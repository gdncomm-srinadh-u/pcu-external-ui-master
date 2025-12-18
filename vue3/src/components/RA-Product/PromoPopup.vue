<template>
  <div id="promo-popup">
    <dialog-box v-if="toggleErrorPopup" :dialogBox="dialogData" dialogWidth="dialog-style" />
    <BliModal :active="true" width="large" ref="promoPopUpModal">
      <BliModalHeader @close="closePromoDetails">
        <template #title>
          <div>{{`${itemData.itemSku}  ${itemData.itemName}`}}</div>
        </template>
      </BliModalHeader>
      <BliModalBody>
        <BliBanner>
          <div class="promo__popup_banner">{{$t('ra_product.promo_popup_ticker')}}</div>
        </BliBanner>
        <div class="promo__popup_filter">
          <div>{{$t('product-listing.filter')}}</div>
          <div>
            <BliDropdown v-model="dropDownValue" :float-parent-container="this.$refs.promoPopUpModal"
              flexible-tray-width
              :fixed-tray-height="200"
              @update:modelValue="getFilterPromoData(dropDownValue)">
              <template #trigger>
                <BliDropdownTrigger prominence="secondary" size="small"
                  v-model="dropdownText"
                  :placeholder="$t('ra_product.all_promo_type')">
                </BliDropdownTrigger>
              </template>
              <template #tray>
                <BliLists v-model="dropDownValue" class="promo__popup_filter_size">
                  <BliList v-for="(value, index) in values" :key="index" :value="value.promoTypeKey">
                    {{$t(`ra_product.${value.promoTypeName}`)}}
                  </BliList>
                </BliLists>
              </template>
            </BliDropdown>
          </div>
        </div>
        <div class="promo__popup_count">{{`${promoData.length} ${$t('ra_product.promofound')}`}}</div>
        <div class="promo__popup_table">
          <BliTable>
            <thead>
              <tr>
                <th v-for="(title, index) in titles" :key="index" scope="col">
                  {{$t(`ra_product.${title}`)}}
                </th>
              </tr>
            </thead>
            <tbody v-if="promoData.length">
              <tr v-for="(item , promoIndex) in promoData" :key="promoIndex">
                <td v-if="getBusinessPartner.company.merchantType === 'TD'">
                  <div>
                    <a v-if="promoDetails[promoIndex].detailUrl" :href="promoDetails[promoIndex].detailUrl" aria-label="Promo details Url" target="_blank" rel="noopener noreferrer"
                      class="promo__popup_table_name">
                      {{item.promoName.promoName}}
                    </a>
                    <span v-else>
                      {{item.promoName.promoName}}
                    </span>
                  </div>
                  <div class="promo__popup_promo_id">
                    {{item.promoName.promoId}}
                  </div>
                </td>
                <td v-else>
                  <div>
                    <a :href="promoDetails[promoIndex].detailUrl" aria-label="Promo details Url" target="_blank" rel="noopener noreferrer"
                      class="promo__popup_table_name">
                      {{item.promoName.promoName}}
                    </a>
                  </div>
                  <div v-if="item.promoName.promoItemType && item.promoName.promoItemType.length && !(item.promoName.promoItemType.length === 1 &&
                    item.promoName.promoItemType.includes('ALL_STORE_COMPLEMENTARY'))" class="promodetail_popuplabel">
                    <BliBadge color="green" prominence="secondary">
                      {{getPromoType(item.promoName.promoItemType,item.promoType.toUpperCase())}}
                    </BliBadge>
                  </div>
                </td>
                <td v-if="getBusinessPartner.company.merchantType === 'TD'">
                  {{item.promoType === 'PWP' ? $t('ra_product.purchase_with_purchase') : item.promoType}}
                  <div v-if="item.promoName?.promoItemType && !(item.promoName.promoItemType.length === 1 && item.promoName.promoItemType.includes('ALL_STORE_COMPLEMENTARY'))" 
                    class="promodetail_popuplabel">
                    <BliBadge color="green" prominence="secondary">
                      {{getPromoType(item.promoName.promoItemType, item.promoType.toUpperCase())}}
                    </BliBadge>
                  </div>
                </td>
                <td v-else>{{item.promoType === 'PWP' ? $t('ra_product.purchase_with_purchase') : item.promoType}}</td>
                <td>
                  <div class="promo__popup_table_date">{{formatDate(item.promoPeriod)}}</div>
                  <div class="promo__popup_table_time">
                    <div>{{formatTime(item.promoPeriod.startDate)}}</div>
                    <div>{{formatTime(item.promoPeriod.endDate)}}</div>
                  </div>
                </td>
                <td>
                  <div>{{item.promoPrice.price  ? item.promoPrice.price : '-'}}</div>
                  <BliBadge v-if="item.promoPrice.needRevision" color="yellow">
                    <template #item-leading>
                      <BliIconSiCircleInfo />
                    </template>
                    {{$t('ra_product.revise_the_price')}}
                  </BliBadge>
                </td>
                <td v-if="getBusinessPartner.company.merchantType === 'TD'">
                  <div v-if="item.user.merchantCode && item.user.merchantCode !== getBusinessPartner.businessPartnerCode">
                    <div>
                      {{item.user.merchantCode}}
                    </div>
                    <div class="promo__popup_created_by">
                      {{`${$t('ra_product.email')} ${item.user.freePromoCreatedBy}`}}
                    </div>
                  </div>
                  <div v-else>-</div>
                </td>
              </tr>
            </tbody>
            <tbody v-else>
              <tr>
                <td colspan="100%">
                  <div v-if="!dropDownValue.length && !promoData.length" class="no__data">{{$t('ra_product.no_data')}}</div>
                  <BliEmptyState v-else-if="dropDownValue.length && !promoData.length" :image-src="$imgPath.brandNotFound" image-alt="no result">
                    <template #empty-state-title>
                      {{$t('product-listing.search-not-found')}}
                    </template>
                    <template #empty-state-description>
                      {{$t('product-listing.search-not-found-text')}}
                    </template>
                  </BliEmptyState>
                </td>
              </tr>
            </tbody>
          </BliTable>
        </div>
      </BliModalBody>
      <BliModalFooter>
        <BliButton @click="closePromoDetails()">{{$t('add-new-product.close')}}</BliButton>
      </BliModalFooter>
    </BliModal>
  </div>
</template>

<script>
import shared from './js/promo-popup.js'
export default Object.assign({}, shared)
</script>

<style type="text/css" lang="scss" scoped>
.promo__popup {
  &_banner {
    font-size: 14px;
  }
  &_filter {
    margin: 16px 0;
    background-color: $background-grey;
    border-radius: 8px;
    width: 100%;
    padding: 12px;
    display: flex;
    align-items: center;
    column-gap: 32px;
    @include font-normal(-2, 100);
    color: $breadcrumb-color;
    grid-template-columns: 5% 26% auto;
    &_size {
      width: 182px;
    }
  }
  &_count {
    margin-bottom: 16px;
    @include font-semibold(-2, 100);
    color: $gray-7;
  }
  &_table {
    color: $black-modal;
    &_name {
      color: $blue-2;
    }
    &_time {
      display: flex;
      column-gap: 58px;
      @include font-blue3-normal(-4, 100);
      color: $gray-2;
    }
    .no__data {
      text-align: center;
      color: $gray-9;
    }
  }
  &_promo_id, &_created_by {
    @include font-blue3-normal(-4, 100);
    color: $gray-2;
  }
}
</style>
