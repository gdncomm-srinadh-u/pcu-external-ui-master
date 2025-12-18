<template>
  <div id="uom-pop-view" class="uom__popup_view">
    <BliModal :active="true" width="large">
      <BliModalHeader @close="closeUomPopupView">
        <template #title>
          {{ $t('ranch_market.uom_and_ean_upc') }}
        </template>
      </BliModalHeader>
      <BliModalBody>
        <BliTable>
          <thead>
            <tr>
              <th v-for="(header, index) in uomTableHeader" :key="index" :class="`uom__popup_view_header_${header}`">
                {{ $t(`ranch_market.uom_popup.${header}`) }}
              </th>
            </tr>
          </thead>
          <tbody class="uom__popup_view_body">
            <template v-for="(uomData, rowIndex) in uomDetails" :key="rowIndex">
              <tr class="main__uom_row">
                <td>{{ getUomDisplayName(uomData.uomCode)}}</td>
                <td>
                  <BliBadge v-if="rowIndex === 0" color="blue">
                    {{$t('ranch_market.uom_popup.base')}}
                  </BliBadge>
                </td>
                <td class="dimension__column">
                  <div>{{uomData.length}}</div>
                  <div>{{`x ${uomData.width}`}}</div>
                  <div>{{`x ${uomData.height}`}}</div>
                </td>
                <td>{{uomData.weight}}</td>
                <td>
                  <div v-if="uomDetails[rowIndex].uomType === 'Base'">-</div>
                  <div v-else>{{uomData.conversion}}</div>
                </td>
              </tr>
              <tr class="ean__upc_row">
                <td colspan="100%">
                  <div class="ean__upc_row_chips">
                    <div>
                      {{`${$t('ra_product.EAN_UPC')} :`}}
                    </div>
                    <BliChips v-if="uomData.upcEanList.length">
                      <BliChip v-for="(eanUpc, eanUpcIndex) in uomData.upcEanList"
                        readonly
                        prominence="secondary"
                        size="small"
                        :key="eanUpcIndex"
                        :active="false">
                        {{eanUpc}}
                      </BliChip>
                    </BliChips>
                  </div>
                </td>
              </tr>
            </template>
          </tbody>
        </BliTable>
      </BliModalBody>
    </BliModal>
  </div>
</template>
<script src="./js/uom-popup-view.js"></script>

<style lang="scss" scoped>
.uom__popup_view {
  &_header_uom_name {
    width: 146px;
  }
  &_header_type {
    width: 58px;
  }
  &_header_dimension {
    width: 286px;
  }
  &_header_conversion {
    width: auto;
  }
  &_body {
    @include font-blue3-normal(-2, 100);
    line-height: 18px;
    color: $black-modal;
    .main__uom_row {
      td {
        border: none !important;
        border-top: 1px solid $border-gray !important;
      }
      &:first-child {
        border-top: none !important;
      }
      .dimension__column {
        display: flex;
        column-gap: 70px;
      }
    }
    .ean__upc_row {
      td {
        background-color: $gray-3;
        border: none !important;
      }
      &:last-child {
        td:last-child {
          border-radius: 0 0 8px 8px;
        }
      }
      &_chips {
        display: flex;
        column-gap: 10px;
        align-items: center;
      }
    }
  }
}
</style>