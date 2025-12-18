<template>
  <div id="product-specificatons" class="product__specs" :key="specificationSectionKey">
    <DlsDialogBox v-if="isDlsDialogBoxOpen" :dialogData="dialogData" @closeDialogBox="closeDialogBox"/>
    <BliModal :bli-active.sync="visibleModal" placement="mobile-left desktop-left" type="fullpage new">
      <BliModalContainer>
        <BliHeader has-back-button :left-menu="['back']" :title="$t(`ra_product.specification`)">
          <div @click="goToPreviousPage()" slot="back">
            <BliIconArrowLeft />
          </div>
        </BliHeader>
        <div v-if="getSelectedCatName" class="product__specs_content">
          <div v-if="basicViewAttributes.length || advancedViewAttributes.length">
            <div class="product__specs_infotext">
              {{$t('ra_product.spec_info')}}
            </div>
          </div>
          <div v-else class="product__specs_empty">
            <span class="no__specification">{{$t('ra_product.no_specification_info')}}</span>
            <span class="no__specification_content">{{$t('ra_product.no_specification_text')}}</span>
          </div>
          <div v-if="basicViewAttributes.length" class="gridlist grid-direction-row">
            <div
              v-for="(attr, index) in basicViewAttributes"
              :id="attr.id"
              :key="index"
              class="values">
              <form-element-mobile
                step="productSpecification"
                validationFun="isEmpty"
                errorMsg="error-messages.must-be-filled"
                maxlength="255"
                :name="attr.id"
                :label="attr.name"
                :labelEnglish="attr.nameEnglish ? attr.nameEnglish : attr.name"
                :placeholder="formEleType[attr.attributeType] === 'PREDEFINED_ATTRIBUTE' ? $t('add-new-product.select-type'): ''"
                :mandatory="attr.mandatory"
                :basicView="attr.basicView || attr.skuValue"
                :options="getAttrAllValues[attr.attributeCode]"
                :eleType="formEleType[attr.attributeType]"
                :key="attr.id + specificationSectionKey"
                :isNeedRevision="isNeedRevision(attr.attributeCode)"
                :isRevised="isRevised(attr.attributeCode)"
                @updated-item-data="madeCorrectionToFields(attr.attributeCode)"
                @updateWarrentyFlag="updateWarrentyFlag"
                @updated-data="updateSpecificationData($event, attr.id, attr.mandatory, attr.name, attr.basicView || attr.skuValue)"/>
            </div>
          </div>
          <div v-if="advancedViewAttributes.length" class="advanced__attr">
            <div class="info">
              <div>{{$t('ra_product.other_spec')}}</div>
              <div v-if="basicViewAttributes.length" @click="displayOtherSpecifications()" class="link">
                <span><BliIconChevronDown :class="[showOtherSpecifications ? 'other__attr_open' : 'other__attr_close']"/></span>
                <span>{{showOtherSpecifications ? $t('ra_product.hide') : $t('ra_product.view_all')}}</span>
              </div>
            </div>
            <div v-if="showOtherSpecifications || !basicViewAttributes.length" class="other__specification">
              <div
                v-for="(attr, index) in advancedViewAttributes"
                :id="attr.id"
                :key="index"
                class="values">
                <form-element-mobile
                  step="productSpecification"
                  validationFun="isEmpty"
                  errorMsg="error-messages.must-be-filled"
                  maxlength="255"
                  :name="attr.id"
                  :label="attr.name"
                  :labelEnglish="attr.nameEnglish ? attr.nameEnglish : attr.name"
                  :placeholder="$t('add-new-product.select-type')"
                  :mandatory="attr.mandatory"
                  :basicView="attr.basicView"
                  :options="getAttrAllValues[attr.attributeCode]"
                  :eleType="formEleType[attr.attributeType]"
                  :key="attr.id"
                  :isNeedRevision="isNeedRevision(attr.attributeCode)"
                  :isRevised="isRevised(attr.attributeCode)"
                  @updated-item-data="madeCorrectionToFields(attr.attributeCode)"
                  @updated-data="updateSpecificationData($event, attr.id, attr.mandatory, attr.name, attr.basicView)"/>
              </div>
            </div>
          </div>
        </div>
        <div class="product__specs_footer">
          <div class="product__specs_footer_save">
            <BliButton v-if="basicViewAttributes.length || advancedViewAttributes.length" color="info" block @click="saveSpecificationData()">
              {{$t("ra_product.save_btn")}}
            </BliButton>
            <BliButton v-else color="info" block @click="goToBackPage()">
              {{$t("add-new-product.back")}}
            </BliButton>
          </div>
        </div>
      </BliModalContainer>
    </BliModal>
  </div>
</template>

<script>
import shared from '../js/product-specification'
export default Object.assign({}, shared)
</script>

<style lang="scss" scoped>
@import '@/assets/css/sass/components/_grid.scss';
.product__specs {
  &_content {
    width: 100%;
    height: 100%;
    overflow-y: scroll;
    padding: 16px;
  }
  .blu-header {
    z-index: unset;
  }
  .values {
    width: 100%;
  }
  &_empty {
    height: 138px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    background-color: $silver-one;
    border-radius: 8px;
    text-align: center;
    .no__specification {
      @include font-semibold(-2, 100);
      color: $breadcrumb-color;
      &_content {
        padding: 0px 20px;
        @include font-normal(-2, 100);
        color: $breadcrumb-color;
      }
    }
  }
  &_infotext {
    @include font-normal(-2, 100);
    color: $breadcrumb-color;
    margin-bottom: 16px;
  }
  &_footer {
    width: 100%;
    background-color: $white;
    box-shadow: 0px 0px 16px -4px $gray-border;
    bottom: 0;
    position: sticky;
    z-index: 10;
    &_save {
      padding: 16px;
      .blu-btn.b-info {
        margin: unset;
      }
    }
  }
  .advanced__attr {
    .info {
      display: flex;
      justify-content: space-between;
      @include font-semibold(-2, 100);
      background-color: $endeavor;
      padding: 9px;
      border-radius: 5px;
      margin-bottom: 26px;
      .link {
        color: $cerulean;
        cursor: pointer;
      }
      .other__attr_open {
        transform: rotate(-180deg);
        transition: all 200ms linear;
      }
      .other__attr_close {
        transform: rotate(0deg);
        transition: all 200ms linear;
      }
    }
  }
}
</style>
