import { vi } from 'vitest'
import enLang from '@/lang/en.js'
import idLang from '@/lang/id.js'
import { JSDOM } from 'jsdom'
import { beforeAll } from 'vitest';

vi.mock('vue-i18n', () => ({
  useI18n: () => ({
    t: key => key,
    locale: { value: 'id' },
  }),
  createI18n: () => {
    return {
      global: {
        messages: {
          value: {
            en: enLang,
            id: idLang
          }
          // Add more locales as needed
        },
        locale: {
          value: 'id' // Set the default locale for testing
        }
      }
    }
  }
}))

const dom = new JSDOM()
global.document = dom.window.document
global.window = dom.window

global.window.__global_libs = {Web: {WebUtils: {
  WebUtils: {getEventManager: vi.fn()}
}}}

beforeAll(() => {
  // Mock window.location
  delete window.location;
  window.location = {
    href: '',
    origin: 'http://localhost:3000',
    // Add other properties if needed
  }
})

const readAsDataURL = vi.fn()
const dummyFileReader = {readAsDataURL}
global.window.FileReader = vi.fn(() => dummyFileReader)

Object.defineProperty(window, 'location', {
  value: { origin: 'http://localhost:3000' },
  configurable: true,
});

vi.mock('@/libs/global/web/web-utils/web-utils', () => ({
  getEventManager: vi.fn().mockReturnValue(vi.fn()),
}))

function matchApiMockPath (apiPath, mockFileName) {
  for(let i = 0; i < mockFileName.length; i++) {
    if (mockFileName[i].url === apiPath) {
      return mockFileName[i].response
    }
  }
}

const IntersectionObserverMock = vi.fn(() => ({
  disconnect: vi.fn(),
  observe: vi.fn(),
  takeRecords: vi.fn(),
  unobserve: vi.fn()
}))

const MutationObserverMock = vi.fn((callback) => ({
  disconnect: vi.fn(),
  observe: vi.fn(callback),
  takeRecords: vi.fn(),
  unobserve: vi.fn()
}))

vi.stubGlobal('IntersectionObserver', IntersectionObserverMock)

vi.stubGlobal('MutationObserver', MutationObserverMock)


vi.stubGlobal('_catalog_staticPublicPath', vi.fn())

vi.stubGlobal('matchApiMockPath', matchApiMockPath)

export default {
  test: {
    globals: true,
    timeout: 10000, // Increase the timeout value here
  },
};