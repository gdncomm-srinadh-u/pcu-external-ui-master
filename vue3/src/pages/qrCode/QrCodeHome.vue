<template>
  <div id="promote-store-home">
    <product-qr-popup v-if="showProductQr" @closeProductQr="callDownloadQrOrTogglePopUp" />
    <store-qr-popup
      v-if="showStoreQr"
      @closeStoreQr="callDownloadQrOrTogglePopUp"/>
    <div class="container">
      <div class="promote__store_heading">
        {{$t('promote-store.title')}}
      </div>
      <div class="promote__store_info  promote__store_wrpr">
        <div class="gridlist grid-direction-row">
          <div class="gridlist__col_md_6 promote__store_content_wrpr" >
            <div class="promote__store_title">
              {{$t('promote-store.home-page-title')}}
            </div>
            <div class="promote__store_text">
              {{$t('promote-store.home-page-text')}}
              <a :href="locationPath + '/MTA/information/post/2427'" aria-label="Promo-store page url" target="_blank" rel="noopener noreferrer">
                {{$t('promote-store.learn-more')}}
              </a>
            </div>
            <div class="gridlist grid-direction-row promote__store_details">
              <div class="gridlist__col_md_4"
              v-for="(tutorial, index) in tutorialInfo"
              :key="index">
                <img :src="$imgPath[tutorial.image]" :alt="tutorial.image"/>
                <div class="promote__store_img_text">
                  {{$t(tutorial.text)}}
                </div>
              </div>
            </div>
          </div>
          <div class="gridlist__col_md_6">
            <div class="promote__store_generate_qr">
              <div class="promote__store_store_qr">
                <img :src="$imgPath.getStoreImage" alt="store_image" />
                <div class="promote__store_btn">
                  <BliTooltip position="bottom-center">
                    <template #label>
                      <BliButton :disabled="!bulkQrInProgress" @click="toggleQrPopup('STORE')" size="small" width="240">
                        {{$t('promote-store.create-store-qr')}}
                      </BliButton>
                    </template>
                    <template #content v-if="!bulkQrInProgress">
                      {{$t('promote-store.qr-code-not-accessible')}}
                    </template>
                  </BliTooltip>
                </div>
              </div>
              <div class="promote__store_product_qr">
                <img :src="$imgPath.getProductImage" alt="product_image" />
                <div class="promote__store_btn">
                  <BliTooltip position="bottom-center">
                    <template #label>
                      <BliButton :disabled="!bulkQrInProgress" @click="toggleQrPopup('PRODUCT')" size="small" width="240">
                        {{$t('promote-store.create-product-qr')}}
                      </BliButton>
                    </template>
                    <template #content v-if="!bulkQrInProgress">
                      {{$t('promote-store.qr-code-not-accessible')}}
                    </template>
                  </BliTooltip>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script src="./js/qr-code-home.js"></script>

<style lang="scss">
  @import '@/assets/css/sass/components/_grid.scss';
  .promote__store {
    &_heading {
      @include font-semibold(4, 100);
      padding-top: 20px;
    }
    &_wrpr {
      margin-top: 24px;
      background-color: $white;
    }
    &_details {
      padding: 10px;
      img {
        padding: 0 23px;
      }
    }
    &_info {
      padding: 32px 0;
    }
    &_title {
      @include font-semibold(8, 100);
    }
    &_text {
      line-height: 1.3;
      @include font-normal(0, 100);
      padding: 16px 11px 28px 0;
      a {
        color: $blue-2;
        text-decoration: none;
      }
    }
    &_img_text {
      text-align: center;
      width: 148px;
      padding-top: 10px;
      line-height: 1.43;
      @include font-normal(-2, 100);
    }
    &_generate_qr {
      padding-left: 40px;
      display: flex;
      justify-content: flex-start;
    }
    &_store_qr, &_product_qr {
      border-radius: 8px;
      padding: 16px;
      width: 310px;
      background: $sky-blue;
      img {
        padding: 30px;
        padding-bottom: 25px;
      }
    }
    &_store_qr {
      margin-right: 24px;
    }
    &_btn {
      padding-bottom: 32px;
      margin-left: 14px;
    }
    &_content_wrpr {
      padding-right: 40px;
    }
  }
</style>
