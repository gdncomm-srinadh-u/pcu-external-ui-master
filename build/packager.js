const fs = require('fs')
const path = require('path')
const archiver = require('archiver')
const projectDir = path.join(__dirname, '..')
const distDir = "dist"
const GROUP_ID = "com.gdn.partners"
const ARTIFACT_ID = process.env.npm_package_name
const VERSION = process.env.npm_package_version

const createHealthFile = () => {
  let output = '{"status":"UP"}'
  fs.writeFileSync(path.join(projectDir, distDir, 'health'), output)
}

const createVersionFile = (version) => {
  let output = 'maven.project.groupId=' + GROUP_ID + '\n' +
    'maven.project.artifactId=' + ARTIFACT_ID + '\n' +
    'maven.project.version=' + version + '\n' +
    'maven.build.time=' + new Date().toISOString().replace('T', ' ').substr(0, 19)
  fs.writeFileSync(path.join(projectDir, distDir, 'version'), output)
}

const createPomFile = (version, target, name = 'pom.xml') => {
  let output = '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<project xmlns="http://maven.apache.org/POM/4.0.0" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">\n' +
    '  <modelVersion>4.0.0</modelVersion>\n' +
    '  <groupId>' + GROUP_ID + '</groupId>\n' +
    '  <artifactId>' + ARTIFACT_ID + '</artifactId>\n' +
    '  <version>' + version + '</version>\n' +
    '  <packaging>pom</packaging>\n' +
    '  <name>' + ARTIFACT_ID + '</name>\n' +
    '  <description>' + process.env.npm_package_description + '</description>\n' +
    '  <properties>\n' +
    '    <file>dist/' + target + '</file>\n' +
    '  </properties>\n' +
    '  <scm>\n' +
    '    <connection>scm:git:git@github.com:gdncomm/pcu-external-ui.git</connection>\n' +
    '    <developerConnection>scm:git:git@github.com:gdncomm/pcu-external-ui.git</developerConnection>\n' +
    '  </scm>\n' +
    '  <build>\n' +
    '    <plugins>\n' +
    '      <plugin>\n' +
    '        <groupId>org.apache.maven.plugins</groupId>\n' +
    '        <artifactId>maven-scm-plugin</artifactId>\n' +
    '        <version>1.10.0</version>\n' +
    '        <configuration>\n' +
    '          <tag>' + version + '</tag>\n' +
    '        </configuration>\n' +
    '      </plugin>\n' +
    '    </plugins>\n' +
    '  </build>\n' +
    '</project>'
  fs.writeFileSync(path.join(projectDir, name), output)
}

const createJsFile = () => {
  let base = path.join(projectDir, distDir, 'static')
  let output = '', manifest = '', vendor = '', app = ''
  let files = fs.readdirSync(base)
  files = files.filter((file) => {
    return path.extname(file) === '.js'
  })
  files.forEach(file => {
    // let data = fs.readFileSync(path.join(base, file))
    // if (file.match(/^[a-z0-9]+./)[0] === 'manifest.') {
    //   manifest = data
    // } else if (file.match(/^[a-z0-9]+./)[0] === 'vendor.') {
    //   vendor = data
    // } else if (file.match(/^[a-z0-9]+./)[0] === 'app.') {
    //   app = data
    // } else {
    //   output = data + '\n'
    // }
    if (file.match(/^[a-z0-9-]+./)?.[0] === 'index.') {
      fs.renameSync(path.join(base, file), path.join(base, 'index.js'))
    } else if (file.match(/^[a-z0-9-]+./)?.[0] === 'index-legacy.') {
      fs.renameSync(path.join(base, file), path.join(base, 'index-legacy.js'))
    } else if (file.match(/^[a-z0-9-]+./)?.[0] === 'polyfills-legacy.') {
      fs.renameSync(path.join(base, file), path.join(base, 'polyfills-legacy.js'))
    }
  })
  // output = manifest + '\n' + vendor + '\n' + app + '\n' + output
  // if (output !== '') {
  //   fs.writeFileSync(path.join(base, 'index.js'), output)
  // }
}

const createCssFile = () => {
  let base = path.join(projectDir, distDir, 'static', 'css')
  let output = ''
  let files = fs.readdirSync(base)
  files = files.filter((file) => {
    return path.extname(file) === '.css'
  })
  files.forEach(file => {
    // let data = fs.readFileSync(path.join(base, file))
    // output = output + data + '\n'
    if (file.match(/^[a-z0-9-]+./)?.[0] === 'style.') {
      fs.renameSync(path.join(base, file), path.join(base, 'index.css'))
    }
  })
  // if (output !== '') {
  //   fs.writeFileSync(path.join(base, 'index.css'), output)
  // }
}

const archive = (target) => {
  let output = fs.createWriteStream(target)
  let archive = archiver('zip', {zlib: {level: 9}})
  output.on('close', () => {
  })
  archive.on('error', (err) => {
    throw err
  })
  archive.pipe(output)
  archive.file(path.join(projectDir, distDir, 'index.html'), {
    name: 'index.html'
  })
  archive.file(path.join(projectDir, distDir, 'health'), {
    name: 'health'
  })
  archive.file(path.join(projectDir, distDir, 'version'), {
    name: 'version'
  })
  archive.directory(path.join(projectDir, distDir, 'static'), 'static')
  archive.finalize()
}

module.exports = {
  package: (mode) => {
    const version = 'RELEASE' === mode ? VERSION : VERSION + '-' + mode
    const target = path.join(projectDir, distDir, ARTIFACT_ID + '-' + version + '.zip')
    createHealthFile()
    createVersionFile(version)
    createJsFile()
    createCssFile()
    archive(target)
    createPomFile(version, ARTIFACT_ID + '-' + version + '.zip')
  }
}
