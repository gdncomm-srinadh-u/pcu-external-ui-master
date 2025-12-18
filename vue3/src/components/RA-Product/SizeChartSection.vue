<template>
  <div class="size__chart_section" id="size-chart-section">
    <size-chart v-if="openPreviewPopup || openSizeChartPopup"
      :lang="getLanguageKey"
      :pageName="popupName"
      :sizeChartCode="sizeChartContent?.sizeChartCode"
      :previewImg="getSizeChartCatImg"
      :attributeCode="attributeCode"
      :businessPartnerCode="getBusinessPartner.businessPartnerCode"
      @close-preview-popup="toggleSizeChartPreviewPopup"
      @close-size-chart-popup="toggleSizeChartPopup"
    />
    <div class="size__chart_heading">
      <div class="size__chart_title">{{$t('size_chart.size_chart')}}</div>
      <BliBadge color="red">{{$t('add-new-product.new')}}</BliBadge>
    </div>
    <div class="size__chart_creation">
      <BliDropdown class="size__chart_dropdown"
        v-model="selectedSizeChart"
        :fixed-tray-height="254"
        @endOfScroll="getSizeAttributeOnScroll()">
        <template #trigger>
          <BliDropdownTrigger
            v-model="selectedSizeChart"
            prominence="secondary"
            :label="$t('size_chart.select_blibli_template')">
          </BliDropdownTrigger>
        </template>
        <template #tray>
          <BliLists v-if="sizeChartInfo.content?.length" v-model="selectedSizeChart" mandatory>
            <BliList v-for="(item, index) in sizeChartInfo.content" size="small" :key="index" :value="item.sizeChartName"
              @listClick="getSelectedSizeChart(item, true)">
              {{item.sizeChartName}}
              <template #item-trailing>
                <BliBadge v-if="item.businessPartnerCode === 'INTERNAL'" color="blue" prominence="secondary">
                  {{$t('size_chart.provided_by_blibli')}}
                </BliBadge>
              </template>
            </BliList>
          </BliLists>
          <BliButton v-else disabled prominence="tertiary" full-width>
            {{$t('size_chart.no_size_chart_template')}}
          </BliButton>
        </template>
      </BliDropdown>
      <BliButton class="size__chart_create_button" size="small" prominence="tertiary" @click="toggleSizeChartPopup()">{{$t('size_chart.create_size_chart')}}</BliButton>
    </div>
    <div class="size__chart_selected" v-if="sizeChartContent">
      <div class="size__chart_selected_content">
        <img :src="$imgPath.sizeChartPreview" class="size__chart_selected_image"  alt="sample">
        <div class="size__chart_selected_name">
          {{sizeChartContent.sizeChartName}}
          <BliBadge v-if="sizeChartContent.businessPartnerCode === 'INTERNAL' || sizeChartContent.sizeChartBusinessPartnerCode === 'INTERNAL'" color="blue" prominence="secondary">
            {{$t('size_chart.provided_by_blibli')}}
          </BliBadge>
        </div>
      </div>
      <div class="size__chart_selected_actions">
        <BliButton size="small" prominence="tertiary" @click="toggleSizeChartPreviewPopup()">{{$t('ra_product.preview')}}</BliButton>
        <div class="line__separator"></div>
        <BliButton v-if="sizeChartContent.businessPartnerCode !== 'INTERNAL' && sizeChartContent.sizeChartBusinessPartnerCode !== 'INTERNAL'" size="small" prominence="tertiary" @click="openEditPopup()">{{$t('product-detail.edit')}}</BliButton>
        <div class="line__separator"></div>
        <BliButton size="small" prominence="tertiary" @click="removeSizeChart()">{{$t('size_chart.remove')}}</BliButton>
      </div>
    </div>
  </div>
</template>

<script src="./js/size-chart-section.js"></script>

<style lang="scss" scoped>

.size__chart {
  &_section {
    margin-top: 18px;
  }
  &_heading {
    display: flex;
    column-gap: 8px;
  }
  &_title {
    @include font-semibold(0,100);
  }
  &_creation {
    display: flex;
    margin-top: 12px;
  }
  &_dropdown {
    width: 798px;
  }
  &_create_button {
    margin: 6px 0 0 12px;
  }
  &_selected {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 58px;
    border-radius: 8px;
    margin-top: 10px;
    background: $gray-3;
    padding: 4px 8px;
    &_name {
      min-width: 74px;
      max-width: 340px;
      word-break: break-word;
    }
    &_content {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    &_image {
      min-width: 54px;
      height: 54px;
      border: 1px solid $disabled-background-grey;
      border-radius: 8px;
    }
    &_actions {
      display: flex;
      .line__separator {
        height: 20px;
        margin-top: 10px;
        border-right: 1px solid $border-gray;
      }
    }
  }
}
</style>
