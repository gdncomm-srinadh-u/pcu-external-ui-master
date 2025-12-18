<template>
  <div id="store-qr-popup" class="store__qr_popup">
    <BliModal :active="true" :width="step === 1 ? 'large':'medium'" id="qr-store-modal">
      <BliModalHeader @close="closeStoreQr()">
        <template #title>
          <div>{{$t('promote-store.create-qr-title')}}</div>
          <div class="store__qr_popup_body_step">
            {{step === 1 ? $t('promote-store.create-qr-store-step1-instruction') : $t('promote-store.create-qr-store-step2-instruction')}}
          </div>
        </template>
      </BliModalHeader>
      <BliModalBody>
        <store-qr-popup-step1 v-if="step === 1"
          :selectedPickupPointType="selectedPickupPointType"
          :selectedPickupPointsObj="selectedPickupPointsObj"
          :selectedFilters="requestBody"
          :pickupPointApiSuccess="pickupPointApiSuccess"
          @selectPickupPointType="selectPickupPointType"
          @fetchStoreList="fetchPickupPointDetails"
          @selectedPickupPoints="selectedPickupPoints"
        />
        <store-qr-popup-template v-else :sizes="sizes" @selectTemplate="selectTemplate" :selectedPickupPointType="selectedPickupPointType"/>
      </BliModalBody>
      <BliModalFooter>
        <div class="store__qr_popup_footer" :class="{'store__qr_popup_footer_specific': step === 1 && selectedPickupPointType === 'SPECIFIC' && getCountsBasedOnTab.metadata.totalItems > 20}">
          <div v-if="step === 1 && getCountsBasedOnTab.metadata.totalItems > 20 && selectedPickupPointType === 'SPECIFIC'" class="store__qr_popup_footer_pagination">
            <BliPagination
              class="pages"
              size="small"
              :total="getTotalPages"
              v-model:current="currentPage"
              @update:current="updatePaginationData"/>
            <BliPaginationInput v-model:current="currentPage" :total="getTotalPages" label="" size="small"/>
          </div>
          <div>
            <BliButton
              size="small"
              prominence="secondary"
              @click="secondaryAction()">
              {{step === 1 ? $t('promote-store.cancel') : $t('promote-store.back')}}
            </BliButton>
            <BliButton
              size="small"
              :disabled="Object.keys(selectedPickupPointsObj).length === 0 && selectedPickupPointType === 'SPECIFIC'"
              @click="primaryAction()">
              {{step === 1 ? $t('promote-store.next') : $t('promote-store.create')}}
            </BliButton>
          </div>
        </div>
      </BliModalFooter>
    </BliModal>
  </div>
</template>

<script type="text/javascript" src="./js/store-qr-popup.js"></script>

<style lang="scss" scoped>
.store__qr_popup {
  &_body {
    &_step {
      margin-top: 4px;
      @include font-normal(-2, 100);
      color: $black-60;
    }
  }
  &_footer {
    display: flex;
    width: 100%;
    justify-content: flex-end;
    gap: 12px;
    padding-top: 16px;
    &_specific {
      justify-content: space-between;
    }
    &_pagination {
      display: flex;
    }
  }
}
</style>
