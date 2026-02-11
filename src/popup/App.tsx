import { useState } from 'react';
import TabBar from './components/TabBar';
import SettingsTab from './components/SettingsTab';
import HistoryTab from './components/HistoryTab';
import { useSettings } from './hooks/useSettings';
import { useHistory } from './hooks/useHistory';

export default function App() {
  const [activeTab, setActiveTab] = useState('settings');
  const {
    settings, apiKey, loaded,
    setProvider, setBaseUrl, setModel, setApiKey, setLanguage, setAutoDownloadMd,
    save,
  } = useSettings();
  const { history, load: loadHistory, clear: clearHistory } = useHistory();

  if (!loaded) return null;

  return (
    <div className="w-[380px] font-[-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif] bg-white text-x-text p-4 px-[18px]">
      <h1 className="text-[17px] font-extrabold mb-3">{'\u{1F4DA}'} 收藏到就是学到</h1>

      <TabBar activeTab={activeTab} onTabChange={setActiveTab} />

      <div className={activeTab === 'settings' ? 'block' : 'hidden'}>
        <SettingsTab
          provider={settings.provider}
          baseUrl={settings.baseUrl}
          model={settings.model}
          apiKey={apiKey}
          language={settings.language}
          autoDownloadMd={settings.autoDownloadMd}
          onProviderChange={setProvider}
          onBaseUrlChange={setBaseUrl}
          onModelChange={setModel}
          onApiKeyChange={setApiKey}
          onLanguageChange={setLanguage}
          onAutoDownloadMdChange={setAutoDownloadMd}
          onSave={save}
        />
      </div>

      <div className={activeTab === 'history' ? 'block' : 'hidden'}>
        <HistoryTab
          history={history}
          onLoad={loadHistory}
          onClear={clearHistory}
          active={activeTab === 'history'}
        />
      </div>
    </div>
  );
}
