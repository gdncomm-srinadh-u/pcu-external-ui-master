<template>
  <div id="see-evidence-popup">
    <BliModal :active="visibleModal" width="medium">
      <BliModalHeader @close="closeSeeEvidencePopup">
        <template #title>
          {{$t('product-listing.submitted-evidence')}}
        </template>
      </BliModalHeader>
      <BliModalBody class="see__evidence">
        <BliBanner status="general" full-width>
          <div class="item__details">
            <div class="product__data">
              <img :src="getImagePath(productDetails.productMainImage)" alt="no-image"/>
              <div class="product__data_skucode">
                {{productDetails.productSku}}
                <div class="product__data_name">{{productDetails.productName}}</div>
              </div>
            </div>
            <div class="item__details_link" @click="openPdpPage(productDetails.pdpRedirectionUrl)">
              <BliIconSiOpenNew fill="#0072FF" width="15" height="15"/>
            </div>
          </div>
        </BliBanner>
        <div class="see__evidence_info">
          <div class="see__evidence_info_row">
            <div class="see__evidence_info_row_title">
              {{$t('product-listing.url-link')}}
            </div>
            <div class="see__evidence_info_row_value">
              <div v-if="productDetails.evidenceUrl?.length">
                <div
                  v-for="(item, index) in productDetails.evidenceUrl"
                  :key="index"
                >
                  <a
                    :href="item"
                    target="_blank"
                    class="download__link"
                  >
                  {{ item }}
                  </a>
                </div>
              </div>
              <div v-else>-</div>
            </div>
          </div>
          <div class="see__evidence_info_row">
            <div class="see__evidence_info_row_title">
              {{$t('product-listing.evidence-file')}}
            </div>
            <div class="see__evidence_info_row_value">
              <div
                v-if="productDetails.evidenceFilePath?.length"
                class="evidenace__file"
              >
                <span
                  v-for="(item, index) in productDetails.evidenceFilePath"
                  :key="index"
                  class="download__link"
                  @click="downloadMultiFile(item,index)"
                >
                  {{$t('product-listing.download-file')}}
                </span>
              </div>
              <div v-else>-</div>
            </div>
          </div>
          <div class="see__evidence_info_row">
            <div class="see__evidence_info_row_title">
              {{$t('product-listing.notes')}}
            </div>
            <div class="see__evidence_info_row_value">
              {{productDetails.evidenceSubmittedNotes || '-'}}
            </div>
          </div>
        </div>
      </BliModalBody>
    </BliModal>
  </div>
</template>

<script src="./js/see-evidence-popup.js"></script>

<style lang="scss" scoped>
  .see__evidence {
    &_info {
      background: $background-grey;
      border-radius: 8px;
      margin-top: 16px;
      &_row {
        display: flex;
        padding: 10px 16px;
        &_title {
          width: 140px;
        }
        &_value {
          width: 492px;
          word-break: break-word;
          .download__link {
            cursor: pointer;
            @include font-blue3-normal(-2, 100);
            color: $cerulean;
          }
          .evidenace__file {
            display: flex;
            flex-direction: column;
          }
        }
      }
    }
    .item__details {
      display: flex;
      justify-content: space-between;
      width: 540px;
      align-items: center;
      .product__data {
        display: flex;
        column-gap: 10px;
        &_skucode {
          color: $cerulean;
        }
        &_name {
          @include font-blue3-normal(-2, 100);
          color: $black-modal;
        }
      }
      &_link {
        cursor: pointer;
      }
    }
  }
</style>
