// @ts-check
import {defineConfig} from 'astro/config'

export default defineConfig({
  site: 'https://dwg-nga.info',
  output: 'static',
  trailingSlash: 'always',
  // Keep whitespace between inline elements (Astro 7 default is 'jsx')
  compressHTML: true,
  build: {format: 'directory', inlineStylesheets: 'auto'},
  prefetch: false,
})
