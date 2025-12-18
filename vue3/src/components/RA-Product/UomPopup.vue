<template>
  <div id="uom-popup">
    <BliModal :active="active" width="large" ref="modalRef">
      <BliModalHeader @close="closeUomPopup">
        <template #title>
          {{ $t('ranch_market.uom_popup.title') }}
        </template>
      </BliModalHeader>
      <BliModalBody class="uom__popup">
        <BliTable size="small">
          <thead>
            <tr>
              <th v-for="(header, index) in uomTableHeader" :key="index">
                <div class="uom__popup_header_title" :class="`uom__popup_header_${header}`">
                  {{ $t(`ranch_market.uom_popup.${header}`) }}
                  <span v-if="header !== 'type'" class="uom__popup_header_title_required">*</span>
                  <span v-if="header === 'conversion'">
                    <BliTooltip position="bottom-left">
                      <template #label>
                        <BliIconSiCircleInfo fill="#797F85" width="18" height="18"/>
                      </template>
                      <template #content>
                        {{ $t('ranch_market.uom_popup.base_conversion_tooltip') }}
                      </template>
                    </BliTooltip>
                  </span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            <template v-for="(uomData, rowIndex) in uomDetails" :key="rowIndex">
              <tr class="uom__popup_input">
                <!-- Main UOM Row -->
                  <td :class="{'uom__name_dropdown': uomData.uomCode.length && uomData.uomName}">
                    <BliDropdown 
                      v-model="uomData.uomCode"
                      :disabled="isPageEditAndWareHouseStockPresent(rowIndex)"
                      :fixed-tray-height="127"
                      class="uom__name_dropdown_input">
                      <template #trigger>
                        <BliDropdownTrigger size="small" prominence="secondary"
                          help-text-status="error"
                          :error="!uomData.uomCode.length && !uomData.isValid"
                          :placeholder="$t('ranch_market.uom_popup.select_uom')"
                          v-model="uomData.uomName">
                          <template #help-text v-if="!uomData.uomCode.length && !uomData.isValid">
                            {{ $t('error-messages.must-be-filled') }}
                          </template>
                        </BliDropdownTrigger>
                      </template>
                      <template #tray>
                        <BliLists v-model="uomData.uomCode" mandatory>
                          <BliList size="small" v-for="(uom, uomIndex) in uomList" :key="uomIndex" :value="uom.uomCode"
                            :disabled="isAlreadySelectedUom(uom.uomCode)"
                            @listClick="setUomName(rowIndex, getLanguageKey === 'en' && uom.displayNameEn ? uom.displayNameEn : uom.displayName)">
                            {{getLanguageKey === 'en' && uom.displayNameEn ? uom.displayNameEn : uom.displayName}}
                          </BliList>
                        </BliLists>
                      </template>
                    </BliDropdown>
                  </td>
                  <td>
                    <BliBadge v-if="rowIndex === 0" color="blue">
                      {{$t('ranch_market.uom_popup.base')}}
                    </BliBadge>
                  </td>
                  <td>
                    <div class="uom__popup_dimension">
                      <template v-for="(dimension, dimIndex) in dimensionFields" :key="dimIndex">
                        <BliField prominence="secondary" :clearable="false" size="small"
                          class="uom__popup_dimension_field"
                          help-text-status="error"
                          :error="(!uomDetails[rowIndex][dimension] && !uomDetails[rowIndex].isValid) || uomDetails[rowIndex][dimension] > dimensionUpperLimit"
                          >
                          <BliTextField 
                            type="number"
                            v-model="uomDetails[rowIndex][dimension]" 
                            :placeholder="$t(`ranch_market.uom_popup.${dimension}`)" 
                          />
                          <template #help-text v-if="!uomDetails[rowIndex][dimension] && !uomDetails[rowIndex].isValid">
                            {{ $t('error-messages.must-be-filled') }}
                          </template>
                        </BliField>
                        <span v-if="dimIndex < dimensionFields.length - 1" class="uom__popup_dimension_separator">x</span>
                      </template>
                    </div>
                    <div v-if="isDimensionAboveUpperLimit(rowIndex)"
                      class="uom__popup_dimension_error"
                    >
                      {{ $t('error-messages.dimension-upper-limit') }}
                    </div>
                  </td>
                  <td>
                    <BliField prominence="secondary" :clearable="false" size="small"
                      class="uom__popup_dimension_field"
                      help-text-status="error"
                      :error="(!uomDetails[rowIndex]['weight'] && !uomDetails[rowIndex].isValid) || uomDetails[rowIndex]['weight'] > dimensionUpperLimit"
                      >
                      <BliTextField 
                        type="number"
                        v-model="uomDetails[rowIndex]['weight']" 
                        :placeholder="$t(`ranch_market.uom_popup.weight`)" 
                      />
                      <template #help-text v-if="!uomDetails[rowIndex]['weight'] && !uomDetails[rowIndex].isValid">
                        {{ $t('error-messages.must-be-filled') }}
                      </template>
                      <template #help-text v-else-if="uomDetails[rowIndex]['weight'] && uomDetails[rowIndex]['weight'] > dimensionUpperLimit">
                        {{ $t('error-messages.dimension-upper-limit') }}
                      </template>
                    </BliField>
                  </td>
                  <td v-if="uomDetails[rowIndex].uomType === 'Base'">
                    -
                  </td>
                  <td v-else>
                    <div class="uom__popup_dimension_quantity">
                      <BliField prominence="secondary" :clearable="false" size="small"
                        class="uom__popup_dimension_quantity_field"
                        help-text-status="error"
                        :disabled="isPageEditAndWareHouseStockPresent(rowIndex)"
                        :error="!uomDetails[rowIndex]['conversion'] && !uomDetails[rowIndex].isValid"
                        >
                        <BliTextField 
                          type="number"
                          v-model="uomDetails[rowIndex]['conversion']"
                          :placeholder="$t('ranch_market.uom_popup.quantity')" 
                        />
                        <template #help-text v-if="!uomDetails[rowIndex]['conversion'] && !uomDetails[rowIndex].isValid">
                          {{ $t('error-messages.must-be-filled') }}
                        </template>
                      </BliField>
                      <span class="uom__popup_delete" :class="{'delete__disabled': isPageEditAndWareHouseStockPresent(rowIndex)}" @click="deleteUom(rowIndex)">
                        <BliIconSiDelete fill="#797F85" width="18" height="18"/>
                      </span>
                    </div>
                  </td>
                </tr>
                <!-- EAN/UPC Row -->
                <tr class="uom__popup_ean_upc">
                  <td colspan="100%">
                    <div class="uom__popup_ean_upc_container">
                      <BliField prominence="secondary" size="small" class="uom__popup_ean_upc_container_input"
                        :disabled="uomDetails[rowIndex].upcEanList.length >= 10 || isEanUpcLoading"
                        :error="!eanUpc[rowIndex].isValid"
                        :help-text-status="!eanUpc[rowIndex].isValid ? 'error' : ''"
                        :clearable="false"
                      >
                        <BliTextField :placeholder="$t('ranch_market.uom_popup.input_ean_upc')"
                          :clearable="false"
                          type="number"
                          max-length="255"
                          v-model="eanUpc[rowIndex].value"
                          @keyup="eanUpc[rowIndex].isValid = true"
                          @keyup.enter="addEanUpc(rowIndex)"
                        />
                        <template #help-text v-if="!eanUpc[rowIndex].isValid">
                          {{ $t('ranch_market.uom_popup.ean_upc_error') }}
                        </template>
                        <template #help-text v-if="uomDetails[rowIndex].upcEanList.length >= 10">
                          {{$t('ranch_market.max_10_ean_upc')}}
                        </template>
                      </BliField>
                      <BliButton prominence="secondary" size="small" @click="addEanUpc(rowIndex)"
                        :disabled="disableEanUpcAddBtn(eanUpc, rowIndex)">
                        <template #item-leading>
                          <BliIconSiPlus/>
                        </template>
                      </BliButton>
                      <div class="uom__popup_ean_upc_container_separator"></div>
                      <BliChips
                        v-if="uomDetails[rowIndex].upcEanList.length"
                        v-model="uomDetails[rowIndex].upcEanList" class="uom__popup_ean_upc_container_chips">
                        <BliChip prominence="secondary" size="small"
                          readonly
                          v-for="(eanUpc, eanUpcIndex) in uomDetails[rowIndex].upcEanList"
                          :key="eanUpc"
                          :active="false"
                          removable
                          :class="{'ean__upc_chip': eanUpc.isExistsWithinSeller}"
                          @remove="removeEanUpc(rowIndex, eanUpcIndex)">
                          <BliTooltip position="bottom-center" v-if="eanUpc.isExistsWithinSeller" :floatParentContainer="modal">
                            <template #label>
                              <div class="ean__upc_chip_item">
                                <span class="ean__upc_chip_item_exists">{{eanUpc.value}}</span>
                                <BliIconSiAlert fill="#BC6E06" width="18" height="18" />
                              </div>
                            </template>
                            <template #content>
                              {{ $t('ranch_market.uom_popup.ean_upc_exists_within_seller') }}
                            </template>
                          </BliTooltip>
                          <span v-else>{{eanUpc.value}}</span>
                        </BliChip>
                      </BliChips>
                    </div>
                  </td>
                </tr>
            </template>
            <tr>
              <td colspan="100%" class="uom__popup_add_row">
                <BliButton prominence="tertiary" size="small"
                  class="uom__popup_add_row_button"
                  @click="addUomRow"
                  :disabled="uomDetails.length >= 5">
                  {{$t('ranch_market.uom_popup.add_uom_ean_upc')}}
                  <template #item-leading>
                    <BliIconSiPlus/>
                  </template>
                </BliButton>
              </td>
            </tr>
          </tbody>
        </BliTable>
      </BliModalBody>
      <BliModalFooter>
        <BliButton prominence="tertiary" color="common" @click="closeUomPopup">
          {{ $t('ra_product.cancel_btn') }}
        </BliButton>
        <BliButton prominence="primary" color="common" :disabled="!isEanUpcValidForAllUoms" @click="validateUomData">
          {{ $t('ra_product.save_btn') }}
        </BliButton>
      </BliModalFooter>
    </BliModal>
  </div>
</template>
<script src="./js/uom-popup.js"></script>

<style lang="scss" scoped>
.uom__popup {
  &_header_title {
    display: flex;
    align-items: center;
    column-gap: 4px;
    @include font-blue3-normal(-2,100);
    color: $gray-modal;
    line-height: 18px;
    &_required {
      color: $red;
    }
  }
  &_delete {
    cursor: pointer;
  }
  &_header_uom_name {
    width: 134px;
  }
  &_header_type {
    width: 30px;
  }
  &_header_dimension { 
    width: 260px;
  }
  &_header_weight {
    width: 75px;
  }
  &_header_conversion {
    width: 152px;
  }
  &_dimension {
    display: flex;
    align-items: center;
    column-gap: 10px;
    &_error {
      color: $cherry-red;
    }
    &_field {
      width: 68.3px;
    }
    &_quantity {
      display: flex;
      align-items: center;
      column-gap: 10px;
      &_field {
        width: 152px;
      }
    }
  }
  .delete__disabled {
    pointer-events: none;
    opacity: 0.5;
  }
  &_input {
    td {
      border-top: none;
      border-bottom: none !important;
    }
    .uom__name_dropdown {
      &_input {
        width: 136px;
      }
    }
  }
  &_ean_upc {
    td {
      background-color: $background-grey;
      padding: 12px 16px;
      border: none !important;
      width: 100%;
      display: table-cell;
      border-radius: 0 0 8px 8px;
    }
    &_container {
      display: flex;
      column-gap: 10px;
      &_input {
        width: 136px;
      }
      &_separator {
        width: 1px;
        border-left: 1px solid $border-gray;
        min-height: 32px;
      }
      &_chips {
        width: 500px;
        .ean__upc_chip {
          border: 1px solid $alert-1;
          --blu-chp-clr-bdr: none !important;
          &_item {
            display: flex;
            align-items: center;
            column-gap: 4px;
            &_exists {
              color:  $alert-1;
            }
          }
          .blu-chip__label {
            overflow: unset;
          }
        }
      }
    }
  }
  &_add_row {
    text-align: center;
    border-top: 1px solid $border-gray;
    &:first-child {
      border-top: none;
    }
    &_button {
      max-height: 24px;
    }
  }
}
</style>