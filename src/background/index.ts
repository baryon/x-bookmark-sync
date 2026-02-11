import type { ExtensionMessage, MessageResponse } from '@shared/types';
import { onMessage } from '@shared/messaging';
import { getSyncStatus, getSyncedTweets, clearSyncedTweets, setSyncStatus } from './storage';
import { startSync, handleProgress, handleComplete, handleError, stopSync } from './sync-coordinator';
import { DEFAULT_SYNC_STATUS } from '@shared/constants';

onMessage((message: ExtensionMessage, _sender, sendResponse: (r: MessageResponse) => void) => {
  switch (message.type) {
    case 'START_SYNC':
      startSync(message.source, message.xHandle)
        .then(() => sendResponse({ success: true }))
        .catch((e: Error) => sendResponse({ success: false, error: e.message }));
      return true;

    case 'STOP_SYNC':
      stopSync()
        .then(() => sendResponse({ success: true }))
        .catch((e: Error) => sendResponse({ success: false, error: e.message }));
      return true;

    case 'GET_SYNC_STATUS':
      getSyncStatus()
        .then((data) => sendResponse({ success: true, data }))
        .catch((e: Error) => sendResponse({ success: false, error: e.message }));
      return true;

    case 'GET_SYNCED_TWEETS':
      getSyncedTweets()
        .then((data) => sendResponse({ success: true, data }))
        .catch((e: Error) => sendResponse({ success: false, error: e.message }));
      return true;

    case 'CLEAR_SYNCED_DATA':
      Promise.all([clearSyncedTweets(), setSyncStatus({ ...DEFAULT_SYNC_STATUS })])
        .then(() => sendResponse({ success: true }))
        .catch((e: Error) => sendResponse({ success: false, error: e.message }));
      return true;

    case 'SYNC_PROGRESS':
      handleProgress(message.tweets)
        .then(() => sendResponse({ success: true }))
        .catch((e: Error) => sendResponse({ success: false, error: e.message }));
      return true;

    case 'SYNC_COMPLETE':
      handleComplete()
        .then(() => sendResponse({ success: true }))
        .catch((e: Error) => sendResponse({ success: false, error: e.message }));
      return true;

    case 'SYNC_ERROR':
      handleError(message.error)
        .then(() => sendResponse({ success: true }))
        .catch((e: Error) => sendResponse({ success: false, error: e.message }));
      return true;
  }
});
