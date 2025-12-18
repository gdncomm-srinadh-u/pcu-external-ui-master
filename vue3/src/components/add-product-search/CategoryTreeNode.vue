<template>
  <li class="tree__node">{{changeCheckboxValue}}
    <div class="tree__node_section">
      <BliCheckbox v-model="checkboxValue" :id="categoryCode" size="small" @update:modelValue="selectCategory(node, isChildPresent); searchProducts(node)"/>
      <div class="tree__node_section_left"
        :class="{'child__present': isChildPresent}"
        @click="toggle()">
        <span
          class="node__label">
            {{node.name}} ({{node.productCount}})
        </span>
        <span
          v-if="isChildPresent"
          class="tree__node_arrow">
          <Component
            :is="openNode ? 'BliIconSiChevronUp' : 'BliIconSiChevronDown'"
            :fill="openNode ? '#0072FF' : 'rgba(121, 127, 133, 1)'"
            height="18" width="18"/>
        </span>
      </div>
    </div>
    <div class="border__bottom"></div>
    <ul v-if="isChildPresent && openNode" class="node__list">
      <category-tree-node
        v-for="(child, index) in node.childCategories"
        :node="child"
        :selected="child.selected || false"
        :categoryCode="`${categoryCode}-${child.categoryCode}`"
        :parentNode="`${parentNode};${index}`"
        :indeterminate="child.indeterminate || false"
        :key="index">
      </category-tree-node>
    </ul>
  </li>
</template>

<script src="./js/category-tree-node.js"></script>

<style lang="scss" scoped>
  .tree__node {
    padding: 10px 0;
    padding-bottom: 0;
    &_section {
      display: flex;
      align-items: center;
      padding: 3px 0 3px 8px;
      margin-bottom: 5px;
      input[type="checkbox"] {
        margin-right: 8px;
        cursor: pointer;
      }
      &_left {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .child__present {
        cursor: pointer;
      }
      &:hover {
        background-color: $silver-one;
        border-radius: 4px;
      }
    }
    .border__bottom {
      border-bottom: 1px solid $light-border-grey;
      width: 92%;
      margin-left: 4%;
    }
    .node__label {
      word-break: break-all;
      @include font-normal(-2, 100);
    }
    .node__list {
      padding-left: 20px;
      padding-bottom: 0;
    }
    &_arrow {
      padding: 0 10px;
    }
  }
  li,ul {
    list-style: none;
  }
</style>
