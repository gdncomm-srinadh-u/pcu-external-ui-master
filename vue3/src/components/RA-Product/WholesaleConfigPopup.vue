<template>
  <div id="wholesale-config-popup" class="wholesale__config_popup">
    <BliModal :active="visibleModal" width="large">
      <BliModalHeader @close="closeConfigPopup">
        <template #title>
          {{$t('wholesale-section.price-recommend')}}
        </template>
      </BliModalHeader>
      <BliModalBody class="wholesale__config_popup_wpr">
        <div ref="subtitle" class="wholesale__config_popup_subtitle">
          {{$t('wholesale-section.follow-criteria')}}
        </div>
        <div class="wholesale__config_popup_content" ref="content_wrapper">
          <div class="table__container"
            ref="price_percentage"
            :class="[configType === 'PERCENTAGE' ? 'grid__percnt' : 'grid__pricePercnt']"
            @scroll="checkIsDisableArrow()">
            <div class="grid__item header" ref="price_percentage_header"
              :class="[configType === 'PERCENTAGE' ? 'grid__percnt_item' : 'grid__pricePercnt_item']">
              <div class="tiering">
                <span>{{$t('wholesale-section.tiering')}}</span>
              </div>
              <div class="minQuantity">
                <span>{{$t('wholesale-section.min-quantity')}}</span>
              </div>
              <div v-if="configType === 'PERCENTAGE'">{{$t('wholesale-section.min-percent-disc')}}</div>
              <div v-else class="grid__pricePercnt_header">
                <span class="row__top" ref="unit_price">
                  {{$t('wholesale-section.unit-price')}}
                  <span v-if="wholesaleConfig[0] && wholesaleConfig[0].minWholesaleDiscount.length > 4" class="price__percentage_arrows">
                    <div @click="scrollToLeft()">
                      <BliIconSiChevronLeft fill="#006DEA" :class="{'price__percentage_arrows_disabled': disableLeftArrow}"/>
                    </div>
                    <div @click="scrollToRight()">
                      <BliIconSiChevronRight fill="#006DEA" :class="{'price__percentage_arrows_disabled': disableRightArrow}"/>
                    </div>
                  </span>
                </span>
                <span class="row__price">
                  <span class="exmpl_price" v-for="(priceConfig, index) in wholesaleConfig[0] && wholesaleConfig[0].minWholesaleDiscount" :key="index">
                    <img :src="$imgPath.greaterThanEqualTo" class="gte__icon" alt="">
                    Rp{{priceConfig.price}}
                  </span>
                </span>
              </div>
            </div>
            <div class="grid__item" v-for="(column, index) in wholesaleConfig" :key="index" ref="price_percentage_item"
              :class="[configType === 'PERCENTAGE' ? 'grid__percnt_item' : 'grid__pricePercnt_item']">
              <div class="tiering">{{index + 1}}</div>
              <div class="minQuantity">
                <img :src="$imgPath.greaterThanEqualTo" class="gte__icon" alt="">
                <span>
                  {{column.quantity}}
                </span>
              </div>
              <div v-if="configType === 'PERCENTAGE'">{{wholesaleConfig[0] && column.minWholesaleDiscount[0].percentage}}%</div>
              <span v-else>
                <span class="row__price">
                  <span v-for="(priceConfig, priceIndex) in wholesaleConfig[index] && wholesaleConfig[index].minWholesaleDiscount" :key="priceIndex">
                    {{priceConfig.percentage}}%
                  </span>
                </span>
              </span>
            </div>
          </div>
        </div>
        <BliModalFooter>
          <div class="wholsale__config_popup_footer">
            <BliButton size="medium" @click="closeConfigPopup()">
              {{$t('wholesale-section.close')}}
            </BliButton>
          </div>
        </BliModalFooter>
      </BliModalBody>
    </BliModal>
  </div>
</template>
<script>
import shared from './js/wholesale-config-popup'
export default Object.assign({}, shared)
</script>
<style type="text/css" lang="scss" scoped>
.wholesale__config_popup {
  @include font-normal(-2, 100);
  .wholesale__config_popup_wpr {
    width: max-content;
    padding: 10px 24px 24px;
  }
  &_subtitle {
    @include font-normal(-2, 100);
    color: $gray-modal;
    padding-bottom: 4px;
  }
  &_content {
    position: relative;
    border: 1px solid $light-border-grey;
    width: 768px;
    border-radius: 4px;
    .table__container {
      .grid__item {
        display: grid;
        &:not(:last-child) {
          border-bottom: 1px solid $light-border-grey;
        }
        .gte__icon {
          width: 12px;
          height: 18px;
          vertical-align: middle;
          padding-right: 5px;
        }
      }
      .grid__percnt {
        width: 332px;
        &_item {
          grid-template-columns: 66px 140px auto;
          div {
            padding: 10px 0 8px 12px;
            border-right: 1px solid $disabled-background-grey;
            &:last-child {
              border-right: unset;
            }
            &.minQuantity {
              display: flex;
            }
          }
        }
      }
      .header {
        @include font-blue3-normal(-2, 100);
        color: $gray-modal;
        .tiering, .minQuantity {
          border-right: 1px solid $light-border-grey;
        }
      }
    }
    .grid__pricePercnt {
      table-layout: fixed;
      overflow-x: scroll;
      width: 700px;
      margin: 0  0  0 202px;
      &_item {
        .tiering, .minQuantity {
          position: absolute;
          border-bottom: 1px solid $light-border-grey;
          border-right: 1px solid $light-border-grey;
          padding: 14px 0 12px 12px;
        }
        .tiering {
          width: 68px;
          left: 0;
        }
        .minQuantity {
          width: 140px;
          left: 66px;
          border-right: 1px solid $light-border-grey;
          padding-top: 14px;
          display: flex;
          justify-content: flex-start;
        }
        .row {
          &__top {
            border-bottom: 1px solid $light-border-grey;
            padding: 10px 0 12px 0;
            span {
              margin-right: 8px;
              img {
                width: 18px;
                height: 18px;
              }
            }
          }
          &__price {
            display: flex;
            flex-direction: row;
            span {
              padding: 12px 10px 14px;
              width: 140px;
              text-align: center;
              border-right: 1px solid $light-border-grey;
              &:last-child {
                border-right: unset;
              }
            }
          }
        }
      }
      &_header {
        display: flex;
        flex-direction: column;
        position: relative;
        .row__top {
          position: fixed;
          text-align: center;
          width: 224px;
          .price__percentage_arrows {
            position: absolute;
            display: flex;
            justify-content: flex-start;
            right: 0;
            top: 10px;
            div {
              cursor: pointer;
            }
            &_disabled {
              filter: grayscale(1);
              opacity: 0.3;
              pointer-events: none;
            }
          }
        }
        .row__price {
          margin-top: 39px;
          height: 32px;
        }
        .exmpl_price {
          display: flex;
          justify-content: space-evenly;
        }
        .row__price > span {
          &:not(:last-child) {
            border-right: 1px solid $light-border-grey;
          }
        }
      }
      .header {
        .tiering, .minQuantity {
          height: 72px;
          padding-top: 6px;
          span {
            position: absolute;
            top: 28px;
          }
        }
      }
    }
  }
  .wholsale__config_popup_footer {
    display: flex;
    justify-content: flex-end;
    button {
      margin-top: 40px;
      min-width: 96px;
    }
  }
}
</style>
