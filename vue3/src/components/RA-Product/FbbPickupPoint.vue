<template>
  <div id="fbb-pickup-point" class="fbb__pickup_point">
    <dls-dialog-box v-if="isDialogBoxOpen"
      dialogWidth="dialog-style"
      buttonWidth="productDetail__btn"
      :dialogData="dialogData"/>
    <div v-if="isPpPartialUpdateError">
      <BliBanner status="error">
        <div class="ticker__content">{{$t('product-detail.partial-fail-error')}}</div>
      </BliBanner>
    </div>
    <div v-if="!isEditPickupPoint && itemAndPickupPointInfo.length > 1">
      <BliRadio v-model="selectedRadioIndex" :value="0" @input="changeRadioOption(0)">{{$t('product-detail.use-one-location')}}</BliRadio>
      <BliRadio v-model="selectedRadioIndex" :value="1" @input="changeRadioOption(1)">{{$t('product-detail.use-diff-location')}}</BliRadio>
    </div>
    <div v-if="selectedRadioIndex === 0 || isEditPickupPoint">
      <fbb-pickup-point-dropdown
        :index="variantIndex"
        :fbbPickupPointDetails="fbbPickupPointDetails"
        :selectedPickupPointCode="finalSelectedFbbPickupPoints[isEditPickupPoint && itemAndPickupPointInfo.length > 1 ? 'differentPickupPoint' : 'samePickupPoint']"
        :selectedRadioIndex="selectedRadioIndex"
        :pickupPointDetailsByPPCodes="pickupPointDetailsByPPCodes"
        :pageName="pageName"
        :dropdownActive="dropdownActive[variantIndex]"
        :modalContainerRef="$refs.modalContainer"
        @update-pickup-point="updatePickupPoint"
        @get-pickup-point-info="getPickupPointInfo"/>
    </div>
    <div v-if="selectedRadioIndex === 1 && !isEditPickupPoint" class="fbb__pickup_point_table">
      <BliTable>
        <thead>
          <tr>
            <th v-for="(title, index) in titles" :key="index" scope="col">{{title}}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, infoIndex) in itemAndPickupPointInfo.slice(pageData.startIndex, pageData.endIndex)"
            :key="`variantName-${infoIndex}`">
            <td>
              <div class="variant__name">
                {{item.variantName}}
              </div>
            </td>
            <td>
              <div>
                <fbb-pickup-point-dropdown
                  :fbbPickupPointDetails="fbbPickupPointDetails"
                  :index="pageName === 'edit' ? index : (index + (pickupPointParams.size * (pageNum - 1)))"
                  :selectedPickupPointCode="finalSelectedFbbPickupPoints['differentPickupPoint']"
                  :selectedRadioIndex="selectedRadioIndex"
                  :pickupPointDetailsByPPCodes="pickupPointDetailsByPPCodes"
                  :pageName="pageName"
                  :dropdownActive="dropdownActive[variantIndex]"
                  :modalContainerRef="$refs.modalContainer"
                  @update-pickup-point="updatePickupPoint"
                  @get-pickup-point-info="getPickupPointInfo"/>
              </div>
            </td>
          </tr>
        </tbody>
      </BliTable>
    </div>
    <div v-if="showFooterComponent" class="pagination__section">
      <BliPagination
        :total="Math.ceil(fbbPickupPointDetails.metadata.totalItems/pickupPointParams.size)"
        :current="pageNum"
        @update:current="changePage"/>
    </div>
    <div class="fbb__pickup_point_footer">
      <BliButton prominence="primary" @click="saveWarehouseLocations()">{{$t('product-detail.save')}}</BliButton>
      <BliButton prominence="tertiary" @click="closeFbbPickupPointPopup()">{{$t('product-listing.cancel')}}</BliButton>
    </div>
  </div>
</template>

<script src="./js/fbb-pickup-point.js"></script>
<style type="text/css" lang="scss" scoped>
  .fbb__pickup_point {
    margin-top: 16px;
    .address {
      @include font-normal(-2, 100);
      width: 100%;
      color: $breadcrumb-color;
      padding-top: 8px;
      line-height: 1.29
    }
    &_table {
      max-height: 343px;
      overflow-y: scroll;
      .variant__name {
        word-break: break-word;
      }
    }
    &_footer {
      display: flex;
      flex-flow: row-reverse;
      margin-top: 24px;
    }
  }
</style>
