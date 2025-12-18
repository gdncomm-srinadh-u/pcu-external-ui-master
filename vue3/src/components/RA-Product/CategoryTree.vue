<template>
  <BliTooltip position="bottom-left">
    <template #label>
      <div class="category__tree" :class="{'disable__category': isCategoryDisable}">
        <dls-dialog-box v-if="isDlsDialogBoxOpen" :dialogData="dialogData"/>
        <div @click.stop="checkForCategorySuggestions()">
          <div class="btn__wpr">
            <button class="tree__btn"
              :class="{'catbtn__err': isCategoryValid, 'tree__btn_open': showCategoryTree,
                'disable__category': isCategoryDisable, 'tree__btn_success': isCategoryRevised}">
              <span
                v-if="getSelectedCatName && getSelectedCatName[getLanguageKey] && getSelectedCatName[getLanguageKey].length"
                class="selected_cat" :class="{'disable__category_text': isCategoryDisable}">
                {{getSelectedCatName[getLanguageKey]}}
              </span>
              <span v-else class="default__cat_label">{{$t('ra_product.select_category')}}<span class="asterisk">*</span></span>
              <span class="dropdown__icon">
                <BliIconSiChevronDown :class="[showCategoryTree ? 'dropdown__icon_up' : 'dropdown__icon_down']" fill="#797F85"/>
                <BliIconSiAlert v-if="isCategoryValid" fill="rgb(233, 60, 60)"  width="18" height="18" class="dropdown__icon_warning"/>
                <BliIconSiCircleCheck v-if="isCategoryRevised" fill="#1f912e"  width="18" height="18" class="dropdown__icon_success"/>
              </span>
            </button>
            <p v-if="!validator.isValid" class="error__msg">
              {{$t('error-messages.must-be-selected')}}
            </p>
            <div v-if="getSelectedCatName && getSelectedCatName[getLanguageKey] && getSelectedCatName[getLanguageKey].length"
              class="cat_label" :class="{'disable__category_label': isCategoryDisable, 'cat_label_error': isCategoryValid, 'cat_label_success': isCategoryRevised}">
              {{$t('ra_product.select_category')}}<span class="asterisk">*</span>
            </div>
          </div>
          <div v-if="showCategoryTree" class="dropdown__wpr" v-click-outside="'hideCategoryTree'">
            <div class="cat__suggestion"
              v-if="topCategorySuggestions.length && showCategorySuggestions">
              <div class="top__cat_element"
                v-for="(cat, index) in topCategorySuggestions"
                :key="index">
                <div @click="checkValidCategory(index, 'top-cat-'+index)" class="top__cat_element_text">
                  <span v-for="(catText, childIndex) in cat['categories']" :key="childIndex" :class="{'selected': selectedTopCatSugg==='top-cat-'+index}">
                    {{getLanguageKey === 'en' && catText.categoryNameEnglish
                    ? catText.categoryNameEnglish : catText.categoryName}} <span v-if="cat['categories'].length-1 !== childIndex">></span>
                  </span>
                </div>
              </div>
            </div>
            <div v-if="!topCategorySuggestions.length || !showCategorySuggestions" class="cat__dropdown" id="category-tree-dropdown">
              <div class="levels">
                <div class="categories" v-for="(level, levelIndex) in categoryTreeData" :key="levelIndex">
                  <div class="categories__names"
                    @click="category.childCount ? getSubCategoryDetails(levelIndex, category.id): selectCategory(category, levelIndex)"
                    v-for="(category, index) in level" :key="index">
                    <span class="text" :class="{'active' : hierarchy[levelIndex] === category.id || getCategoryData.id === category.id}">
                      {{getLanguageKey === 'en' && category.nameEnglish
                      ? category.nameEnglish : category.name}}
                    </span>
                    <span v-if="category.childCount">
                      <BliIconSiChevronRight fill="#797F85" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div class="footer">
              <div v-if="topCategorySuggestions.length && !showCategorySuggestions"
              @click="toggleCategorySuggestions('See Recommendations')"
              class="footer__see_suggestions">
                <span>
                  <BliIconSiChevronLeft />
                </span>
                <span>
                  See recommendations
                </span>
              </div>
              <div v-if="topCategorySuggestions.length && showCategorySuggestions"
                @click="toggleCategorySuggestions('Viewall categories')"
                class="footer__see_categories">
                View all/Select Categories
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>
    <template #content v-if="isCategoryDisable">
      {{$t('product-detail.edit-disable-on-hover')}}
    </template>
  </BliTooltip>
</template>

<script type="text/javascript" src="./js/category-tree.js"></script>

<style lang="scss" scoped>
.disable__category {
  pointer-events: none;
}
.btn__wpr {
  position: relative;
  .asterisk {
    color: $red-1;
  }
  .cat_label {
    position: absolute;
    top: 6px;
    left: 10px;
    @include font-blue3-normal(-3, 100);
    color: $cerulean;
    background-color: $white;
    &_error {
      color: $red-1;
    }
    &_success {
      color: $green-12;
    }
  }
  .error__msg {
    @include font-blue3-normal(-2, 100);
    margin-top: 4px;
    color: $red-1;
  }
}
.category__tree {
  width: $product-info-element-width;
  position: relative;
  border-radius: 8px;
  .btn__wpr {
    .disable__category {
      background-color: $border-gray;
    }
    .disable__category_label {
      top: 6px;
      left: 10px;
      background-color: transparent;
      color: $gray-2;
    }
    .tree__btn {
      .disable__category_text {
        @include font-blue3-normal(-2, 100);
        color: $gray-2;
      }
      .default__cat_label {
        color: $gray-8;
        margin-left: 5px;
      }
    }
  }
  .tree__btn {
    width: $product-info-element-width;
    height: 48px;
    background-color: $white;
    overflow-y: auto;
    border: 1px solid $box-border;
    text-align: left;
    align-items: center;
    @include font-blue3-normal(-2, 100);
    color: $blue-2;
    display: flex;
    justify-content: space-between;
    white-space: nowrap;
    border-radius: 8px;
    &_open {
      border: 1px solid $blue-border;
    }
    &_success {
      border: 1px solid $green-background;
    }
    .selected_cat {
      @include font-blue3-normal(-2, 100);
      color: $black;
      overflow: hidden;
      text-overflow: ellipsis;
      position: relative;
      top: 8px;
      left: 4px;
    }
    .icon_close {
      color: $black-11;
    }
    .icon_active {
      color: $cerulean;
    }
  }
  .catbtn__err {
    border: 1px solid $cherry-red;
  }
  .dropdown__icon_warning {
    position: relative;
    bottom: 3px;
  }
  .dropdown__wpr {
    position: absolute;
    margin-top: 9px;
    background-color: $white;
    max-height: 480px;
    box-shadow: 0 0 16px -4px $black-12;
    z-index: 12;
    border-radius: 8px;
    .footer {
      @include font-semibold(-2, 100);
      color: $blue-2;
      background-color: $white;
      border-radius: 0 0 8px 8px;
      &__see_suggestions {
        display: flex;
        align-items: center;
        justify-content: flex-start;
        padding: 0 16px 16px 16px;
        cursor: pointer;
      }
      &__see_categories {
        padding: 0 16px 16px 16px;
        cursor: pointer;
      }
    }
  }
  .cat__suggestion {
    padding: 9px;
    width: $product-info-element-width;
    background-color: $white;
    border-radius: 8px;
    .top__cat_element {
      padding: 8px 5px;
      cursor: pointer;
      @include font-blue3-normal(-2, 100);
      border-bottom: 1px solid $border-light-gray;
      .selected {
        color: $cerulean;
      }
      &_text {
        padding: 8px;
        color: $black-modal;
          &:hover{
            background-color: $selected-background-color;
            border-radius: 8px;
        }
      }
    }
  }
  .cat__dropdown {
    border-radius: 4px;
    transition: all 1s ease-in-out;
    background-color: $white;
    padding: 9px;
    width: $product-info-element-width;
    overflow: auto;
    display: flex;
    flex-flow: column wrap;
    position: relative;
    .levels {
      display: flex;
      justify-content: flex-start;
      .categories {
        max-height: 400px;
        overflow: auto;
        border-right: 1px solid $light-border-grey;
        &__names {
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          width: 290px;
          margin: 4px 8px;
          border-bottom: 1px solid $gray-4;
          @include font-blue3-normal(-2, 100);
          color: $black-modal;
          .text {
            width: 290px;
            word-break: break-word;
            margin-bottom: 4px;
            padding: 8px;
          }
        }
        .active {
          width: 290px;
          border-radius: 8px;
          background-color: $light-blue-3;
        }
      }
    }
  }
  .dropdown__icon {
    position: absolute;
    right: 10px;
    &_up {
      transform: rotate(-180deg);
      transition: transform .2s linear;
    }
    &_down {
      transform: rotate(0deg);
      transition: transform .2s linear;
    }
    &_success {
      margin-bottom: 2px;
    }
  }
}
</style>
