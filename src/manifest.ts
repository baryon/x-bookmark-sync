import { defineManifest } from '@crxjs/vite-plugin';

export default defineManifest({
  manifest_version: 3,
  name: 'X Bookmark Sync',
  version: '3.0.0',
  description: 'Sync and search your X (Twitter) bookmarks and likes',
  permissions: ['storage', 'unlimitedStorage', 'tabs'],
  host_permissions: [
    'https://x.com/*',
    'https://twitter.com/*',
  ],
  background: {
    service_worker: 'src/background/index.ts',
    type: 'module',
  },
  content_scripts: [
    {
      matches: ['https://x.com/*', 'https://twitter.com/*'],
      js: ['src/content/index.ts'],
    },
  ],
  action: {
    default_popup: 'src/popup/index.html',
    default_title: 'X Bookmark Sync',
  },
  icons: {
    '16': 'icons/icon16.png',
    '48': 'icons/icon48.png',
    '128': 'icons/icon128.png',
  },
});
