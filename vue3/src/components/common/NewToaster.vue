<template>
  <div class="toaster__content">
    <transition-group name="toast-list">
      <div v-for="(toaster, index) in toasterArray" :key="index+0" class="toast-list-item">
        <div class="toaster__content_item"
          :class="toaster.type">
          {{toaster.text}}
        </div>
      </div>
    </transition-group>
  </div>
</template>

<!-- Just insert this line to use this toaster in any js file
  success: this.$root.$emit('showToaster', {type: 'success', text: 'Changes saved.'})
  error: this.$root.$emit('showToaster', {type: 'error', text: 'Error occurred.'})
  default: this.$root.$emit('showToaster', {text: 'Error occured.'})
  'duration' can be passed as well but it is optional and default is 5000 i.e. 5 sec-->

<script type="text/javascript"  src="./js/new-toaster.js"></script>

<style lang="scss">
  .toaster__content {
    position: fixed;
    bottom: 30px;
    left: 50px;
    z-index: 10000000000;
    &_item {
      margin-bottom: 5px;
      padding: 15px;
      border-radius: 8px;
      min-width: 300px;
      max-width: 400px;
      color: $white;
      background-color: $black;
      word-break: break-word;
    }
    .success {
      color: $black;
      background-color: $alert-success;
    }
    .error {
      color: $black;
      background-color: $light-red-2;
    }
  }

  .toast-list-item {
    transition: all 1s;
  }

  .toast-list-enter, .toast-list-leave-to {
    opacity: 0;
    transform: translate(30px, 0);
  }

</style>
