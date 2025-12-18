<template>
  <div class="single__pickup_modal" id="single-pickup-popup">
    <dls-dialog-box v-if="isDialogBoxOpen"
      dialogWidth="dialog-style"
      buttonWidth="productDetail__btn"
      :dialogData="dialogData"/>
    <BliModal :active="pickupPointModal" ref="modalContainer">
      <BliModalHeader @close="clickOnCancel()">
        <template #title>
          <div>{{$t('product-detail.store-warehouse-heading')}}</div>
        </template>
      </BliModalHeader>
      <BliModalBody :class="{'b-freeze': isDropdownActive}">
        <div class="single__pickup_modal_header">
          <div class="single__pickup_modal_header_helper">
            {{$t('ra_product.set_pickup_info')}} 
            <a :href="pickupPointUrl" aria-label="pickup point url" target="_blank" rel="noopener noreferrer">
              {{$t('ra_product.here')}}
            </a>
          </div>
        </div>
        <div class="single__pickup_modal_body">
          <div v-if="selectedRadioIndex === 0 && showNoPinPointWarningMsg"
            class="no__pinpoint_warning"
            id="no-pinpoint-warning-msg">
            <BliBanner status="alert">
              <div class="ticker__content">
                {{$t('add-new-product.warning-pin-point')}}
                <a :href="getPinPointPageUrl(finalSelectedPickupPoint['samePickupPoint'][0].pickupPointId)" target="_blank" aria-label="Pinpoint page Url" rel="noopener noreferrer">
                  {{$t('add-new-product.warning-pin-point-link-text')}}
                </a>
                {{$t('add-new-product.warning-pin-point-end')}}
              </div>
            </BliBanner>
          </div>
          <div v-if="showErrorList.length">
            <BliBanner status="danger" has-icon>
              <div class="ticker__content">{{$t('product-detail.partial-fail-error')}}</div>
            </BliBanner>
          </div>
          <div v-if="!readOnly && (itemsInfo && itemsInfo.length > 1)" class="single__pickup_modal_body_radio">
            <BliRadio v-model="selectedRadioIndex" :value="0" @change="changeRadioOption(0)">{{$t('product-detail.use-one-location')}}</BliRadio>
            <BliRadio v-model="selectedRadioIndex" :value="1" @click="changeRadioOption(1)">{{$t('product-detail.use-diff-location')}}</BliRadio>
          </div>
          <div v-if="!readOnly && selectedRadioIndex === 0" class="single__pickup_modal_body_dropdown">
            <div v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PICKUP-POINT_CHANGE-DATA',
              READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PICKUP-POINT_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit' }">
              <pickup-point-dropdown
                :key="isError"
                :index="0"
                :showDefaultCheckbox="true"
                :readOnly="readOnly"
                :showError="showError"
                :allPickupPointsInfo="allPickupPointsInfo"
                :singlePickupPopupDetails="singlePickupPopupDetails"
                :selectedPickupPointCode="finalSelectedPickupPoint['samePickupPoint']"
                :selectedDefaultPickupPointCode="defaultPickupPointCode"
                :selectedRadioIndex="selectedRadioIndex"
                :pickupPointDetailsByPPCodes="pickupPointDetailsByPPCodes"
                :pageName="pageName"
                :dropdownActive="dropdownActive[0]"
                :modalContainerRef="$refs.modalContainer"
                @update-pickup-point="updatePickupPoint"
                @update-default-address="updateDefaultAddress"
                @get-pickup-point-info="getPickupPointInfo"
                @show-no-pin-point-warning="showNoPinPointWarning"
                @change-dropdown-status="updateDropdownStatus"/>
            </div>
          </div>
          <div v-if="readOnly || (!readOnly && selectedRadioIndex === 1)"
            class="single__pickup_modal_body_table"
            id="single-pickup-modal-body-table">
            <BliTable>
              <thead>
                <tr>
                  <th v-for="(title, index) in titles" :key="index" scope="col">{{ title }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, infoIndex) in itemsInfo.slice(pageData.startIndex, pageData.endIndex)"
                  :key="`variantName-${infoIndex}`">
                  <td>
                    <div class="variant__name">
                    {{item.variantName}}
                  </div>
                  </td>
                  <td>
                    <div v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PICKUP-POINT_CHANGE-DATA',
                      READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PICKUP-POINT_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit' }">
                      <pickup-point-dropdown
                        :key="isError"
                        :showDefaultCheckbox="false"
                        :readOnly="readOnly"
                        :showError="showError"
                        :allPickupPointsInfo="allPickupPointsInfo"
                        :singlePickupPopupDetails="singlePickupPopupDetails"
                        :index="pageName === 'edit' ? infoIndex : (infoIndex + (pickupPointParams.size * (pageNum - 1)))"
                        :selectedPickupPointCode="finalSelectedPickupPoint['differentPickupPoint']"
                        :selectedRadioIndex="selectedRadioIndex"
                        :pickupPointDetailsByPPCodes="pickupPointDetailsByPPCodes"
                        :pageName="pageName"
                        :dropdownActive="dropdownActive[infoIndex]"
                        :modalContainerRef="$refs.modalContainer"
                        @update-pickup-point="updatePickupPoint"
                        @get-pickup-point-info="getPickupPointInfo"
                        @change-dropdown-status="updateDropdownStatus"/>
                    </div>
                  </td>
                </tr>
              </tbody>
            </BliTable>
          </div>
        </div>
        <div v-if="showFooterComponent()" class="single__pickup_modal_pagination_section">
          <BliPagination
            size="small"
            :current="pageNum"
            :total="Math.ceil(singlePickupPopupDetails.metadata.totalItems/pickupPointParams.size)"
            @update:current="changePage"/>
        </div>
      </BliModalBody>
      <BliModalFooter>
        <div>
          <BliButton prominence="tertiary" @click="clickOnCancel()">{{$t('product-listing.cancel')}}</BliButton>
          <BliButton prominence="primary" @click="saveWarehouseLocations()">{{$t('product-detail.save')}}</BliButton>
        </div>
      </BliModalFooter>
    </BliModal>
  </div>
</template>
<script type="text/javascript" src="./js/single-pickup-popup.js"></script>
<style type="text/css" lang="scss" scoped>
.single__pickup_modal {
  &_header {
    &_title {
      @include font-semibold(2, 100);
      line-height: 22px;
    }
    &_helper {
      @include font-normal(-2, 100);
      margin-bottom: 16px;
      a {
        color: $blue-2;
      }
    }
  }
  &_body {
    min-height: 252px;
    &_radio {
      display: flex;
      justify-content: space-between;
    }
    &_table {
      .variant__name {
        word-break: break-all;
        width: 232px;
      }
    }
    .no__pinpoint_warning {
      margin-bottom: 27px;
    }
  }
  &_pagination_section {
    display: flex;
    flex-flow: row-reverse;
    margin-top: 20px;
  }
}
</style>
