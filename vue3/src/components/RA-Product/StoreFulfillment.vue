<template>
  <div id="store-fulfillment" class="store__fulfillment">
    <DlsDialogBox v-if="isDlsDialogBoxOpen" :dialogData="dialogData" @closeDialogBox="closeFbbDialogBox"/>
    <multi-pickup-popup v-if="isMultiPickupPopupOpen"
      :pageName="pageName"
      :isNeedCorrection="isNeedCorrection"
      :previousSelectedPickupPoint="pageName === 'edit' ? previousSelectedPickupPointCopy : previousSelectedPickupPoint"
      :storeFulfillmentObj="pickupPointObj"
      :isArchived="isArchived"
      :pickupPointDetailsByPPCodes="pickupPointDetailsByPPCodes"
      :fbbPickupPointDetailsByPPCodes="fbbPickupPointDetailsByPPCodesData"
      :selectedFbbPP="fbbPickupDetails"
      :isFbbPickupPoint="isFbbPickupPoint"
      :pickupPointItemsMappingRes="pickupPointItemsRes"
      :initalFbbPickupPointLength="initalFbbPickupPointLength"
      :fbbPickupPointMap="fbbPickupPointMap"
      @default-selected-pickup-points="setDefaultSelectedPickupPoints"
      @close-pickup-point-popup="closeMultiPickupPopup"
      @save-selected-pickup-point="saveSelectedMutliPp"
      @valid-pickup-points="validPickupPoints"
      @savePickupPoint="savePickupPoint"
      @save-selected-fbb-pickup-point="saveFbbPickupPoint"
      @get-pickup-point-list="getPickupPointsList"
      @update-fbb-pickup-point-map="updateFbbPickupPointMap"
      @update-pickup-point-fail="updatePickupPointFail"
      @get-l4-list-to-update-fbb="getL4ListToUpdateFbb"
      @get-pickup-point-item-mapping="getPickupPointDetailsForItems"/>
    <single-pickup-popup v-if="isSinglePickupPopupOpen"
      :pageName="pageName"
      :readOnly="false"
      :isNeedCorrection="isNeedCorrection"
      :allPickupPointsInfo="allPickupPointsInfo"
      :singlePickupPopupDetails="singlePickupPopupDetails"
      :selectedDefaultPickupPointCode="defaultPickupPointCode"
      :pickupPointDetailsByPPCodes="pickupPointDetailsByPPCodesData"
      @update-pickup-point-fail="updatePickupPointFail"
      @get-pickup-point-info="getPickupPointDetailsForItems"
      @get-l4-items="getL4Items"
      @close-pickup-point-popup="closePickupPointPopup"
      @update-default-address="updateDefaultAddress"
      @get-pickup-point-list="getPickupPointsList"
      @no-pickup-pin-point="noPinPointPickupSelected"
      @valid-pickup-points="validPickupPoints"
      @save-selected-pickup-point="saveSingleSelectedPickupPoint"/>
    <div class="store__fulfillment_section">
      <div class="store__fulfillment_section_content">
        <BliIconSiLocationWarehouse fill="rgba(0, 0, 0, 0.38)" class="location__icon"/>
        {{pickupPointObj.fbb.isShown ? $t('ra_product.pickup_point_heading_fbb') : $t('ra_product.pickup_point_heading')}}
        <BliBanner v-if="!pickupPointsValidationState.isValid" status="error" full-width class="store__fulfillment_ticker">
          <div>{{$t('ra_product.error_pickup_point_ticker')}}</div>
        </BliBanner>
        <BliBanner v-if="freeSampleValue && !pickupPointObj.fbb.isShown && isAnyShippingTogglePresent" status="info" full-width class="store__fulfillment_ticker">
          <div>{{$t('ra_product.freesample_disable_ticker')}}</div>
        </BliBanner>
        <BliBanner v-if="isB2bSeller && !isB2cActivatedProduct && isAnyShippingTogglePresent && !isPureB2bSeller" status="info" full-width class="store__fulfillment_ticker">
          {{$t('b2b.shipping_section_ticker')}}
        </BliBanner>
        <div v-if="!isPureB2bSeller" class="store__fulfillment_section_toggles">
          <template v-for="(option, index) in pickupPointObj"  :key="index">
            <div v-if="option.isShown && (!isInstoreSeller || option.key !== 'ra_product.instore_label')" class="option">
              <BliTooltip position="bottom-center" hold-interaction hover-content>
                <template #label>
                  <BliSwitch
                    v-model="option.value"
                    @update:modelValue="setDefaultConfig(false, option)"
                    :disabled="disableL3TogglesWhenB2cIsInactive() || checkL3TogglesForPPAccess(option) || (((freeSampleValue || isArchived) && !(option.key === 'ra_product.fbb_label' && option.isShown)))
                      || (option.key === 'ra_product.cnc_label' && option.isShown && disableCnc) || (isOnlyDistributionPPSelected && option.key !== 'ra_product.fbb_label')">
                    {{$t(option.key)}}
                  </BliSwitch>
                </template>
                <template #content v-if="isPureInstoreProduct() || (option.key === 'ra_product.cnc_label' && option.isShown && disableCnc) || (isOnlyDistributionPPSelected && option.key !== 'ra_product.fbb_label')">
                  <div v-if="isPureInstoreProduct()">
                    {{$t('ra_product.b2c_disabled_tooltip_1')}} <label class="tooltip__btn" @click="scrollToTop">{{$t('ra_product.sales_option_menu_button_name')}}</label> {{$t('ra_product.b2c_disabled_tooltip_2')}}
                  </div>
                  <div v-else-if="option.key === 'ra_product.cnc_label' && option.isShown && disableCnc">{{$t('bopis_restriction.no_bopis_support')}}</div>
                  <div v-else-if="isOnlyDistributionPPSelected && option.key !== 'ra_product.fbb_label'">{{$t('ranch_market.shipping_type_disabled')}}</div>
                </template>
              </BliTooltip>
              <BliTooltip position="bottom-center">
                <template #label>
                  <BliIconSiCircleInfo class="option__icon" fill="rgba(0, 0, 0, 0.38)" height="21" width="21"/>
                </template>
                <template #content>
                  {{$t(option.tooltipMsg)}}
                </template>
              </BliTooltip>
            </div>
          </template>
        </div>
        <div v-if="!getFeatureSwitchData.mppForWhEnabled || (!checkMultiPickupPointEnabled())" class="store__fulfillment_section_pickup heading__text" :class="{'header__margin': isPureB2bSeller}">
          <div v-if="pageName!=='edit' && !Object.keys(pickupDetails).length &&
            !totalselectedPickupPoints">
            {{$t('ra_product.select_pickup_point')}}<span v-if="!pickupPointObj.fbb.value" class="asterisk">*</span>
            <div class="heading__subtext">{{$t('ra_product.pickup_point_subtext')}}</div>
          </div>
          <div v-else-if="Object.keys(pickupDetails).length">
            {{pickupDetails.name}}
            <div class="heading__subtext">
              {{pickupDetails.address}}
            </div>
          </div>
          <div v-else>
            {{$t('ra_product.selected_pickup_point')}}<span v-if="!pickupPointObj.fbb.value" class="asterisk">*</span>
            <div class="heading__subtext">{{$t('ra_product.multiple_pickup_selected', {selectedPickup: totalselectedPickupPoints})}}</div>
          </div>
          <BliButton prominence="primary" size="small" @click="togglePickupPointPopup()">
            <template #item-leading>
              <span v-if="pageName !== 'edit'"><BliIconSiLocation fill="#ffffff" class="edit__icon"/> {{$t('ra_product.change_pickup_point')}}</span>
              <span v-else><BliIconSiEdit fill="#ffffff" class="edit__icon"/>{{$t('ra_product.edit_pickup_point')}}</span>
            </template>
          </BliButton>
        </div>
        <div v-else class="store__fulfillment_section_pickup heading__text" :class="{'header__margin': isPureB2bSeller}">
          <div v-if="pageName!=='edit' && (!Object.keys(pickupDetails).length && !totalselectedPickupPoints)
            && (!Object.keys(fbbPickupDetails).length && !totalselectedFbbPickupPoints)">
            {{$t('ra_product.select_pickup_point')}}<span class="asterisk">*</span>
            <div v-if="pickupPointObj.fbb.value && isFbbSeller()" class="heading__subtext">{{$t('ra_product.pickup_point_subtext_with_fbb')}}</div>
            <div v-else class="heading__subtext">{{$t('ra_product.pickup_point_subtext')}}</div>
          </div>
          <div v-else>
            <span v-if="pageName!=='edit'">{{$t('ra_product.select_pickup_point')}}</span>
            <span v-else>{{$t('ra_product.pickup_point_heading')}}</span>
            <span class="asterisk">*</span>
            <div v-if="(pickupPointObj.fbb.value && isFbbSeller()) || checkMultiPickupEnabled" :key="selectedPickupPointRefreshCount" class="heading__subtext">
              <span v-if="getSeletedPickupPointDetails.regularPickupPointCount && getSeletedPickupPointDetails.fbbPickupPointCount">
                {{$t('ra_product.multiple_pickup_selected_with_fbb', {selectedPickup: getSeletedPickupPointDetails.regularPickupPointCount, selectedFBBPickup: getSeletedPickupPointDetails.fbbPickupPointCount})}}
              </span>
              <span v-else-if="getSeletedPickupPointDetails.fbbPickupPointCount">
                {{$t('ra_product.multiple_pickup_selected', {selectedPickup: getSeletedPickupPointDetails.fbbPickupPointCount})}}
              </span>
              <span v-else-if="getSeletedPickupPointDetails.regularPickupPointCount">
                {{$t('ra_product.multiple_selected_pp', {selectedPickup: getSeletedPickupPointDetails.regularPickupPointCount})}}
              </span>
            </div>
            <div v-else class="heading__subtext">
              {{$t('ra_product.multiple_selected_pp', {selectedPickup: getSeletedPickupPointDetails.regularPickupPointCount})}}
            </div>
          </div>
          <BliButton v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PICKUP-POINT_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit' }"
            prominence="primary"
            size="small" @click="togglePickupPointPopup()">
            <template #item-leading>
              <span v-if="pageName !== 'edit'"><BliIconSiLocation fill="#ffffff" class="edit__icon"/> {{$t('ra_product.change_pickup_point')}}</span>
              <span v-else><BliIconSiEdit fill="#ffffff" class="edit__icon"/>{{$t('ra_product.edit_pickup_point')}}</span>
            </template>
          </BliButton>
        </div>
        <div v-if="pickupPointObj.fbb.value && isFbbSeller() && !getFeatureSwitchData.mppForWhEnabled">
          <div class="fbb__heading">{{$t('ra_product.fbb_pickup_point')}}</div>
          <div
            class="store__fulfillment_section_pickup heading__text">
            <div v-if="pageName!=='edit' && !Object.keys(fbbPickupDetails).length &&
              !totalselectedFbbPickupPoints">
              <div class="heading__subtext">{{$t('ra_product.pickup_point_subtext')}}</div>
            </div>
            <div v-else-if="Object.keys(fbbPickupDetails).length">
              <span class="heading__name">{{fbbPickupDetails.name}}</span>
              <div class="heading__subtext">
                {{fbbPickupDetails.address}}
              </div>
            </div>
            <div v-else>
              {{$t('ra_product.selected_pickup_point')}}
              <div class="heading__subtext">{{$t('ra_product.multiple_pickup_selected', {selectedPickup: totalselectedFbbPickupPoints})}}</div>
            </div>
            <BliButton v-if="getFbbPickupPointList.metadata && getFbbPickupPointList.metadata.totalItems > 1"
              prominence="primary" size="small" @click="togglePickupPointPopup(true)">
              <template #item-leading>
              <span v-if="pageName !== 'edit'"><BliIconSiLocation fill="#ffffff" class="edit__icon"/> {{$t('ra_product.change_pickup_point')}}</span>
              <span v-else><BliIconSiEdit fill="#ffffff" class="edit__icon"/>{{$t('ra_product.edit_pickup_point')}}</span>
            </template>
            </BliButton>
          </div>
        </div>
        <div class="store__fulfillment_section_default">
          <BliCheckbox v-model="isMainPickupChecked" @update:modelValue="saveDefaultSettings(isMainPickupChecked)">
            {{$t('ra_product.set_default_config')}}
          </BliCheckbox>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import shared from './js/store-fulfillment'
export default Object.assign({}, shared)
</script>
<style type="text/css" lang="scss">
.store__fulfillment {
  &_section {
    background: $white;
    margin: 18px 0;
    padding: 25px 25px 24px 24px;
    width: $pdp-new-width;
    border: 1px solid $light-border-grey;
    border-radius: 16px;
    &_content {
      @include font-semibold(2, 100);
      color: $sticky-tab-color;
      .location__icon {
        vertical-align: middle;
        margin-right: 8px;
      }
      .store__fulfillment_ticker {
        margin-top: 16px;
      }
    }
    &_toggles {
      margin-top: 16px;
      display: flex;
      flex-wrap: wrap;
      column-gap: 16px;
      .option {
        display: flex;
        background: $selected-background-color;
        border-radius: 8px;
        padding: 8px;
        flex: 1 1 209px;
        margin-bottom: 16px;
        @include font-semibold(-2, 100);
        color: $breadcrumb-color;
        &__icon {
          margin-left: 2px;
        }
        &:only-child {
          width: 100%;
        }
      }
    }
    &_pickup {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 16px;
      .heading__subtext {
        @include font-normal(-2, 100);
        color: $breadcrumb-color;
        margin-top: 8px;
        max-width: 388px;
      }
    }
    &_default {
      border-top: 1px solid $light-border-grey;
      padding-top: 10px;
      @include font-normal(-2, 100);
      .checkbox input+label {
        color: $black-11 !important;
      }
    }
    .heading__text.header__margin {
      margin-top: 16px;
    }
    .heading__text {
      @include font-semibold(0, 100);
      color: $sticky-tab-color;
    }
    .heading__name {
      @include font-semibold(-2, 100);
      color: $breadcrumb-color;
    }
    .heading__subtext {
      @include font-normal(-2, 100);
      color: $black-11;
    }
    .fbb__heading {
      margin-bottom: 8px;
      padding-top: 16px;
      border-top: 1px solid $light-border-grey;
      @include font-semibold(0, 100);
      color: $sticky-tab-color;
    }
    .asterisk {
      color: $red-1;
    }
    .edit__icon {
      vertical-align: middle;
      margin-right: 4px;
    }
    .tooltip__btn {
      color: $cerulean;
      cursor: pointer;
    }
  }
}
</style>