<template>
  <div id="product-specificatons" class="product__specs">
    <div v-if="getSelectedCatName">
      <div v-if="basicViewAttributes.length || advancedViewAttributes.length">
        <div class="product__specs_title">
          {{$t('ra_product.specification')}}
        </div>
        <div class="product__specs_infotext">
          {{$t('ra_product.spec_info')}}
        </div>
      </div>
      <div v-if="basicViewAttributes.length" class="gridlist grid-direction-row  recommended__attr_details">
        <div
          v-for="(attr, index) in basicViewAttributes"
          :id="attr.id"
          :key="index"
          :class="[index%2 !== 0 ? 'right_values' : 'left_values']">
          <form-element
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
            :key="attr.id"
            :isNeedRevision="isNeedRevision(attr.attributeCode)"
            :isRevised="isRevised(attr.attributeCode)"
            :pageName="pageName"
            :dsExtraction="attr.dsExtraction"
            @updated-item-data="madeCorrectionToFields(attr.attributeCode)"
            @is-fields-edited="updateFieldsEditedData"
            @updateWarrentyFlag="updateWarrentyFlag"/>
        </div>
      </div>
      <div v-if="advancedViewAttributes.length" class="advanced__attr">
        <div class="info">
          <div class="info__text">{{$t('ra_product.other_spec')}}</div>
          <div v-if="basicViewAttributes.length" @click="displayOtherSpecifications()" class="link">
            <span>
              <component :is="showOtherSpecifications ? 'BliIconSiChevronUp' : 'BliIconSiChevronDown'" height="18" width="18" fill="#006DEA"/>
            </span>
          </div>
        </div>
        <div v-if="showOtherSpecifications || !basicViewAttributes.length" class="other__specification">
          <div class="gridlist grid-direction-row  other__specification_details">
            <div
              v-for="(attr, index) in advancedViewAttributes"
              :id="attr.id"
              :key="index"
              :class="[index%2 !== 0 ? 'right_values' : 'left_values']">
              <form-element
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
                :pageName="pageName"
                :dsExtraction="attr.dsExtraction"
                @updated-item-data="madeCorrectionToFields(attr.attributeCode)"/>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import shared from './js/product-specification'
export default Object.assign({}, shared)
</script>

<style lang="scss" scoped>
@import '@/assets/css/sass/components/_grid.scss';
.product__specs {
  margin-top: 30px;
  &_title {
    @include font-bold(0, 100);
    margin-bottom: 12px;
  }
  &_infotext {
    @include font-normal(-2, 100);
    color: $breadcrumb-color;
    margin-bottom: 16px;
  }
  .left_values {
    width: 466px;
    margin-right: 16px;
  }
  .right_values {
    width: 466px;
  }
  .recommended__attr_details {
    padding-top: 10px;
  }
  .advanced__attr {
    .info {
      display: flex;
      justify-content: space-between;
      @include font-semibold(-2, 100);
      background-color: $selected-background-color;
      padding: 8px 8px 6px 8px;
      border-radius: 4px;
      color: $gray-8;
      &_text {
        padding-top: 5px;
      }
      .link {
        cursor: pointer;
      }
    }
    .other__specification {
      margin-top: 16px;
    }
  }
}
</style>
