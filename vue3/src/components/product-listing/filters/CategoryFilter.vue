<template>
  <div class="category_filter__wpr">
    <div class="category__menu filter__wrpr"
      @click.stop="showCategoryTree">
      <button
        @mouseover="resetSelectedCategoryNames()"
        class='btn__category'
        :class="[categoryBtnPromoteStore, {'btn__category_active': showTreeInside}]">
        <div class="name__wpr">
          <span :class="[categoryCodes.length ? 'btn__category_text': 'text__label_placeholder']">
            {{!isNotShowLabel ? $t('product-listing.table_heading_columns.CATEGORY') : ''}}
          </span>
          <Component v-if="!(selected.categoryNames.length && categoryCodes.length)"
            width="18" height="18"
            :is="showTreeInside ? 'BliIconSiChevronUp' : 'BliIconSiChevronDown'"
            :fill="'rgba(121, 127, 133, 1)'"/>
        </div>
        <div v-if="selected.categoryNames.length && categoryCodes.length" class="text__label" >
          <div class="text__label_text" :class="{'text__label_text_no_label': isNotShowLabel}">
            {{getLanguageKey === 'en' ? selected.categoryNamesEn.toString() : selected.categoryNames.toString()}}
          </div>
          <Component
            width="18" height="18"
            :is="showTreeInside ? 'BliIconSiChevronUp' : 'BliIconSiChevronDown'"
            :fill="'#797F85'"/>
        </div>
      </button>
      <div v-if="showTreeInside" v-click-outside="'hideCategoryTree'"
        class="category__menu_tree" :style="categoryHeight">
        <ul class="tree__wrapper default__option"
          id="category-menu-tree-default">
        </ul>
        <ul class="tree__wrapper"
          id="category-menu-tree"
          v-for="(parent, index) in categoryTreeData"
          v-bind:key="index">
          <multi-select-category-tree
            :nodes="parent.children"
            :label="parent.name"
            :labelEnglish="parent.nameEnglish"
            :code="parent.categoryCode"
            :depth="0"
            :parentNode="index"
            :parentId="parent.id"
            :isActive="parent.activated"
            :childCount="parent.childCount"
            :closeTreeFun="hideCategoryTree"
            :selected="selected"
            :onlyCnLevelSelect="true"
            @selectedCategories="selectedCategories">
          </multi-select-category-tree>
        </ul>
      </div>
    </div>
    <div v-if="selected.categoryNames.length && !showTreeInside && !isNotShowTooltip" class="selected_items">
      <div class="selected_items_values">
      <span v-for="(name, index) in selected.categoryNames" v-bind:key="index">
        <div>{{localeObj.global.locale.value === 'en' ? selected.categoryNamesEn[index] : name}}
          <span v-if="index < selected.categoryNames.length-1">,</span>
        </div>
      </span>
      </div>
    </div>
  </div>
</template>

<script src="./js/category-filter.js"></script>

<style lang="scss" scoped>
.category_filter__wpr {
  width: 160px;
  z-index: 1;
  .category__menu {
    border-radius: 4px;
    padding: 0;
    position: relative;
    .btn__category, .btn__category_disabled {
      border: 1px solid $light-grey-border;
      display: block;
      width: 100%;
      height: 36px;
      background: white;
      text-align: left;
      position: relative;
      border-radius: 8px;
      padding: 0 8px;
      .name__wpr {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      &_active {
        border: 1px solid $blue-3;
      }
      &_text {
        position: absolute;
        top: -2px;
        left: 7px;
        @include font-normal(-4, 100);
        color: $blue-2;
        margin-top: 4px;
      }
      .text__label {
        height: 36px;
        @include font-normal(-2,100);
        white-space: nowrap;
        padding-top: 8px;
        overflow: hidden;
        text-overflow: ellipsis;
        display: flex;
        justify-content: space-between;
        color: $breadcrumb-color;
        &_text {
          width: 100%;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          @include font-blue3-normal(-4, 100);
          font-family: $blu-font-family-body-text;
          color: $black-87;
          height: 36px;
          position: relative;
          top: 5px;
          padding-top: 5px;
          &_no_label {
            top: 0px;
          }
        }
        &_placeholder {
          @include font-normal(-2,100);
          color: $breadcrumb-color;
          text-align: center;
        }
      }
      .all__selected {
        color: $silver-eleven;
      }
      img {
        position: absolute;
        right: 4px;
      }
    }
    .btn__category:hover {
      border-color: $cerulean-two;
      transition: border-color .3s;
    }
    .btn__category_disabled {
      background: $silver-nine;
    }
    &_tree {
      position: absolute;
      background: $white;
      top: 40px;
      width: 300px;
      height: 350px;
      overflow-y: scroll;
      border-radius: 4px;
      z-index: 3;
      box-shadow: $category-list-box-shadow;
      .default__option {
        li {
          cursor: pointer;
          text-align: left;
          padding: 10px;
          color: $black;
          border-bottom: 1px solid $silver-nine;
        }
      }
    }
  }
  .selected_items {
      display: none;
      background-color: $black;
      width: 168px;
      @include font-normal(-2,100);
      color: $white;
      border-radius: 7px;
      box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.14);
      margin-top: 3px;
      overflow-x: auto;
      &_values {
        padding: 7px 10px;
      }
    }
    &:hover{
      .selected_items{
        display: block;
        position: absolute;
      }
    }
    .category__btn_promote_store{
      padding: 7px 8px 6px 8px;
    }
}
</style>
