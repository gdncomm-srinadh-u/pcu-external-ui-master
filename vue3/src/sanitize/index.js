import {createApp} from 'vue'
import Vue3Sanitize from 'vue-3-sanitize'

const app = createApp(Vue3Sanitize)

const defaultOptions = {
  allowedTags: [ 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'blockquote', 'p', 'a', 'ul',
    'ol', 'nl', 'li', 'b', 'i', 'strong', 'em', 'strike', 'code', 'hr', 'br', 'div',
    'table', 'thead', 'caption', 'tbody', 'tr', 'th', 'td', 'pre', 'span', 'body',
    'head', 'header', 'details', 'article', 'section', 'aside', 'nav', 'img', 'mark' ],
  allowedAttributes: {
    a: [ 'href', 'name', 'target', 'style' ],
    img: [ 'src' ],
    div: ['style']
  },
  textFilter: (text, tagName) => {
    return text.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  }
}
export default app.use(Vue3Sanitize, defaultOptions)
