<template>
  <div id="toaster-container" class="container toastWpr" v-if="toasterDetails.show">
    <div class="toastWpr__main" :class="toasterClass[toasterDetails.type].bgClass">
      <div class="toastWpr__main_icon">
        <img :src="$imgPath[toasterClass[toasterDetails.type].iconClass]" alt="">
      </div>
      <div class="toastWpr__main_message">
        <span class="title">{{toasterDetails.text}}</span>
      </div>
      <div class="toastWpr__main_close">
        <button @click="closeToast">
          <img :src="$imgPath.close"
          alt=""
          class="close__icon">
        </button>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.toastWpr{
  &__main {
    padding: 15px;
    border: 1px solid $silver-ten;
    border-radius: 2px;
    display: flex;
    position: fixed;
    width: 89.7%;
    top: 0;
    z-index: 10000000000;
    left: calc((100% - 89.7% - 30px)/2);
    @include font-normal(0, 100);
    &_message{
      flex-grow: 1;
      padding-left: 10px;
      .title{
        word-break: break-word;
      }
    }
    &_close{
      button{
        background-color: transparent;
        padding: 0;
        border: 0;
        cursor: pointer;
        outline: none;
        font-size: small;
        color: #9da8b2;
      }
      bottom: 10px;
      left: 10px;
      .error__icon {
        width: 18px;
        height: 19px;
      }
    }
    &--success{
      background-color: $toaster-success-background;
      .toastWpr__main_icon{
        img {
          width: 18px;
          height: 19px;
        }
        color: $dark-green;
      }
    }
    &--danger{
      background-color: $light-pink;
      .toastWpr__main_icon{
        img {
          width: 18px;
          height: 19px;
        }
        color: $pinkish-red;
      }
    }
  }
  .close__icon {
    height: 19px;
    width: 18px;
  }
}

</style>
<script src="./js/toaster.js"></script>
