<template>
  <div class="extswal">
    <div class="extswal__modal">
      <div class="close__alert" v-if="sweetAlert.closeAlertBtn">
        <span @click="sweetAlert.closeAlertBtnFn">&times;</span>
      </div>
      <div class="extswal__icon">
        <component v-bind:is="currentIconComponent"></component>
      </div>
      <div class="extswal__title">{{sweetAlert.title}}</div>
      <div class="extswal__content break-word" v-html="$sanitize(sweetAlert.text)"></div>
      <div class="extswal__footer">
        <div class="extswal__footer_btn">
          <button class="btn btn-cancel" v-if="sweetAlert.showCancelBtn" @click="sweetAlert.cancelBtnFn">{{sweetAlert.cancelBtnText}}</button>
          <button class="btn btn-confirm" @click="sweetAlert.confirmBtnFn">{{sweetAlert.confirmBtnText}}</button>
        </div>
        <div class="extswal__footer_link" v-if="sweetAlert.showLink">
          <span class="title" @click="sweetAlert.linkFn">{{sweetAlert.linkText}}</span>
        </div>
      </div>
      <div class="extswal__checkbox" v-if="sweetAlert.checkboxText">
        <img v-if="!checkboxSelected" class="extswal__checkbox_icon" src="/static/images/external-product/default-checkbox.svg" alt="" @click="toggleCheckboxValue()"/>
        <img v-if="checkboxSelected" class="extswal__checkbox_icon" src="/static/images/external-product/active-checkbox.svg" alt="" @click="toggleCheckboxValue()"/>
        <p class="extswal__checkbox_text">
          {{sweetAlert.checkboxText}}
        </p>
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.close__alert {
  text-align: right;
  span {
    @include font-semibold(14, 100);
    color: $brown-grey;
    padding-right: 10px;
    cursor: pointer;
  }
}
</style>
<script src="./js/sweet-alert.js"></script>
