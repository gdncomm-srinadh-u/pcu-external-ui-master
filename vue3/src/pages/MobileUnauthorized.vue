<template>
  <div id="mobile-unauthorized">
    <BliHeaderSimple>
      <template #label>
        {{$t('product-listing.all-products')}}
      </template>
    </BliHeaderSimple>
    <BliEmptyState :image-src="$imgPath.unauthorizedIllustration" :image-alt="imagedesc">
      <template #empty-state-title>
        {{$t('product-listing.quick-edit-disallowed-title') }}
      </template>
      <template #empty-state-description>
        {{$t('product-listing.no-access-listing-text') }}
      </template>
      <template #empty-state-button>
        <BliButton @click="rerouteTo()">
          <template #item-leading>
            <BliIconSiDownload />
          </template>
          {{$t('product-listing.download-blibli-seller-center') }}
        </BliButton>
      </template>
    </BliEmptyState>
  </div>
</template>

<script>
import BliEmptyState from '@blibli/blue.empty-state/dist/empty-state/blue/EmptyState'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliIconSiDownload from '@blibli/blue-dls-library-icon/dist/Download'
import BliHeaderSimple from '@blibli/blue.header-simple/dist/header-simple/blue/HeaderSimple'
import commonConstants from '@vue3/app-constants/common-constants.js'

export default {
  name: 'mobileUnauthorized',
  components: {
    BliEmptyState,
    BliButton,
    BliIconSiDownload,
    BliHeaderSimple
  },
  methods: {
    rerouteTo () {
      window.open(commonConstants.blibliSellers, '_blank')
    }
  }
}
</script>

