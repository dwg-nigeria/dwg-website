import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {projectId: 'yur3yvdd', dataset: 'production'},
  // Hosted Studio URL: https://dwg-nga.sanity.studio
  studioHost: 'dwg-nga',
  deployment: {autoUpdates: true},
})
