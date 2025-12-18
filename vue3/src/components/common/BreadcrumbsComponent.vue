<template>
  <div class="breadcrumbs__component container" id="breadcrumbs-component">
    <div v-for="(breadcrumbs, index) in breadcrumbsList" :key="index">
      <div v-if="index < breadcrumbsList.length-1" @click="routePageTo(breadcrumbs.routeTo)" class="breadcrumbs__component_previous_page">
        <div class="previous_page_link">{{$t(breadcrumbs.path)}}</div>
        <div> > </div>
      </div>
      <div v-if="index===breadcrumbsList.length-1" class="breadcrumbs__component_current_page">{{$t(breadcrumbs.path)}}</div>
    </div>
  </div>
</template>

<script src="./js/breadcrumbs-component.js"></script>

<style lang="scss" scoped>
.breadcrumbs__component {
  @include font-blue3-normal(-2,100);
  display: flex;
  column-gap: 4px;
  &_previous_page {
    display: flex;
    column-gap: 4px;
    color: $black-11;
    .previous_page_link {
      &:hover{
        cursor: pointer;
        color: $cerulean;
      }
    }
  }
  &_current_page {
    color: $gray-modal;
  }
}

</style>
