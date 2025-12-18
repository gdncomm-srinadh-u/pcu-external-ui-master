<template>
  <div id="assembly-request-form" class="request__form">
    <dls-dialog-box v-if="isDialogBoxOpen" :dialogData="dialogData"/>
    <product-selection-popup v-if="isOpenSelectProductPopup"
      :requestListDetails="getListDetailsBasedOnCurrentRoute"
      :previousSelectedProductListMap="selectedProductListMap"
      @close-popup="toggleSelectProductPopup"
      @previousSelectedProductListMap="selectedProductListMap"
      @update-selected-products="updateSelectedProdForAssembly"/>
    <mass-upload-popup v-if="isOpenMassUploadPopup"
      :requestPageName="getListDetailsBasedOnCurrentRoute"
      @close-popup="isOpenMassUploadPopup = false"/>
    <bundle-listing-header
      :headerTitle="$route.name === 'assemblyRequestForm' ? 'assembly_request_form' : 'disassembly_request_form'"/>
    <div class="request__form_wrpr container">
      <div class="request__form_wrpr_header">
        <div class="left__container">
          <div>
            <div>{{$t('product_assembly.product_bundle')}}</div>
            <div class="left__container_subtext">
              {{$route.name === 'assemblyRequestForm' ? $t('product_assembly.select_product_for_assembly') : $t('product_assembly.select_product_for_disassembly')}}
            </div>
          </div>
        </div>
        <div class="right__container">
          <BliButton prominence="secondary" size="small" @click="checkBulkProcessInQueue()">
            {{$t('product_assembly.mass_upload')}}
          </BliButton>
          <BliButton prominence="secondary" size="small" width="125" class="action__product_btn"
            @click="toggleSelectProductPopup">
            {{$t('product_assembly.select_product')}}
          </BliButton>
        </div>
      </div>
      <hr>
      <div class="request__form_wrpr_selected">
        {{$t('product_assembly.selected_product_count', {selectedProductCount: itemRecipeDetails.content.length})}}
      </div>
      <div v-if="!itemRecipeDetails.content.length" class="no__product_yet">
        {{$t('product_assembly.no_product_yet')}}
      </div>
      <assembly-request-list v-else
        :key="updateAssemblyListCount"
        :itemRecipeDetails="itemRecipeDetails"
        :requestListDetails="getListDetailsBasedOnCurrentRoute"
        @delete-selected-product="deleteSelectedProduct"
        @update-assembly-list="updateAssemblyListDetails"/>
    </div>
    <div class="request__form_submit_button">
      <div class="submit__request container">
        <BliButton :disabled="!itemRecipeDetails.content.length"
          width="124"
          @click="createAssemblyOrDisassembly()">
          {{$t('product_assembly.submit')}}
        </BliButton>
      </div>
    </div>
  </div>
</template>

<script type="text/javascript" src="./js/assembly-request-form.js"></script>

<style type="text/css" lang="scss" scoped>
.request__form {
  &_wrpr {
    margin: 24px auto;
    border: 1px solid $light-border-grey;
    border-radius: 16px;
    padding: 24px;
    hr {
      border: 0;
      border-top: 1px solid $gray-bg;
    }
    &_header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 24px;
      @include font-semibold(4, 100);
      .left__container {
        display: flex;
        column-gap: 8px;
        &_subtext {
          @include font-normal(-2, 100);
          margin-top: 2px;
          color: $black-60;
        }
      }
      .right__container {
        display: flex;
        column-gap: 8px;
      }
    }
    &_selected {
      font-size: 12px;
      color: $black-11;
      margin-bottom: 8px;
    }
    .no__product_yet {
      height: 80px;
      margin-top: 8px;
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: 8px;
      background: $gray-bg;
      color: $gray-2;
    }
  }
  &_submit_button {
    box-shadow: 0px 1px 6px 0px $black-12;
    padding: 24px;
    .submit__request {
      display: flex;
      justify-content: flex-end;
    }
  }
}
</style>
