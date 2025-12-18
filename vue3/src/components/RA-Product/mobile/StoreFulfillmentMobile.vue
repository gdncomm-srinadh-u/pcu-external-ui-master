<template>
  <div id="store-fulfillment-mobile" class="store__fulfillment_moblie">
    <mobile-tooltip v-if="showTooltip" :title="$t(tooltip.title)" :content="$t(tooltip.message)"
      @closeTooltip="closeTooltip"/>
    <BliModal :bli-active.sync="visibleModal" type="fullpage new"
      placement="mobile-left desktop-left">
      <BliModalContainer class="store__fulfillment_moblie_container">
        <BliHeader has-back-button :left-menu="['back']"
          :title="$t('product-detail.pickup-point')">
          <div @click="goToPreviousPage()" slot="back">
            <BliIconArrowLeft />
          </div>
        </BliHeader>
        <div class="b-overflow-y store__fulfillment_moblie_container_content">
          <div class="fulfillment__section">
            <div class="fulfillment__section_title">{{$t('ra_product.fulfillment')}}</div>
            <div class="fulfillment__section_toggles">
              <template v-for="(option, index) in pickupPointObj">
                <div v-if="option.isShown" class="option" :key="index">
                  <BliSwitch
                    v-model="option.value" :disabled="freeSampleValue || isArchived" @input="setDefaultConfig()">
                  </BliSwitch>
                  {{$t(option.key)}}
                  <div @click="showInfoTooltip(option.tooltipMsg, option.key)"><BliIconInformation fill="rgba(0, 0, 0, 0.38)"/></div>
                </div>
              </template>
            </div>
          </div>
          <div class="pickup__points_section">
            <!-- Pickup points section to be integrated -->
          </div>
        </div>
      </BliModalContainer>
    </BliModal>
  </div>
</template>
<script>
import shared from '../js/store-fulfillment'
export default Object.assign({}, shared)
</script>

<style type="text/css" lang="scss" scoped>
.store__fulfillment_moblie {
  &_container {
    background-color: $silver-one !important;
    &_content {
      margin-top: unset !important;
      .fulfillment__section {
        width: 100%;
        padding: 16px 0;
        background-color: $white;
        &_title {
          @include font-semibold(0, 100);
          margin: 0 0 16px 16px;
        }
        &_toggles {
          margin: 0 0 16px 16px;
          display: flex;
          flex-direction: column;
          .option {
            width: 95%;
            background: $light-blue-background;
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 8px;
            padding: 18px 19px;
            border-radius: 8px;
          }
        }
      }
      .pickup__points_section {
        margin-top: 8px;
        background-color: $white;
      }
    }
  }
}
</style>
