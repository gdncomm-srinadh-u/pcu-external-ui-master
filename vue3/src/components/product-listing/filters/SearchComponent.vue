<template>
  <div id="key-word-search" class="search__wrpr">{{setSearchKey}}
    <div class="keyword">
      <div v-if="!searchData.showSuggestions" class="input__wrpr" :class="{'b2b_seller': isB2bSeller}">
        <BliField prominence="secondary" size="small" @clear="searchProductsByName($event)">
          <BliTextField :placeholder="$t(searchData.placeholders.search)"
            v-model.trim="searchKeyWord"
            @keyup="searchProductsByName($event)"/>
        </BliField>
      </div>
      <div v-else>
        <div class="input__wrpr" :class="{'b2b_seller': isB2bSeller}">
          <BliField prominence="secondary" size="small" @clear="eraseSearchKey">
            <BliTextField :placeholder="$t(searchData.placeholders.search)"
              v-model.trim="searchKeyWord"
              @keyup="searchSuggestions($event)"/>
          </BliField>
        </div>
        <div v-if="isShowSuggestions && searchData.suggestionData.length"
          class="name__suggestions_dropdown" v-click-outside="'hideSuggestion'">
          <BliLists v-model="value">
            <BliList v-for="(item, index) in searchData.suggestionData"
              :key="index" :value="index"
              @listClick="itemSelected(item)"> {{item.productName}} </BliList>
          </BliLists>
        </div>
      </div>
    </div>
  </div>
</template>
<script src="./js/search-component.js"></script>
<style lang="scss" scoped>
  .search {
    .blu .blu-page input[type="text"] {
      width: 280px;
    }
    &__wrpr {
      display: flex;
      justify-content: flex-start;
      .keyword {
        &__input {
          position: relative;
          width: 280px;
          height: 28px;
          border: 1px solid $silver-ten;
          border-radius: 4px;
          @include font-normal(-2, 100);
          &::placeholder {
            color: $breadcrumb-color;
            padding: 6px 10px;
          }
          &:active, &:focus {
            border: 1px solid $cerulean-two;
            outline: none;
          }
          &:focus::placeholder {
            color: transparent;
          }
        }
      }
      .name__suggestions {
        position: relative;
        &_dropdown {
          position: absolute;
          background: white;
          width: 270px;
          max-height: 350px;
          overflow-y: auto;
          border-radius: 4px;
          box-shadow: 0 3px 4px 0 rgba(51, 51, 51, 0.12), 0 0 1px 0 rgba(51, 51, 51, 0.1);
          z-index: 3;
          margin-top: 5px;
        }
      }
      .active-item {
        background: $pale-grey;
      }
      .input__wrpr {
        position: relative;
        width: 280px;
      }
      .input__wrpr.b2b_seller {
        width: 200px;
      }
      .cancel__icon {
        position: absolute;
        width: 12px;
        height: 12px;
        padding: 8px;
        top: 2px;
        right: 4px;
        cursor:pointer;
      }
    }
  }
</style>
