<template>
  <li class="tree__nodes" v-if="isActive">
    <div class="tree__nodes_wrapper" :class="{'active': type === 'categoryChanges' && parentId === productData.productCategoryResponses[0].id }">
      <div class="tree__nodes_wrapper_style" :style="[indent, dynamicWidth]">
        <span v-if="onlyCnLevelSelect && childCount"
          class="tree__nodes_wrapper_label break__word"
          @click="getSubCategoryData(nodes, parentNode, parentId)">
            {{localeObj.global.locale === 'en' ? labelEnglish || label : label}}
        </span>
        <span v-if="childCount"
          class="tree__nodes_wrapper_arrow"
          @click="getSubCategoryData(nodes, parentNode, parentId)">
            <Component
              :is="nodes ? 'BliIconSiChevronUp' : 'BliIconSiChevronDown'"
              :fill="'#797F85'"/>
        </span>
        <span v-else class="tree__nodes_wrapper_item">
          <BliCheckbox :model-value="check(code)" size="small" @update:modelValue="selectCategories(code, !check(code), parentNode, label, labelEnglish)">
          </BliCheckbox>
          <label
            :for="'cnid'+code"
            class="tree__nodes_wrapper_label break__word"
            @click="selectCategories(code, !check(code), parentNode, label, labelEnglish)">
              {{localeObj.global.locale === 'en' ? labelEnglish || label : label}}
          </label>
        </span>
      </div>
    </div>
    <ul v-if="nodes">
      <multi-select-category-tree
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
        :closeTreeFun="closeTreeFun"
        :selected="selected"
        @selectedCategories="selectedCategories"
        :onlyCnLevelSelect="onlyCnLevelSelect"
      >
      </multi-select-category-tree>
    </ul>
  </li>
</template>

<script type="text/javascript" src="./js/multi-select-category-tree.js"></script>

<style type="text/css" lang="scss" scoped>
.tree__nodes {
  text-align: left;
  &_wrapper {
    margin: 4px 10px;
    &_style {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 5px 5px 10px;
      border-bottom: 1px solid $pale-grey;
      &:hover{
        border-radius: 4px;
        background: $silver-one;
      }
      img {
        width: 18px;
        height: 18px;
      }
    }
    &_arrow {
      width: 20px;
      height: 20px;
      padding-right: 5px;
      cursor: pointer;
      img {
        width: 20px;
        height: 20px;
      }
    }
    &_item {
      display: flex;
      align-items: center;
      width: 100%;
    }
    &_label {
      @include font-normal(-2, 100);
      width: 90%;
      cursor: pointer;
      padding-right: 5px;
      word-break: break-all;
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
        border-top: 3px solid #ffffff;
        top: 8px;
        left: 4px;
        width: 9px;
      }
    }
    &.active {
      background-color: $duck-egg-blue;
    }
  }
  ul {
    width: 100%;
  }
  .img {
    width: 18px;
    height: 18px;
    align-items: flex-end;
    &__rotate {
      transform: rotate(270deg);
    }
  }
}
</style>
