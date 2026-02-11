import { useState, useCallback } from 'react';
import type { Language } from '@shared/types';
import { sendMessage } from '@shared/messaging';
import StatusMessage from './StatusMessage';

const INPUT_CLS = 'w-full py-2 px-2.5 border-[1.5px] border-[#cfd9de] rounded-lg text-[13px] outline-none bg-white text-x-text focus:border-x-blue transition-colors';

interface SettingsTabProps {
  language: Language;
  xHandle: string;
  onLanguageChange: (v: Language) => void;
  onXHandleChange: (v: string) => void;
  onSave: () => Promise<{ ok: boolean; error?: string }>;
}

export default function SettingsTab({ language, xHandle, onLanguageChange, onXHandleChange, onSave }: SettingsTabProps) {
  const [status, setStatus] = useState<{ message: string; type: 'success' | 'error' | '' }>({ message: '', type: '' });

  const handleSave = useCallback(async () => {
    const result = await onSave();
    if (result.ok) {
      setStatus({ message: '设置已保存', type: 'success' });
    } else {
      setStatus({ message: result.error || '保存失败', type: 'error' });
    }
  }, [onSave]);

  const handleClear = useCallback(async () => {
    const result = await sendMessage({ type: 'CLEAR_SYNCED_DATA' });
    if (result.success) {
      setStatus({ message: '数据已清除', type: 'success' });
    } else {
      setStatus({ message: result.error || '清除失败', type: 'error' });
    }
  }, []);

  return (
    <div>
      {/* X Handle */}
      <div className="mb-3.5">
        <label className="block text-xs font-semibold mb-1 text-x-text-secondary">X 用户名</label>
        <input
          type="text"
          value={xHandle}
          onChange={(e) => onXHandleChange(e.target.value)}
          placeholder="@your_handle"
          className={INPUT_CLS}
        />
        <div className="text-[11px] text-x-text-muted mt-0.5">
          同步喜欢列表时需要填写
        </div>
      </div>

      {/* Language */}
      <div className="mb-3.5">
        <label className="block text-xs font-semibold mb-1 text-x-text-secondary">界面语言</label>
        <select
          value={language}
          onChange={(e) => onLanguageChange(e.target.value as Language)}
          className={INPUT_CLS}
        >
          <option value="zh-CN">简体中文</option>
          <option value="zh-TW">繁體中文</option>
          <option value="en">English</option>
          <option value="ja">日本語</option>
          <option value="ko">한국어</option>
        </select>
      </div>

      {/* Save */}
      <button
        onClick={handleSave}
        className="w-full py-2.5 bg-x-blue text-white border-none rounded-full text-[13px] font-bold cursor-pointer hover:bg-x-blue-hover active:bg-x-blue-active transition-colors"
      >
        保存设置
      </button>

      {/* Clear data */}
      <button
        onClick={handleClear}
        className="w-full py-2.5 mt-3 bg-white text-x-error border border-x-error rounded-full text-[13px] font-bold cursor-pointer hover:bg-red-50 transition-colors"
      >
        清除所有同步数据
      </button>

      <StatusMessage message={status.message} type={status.type} />
    </div>
  );
}
