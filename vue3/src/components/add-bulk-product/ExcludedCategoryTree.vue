<template>
  <div id="excluded-category-tree" class="category__list">
    <div :class="{'category__list_active' : nodes && showChildData}"
      class="category__list_value"
      @click="toggleSubCategoryTree">
      <div>{{label}}</div>
      <div v-if="nodes">
        <BliIconSiChevronUp v-if="showChildData" :fill="'#006DEA'" />
        <BliIconSiChevronDown v-else :fill="'#006DEA'"/>
      </div>
    </div>
    <hr>
    <div v-if="showChildData" class="category__list_child">
      <excluded-category-tree
        v-for="(node, index) in nodes"
        :key="index"
        :nodes="node.children"
        :label="getCategoryName(node)"/>
    </div>
  </div>
</template>
<script src="./js/excluded-category-tree.js"></script>
<style lang="scss" scoped>
.category__list {
  @include font-normal(-2, 100);
  color: $sticky-tab-color;
  padding-top: 0;
  list-style-type: none;
  &_child {
    margin-left: 36px;
  }
  &_active {
    background: $silver-one;
    border-radius: 8px;
  }
  &_value {
    border-radius: 4px;
    margin: 4px 0;
    cursor: pointer;
    display: flex;
    padding: 8px;
    justify-content: space-between;
    &_arrow {
      float: right;
    }
    &:hover {
      background: $blue-shade;
      border-radius: 8px;
    }
  }
  hr {
    width: 97%;
    background-color: $light-border-grey;
    height: 1px;
    border: none;
    margin: 0 auto;
  }
}
</style>
