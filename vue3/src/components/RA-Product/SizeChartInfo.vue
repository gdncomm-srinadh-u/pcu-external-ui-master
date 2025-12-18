<template>
  <BliModal :active="visibleModal">
    <BliModalHeader @close="closeSizeChart()">
      <template #title>
        {{$t('add-new-product.size-chart-link')}}
      </template>
    </BliModalHeader>
    <BliModalBody class="dev-body size__chart">
      <div class="size__chart_info">
        {{$t('add-new-product.size-chart-popup-info')}}
      </div>
      <div class="size__chart_example">
        <span class="size__chart_example_heading">{{$t('add-new-product.example-shoe')}}</span>
        <ul class="size__list">
          <li>{{$t('add-new-product.us6')}}</li>
          <li>{{$t('add-new-product.us7')}}</li>
          <li>{{$t('add-new-product.us8')}}</li>
        </ul>
        <span class="size__chart_example_heading example__dress">
          <div>{{$t('add-new-product.examples-dress')}}</div>
          <div>S</div>
        </span>
        <ul class="size__list">
          <li>{{$t('add-new-product.chest-size')}}</li>
          <li>{{$t('add-new-product.shoulder-size')}}</li>
          <li>{{$t('add-new-product.length-example')}}</li>
        </ul>
      </div>
    </BliModalBody>
    <BliModalFooter>
      <BliButton prominence="primary" @click="closeSizeChart()">
        {{$t('add-new-product.close')}}
      </BliButton>
    </BliModalFooter>
  </BliModal>
</template>

<style lang="scss" scoped>
.size__chart {
  &_info {
    @include font-normal(0, 100);
    padding-bottom: 26px;
    color: $gray-modal;
  }
  &_example {
    margin-left: 12px;
    @include font-normal(-2, 100);
    color: $sticky-tab-color;
    line-height: 18px;
    &_heading {
      display: flex;
      flex-direction: column;
      row-gap: 16px;
      margin-bottom: 20px;
      @include font-semibold(-2, 100);
      color: $sticky-tab-color;
    }
    .example__dress {
      margin-top: 12px;
      margin-bottom: unset;
    }
    .size__list {
      padding-left: 10px;
      margin-left: 12px;
      padding-bottom: 10px;
      li {
        list-style-type: disc;
      }
    }
  }
}
</style>
<script type="text/javascript" src="./js/size-chart-info.js"></script>
