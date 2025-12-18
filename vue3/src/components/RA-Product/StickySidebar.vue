<template>
  <div class="sidebar" :class="{'sidebar__height': isDistributionPPSelected()}">
    <div
      v-for="(tabs, index) in tabsOption"
      :key="index"
      class="sidebar__content"
      @click="scrollToSection(tabs.sectionId , index)"
    >
      <div class="sidebar__links" :class="{ active: (activeEle === tabs.sectionId), disabled : !getSelectedCatCode && index > 0}">
        {{ $t(tabs.key) }}
      </div>
    </div>
  </div>
</template>
<script src="./js/sticky-sidebar.js"></script>
<style lang="scss" scoped>
.sidebar {
  display: flex;
  flex-direction: column;
  top: 80px;
  background-color: $white;
  width: 200px;
  height: 200px;
  border: 1px solid $border-light-gray;
  border-radius: 8px;
  position: sticky;
  padding: 4px;
  &__height {
    height: 232px;
  }
  &__content {
    @include font-blue3-normal(-2, 100);
    height: 32px;
    cursor: pointer;
    border-bottom: 1px solid $border-light-gray;
    .active {
      background-color: $selected-background-color;
    }
    &:last-child {
      border-bottom: none;
    }
  }
  &__links {
    padding: 7px 8px 4px 8px;
    height: 31px;
    border-radius: 8px;
    &:hover {
      background-color: $selected-background-color;
    }
  }
}
.disabled {
  pointer-events: none;
  opacity: 0.5;
  cursor: none;
}
</style>
