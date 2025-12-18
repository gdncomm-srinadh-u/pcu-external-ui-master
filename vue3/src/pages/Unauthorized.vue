<template>
  <div class="unauthorized-wrapper container">
    <div class="text-center">
      <img :src="$imgPath.unauthorized" alt="" :height="350" :width="500">
      <p class="mb-20 no-access-text-hint">
        <strong>
          {{ $t('manage-product.you_dont_have_access_to_this_page') }}
        </strong>
      </p>
      <BliButton
        id="returnToDashboard"
        class="mb-30"
        @click="() => { rerouteTo() }">
        {{ $t('manage-product.return_to_dashboard') }}
      </BliButton>
    </div>
  </div>
</template>

<script>
import BliButton from '@blibli/blue.button/dist/button/blue/Button'

export default {
  name: 'unauthorized',
  components: {
    BliButton
  },

  methods: {
    rerouteTo () {
      window.location.href = '/'
    }
  }
}
</script>

<style lang="scss" scoped>
  .unauthorized-wrapper {
    text-align: center;
    padding-top: 20px;
    .unauthorized-img {
      margin-bottom: 40px;
    }
    .no-access-text-hint {
      font-size: 18px;
      color: $black;
    }
    .mb-30 {
      margin-bottom: 30px;
    }
  }
</style>
