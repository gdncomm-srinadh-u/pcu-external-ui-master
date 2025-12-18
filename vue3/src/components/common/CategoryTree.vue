<template>
  <li class="tree__nodes" v-if="isActive">
    <div class="tree__nodes_wrapper">
      <div class="tree__nodes_wrapper_style" :style="[indent, dynamicWidth]"
      :class="{'active': selectedCategoryId && categoryId === selectedCategoryId}"
      @click="onlyCnLevelSelect && childCount ? getSubCategoryData(nodes, parentNode, parentId):selectCategories(categoryData, parentNode) ">
        <span v-if="onlyCnLevelSelect && childCount">
          <span
            class="tree__nodes_wrapper_label break__word"
            :class="{'no__child': !childCount}">
              {{localeObj.global.locale.value === 'en' ? labelEnglish || label : label }}
          </span>
        </span>
        <span v-else>
          <span
            class="tree__nodes_wrapper_label break__word"
            :class="{'active': selectedCategoryId && categoryId === selectedCategoryId, 'no__child': !childCount}">
              {{localeObj.global.locale.value === 'en' ? labelEnglish || label : label}}
          </span>
        </span>
        <span
          v-if="childCount"
          @click="getSubCategoryData(nodes, parentNode, parentId)">
            <p v-if="!nodes"><em class="tree__nodes_wrapper_arrow tree__nodes_wrapper_arrow_right"></em></p>
            <p v-else><em class="tree__nodes_wrapper_arrow tree__nodes_wrapper_arrow_down"></em></p>
        </span>
      </div>
    </div>
    <ul v-if="nodes">
      <category-menu-tree
        v-for="(node, index) in nodes"
        :nodes="node.children"
        :label="node.name"
        :labelEnglish="node.nameEnglish"
        :depth="depth+1"
        :parentNode="parentNode + ';' + index"
        :parentId="node.id"
        :code="node.categoryCode"
        :isActive="node.activated"
        :key="index"
        :childCount="node.childCount"
        :type="type"
        :onlyCnLevelSelect="onlyCnLevelSelect"
        :closeTreeFun="closeTreeFun"
        :callToAction="callToAction"
        :categoryId="node.id"
        @selectedCategories="selectedCategories"
        :selectedCategoryId ="selectedCategoryId"
        :categoryData="node"/>
    </ul>
  </li>
</template>

<script type="text/javascript" src="./js/category-tree.js"></script>

<style type="text/css" lang="scss" scoped>
.tree__nodes {
  text-align: left;
  &_wrapper {
    margin: 5px 10px 0px 10px;
    display: flex;
    &_style {
      justify-content: space-between;
      display: flex;
      align-items: center;
      padding: 5px 5px 10px 5px;
      border-bottom: 1px solid $silver-nine;
      cursor: pointer;
      &:hover{
        background: $pale-grey;
        border-radius: 4px;
      }
      &.active {
        background-color: $pale-grey;
      }
    }
    &_arrow {
      width: 2px;
      height: 2px;
      cursor: pointer;
      display: inline-block;
      padding: 3px;
        &_right {
          border: solid $silver-twelve;
          border-width: 0 2px 2px 0;
          transform: rotate(-45deg);
          -webkit-transform: rotate(-45deg);
          transition: transform 0.2s linear;
        }
        &_down {
          transform: rotate(45deg);
          -webkit-transform: rotate(45deg);
          border: solid $cerulean;
          border-width: 0 2px 2px 0;
          transition: transform 0.1s linear;
        }
    }
    &_label {
      @include font-normal(-3, 100);
      width: 90%;
      cursor: pointer;
    }
    &_status {
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background-color: $pinkish-red;
      @include font-semibold(0, 100);
      color: $white;
      text-align: center;
      position: relative;
      &:after {
        content: '';
        position: absolute;
        border-top: 3px solid $white;
        top: 8px;
        left: 4px;
        width: 9px;
      }
    }
  }
  .tree__nodes {
    background-color: $white;
  }
  ul {
    width: 100%;
  }
}
</style>
