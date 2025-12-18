<template>
  <div id="flow1-footer" class="product__footer">
    <cancel-popup v-if="openCancelPopUp" @closeCancelPopup="toggleCancelPopup"/>
    <product-history v-if="openProductHistory"
      :productData="historyProductData"
      @closeHistoryPopUp="closeHistoryPopUp"/>
    <div class="left__section"></div>
    <div class="footer">
      <div class="btn__wrpr">
        <BliButton prominence="secondary" class="footer__btn" width="160" size="small"
          @click="pageName==='flow1'? toggleCancelPopup() : cancelForViewAndEdit()">
          <!-- Width is 0 because we don't need to show this icon, added icon bcz button 
            was not getting aligned with other buttons as all of them had icons.-->
          <BliIconSiOpenNew height="16" width="0" class="footer__btn_cancel"/>
          {{ $t("add-new-product.cancel-btn") }}
        </BliButton>
        <BliTooltip>
          <template #label>
            <BliButton v-if="pageName === 'view' && !this.isArchived"
              prominence="secondary"
              class="footer__btn" width="160" size="small" 
              :disabled="isMaximumProductLimitReached || isSellerHavingPenalty"
              @click="redirectToCopyProduct()">
              <template #item-leading>
                <BliIconSiCopy />
              </template>
              {{$t("product-detail.copy-product")}}
            </BliButton>
          </template>
          <template #content v-if="isSellerHavingPenalty">
            {{$t('seller_penalty.tooltip_text')}}
          </template>
        </BliTooltip>
      </div>
      <div class="btn__wrpr">
        <BliButton v-if="pageName === 'flow1' || pageName === 'flow2' || pageName === 'copyProduct'"
          prominence="secondary" width="160" size="small"
          class="footer__btn" :disabled="disablePreviewBtn()" @click="goToSeoulPage(); pushTrackerEvent('preview')">
          <BliIconSiOpenNew height="16"/>
          {{ $t("ra_product.preview")}}
        </BliButton>
        <BliButton v-if="pageName === 'flow1' || pageName === 'flow2' || pageName === 'copyProduct'"
          :width="isBundleProduct ? '261' : '160'" size="small" @click="validateData()">
          <template #item-leading>
            <BliIconSiUpload height="16"/>
          </template>
          {{ isBundleProduct ? $t('bundle_product.submit_product_bundle') : $t("add-new-product.submit") }}
        </BliButton>
        <BliButton v-if="pageName === 'view' || pageName === 'edit'"
          prominence="secondary" size="small" width="160"
          class="footer__btn" @click="historyPopUp()" >
          <template #item-leading>
            <BliIconSiTime height="16"/>
          </template>
          {{ $t("product-suspension.history")}}
        </BliButton>
        <BliButton v-if="(pageName === 'view' && !this.isArchived && $route.name !== 'suspendedDetailPage') && $route.name !== 'archiveDetailPage'" size="small"
          width="160" class="footer__btn" @click="editProduct()">
          <template #item-leading>
            <BliIconSiEdit height="16"/>
          </template>
          {{$t('ra_product.edit_product')}}
        </BliButton>
        <BliButton v-if="pageName === 'edit' || this.isArchived" @click="saveProduct()" size="small" :width="isNeedCorrection ? '261' : '160'">
          <!-- Width is 0 because we don't need to show this icon, added icon bcz button 
            was not getting aligned with other buttons as all of them had icons.-->
          <BliIconSiTime height="16" width="0" class="footer__btn_save"/>
          {{isNeedCorrection ? $t('need_correction.submit_to_reviewer') : $t("add-new-product.save")}}
        </BliButton>
      </div>
    </div>
  </div>
</template>

<script src="./js/product-footer.js"></script>

<style type="text/css" lang="scss" scoped>
@import "@/assets/css/sass/main.scss";
.product__footer {
  width: 100%;
  .left__section {
    width: 224px;
  }
  .footer {
    width: 996px;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    &__btn {
      &_cancel, &_save {
        opacity: 0;
      }
    }
    &__btncopy {
      top: 4px;
    }
    .btn__wrpr {
      display: flex;
      gap: 12px;
    }
  }
}
</style>
