@Library('jenkins-ci-automation@develop') _

BlibliPipeline ([
  type: 'vue',
  nodejs_version: '20',
  application: [
    tribe: "seller",
    squad: "catalog",
    service_name: "pcu-external-ui",
    deployment_repo: [
      prod: 'ssh://git@stash.gdn-app.com:7999/prod-seller-catalog/pcu-external-ui.git',
      nonprod: 'ssh://git@stash.gdn-app.com:7999/nonprod-seller-catalog/pcu-external-ui.git'
    ]
  ],
  sonar: [
    serverId: 'sonar9-gcp'
  ],
  modules: [
    Docker: null
  ]
])
