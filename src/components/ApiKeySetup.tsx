import { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { initGemini, validateApiKey } from '../utils/geminiApi';

export default function ApiKeySetup() {
    const { setApiKey, setIsApiKeyValid, setActiveTab, isApiKeyValid } = useAppStore();
    const [inputKey, setInputKey] = useState('');
    const [status, setStatus] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSave = async () => {
        if (!inputKey.trim()) {
            setStatus('Please enter your Gemini API key.');
            return;
        }

        setLoading(true);
        setStatus('Validating API key...');

        try {
            initGemini(inputKey.trim());
            const valid = await validateApiKey(inputKey.trim());

            if (valid) {
                setApiKey(inputKey.trim());
                setIsApiKeyValid(true);
                setStatus('API key validated and saved successfully!');
            } else {
                setStatus('Invalid API key. Please check and try again.');
            }
        } catch {
            setStatus('Error validating API key. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200 p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                        </svg>
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">Connect Gemini</h2>
                        <p className="text-sm text-slate-500">Enter your API key to enable AI features</p>
                    </div>
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Gemini API Key</label>
                        <input
                            type="password"
                            value={inputKey}
                            onChange={(e) => setInputKey(e.target.value)}
                            placeholder="AIza..."
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-400 transition-all"
                            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                        />
                    </div>

                    <button
                        onClick={handleSave}
                        disabled={loading}
                        className="w-full py-3 bg-gradient-to-r from-violet-600 to-purple-600 text-white font-medium rounded-xl hover:from-violet-700 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-violet-500/25"
                    >
                        {loading ? (
                            <span className="flex items-center justify-center gap-2">
                                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                </svg>
                                Validating...
                            </span>
                        ) : (
                            'Save API Key'
                        )}
                    </button>

                    {status && (
                        <div
                            className={`p-4 rounded-xl text-sm ${status.includes('success') || status.includes('Success')
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : status.includes('Validating')
                                    ? 'bg-blue-50 text-blue-700 border border-blue-200'
                                    : 'bg-red-50 text-red-700 border border-red-200'
                                }`}
                        >
                            {status}
                        </div>
                    )}

                    {isApiKeyValid && (
                        <button
                            onClick={() => setActiveTab('upload')}
                            className="w-full py-3 bg-emerald-600 text-white font-medium rounded-xl hover:bg-emerald-700 transition-all"
                        >
                            Next: Upload Data →
                        </button>
                    )}
                </div>

                <div className="mt-8 p-4 bg-slate-50 rounded-xl">
                    <h3 className="text-sm font-semibold text-slate-700 mb-2">How to get an API key:</h3>
                    <ol className="text-sm text-slate-600 space-y-1 list-decimal list-inside">
                        <li>Visit <a href="https://platform.openai.com" target="_blank" rel="noreferrer" className="text-violet-600 hover:underline">platform.openai.com</a></li>
                        <li>Sign in or create an account</li>
                        <li>Go to API Keys section</li>
                        <li>Click "Create new secret key"</li>
                        <li>Copy and paste it above</li>
                    </ol>
                </div>
            </div>
        </div>
    );
}
