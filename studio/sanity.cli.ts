import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {projectId: 'yur3yvdd', dataset: 'production'},
  // Main Studio: the Vercel project with root directory `studio` (see README).
  // `pnpm deploy` still publishes the older copy at https://dwg-nga.sanity.studio until it is retired.
  studioHost: 'dwg-nga',
  deployment: {autoUpdates: true},
})
