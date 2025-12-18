<template>
  <div>
    <div class="sweetalert dialog__box">
      <div class="sweetalert__content" :class="dialogWidth">
        <div v-if="dialogBox.closeIcon" class="sweetalert__content_close" @click="closeDialogBox">
          <BliIconClose :fill="'#ffffff'"/>
        </div>
        <div class="sweetalert__content_title" :class="{'no-type': !dialogBox.type}">
          <img v-if="dialogBox.type === 'info'"
            :src="$imgPath.infoIcon"
            alt=""
            class="icon__style"/>
          <img v-if="dialogBox.type === 'warning'" :src="$imgPath.exclamationTriangle" alt=""
            class="warning__icon">
          <img class="error__circle" v-if="dialogBox.type==='error'"
            :src="$imgPath.error"
            alt="">
          <img v-if="dialogBox.type === 'success'"
            :src="$imgPath.success"
            alt=""
            class="icon__style"/>
          <div class="sweetalert__content_titletext" id="dialog-box-title">
            {{dialogBox.title}}
          </div>
        </div>
        <div class="sweetalert__content_message sweetalert__content_padding_bottom"
          :class="textPadding" v-html="$sanitize(dialogBox.text)"></div>
        <div class="sweetalert__content_checkbox" v-if="dialogBox.checkboxText">
          <img class="sweetalert__content_icon"
            :src="checkboxSelected ? '/static/images/external-product/active-checkbox.svg' : '/static/images/external-product/default-checkbox.svg'"
            alt=""
            @click="toggleCheckboxValue()"/>
          <span class="text">{{dialogBox.checkboxText}}</span>
        </div>
        <div class="sweetalert__content_btncls">
          <button class="sweetalert__content_btncls_CancelButton"
            :class="buttonWidth"
            id="dialog-box-cancel"
            v-if="dialogBox.cancelBtnText"
            @click="callOnClick('cancel')">
          <label class="sweetalert__content_btncls_CancelButton_cancelbtntext">{{dialogBox.cancelBtnText}}</label>
          </button>
          <button class="sweetalert__content_btncls_okButton"
            :class="buttonWidth"
            id="dialog-box-confirm"
            v-if="dialogBox.confirmBtnText"
            @click="callOnClick('confirm')">
          <label class="sweetalert__content_btncls_okButton_okbtntext">{{dialogBox.confirmBtnText}}</label>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
<script src="./js/dialog-box.js"></script>
<style lang="scss" scoped>
  @import '@/assets/css/sass/components/_customSweetAlert.scss';
  .blu-page {
    .dialog__box {
      z-index: 1000001;
      box-sizing: border-box;
    }
    .icon__style, .error__circle {
      width: 40px;
      height: 40px;
      margin-left: 15px;
    }
    .sweetalert {
      &__content{
        width: 400px;
        position: relative;
        &_message {
          padding: 10px 14px 30px 19px;
          word-break: break-word;
          line-height: 1.5;
          @include font-normal(-2, 100);
        }
        &_title {
          margin-top: 10px;
        }
        &_titletext {
          padding: 12px 10px 8px 19px;
          @include font-semibold(2, 100);
          word-break: break-word;
        }
        &_btncls {
          padding-right: 14px;
          padding-top: 10px;
          &_okButton {
            background-color: $cerulean;
            border: 1px solid $cerulean;
          }
          &_CancelButton {
            border: 1px solid $silver-border;
          }
          &_okButton, &_CancelButton {
            min-width: 128px;
            padding: 8px;
            text-align: center;
            cursor: pointer;
            @include font-semibold(-2, 100);
            outline: none;
            label {
              cursor: pointer;
            }
          }
        }
        &_checkbox {
          margin: 0 0 60px 12px;
          position: relative;
          .text {
            margin-left: 25px;
          }
        }
        &_icon {
          position: absolute;
          top: -3px;
        }
        &_close {
          position: absolute;
          right: 8px;
          top: -24px;
          cursor: pointer;
        }
      }
      .no-type {
        justify-content: center;
      }
      .bulk-wholesale {
        width: 536px;
      }
      .dialog-style {
        width: 444px;
        .sweetalert__content {
          &_title {
            margin-top: 3px;
          }
          &_titletext {
            color: $sticky-tab-color;
          }
          &_padding_bottom.text__padding {
            padding-bottom: 64px;
          }
          &_message {
            padding: 2px 14px 18px 19px;
            color: $breadcrumb-color;
          }
          &_checkbox {
            margin-bottom: 30px;
          }
          &_btncls {
            padding-top: 22px;
            &_CancelButton {
              color: $cerulean-two;
              border: 1px solid $silver-twelve;
            }
            &_okButton {
              background-color: $cerulean-two;
              border: 1px solid $cerulean-two;
            }
          }
        }
      }
      .productDetail__btn {
        min-width: 80px;
        padding: 7px 8px;
        .sweetalert__content_btncls_CancelButton_cancelbtntext {
          color: $cerulean;
        }
      }
      .variant_page_popup {
        min-width: 75px;
        .sweetalert__content_btncls_CancelButton_cancelbtntext {
          color: $cerulean;
        }
      }
      .warning__icon {
        margin: 20px 0 19px 30px;
        transform: scale(3);
      }
    }
  }
</style>
