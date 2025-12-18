<template>
  <dls-dialog-box v-if="isDialogBoxOpen" :dialogData="dialogData"/>
  <BliModal id="variant-dialog-box-blu3" :active="visibleModal" ref="modalContainer">
    <BliModalHeader @close="closeDialogBox('cancel')">
      <template #title>
        <div>{{pageName==='edit' ? $t('ra_product.edit_variant') : $t('ra_product.add_variant')}}</div>
      </template>
      <template #bottom>
        <div class="variant__sub_heading">{{pageName==='edit' ? $t('ra_product.edit_variant_help_text') : $t('ra_product.add_variant_help_text')}}</div>
        <BliBanner v-if="isWarehouseStockPresent" status="alert" full-width class="warning__banner">
          {{ $t('ra_product.warehouse_del_var_alert_banner') }}
        </BliBanner>
      </template>
    </BliModalHeader>
    <BliModalBody class="modal__body" @scroll="hideAttrList" :class="{'b-freeze': isDropdownActive}">
      <SellerPenaltyBanner v-if="isSellerHavingPenaltyPhase2" />
      <div class="dev-modal-content b-overflow-y ">
        <div class="select__attr_text">
          {{pageName==='flow1' ? $t('ra_product.select_attribute') : ''}}
          <BliBanner v-if="pageName === 'edit' && showWarningTickerOnVariantCombinationUpdate" status="alert" full-width class="banner__content">
            {{ $t('ra_product.warning_ticker_variant_update') }}
          </BliBanner>
          <BliBanner v-if="isWarehouseMerchant && pageName === 'edit'" status="info" full-width class="banner__content">
            {{ $t('ra_product.info_ticker_warehouse_merchant') }}
          </BliBanner>
          <BliBanner v-if="isDeletedValuePresent" status="alert" full-width class="banner__content">
            {{ $t('ra_product.deleted_attr_values_by_blibli') }}
          </BliBanner>
          <BliBanner v-if="isDeletedAttrPresent" status="alert" full-width class="banner__content">
            {{ $t('ra_product.deleted_attr_values_by_blibli') }}
          </BliBanner>
          <BliBanner v-if="checkAccessiblityBasedOnPageName" status="alert" full-width class="banner__content">
            {{ $t('accessibility.warning_banner_in_variant_popup') }}
          </BliBanner>
        </div>
        <div class="attribute__list"
          :class="{'red__border': isSizeTypeErrorPresent(attr)}"
          v-for="(attr, index) in productItemAttributes"
          :id="attr.name"
          :key="`definingAttrWpr${index}-${attr.selected}`">
          <template v-if="getSizeTypeNotSelectedError && isSizeTypeNotSelected(attr)">
            <BliBanner status="error" full-width>
              {{$t('ra_product.no_size_type_selected_variant_popup')}}
            </BliBanner>
          </template>
          <template v-if="(pageName === 'edit') && (Object.keys(deletedAttributeValueMap)?.length === 1) && deletedAttributeValueMap[attr.attributeCode]">
            <BliBanner status="alert" full-width>
              <div class="ticker__content">{{$t('ra_product.deleted_attr_values_by_blibli')}}</div>
            </BliBanner>
          </template>
          <div class="search__attr"
            :class="{'search__attr_error':
              (definingMandatoryObj &&
              (definingMandatoryObj.hasOwnProperty(attr.attributeCode) &&
              !definingMandatoryObj[attr.attributeCode].isValid))}">
            <div class="search__attr_container">
              <div class="attr__values_wrapper">
                <div class="attr__toggle">
                  {{getLanguageKey === 'en' ? attr.nameEnglish || attr.name : attr.name}}
                  <BliTooltip position="left-bottom">
                    <template #label>
                      <BliSwitch v-model="attr.selected"
                        :class="{'disabled__toggle' : (attr.mandatory || (isWarehouseMerchant && pageName === 'edit'))}"
                        :disabled="attr.mandatory || (isWarehouseMerchant && pageName === 'edit') || checkAccessiblityBasedOnPageName"
                        @update:modelValue="updateAttributeToggle(attr)">
                        <sup v-if="attr.mandatory" class="asterisk">*</sup>
                      </BliSwitch>
                    </template>
                    <template #content v-if="(isWarehouseMerchant && pageName === 'edit')">
                      {{$t('ra_product.warehouse_seller_edit_variant_tooltip')}}
                    </template>
                    <template #content v-if="checkAccessiblityBasedOnPageName">
                      {{$t('accessibility.disable_tooltip_in_variant_popup')}}
                    </template>
                  </BliTooltip>
                </div>
                <BliBanner v-if="getFeatureSwitchData.sizeChartPhase1 && attr.sizeAttribute && showSizeAttributeError && !seletedAttrValues[attr.attributeCode].values.length" status="error" full-width>
                  {{$t('ra_product.size_attribute_error')}}
                </BliBanner>
                <div v-if="getFeatureSwitchData.sizeChartPhase1 && attr.sizeAttribute && attr.selected
                  && getSizeValueTypes(attr)?.length"
                  class="size__attr_type">
                  <div v-for="(valueType, valueIndex) in getSizeValueTypes(attr)" :key="valueIndex">
                    <BliRadio v-model="seletedAttrValues[attr.attributeCode].selectedSizeTypeValue" :value="valueType"
                    :disabled="isAttrContainsWHStockByAttrCode(attr.attributeCode) || checkAccessiblityBasedOnPageName"
                    @update:modelValue="removeAttrValueOnSizeValueChange(attr)">
                      <span class="size__attr_type_value">{{valueType}}</span>
                    </BliRadio>
                  </div>
                </div>
                <div v-if="attr.selected" class="attr__data_input">
                  <div class="input__container">
                    <BliTooltip position="bottom-right" label-full-width>
                      <template #label>
                        <BliField v-if="attr.attributeType === 'DESCRIPTIVE_ATTRIBUTE'"
                          prominence="secondary" 
                          size="small" 
                          help-text-status="error"
                          :clearable="false"
                          :disabled="isWarehouseStockPresent || checkAccessiblityBasedOnPageName || isSellerHavingPenaltyPhase2"
                          :error="attr.minError && searchStr[attr.attributeCode]?.length && !isValidAttrValue(searchStr[attr.attributeCode].trim(), attr.attributeCode)">
                          <BliTextField
                            autocomplete="off"
                            v-model="searchStr[attr.attributeCode]"
                            :id="'definingAttr'+index"
                            :max-length="50"
                            :disabled="isWarehouseStockPresent || checkAccessiblityBasedOnPageName || isSellerHavingPenaltyPhase2"
                            :placeholder="$t('add-new-product.type_value', {'attributeName': getLanguageKey === 'en' ? attr.nameEnglish || attr.name : attr.name})"
                            @update:modelValue="checkValidation(searchStr[attr.attributeCode], attr.attributeCode, attr.attributeType)"
                            @blur="validateInputText(attr.attributeCode)"
                            @keyup="attr.minError=false; attr.name === 'Warna' && Object.keys(searchStr).length && searchStr[attr.attributeCode] && attr.attributeType === 'DESCRIPTIVE_ATTRIBUTE' ?
                              updateSelectedColorFamilyDebounceFn(searchStr[attr.attributeCode].trim(), '', true) : ''; validateInputText(attr.attributeCode)"
                            @keyup.enter="addNewAttributeValue(attr); attr.minError = !!(Object.keys(searchStr).length && searchStr[attr.attributeCode]?.length && searchStr[attr.attributeCode]?.trim()?.length < 2)"
                          />
                          <template #help-text v-if="attr.minError && Object.keys(searchStr).length && searchStr[attr.attributeCode]?.length && !isValidAttrValue(searchStr[attr.attributeCode].trim(), attr.attributeCode)">
                            {{$t('ra_product.min_char')}}
                          </template>
                        </BliField>
                        <BliDropdown v-if="attr.attributeType === 'DEFINING_ATTRIBUTE' && !(attr.name === 'Warna' && attr.attributeType === 'DESCRIPTIVE_ATTRIBUTE')"
                          class="defining__attr_dropdown"
                          prominence="secondary" :autoclose="false"
                          :fixed-tray-height="154"
                          :disabled="isDisableSizeAttrDropdown(attr) || checkAccessiblityBasedOnPageName || isSellerHavingPenaltyPhase2"
                          v-model:active="dropdownActive[index]"
                          :ref="'devDropdownFloat' + index" :float-parent-container="$refs.modalContainer"
                          @click.stop.native="attr.attributeType === 'DEFINING_ATTRIBUTE' ? !isDisableSizeAttrDropdown(attr) && showAttrList(attr.attributeCode, index) : ''">
                          <template #trigger>
                            <BliSearchBar :clearable="false" prominence="secondary" size="small"
                              :disabled="isDisableSizeAttrDropdown(attr) || checkAccessiblityBasedOnPageName || isSellerHavingPenaltyPhase2">
                              <BliTextField :placeholder="$t('add-new-product.select', {'attributeName': getLanguageKey === 'en' ? attr.nameEnglish || attr.name : attr.name})"
                                :max-length="255"
                                :disabled="isWarehouseStockPresent"
                                v-model="searchStr[attr.attributeCode]"
                                @update:modelValue="checkValidation(searchStr[attr.attributeCode], attr.attributeCode, attr.attributeType)"
                                @blur="validateInputText(attr.attributeCode)"
                                @keyup="validateInputText(attr.attributeCode)"
                              />
                            </BliSearchBar>
                          </template>
                          <template #tray>
                            <BliLists multi-select
                              v-model="seletedAttrValues[attr.attributeCode].values">
                              <BliList v-for="(value, childIndex) in getAttrList(attr.attributeCode, attr.name, attr)" :key="childIndex" :value="value.value"
                                :id="attr.name+'values'+ childIndex"
                                :disabled="seletedAttrValues[attr.attributeCode]?.values.includes(value.value) && isAttrContainsWHStock(attr.attributeCode, value.value)"
                                @listClick="createVariantWithNewValues($event, value.value, attr.name, attr.attributeCode); validateDefiningAttr($event, value.value, attr.attributeCode)">
                                <BliTooltip :floatParentContainer="dropdown" position="right-middle">
                                  <template #label>
                                    <label :for="attr.name+'values'+ childIndex">
                                      {{value.value}}
                                    </label>
                                  </template>
                                  <template #content v-if="isAttrContainsWHStock(attr.attributeCode, value.value)">
                                    {{$t('warehouse_stock.attr_disable_tooltip')}}
                                  </template>
                                </BliTooltip>
                              </BliList>
                            </BliLists>
                          </template>
                        </BliDropdown>
                      </template>
                      <template #content v-if="checkAccessiblityBasedOnPageName">
                        {{$t('accessibility.disable_tooltip_in_variant_popup')}}
                      </template>
                    </BliTooltip>
                    <div v-if="attr.name === 'Warna' && attr.attributeType === 'DESCRIPTIVE_ATTRIBUTE'" class="attr__data">
                      <div class="custom__select" :class="{'disable__button': checkAccessiblityBasedOnPageName}">
                        <BliButton prominence="tertiary" @click.stop="showColorFamilyOption(searchStr[attr.attributeCode])">
                          <span v-if="showPlaceholder(searchStr[attr.attributeCode]) === false" class="placeholder">Family Color</span>
                          <span v-else class="placeholder">
                            {{selectedColorFamily[searchStr[attr.attributeCode].trim()].value}}
                          </span>
                          <template #item-leading>
                            <span class="familycolor-icon">
                              <BliIconSiChevronUp v-if="colorFamilyKey === searchStr[attr.attributeCode] && searchStr[attr.attributeCode]"/>
                              <BliIconSiChevronDown v-else/>
                            </span>
                          </template>
                        </BliButton>
                        <ul v-if="colorFamilyKey === searchStr[attr.attributeCode] && searchStr[attr.attributeCode]"
                          v-click-outside="'hideColorFamilyOption'">
                          <li v-for="(option, index) in allAttrValues[familyColorAttrCode]"
                            @click="updateFamilyColor(searchStr[attr.attributeCode] ,option.value, true)"
                            :key="'colorFamily'+ index"
                            class="family__color">
                            <img
                              v-if="familyColorValues[option.value]['source']"
                              class="family__color_style"
                              :src="familyColorValues[option.value]['source']"
                              alt="multicolor"/>
                            <div
                              v-else-if="option.value === 'Putih'"
                              class="family__color_style family__color_white"
                              :style="{'background-color': familyColorValues[option.value]['code']}">
                            </div>
                            <div
                              v-else
                              class="family__color_style"
                              :style="{'background-color': familyColorValues[option.value]['code']}">
                            </div>
                            <div>{{option.value}}</div>
                          </li>
                        </ul>
                      </div>
                    </div>
                    <span v-if="!(attr.attributeType === 'DEFINING_ATTRIBUTE' && !(attr.name === 'Warna' && attr.attributeType === 'DESCRIPTIVE_ATTRIBUTE'))" class="plus__icon">
                      <BliButton prominence="secondary"
                        :disabled="(!searchStr[attr.attributeCode] || !isValidAttrValue(searchStr[attr.attributeCode].trim(), attr.attributeCode))"
                        @click="addNewAttributeValue(attr)">
                        <template #item-leading>
                          <BliIconSiPlus />
                        </template>
                      </BliButton>
                    </span>
                    <div
                      v-if="attr.attributeType !== 'DESCRIPTIVE_ATTRIBUTE' && showListIndex === index"
                      class="all__value_list"
                      v-click-outside="'hideAttrList'"
                      :class="{'active': showListIndex === index}">
                      <div class="add__new_color"
                        v-if="attr.name === 'Warna' && showAddColorBtn(searchStr[attr.attributeCode], getAttrList(attr.attributeCode))">
                        <p>
                          <span>{{searchStr[attr.attributeCode]}}</span>
                            {{$t('add-brand.brand-not-available')}}
                        </p>
                        <BliButton color="info" size="small" @click="addNewColor(searchStr[attr.attributeCode], attr.attributeCode)">
                          {{$t('color-flow.add-new-color')}}
                        </BliButton>
                      </div>
                    </div>
                  </div>
                  <div v-if="attr.attributeType === 'DESCRIPTIVE_ATTRIBUTE'"
                    :class="(colorValidationObj &&
                      (colorValidationObj.hasOwnProperty(attr.attributeCode) &&
                      !colorValidationObj[attr.attributeCode].isValid)) ?
                      'attribute__error': 'attribute__info'">
                    <span v-if="(colorValidationObj && (colorValidationObj.hasOwnProperty(attr.attributeCode) && !colorValidationObj[attr.attributeCode].isValid))">
                      {{$t('add-new-product.duplicate-color', {'attributeName': getLanguageKey === 'en' ? attr.nameEnglish || attr.name : attr.name})}}
                    </span>
                  </div>
                </div>
              </div>
              <div v-if="attr.selected && seletedAttrValues[attr.attributeCode] && !(attr.name === 'Warna' && (attr.attributeType === 'DESCRIPTIVE_ATTRIBUTE' || attr.attributeType === 'DEFINING_ATTRIBUTE'))" class="colour__family_wrapper"
                :key="refreshVariantObj">
                <div class="colour__family_options"
                  v-for="(attrvalue, childIndex) in seletedAttrValues[attr.attributeCode].values"
                  :key="index+childIndex">
                  <BliTooltip position="bottom-right">
                    <template #label>
                      <div class="attr__name"
                        :class="{'disabled__values': isValueDisabled(attr, attrvalue)}">
                        {{attrvalue}}
                        <div class="remove__attr" :class="{'disable__btn': isValueDisabled(attr, attrvalue)}"
                          @click="removeAttributeValue(attr.name, attrvalue, attr.attributeCode, true, true)">
                            <BliIconSiCross fill="#797F85" width="20" height="20"/>
                        </div>
                      </div>
                    </template>
                    <template v-if="isAttrContainsWHStock(attr.attributeCode, attrvalue)" #content>
                      {{$t('warehouse_stock.attr_disable_tooltip')}}
                    </template>
                  </BliTooltip>
                </div>
              </div>
              <div v-if="getFeatureSwitchData.sizeChartPhase1 && attr.sizeAttribute && getSizeValueTypes(attr)?.length && attr.selected && !isValidSizeType" class="size__type_err">
                {{$t('size_chart.size_type_err')}}
              </div>
              <div v-if="attr.selected && seletedAttrValues[attr.attributeCode] && attr.name === 'Warna' && (attr.attributeType === 'DESCRIPTIVE_ATTRIBUTE' || attr.attributeType === 'DEFINING_ATTRIBUTE')"
                :key="refreshVariantObj"
                class="colour__family_wrapper">
                <div v-for="(famColorVal, famColorKey) in familyColorGroupMap" class="colour__family_options">
                  <div class="family__color_group">
                    <div class="family__color_icon">
                      <svg v-if="famColorKey !== 'Multicolor'" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="50" stroke="#C8CBCD" stroke-width="1" :fill="familyColorValues[famColorKey].code"/>
                      </svg>
                      <img
                        v-else
                        class="family__color_style"
                        :src="familyColorValues['Multicolor']['source']"
                        alt="multicolor"/>
                    </div>
                    {{famColorKey}}
                    <div v-for="(color, colorIndex) in famColorVal">
                      <BliTooltip position="bottom-right">
                        <template #label>
                          <div class="attr__name"
                            :class="{'disabled__values': isValueDisabled(attr, color)}">
                            {{color}}
                            <div class="remove__attr" :class="{'disable__btn': isValueDisabled(attr, color)}"
                              @click="removeAttributeValue(attr.name, color, attr.attributeCode, true, true)">
                                <BliIconSiCross fill="#797F85"/>
                            </div>
                          </div>
                        </template>
                        <template v-if="isAttrContainsWHStock(attr.attributeCode, color)" #content>
                          {{$t('warehouse_stock.attr_disable_tooltip')}}
                        </template>
                      </BliTooltip>
                    </div>
                  </div>
                </div>
              </div>
              <div v-if="pageName === 'edit' && isWarehouseMerchant && attr.selected && seletedAttrValues[attr.attributeCode] && seletedAttrValues[attr.attributeCode].values &&
                !seletedAttrValues[attr.attributeCode].values.length">
                <BliBanner status="alert" full-width>
                  {{ $t('ra_product.warehouse_no_values_warning_ticker') }}
                </BliBanner>
              </div>
              <div v-else-if="(definingMandatoryObj &&
                (definingMandatoryObj.hasOwnProperty(attr.attributeCode) &&
                !definingMandatoryObj[attr.attributeCode].isValid)) && !seletedAttrValues[attr.attributeCode].values.length"
                class="error__text">
                {{$t('add-new-product.mandatory_attribute_error_text')}}
              </div>
            </div>
          </div>
        </div>

        <div v-if="Object.keys(deletedAttributesMap).length && pageName === 'edit'">
          <div v-for="(arrayOfObjects, deletedAttrKey) in deletedAttributesMap" :key="deletedAttrKey" class="attribute__list">
            <!-- have to update ticker translation -->
            <template v-if="Object.keys(deletedAttributesMap).length === 1 && deletedAttributesMap[arrayOfObjects[0].attributeCode]">
              <BliBanner status="alert">
                <div class="ticker__content">{{ $t('ra_product.deleted_attr_values_by_blibli') }}</div>
              </BliBanner>
            </template>
            <div class="search__attr">
              <div class="search__attr_container">
                <div class="attr__values_wrapper">
                  <div class="attr__toggle">
                    {{arrayOfObjects[0].attributeName}}
                    <BliSwitch v-model="visibleModal" class="disabled__toggle"
                      :disabled="true">
                      <sup v-if="arrayOfObjects[0].mandatory" class="asterisk">*</sup>
                    </BliSwitch>
                  </div>
                  <div class="attr__data_input">
                    <div class="input__container" :key="refreshVariantObj">
                      <component :is="arrayOfObjects[0].attributeType === 'DEFINING_ATTRIBUTE' && !(arrayOfObjects[0].attributeName === 'Warna' && arrayOfObjects[0].attributeType === 'DESCRIPTIVE_ATTRIBUTE') ? 'BliSearchBar' : 'BliField'"
                        prominence="secondary" size="small" :clearable="false">
                        <BliTextField :disabled="true"/>
                      </component>
                      <div v-if="arrayOfObjects[0].attributeName === 'Warna'" class="attr__data disabled__values">
                        <div class="custom__select">
                          <BliButton class="disable__btn" :disabled="true">
                            <span class="placeholder">Family Color</span>
                            <template #item-leading>
                              <span class="familycolor-icon">
                                <BliIconSiChevronDown/>
                              </span>
                            </template>
                          </BliButton>
                        </div>
                      </div>
                      <span v-if="!(arrayOfObjects[0].attributeType === 'DEFINING_ATTRIBUTE' && !(arrayOfObjects[0].attributeName === 'Warna' && arrayOfObjects[0].attributeType === 'DESCRIPTIVE_ATTRIBUTE'))" class="plus__icon">
                        <BliButton prominence="secondary" color="info" icon
                          :disabled="true">
                          <template #item-leading>
                            <BliIconSiPlus />
                          </template>
                        </BliButton>
                      </span>
                    </div>
                  </div>
                </div>
                <div v-if="seletedAttrValues[arrayOfObjects[0].attributeCode] && seletedAttrValues[arrayOfObjects[0].attributeCode].values" class="colour__family_wrapper">
                  <div class="colour__family_options" v-for="(attrvalue, childIndex) in seletedAttrValues[arrayOfObjects[0].attributeCode].values" :key="childIndex">
                    <div class="attr__name disabled__values">
                      {{attrvalue}}
                      <div class="remove__attr disable__btn" >
                        <BliIconSiCross fill="#797F85"/>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </BliModalBody>
    <BliModalFooter>
      <div class="dev-modal-footer">
        <BliButton prominence="tertiary" color="common" @click="closeDialogBox('cancel')">
          {{$t('ra_product.cancel_btn')}}
        </BliButton>
        <BliButton color="common" :disabled="(pageName === 'edit' && isWarehouseMerchant && isSaveDisable) || attributeErrorList.size || isWarehouseStockPresent"
          @click="validateWHStocks('confirm')">
          {{$t('ra_product.save_btn')}}
        </BliButton>
      </div>
    </BliModalFooter>
  </BliModal>
</template>

<script src="./js/variant-dialog-box.js"></script>

<style lang="scss" scoped>
  #variant-dialog-box-blu3 {
    .modal__body {
      padding: 8px;
      background-color: $background-grey;
      min-height: 335px;
    }
    .dev-modal-content {
      display: flex;
      flex-direction: column;
      row-gap: 16px;
    }
    .variant__sub_heading {
      @include font-normal(-2, 100);
      margin-bottom: 4px;
    }
    .warning__banner {
      margin: 16px 0 8px 0;
    }
    .select__attr_text {
      @include font-semibold(0, 100);
      color: $gray-modal;
      .banner__content {
        margin-top: 8px;
      }
    }
    .attribute__list {
      background-color: $white;
      border-radius: 8px;
      border: 1px solid $border-gray;
      padding: 12px;
    }
    .attribute__list.red__border {
      border: 1px solid $cherry-red;
    }
    .attr__values_wrapper {
      display: flex;
      flex-direction: column;
      .size__attr_type {
        display: flex;
        column-gap: 16px;
        margin-bottom: 8px;
        &_value {
          @include font-blue3-normal(-2, 100);
          color: $gray-modal;
        }
      }
    }
    .attr__toggle {
      display: flex;
      justify-content: space-between;
      align-items: center;
      @include font-blue3-normal(-2, 100);
      color: $black-87;
    }
    .disabled__toggle {
      opacity: 0.4;
    }
    .size__type_err {
      margin-top: 8px;
      @include font-blue3-normal(-4, 100);
      color: $red-1;
    }
    .colour__family {
      &_wrapper {
        display: flex;
        gap: 8px;
        margin-top: 8px;
        flex-wrap: wrap;
      }
      &_options {
        display: flex;
        gap: 16px 8px;
        .attr__name {
          display: flex;
          align-items: center;
          width: auto;
          height: 32px;
          background-color: $white;
          padding: 7px 0 7px 7px;
          border-radius: 8px;
          word-break: break-all;
          @include font-normal(-2, 100);
          color: $blue-2;
          border: 1px solid $border-light-gray;
          white-space: nowrap;
          text-overflow: ellipsis;
          .blu-tooltip__label {
            display: flex;
            align-items: center;
          }
        }
        .disabled__values {
          background-color: $silver-one;
          color: $black-11;
        }
        .disable__btn {
          pointer-events: none;
          cursor: not-allowed;
        }
        .remove__attr {
          cursor: pointer;
          svg {
            margin-top: 6px;
          }
        }
      }
    }
    .family__color_group {
      background-color: $background-grey;
      border-radius: 8px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      padding: 8px;
    }
    .family__color_icon {
      height: 18px;
      width: 18px;
    }
    .asterisk {
      color: $red;
    }
    .error__text {
      color: $red;
      font-size: 12px;
      width: fit-content;
      padding: 4px 12px;
      border-radius: 4px;
      background-color: $toaster-error-background;
    }
    .input__container {
      display: flex;
      .plus__icon {
        margin-left: 8px;
        button {
          height: 36px;
          width: 36px;
        }
      }
    }
    .defining__attr_dropdown {
      width: 100%;
    }
    .attribute__info {
      text-align: end;
      width: 238px;
      @include font-normal(-4, 100);
      color: $breadcrumb-color;
    }
    .attribute__error {
      display: flex;
      width: 238px;
      justify-content: space-between;
      @include font-normal(-4, 100);
      color: $red;
    }
    .attribute__error_border {
      border-color: $red;
    }
    label {
      cursor: pointer;
    }
    .family__color {
      display: flex;
      border-bottom: 1px solid $light-border-grey;
      margin: 0 10px;
      &_style {
        margin-right: 9px;
        height: 16px;
        width: 16px;
        border-radius: 50%;
      }
      &_white {
        border: 1px solid $light-border-grey;
      }
    }
    input[type="checkbox"] {
      cursor: pointer;
      &:disabled {
        cursor: not-allowed;
      }
    }
    .attr__data {
      width: 160px;
      @include font-normal(-2, 100);
      .custom__select {
        position: relative;
        margin-left: 8px;
        button {
          height: 36px;
          text-align: left;
          border-radius: 8px;
          border: 1px solid $light-border-grey;
          display: flex;
          width: 152px;
          padding: 5px;
          justify-content: flex-start;
          .familycolor-icon {
            position: absolute;
            right: 12px;
            top: 7px;
            @include font-semibold(0, 100);
            color: $icon-light-gray;
          }
          .placeholder {
            @include font-normal(-2, 100);
            color: $breadcrumb-color
          }
        }
        .error {
          border: 1px solid $cherry-red;
        }
        ul {
          margin-top: 4px;
          list-style-type: none;
          position: absolute;
          width: calc(100% - 2px);
          background-color: $white;
          max-height: 190px;
          overflow-y: scroll;
          z-index: 1;
          li {
            padding: 10px;
            cursor: pointer;
            &:hover {
              background-color: $blue-shade;
            }
          }
        }
      }
      .disable__button {
        pointer-events: none;
        cursor: not-allowed;
        border-radius: 8px;
        border: 1px solid $border-light-gray;
        background-color: $border-gray;
      }
    }
  }
</style>
