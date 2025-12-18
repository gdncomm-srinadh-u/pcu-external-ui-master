export default [
 {
    method: 'POST',
    url: '/backend/product-external/api/video-upload/fetch-configuration',
    body: {
      clientId: 'bsc',
      source: 'video'
    },
    response: {
      status: 200,
      statusText: 'OK',
      requestId: 'raghav.agarwal@gdn-commerce.com-693072726080295865',
      success: true,
      configurations: {
        width: 1280,
        height: 1280,
        format: 'video/mp4',
        minimumDuration: 10,
        maximumDuration:30,
        maximumFileSize: 31457280, // 30MB
        compression: true
      }
    }
  },
  {
    method: 'POST',
    url: '/backend/product-external/api/video-upload/generate-signed-url',
    body: {
      clientId: 'bsc',
      source: 'video',
      ownerCode: 'TQ-12234',
      compression: true
    },
    response: {
      status: 200,
      statusText: 'OK',
      requestId: 'raghav.agarwal@gdn-commerce.com-693072726080295865',
      success: true,
      value: {
        videoSignedUrl : 'https://storage.googleapis.com/merchant-qa2-final-image-asset/final-image/full/catalog-image/video/some-random-video.mp4?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=merchant-qa2-static%40merchant-qa2-2019.iam.gserviceaccount.com%2F20250505%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20250505T132610Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&X-Goog-Signature=1482efe3246140fe60fa020a4541983ac7c1343e8417c3a85dd3bbb3153f5bde63001cd2573da8dd863dc01d4f0b800602434275f43048a9e882f2d2a9ec0bb9dcbb49ca35c7acbe17c133b98b52541d8fef4df4fed42898486fd8bf6d79bc291422c2b1b607a85f4454ac3b4e100afe558cb46518f222f8b4c24bd6c4efdd00eccc86c4c869e43d93bd73e4f0c33bb2ad163c1e3c3c145748e1d7a2baf9a8e00764f1abfce07475cde68197ba2cbec306d0044e6eaa8ac8ef05f52510d185ed0cffa3232754376a24e8b77a1bf47e9420d1a5fce2e7326a5de327365e2caa049e95290dc085fdc6998bbef7220ad97e215df43bc90014e5cc65a0191169936c',
        videoId : "62c46572e4b00b84e4a50a52",
        videoUploadUrl : '/blibli-reels-source-bucket/raw/video/HUA-60027/raw/62c46572e4b00b84e4a50a52/Converse-Jogger-Pants-Styling-ASMR.mp4',
        imageSignedUrl : 'https://storage.googleapis.com/merchant-qa2-final-image-asset/final-image/full/catalog-image/video/some-random-video.mp4?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=merchant-qa2-static%40merchant-qa2-2019.iam.gserviceaccount.com%2F20250505%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20250505T132610Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&X-Goog-Signature=1482efe3246140fe60fa020a4541983ac7c1343e8417c3a85dd3bbb3153f5bde63001cd2573da8dd863dc01d4f0b800602434275f43048a9e882f2d2a9ec0bb9dcbb49ca35c7acbe17c133b98b52541d8fef4df4fed42898486fd8bf6d79bc291422c2b1b607a85f4454ac3b4e100afe558cb46518f222f8b4c24bd6c4efdd00eccc86c4c869e43d93bd73e4f0c33bb2ad163c1e3c3c145748e1d7a2baf9a8e00764f1abfce07475cde68197ba2cbec306d0044e6eaa8ac8ef05f52510d185ed0cffa3232754376a24e8b77a1bf47e9420d1a5fce2e7326a5de327365e2caa049e95290dc085fdc6998bbef7220ad97e215df43bc90014e5cc65a0191169936c',
        imageUploadUrl : '/blibli-reels-image-bucket/video/HUA-60027/raw/62c46572e4b00b84e4a50a52/Converse-Jogger-Pants-Styling-ASMR.mp4',
        expiresAt : 1745766269000
      }

    }
  }
]