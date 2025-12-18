<template>
  <div class="tree" v-if="categoryTree">
    <div class="category-heading">{{$t('add-new-product.category')}}</div>
    <ul class="tree__list all-category" id="all-category-tree-list">
      <li>
        <span
          :class="['label',{'active': selectedNode.categoryId==='all'}]"
          @click="selectCategory">
            {{$t('search-product.all-category')}}
        </span>
      </li>
    </ul>
    <ul
      class="tree__list"
      v-for="(item, key) in categoryTree"
      :key="item.id"
      :id="key.replace(/\s+/g, '')+'-tree-list'">
        <category-tree-node
          :node="item"
          :categoryCode="item.categoryCode"
          :parentNode="key"
          :selected="item.selected || false"
          :indeterminate="item.indeterminate || false"
        />
    </ul>
  </div>
</template>

<script src="./js/category-tree.js"></script>

<style lang="scss" scoped>
  .tree {
    padding: 16px;
    background: $white;
    border-radius: 8px;
    box-shadow: 0 0 16px -4px rgba(0, 0, 0, 0.12);
    .category-heading {
      @include font-semibold(0, 100);
      padding-bottom: 12px;
      border-bottom: 1px solid $light-border-grey;
      margin-bottom: 16px;
    }
    .tree__list {
      .label {
        cursor: pointer;
        @include font-normal(-2, 100);
        &:hover {
          color: $cerulean;
        }
        &.active {
          @include font-semibold(-2, 100);
          &:hover {
            color: $cerulean;
          }
        }
      }
    }
    .all-category {
      margin-bottom: 8px;
    }
  }
  ul,li {
    list-style: none;
  }
</style>
