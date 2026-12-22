import {defineCliConfig} from 'sanity/cli'
import {dataset, projectId} from './env'

export default defineCliConfig({
  api: {
    projectId,
    dataset,
  },
  deployment: {
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: true,
    /** Hosted Studio at https://bhmsummit.sanity.studio (project h9t8m22b). */
    appId: 'yzhdxcesxve8kwynvnd3d93y',
  },
})
